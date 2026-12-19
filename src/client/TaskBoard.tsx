/** Reference-image 1 reinterpretation: status columns with collapsible, counted group cards. */
import { useEffect, useMemo, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import styles from './styles.css'
import { makeAtlasText } from './i18n'
import {
  VIEW_STATUSES,
  buildIndex,
  formatDateTime,
  isViewStatus,
  pendingControlFor,
  priorityRank,
  progressPercent,
  type ControlAnnotationLike,
  type PendingControl,
  type TaskEntry,
  type TaskIndex,
  type ViewStatus,
} from './model'
import {
  AtlasEmpty,
  AtlasHeader,
  AtlasSearch,
  AtlasTaskDetail,
  FilterButton,
  PrioritySelect,
  ProgressBar,
  StatusFilterPanel,
  useAtlasData,
  useNow,
  type AtlasPageProps,
  type PriorityValue,
  type TaskActionRequest,
} from './shared'
import { ChevronIcon, ClockIcon, CollapseAllIcon, ExpandAllIcon, MessageIcon, PauseIcon, PlayIcon } from './icons'
import { PlusIcon } from './icons'
import { NewTaskDialog } from './NewTaskDialog'
import type { NewTaskDraft } from './NewTaskDialog'

type FilterState = Record<ViewStatus, boolean>

const ALL_FILTERS: FilterState = {
  active: true,
  pending: true,
  blocked: true,
  paused: true,
  done: true,
}

interface BoardGroup {
  key: string
  title: string
  kind: 'plan' | 'branch'
  sort: number
  entries: TaskEntry[]
}

function allFiltersOff(filters: FilterState): boolean {
  return VIEW_STATUSES.every(status => !filters[status])
}

function buildBoardColumns(
  index: TaskIndex,
  query: string,
  filters: FilterState,
): Record<ViewStatus, BoardGroup[]> {
  const needle = query.trim().toLocaleLowerCase()
  const maps: Record<ViewStatus, Map<string, BoardGroup>> = {
    active: new Map(),
    pending: new Map(),
    blocked: new Map(),
    paused: new Map(),
    done: new Map(),
  }

  for (const entry of index.entries) {
    if (!isViewStatus(entry.task.status) || !filters[entry.task.status]) continue
    let baseKey: string
    let title: string
    let kind: 'plan' | 'branch'
    let sort: number
    if (entry.parentKey === null) {
      baseKey = `plan:${entry.tree.id}`
      title = entry.tree.title
      kind = 'plan'
      sort = -1
    } else {
      const root = index.byKey.get(entry.rootKey)
      if (root === undefined) continue
      baseKey = `branch:${root.key}`
      title = root.task.title
      kind = 'branch'
      sort = root.order
    }

    if (needle !== '') {
      const ownText = [
        entry.task.title,
        entry.task.description,
        entry.task.note,
        entry.task.details,
      ].filter(Boolean).join(' ').toLocaleLowerCase()
      const titleText = `${title} ${entry.tree.title}`.toLocaleLowerCase()
      if (!ownText.includes(needle) && !titleText.includes(needle)) continue
    }

    const status = entry.task.status
    const columns = maps[status]
    let group = columns.get(baseKey)
    if (group === undefined) {
      group = { key: baseKey, title, kind, sort, entries: [] }
      columns.set(baseKey, group)
    }
    group.entries.push(entry)
  }

  const result = {} as Record<ViewStatus, BoardGroup[]>
  for (const status of VIEW_STATUSES) {
    const groups = [...maps[status].values()]
    groups.sort((left, right) => left.sort - right.sort || left.title.localeCompare(right.title))
    for (const group of groups) {
      group.entries.sort((left, right) => {
        const priority = priorityRank(left.effectivePriority) - priorityRank(right.effectivePriority)
        return priority !== 0 ? priority : left.order - right.order
      })
    }
    result[status] = groups
  }
  return result
}

function columnCount(groups: BoardGroup[]): number {
  return groups.reduce((sum, group) => sum + group.entries.length, 0)
}

function groupId(status: ViewStatus, groupKey: string): string {
  return `${status}::${groupKey}`
}

/** Full-width board: it reads the current Timeline projection and never mutates it. */
export function TaskBoardPage(props: AtlasPageProps): ReactNode {
  const data = useAtlasData(props)
  const a = makeAtlasText(data.language)
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState<FilterState>(ALL_FILTERS)
  const [filterOpen, setFilterOpen] = useState(false)
  const [collapsed, setCollapsed] = useState<ReadonlySet<string>>(new Set())
  const [detailKey, setDetailKey] = useState<string | null>(null)
  const [detailFocus, setDetailFocus] = useState<'discussion' | null>(null)
  const [projectId, setProjectId] = useState('all')
  const [workspaceFilter, setWorkspaceFilter] = useState('__auto')
  const [busyKey, setBusyKey] = useState<string | null>(null)
  const [notice, setNotice] = useState<{ tone: 'success' | 'info' | 'error'; text: string } | null>(null)
  const [newTaskOpen, setNewTaskOpen] = useState(false)

  useEffect(() => {
    setQuery('')
    setFilters(ALL_FILTERS)
    setFilterOpen(false)
    setCollapsed(new Set())
    setDetailKey(null)
    setDetailFocus(null)
    setProjectId('all')
    setNotice(null)
    setNewTaskOpen(false)
  }, [data.sessionId])

  useEffect(() => {
    if (notice === null) return
    const timer = window.setTimeout(() => { setNotice(null) }, 4200)
    return () => { window.clearTimeout(timer) }
  }, [notice])

  const projects = useMemo(
    () => (data.view?.trees ?? []).map(tree => ({ id: tree.id, title: tree.title })),
    [data.view],
  )
  const activeProjectId = projectId !== 'all' && projects.some(project => project.id === projectId)
    ? projectId
    : 'all'
  const scopedTrees = useMemo(
    () => activeProjectId === 'all' ? (data.view?.trees ?? []) : (data.view?.trees ?? []).filter(tree => tree.id === activeProjectId),
    [data.view, activeProjectId],
  )
  const scopedIndex = useMemo(() => buildIndex(scopedTrees), [scopedTrees])
  const now = useNow(10000)
  const annotations = useMemo(
    () => Array.isArray(data.view?.annotations) ? data.view.annotations as ControlAnnotationLike[] : [],
    [data.view?.annotations],
  )
  const pendingByEntry = useMemo(() => {
    const pending = new Map<string, PendingControl>()
    for (const entry of scopedIndex.entries) {
      const control = pendingControlFor(entry, scopedIndex, annotations, now)
      if (control !== undefined) pending.set(entry.key, control)
    }
    return pending
  }, [scopedIndex, annotations, now])
  useEffect(() => {
    setDetailKey(null)
    setDetailFocus(null)
  }, [activeProjectId])

  const columns = useMemo(
    () => buildBoardColumns(scopedIndex, query, filters),
    [scopedIndex, query, filters],
  )
  const visibleStatuses = VIEW_STATUSES.filter(status => filters[status])
  const activeFilterCount = VIEW_STATUSES.filter(status => !filters[status]).length
  const hasQuery = query.trim() !== ''
  const visibleTotal = visibleStatuses.reduce((sum, status) => sum + columnCount(columns[status]), 0)
  const detailEntry = detailKey === null ? undefined : scopedIndex.byKey.get(detailKey)

  const toggleGroup = (id: string): void => {
    setCollapsed((previous) => {
      const next = new Set(previous)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }
  const expandAll = (): void => { setCollapsed(new Set()) }
  const collapseAll = (): void => {
    const ids = new Set<string>()
    for (const status of visibleStatuses) {
      for (const group of columns[status]) ids.add(groupId(status, group.key))
    }
    setCollapsed(ids)
  }
  const clearAll = (): void => {
    setQuery('')
    setFilters(ALL_FILTERS)
    setFilterOpen(false)
  }

  const actionRequest = (entry: TaskEntry): TaskActionRequest => ({
    sessionId: data.sessionId ?? '',
    tree: { id: entry.tree.id, title: entry.tree.title },
    task: { id: entry.task.id, title: entry.task.title },
    taskStatus: entry.task.status,
  })
  const openDetail = (key: string): void => {
    setDetailKey(key)
    setDetailFocus(null)
  }
  const openDiscussion = (key: string): void => {
    setDetailKey(key)
    setDetailFocus('discussion')
  }
  const runControl = async (entry: TaskEntry): Promise<void> => {
    if (data.sessionId === undefined) return
    const intent = entry.task.status === 'active' ? 'pause' : 'resume'
    setBusyKey(entry.key)
    setNotice(null)
    try {
      const outcome = await props.requestTaskControl(actionRequest(entry), intent)
      setNotice(outcome.notified
        ? {
          tone: 'success',
          text: a(intent === 'pause' ? 'action.controlPauseRequested' : 'action.controlResumeRequested'),
        }
        : { tone: 'info', text: a('action.controlRequestedUnnotified') })
    } catch {
      setNotice({ tone: 'error', text: a('action.controlFailed') })
    } finally {
      setBusyKey(null)
    }
  }
  const runPriority = async (entry: TaskEntry, priority: PriorityValue): Promise<void> => {
    if (data.sessionId === undefined) return
    setBusyKey(entry.key)
    setNotice(null)
    try {
      await props.setTaskPriority(actionRequest(entry), priority)
      setNotice({ tone: 'success', text: a('action.prioritySaved') })
    } catch {
      setNotice({ tone: 'error', text: a('action.priorityFailed') })
    } finally {
      setBusyKey(null)
    }
  }
  const submitNewTask = async (draft: NewTaskDraft): Promise<void> => {
    if (data.sessionId === undefined) throw new Error('No session selected')
    const tree = data.view?.trees.find(item => item.id === draft.projectId)
    if (tree === undefined) throw new Error('Unknown project')
    const parent = draft.parentId === null ? undefined : tree.tasks.find(item => item.id === draft.parentId)
    if (draft.parentId !== null && parent === undefined) throw new Error('Unknown parent task')
    const outcome = await props.requestNewTask({
      sessionId: data.sessionId,
      tree: { id: tree.id, title: tree.title },
      parent: parent === undefined ? null : { id: parent.id, title: parent.title },
      title: draft.title,
      description: draft.description,
    })
    setNewTaskOpen(false)
    setNotice({
      tone: outcome.notified ? 'success' : 'info',
      text: a(outcome.notified ? 'newTask.sent' : 'newTask.savedUnnotified'),
    })
  }

  const boardCssVars = { '--atlas-columns': visibleStatuses.length } as CSSProperties

  return (
    <main className="atlas-page atlas-page-board">
      <style>{styles}</style>
      <div className="atlas-shell">
        <AtlasHeader
          a={a}
          data={data}
          kind="board"
          index={scopedIndex}
          projects={projects}
          projectId={activeProjectId}
          onProjectChange={setProjectId}
          workspaceFilter={workspaceFilter}
          onWorkspaceChange={setWorkspaceFilter}
        />

        {data.loading && (
          <AtlasEmpty kind="loading" title={a('common.loading')} body={data.sessionTitle} />
        )}

        {!data.loading && data.sessionId === undefined && (
          <AtlasEmpty kind="no-session" title={a('common.noSessions')} body={a('empty.noTree.body')} />
        )}

        {!data.loading && data.sessionId !== undefined && scopedIndex.total === 0 && (
          <AtlasEmpty
            kind="no-tree"
            title={a('empty.noTree.title')}
            body={a('empty.noTree.body')}
          />
        )}

        {!data.loading && scopedIndex.total > 0 && (
          <>
            {data.view?.error && <p className="atlas-error" role="alert">{data.view.error}</p>}

            <section className="atlas-board-toolbar">
              <div className="atlas-toolbar-group" role="group" aria-label={a('board.bulkAria')}>
                <button type="button" className="atlas-control-button" onClick={expandAll}>
                  <ExpandAllIcon size={16} />
                  <span>{a('common.expandAll')}</span>
                </button>
                <button type="button" className="atlas-control-button" onClick={collapseAll}>
                  <CollapseAllIcon size={16} />
                  <span>{a('common.collapseAll')}</span>
                </button>
                <button
                  type="button"
                  className="atlas-primary-button"
                  onClick={() => { setNotice(null); setNewTaskOpen(true) }}
                >
                  <PlusIcon size={15} />
                  <span>{a('newTask.open')}</span>
                </button>
              </div>
              <div className="atlas-board-toolbar-right">
                <AtlasSearch a={a} value={query} onChange={setQuery} compact />
                <FilterButton
                  a={a}
                  open={filterOpen}
                  activeCount={activeFilterCount}
                  onClick={() => { setFilterOpen(open => !open) }}
                />
              </div>
            </section>

            {filterOpen && (
              <StatusFilterPanel
                a={a}
                filters={filters}
                counts={scopedIndex.counts}
                onChange={(status, checked) => {
                  setFilters(previous => ({ ...previous, [status]: checked }))
                }}
                onClear={() => { setFilters(ALL_FILTERS) }}
              />
            )}

            {notice !== null && (
              <p className="atlas-notice" data-tone={notice.tone} role="status">{notice.text}</p>
            )}

            {visibleTotal === 0 || allFiltersOff(filters) ? (
              <AtlasEmpty
                kind="no-match"
                title={a('empty.noMatch.title')}
                body={a('empty.noMatch.body')}
                action={(
                  <button type="button" className="atlas-primary-button" onClick={clearAll}>
                    {a('common.clearAll')}
                  </button>
                )}
              />
            ) : (
              <section className="atlas-board-columns" style={boardCssVars} aria-label={a('board.columnsAria')}>
                {visibleStatuses.map((status) => {
                  const groups = columns[status]
                  const count = columnCount(groups)
                  return (
                    <section className="atlas-column" data-status={status} key={status} aria-label={a(`status.${status}`)}>
                      <header className="atlas-column-head">
                        <div className="atlas-column-count" aria-hidden="true">{String(count).padStart(2, '0')}</div>
                        <h2>{a(`status.${status}`)}</h2>
                        <div className="atlas-column-pill">
                          <span className="atlas-status-dot" aria-hidden="true" />
                          <span>{a(`status.${status}.caption`)}</span>
                        </div>
                      </header>

                      <div className="atlas-column-body">
                        {groups.length === 0 && <p className="atlas-column-empty">{a('board.column.empty')}</p>}
                        {groups.map((group) => {
                          const id = groupId(status, group.key)
                          const open = hasQuery || !collapsed.has(id)
                          return (
                            <article className="atlas-group" data-kind={group.kind} data-open={open} key={group.key}>
                              <button
                                type="button"
                                className="atlas-group-head"
                                aria-expanded={open}
                                onClick={() => { toggleGroup(id) }}
                              >
                                <span className="atlas-group-main">
                                  <span className="atlas-group-kind">
                                    {a(group.kind === 'plan' ? 'board.kind.plan' : 'board.kind.branch')}
                                  </span>
                                  <strong>{group.title}</strong>
                                </span>
                                <span className="atlas-group-count">
                                  {a('board.groupCount', { count: group.entries.length })}
                                </span>
                                <span className="atlas-group-caret" data-open={open} aria-hidden="true">
                                  <ChevronIcon size={15} direction="down" />
                                </span>
                              </button>

                              {open && (
                                <ul className="atlas-task-list">
                                  {group.entries.map((entry) => {
                                    const percent = progressPercent(entry.task)
                                    const pending = pendingByEntry.get(entry.key)
                                    return (
                                      <li key={entry.key}>
                                        <div className="atlas-task-row" data-status={entry.task.status}>
                                          <button
                                            type="button"
                                            className="atlas-task-open"
                                            aria-label={a('board.taskRowAria', { title: entry.task.title })}
                                            onClick={() => { openDetail(entry.key) }}
                                          >
                                            <span className="atlas-task-row-main">
                                              <span className="atlas-status-dot" aria-hidden="true" />
                                              <span className="atlas-task-name">{entry.task.title}</span>
                                            </span>
                                            <span className="atlas-task-row-meta">
                                              <ProgressBar
                                                value={percent}
                                                status={entry.task.status}
                                                label={a('board.progress', { percent })}
                                              />
                                              <span className="atlas-task-percent">{percent}%</span>
                                              <span className="atlas-task-updated">
                                                {formatDateTime(entry.task.updatedAt, data.language)}
                                              </span>
                                            </span>
                                          </button>
                                          <div className="atlas-task-actions" role="group" aria-label={a('action.quickAria')}>
                                            <button
                                              type="button"
                                              className="atlas-task-action"
                                              aria-label={a('action.discuss')}
                                              title={a('action.discuss')}
                                              onClick={() => { openDiscussion(entry.key) }}
                                            >
                                              <MessageIcon size={13} />
                                            </button>
                                            {entry.task.status !== 'done' && (
                                              <button
                                                type="button"
                                                className="atlas-task-action"
                                                aria-label={a(pending !== undefined ? 'action.waitingConfirm' : entry.task.status === 'active' ? 'action.pauseTask' : 'action.resumeTask')}
                                                title={a(pending !== undefined ? 'action.waitingConfirm' : entry.task.status === 'active' ? 'action.pauseTask' : 'action.resumeTask')}
                                                data-pending={pending !== undefined ? 'true' : undefined}
                                                disabled={busyKey === entry.key || pending !== undefined}
                                                onClick={() => { void runControl(entry) }}
                                              >
                                                {pending !== undefined
                                                  ? <ClockIcon size={14} />
                                                  : entry.task.status === 'active' ? <PauseIcon size={14} /> : <PlayIcon size={14} />}
                                              </button>
                                            )}
                                            <PrioritySelect
                                              a={a}
                                              value={entry.effectivePriority}
                                              inherited={entry.effectivePriority !== null && entry.task.priority == null}
                                              disabled={busyKey === entry.key}
                                              onChange={(value) => { void runPriority(entry, value) }}
                                            />
                                          </div>
                                        </div>
                                      </li>
                                    )
                                  })}
                                </ul>
                              )}
                            </article>
                          )
                        })}
                      </div>
                    </section>
                  )
                })}
              </section>
            )}
          </>
        )}
      </div>

      {detailEntry !== undefined && (
        <AtlasTaskDetail
          key={detailEntry.key}
          entry={detailEntry}
          index={scopedIndex}
          language={data.language}
          a={a}
          annotations={annotations}
          focusDiscussion={detailFocus === 'discussion'}
          pendingControl={pendingByEntry.get(detailEntry.key) ?? null}
          onSetPriority={(priority) => props.setTaskPriority(actionRequest(detailEntry), priority)}
          onRequestControl={(intent) => props.requestTaskControl(actionRequest(detailEntry), intent)}
          onAnnotate={(text) => props.annotateTask(actionRequest(detailEntry), text)}
          onClose={() => { setDetailKey(null); setDetailFocus(null) }}
        />
      )}

      {newTaskOpen && (
        <NewTaskDialog
          a={a}
          data={data}
          projects={projects}
          defaultProjectId={activeProjectId !== 'all' ? activeProjectId : (data.view?.activeTreeId ?? projects[0]?.id ?? '')}
          onClose={() => { setNewTaskOpen(false) }}
          onSubmit={submitNewTask}
        />
      )}
    </main>
  )
}
