/** Shared runtime hook, header controls, filter chips, and the task detail sheet. */
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import type { AtlasText } from './i18n'
import {
  VIEW_STATUSES,
  buildIndex,
  formatDateTime,
  isViewStatus,
  progressPercent,
  readTimeline,
  taskSchedule,
  type ControlAnnotationLike,
  type PendingControl,
  type TaskEntry,
  type TaskIndex,
  type TimelineView,
  type ViewStatus,
} from './model'
import { ClockIcon, CloseIcon, FilterIcon, MessageIcon, PauseIcon, PlayIcon, RefreshIcon, SearchIcon } from './icons'

export interface TaskRefLike {
  id: string
  title: string
}

export interface TaskActionRequest {
  sessionId: string
  tree: TaskRefLike
  task: TaskRefLike
  taskStatus?: string
}

export interface NewTaskActionRequest {
  sessionId: string
  tree: TaskRefLike
  parent?: TaskRefLike | null
  title: string
  description: string
}

export interface AtlasObservable<T> {
  getSnapshot(): T
  subscribe(listener: () => void): () => void
}

export interface SessionSummaryLike {
  id?: string
  title?: string
  displayTitle?: string
  blank?: boolean
  updatedAt?: number
}

export interface SessionListLike {
  ids?: string[]
  byId?: Record<string, SessionSummaryLike>
  projectionsBySession?: Record<string, { values?: Record<string, unknown> } | undefined>
}

export interface WorkspaceListLike {
  items?: ReadonlyArray<{
    workspaceId?: string
    title?: string
    sessionIds?: readonly string[]
  }>
}

export interface SessionReferenceLike {
  release(): void
  ready?: Promise<unknown>
}

/** Face injected into both root-scoped main panels. */
export interface AtlasInjected {
  hooks: {
    locale: AtlasObservable<{ active: string }>
    focus: AtlasObservable<string | undefined>
  }
  setFocus: (sessionId: string) => void
  openBoard: () => void
  openRoadmap: () => void
  openConversation: () => void
  retainSession: (sessionId: string, signal: AbortSignal) => SessionReferenceLike
  refreshProjections: (sessionId: string) => Promise<void>
}

export interface AtlasPageProps {
  useSessions: <T>(selector: (state: SessionListLike) => T) => T
  useWorkspaces?: <T>(selector: (state: WorkspaceListLike) => T) => T
  useLocale: <T>(selector: (value: { active: string }) => T) => T
  useFocus: <T>(selector: (value: string | undefined) => T) => T
  setFocus: (sessionId: string) => void
  openBoard: () => void
  openRoadmap: () => void
  openConversation: () => void
  retainSession: (sessionId: string, signal: AbortSignal) => SessionReferenceLike
  refreshProjections: (sessionId: string) => Promise<void>
  setTaskPriority: (request: TaskActionRequest, priority: 'P0' | 'P1' | 'P2' | 'P3' | null) => Promise<void>
  requestTaskControl: (request: TaskActionRequest, intent: 'pause' | 'resume') => Promise<{ notified: boolean }>
  annotateTask: (request: TaskActionRequest, text: string) => Promise<{ notified: boolean }>
  requestNewTask: (request: NewTaskActionRequest) => Promise<{ notified: boolean }>
}

export interface SessionOption {
  id: string
  title: string
  updatedAt: number
  taskCount: number | null
  workspaceId?: string
  workspaceTitle?: string
  workspaceOrder?: number
}

export interface AtlasData {
  language: string
  sessionId: string | undefined
  sessionTitle: string
  sessions: SessionOption[]
  view: TimelineView | undefined
  index: TaskIndex
  loading: boolean
  refresh: () => Promise<void>
  setFocus: (sessionId: string) => void
  openBoard: () => void
  openRoadmap: () => void
  openConversation: () => void
}

function chooseSessionId(list: SessionListLike, focused: string | undefined): string | undefined {
  if (focused !== undefined && focused !== '' && list.byId?.[focused] !== undefined) return focused
  const ids = list.ids ?? []
  const nonBlank = ids.filter((id) => {
    const summary = list.byId?.[id]
    return summary !== undefined && summary.blank !== true
  })
  const pool = nonBlank.length > 0 ? nonBlank : ids
  return [...pool].sort((left, right) => {
    const a = list.byId?.[left]?.updatedAt ?? 0
    const b = list.byId?.[right]?.updatedAt ?? 0
    return b - a
  })[0]
}

/** Read the built-in `timeline` projection without importing the Timeline client bundle. */
export function useAtlasData(props: AtlasPageProps): AtlasData {
  const list = props.useSessions(state => state)
  const workspaces = props.useWorkspaces !== undefined ? props.useWorkspaces(state => state) : undefined
  const focused = props.useFocus(value => value)
  const active = props.useLocale(value => value.active)
  const language = active ?? ''
  const sessionId = useMemo(() => chooseSessionId(list, focused), [list, focused])
  const [settledId, setSettledId] = useState<string>()
  const latestProps = useRef(props)
  latestProps.current = props

  useEffect(() => {
    if (sessionId === undefined) return
    const currentProps = latestProps.current
    const controller = new AbortController()
    let reference: SessionReferenceLike | undefined
    try {
      reference = currentProps.retainSession(sessionId, controller.signal)
    } catch {
      // The empty state below explains that the selected session is unavailable.
    }
    let cancelled = false
    const ready = reference?.ready ?? Promise.resolve()
    Promise.resolve(ready)
      .then(() => currentProps.refreshProjections(sessionId))
      .catch(() => undefined)
      .finally(() => {
        if (!cancelled) setSettledId(sessionId)
      })
    return () => {
      cancelled = true
      controller.abort()
      try { reference?.release() } catch { /* already released */ }
    }
  }, [sessionId])

  const timelineRaw = props.useSessions((state) => {
    if (sessionId === undefined) return undefined
    return state.projectionsBySession?.[sessionId]?.values?.timeline
  })
  const view = readTimeline(timelineRaw)
  const index = useMemo(() => buildIndex(view?.trees ?? []), [view])

  const sessions = useMemo<SessionOption[]>(() => {
    const ids = list.ids ?? []
    const workspaceBySession = new Map<string, { id: string; title: string; order: number }>()
    workspaces?.items?.forEach((workspace, order) => {
      for (const id of workspace.sessionIds ?? []) {
        workspaceBySession.set(id, {
          id: workspace.workspaceId ?? '',
          title: workspace.title ?? '',
          order,
        })
      }
    })
    return ids
      .filter((id) => {
        const summary = list.byId?.[id]
        return summary !== undefined && (summary.blank !== true || id === sessionId)
      })
      .map((id) => {
        const summary = list.byId?.[id]
        const projected = readTimeline(list.projectionsBySession?.[id]?.values?.timeline)
        const workspace = workspaceBySession.get(id)
        return {
          id,
          title: summary?.title ?? summary?.displayTitle ?? id,
          updatedAt: summary?.updatedAt ?? 0,
          workspaceId: workspace?.id,
          workspaceTitle: workspace?.title,
          workspaceOrder: workspace?.order,
          taskCount: projected === undefined
            ? null
            : projected.trees.reduce((sum, tree) => sum + tree.tasks.filter(task => task.status !== 'retired').length, 0),
        }
      })
      .sort((left, right) => right.updatedAt - left.updatedAt)
  }, [list, sessionId, workspaces])

  const summary = sessionId === undefined ? undefined : list.byId?.[sessionId]
  return {
    language,
    sessionId,
    sessionTitle: summary?.title ?? summary?.displayTitle ?? '',
    sessions,
    view,
    index,
    loading: sessionId !== undefined && view === undefined && settledId !== sessionId,
    refresh: () => sessionId === undefined ? Promise.resolve() : props.refreshProjections(sessionId),
    setFocus: props.setFocus,
    openBoard: props.openBoard,
    openRoadmap: props.openRoadmap,
    openConversation: props.openConversation,
  }
}

/** A coarse wall-clock tick for confirmation waits and the minute ruler. */
export function useNow(intervalMs = 10000): number {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const timer = window.setInterval(() => { setNow(Date.now()) }, intervalMs)
    return () => { window.clearInterval(timer) }
  }, [intervalMs])
  return now
}

export function AtlasSearch({
  a,
  value,
  onChange,
  compact = false,
}: {
  a: AtlasText
  value: string
  onChange: (value: string) => void
  compact?: boolean
}) {
  return (
    <label className={compact ? 'atlas-search atlas-search-compact' : 'atlas-search'}>
      <SearchIcon size={15} />
      <span className="atlas-sr-only">{a('common.searchLabel')}</span>
      <input
        type="search"
        value={value}
        spellCheck={false}
        autoComplete="off"
        placeholder={a('common.searchPlaceholder')}
        aria-label={a('common.searchLabel')}
        onChange={(event) => { onChange(event.currentTarget.value) }}
      />
    </label>
  )
}

export function StatusLegend({
  a,
  counts,
  compact = false,
}: {
  a: AtlasText
  counts: Record<ViewStatus, number>
  compact?: boolean
}) {
  return (
    <div className={compact ? 'atlas-legend atlas-legend-compact' : 'atlas-legend'} aria-label={a('roadmap.legendAria')}>
      {VIEW_STATUSES.map(status => (
        <span key={status} className="atlas-legend-item" data-status={status} title={`${a(`status.${status}`)} · ${counts[status]}`}>
          <span className="atlas-status-dot" aria-hidden="true" />
          <span>{a(`status.${status}`)}</span>
          <b>{counts[status]}</b>
        </span>
      ))}
    </div>
  )
}

export function StatusFilterPanel({
  a,
  filters,
  counts,
  onChange,
  onClear,
}: {
  a: AtlasText
  filters: Record<ViewStatus, boolean>
  counts: Record<ViewStatus, number>
  onChange: (status: ViewStatus, checked: boolean) => void
  onClear: () => void
}) {
  return (
    <div className="atlas-filter-panel" role="group" aria-label={a('common.filters')}>
      <div className="atlas-filter-copy">
        <strong>{a('common.filters')}</strong>
        <span>{a('common.filterHint')}</span>
      </div>
      <div className="atlas-filter-chips">
        {VIEW_STATUSES.map(status => (
          <label key={status} className="atlas-filter-chip" data-status={status} data-checked={filters[status] ? 'true' : 'false'}>
            <input
              className="atlas-sr-only"
              type="checkbox"
              checked={filters[status]}
              onChange={(event) => { onChange(status, event.currentTarget.checked) }}
            />
            <span className="atlas-status-dot" aria-hidden="true" />
            <span>{a(`status.${status}`)}</span>
            <b>{counts[status]}</b>
          </label>
        ))}
      </div>
      <button type="button" className="atlas-link-button" onClick={onClear}>{a('common.clearFilters')}</button>
    </div>
  )
}

export function FilterButton({
  a,
  open,
  activeCount,
  onClick,
}: {
  a: AtlasText
  open: boolean
  activeCount: number
  onClick: () => void
}) {
  return (
    <button
      type="button"
      className="atlas-control-button atlas-filter-button"
      aria-expanded={open}
      data-active={activeCount > 0 ? 'true' : 'false'}
      onClick={onClick}
    >
      <FilterIcon size={15} />
      <span>{activeCount > 0 ? a('common.filterCount', { count: activeCount }) : a('common.filter')}</span>
    </button>
  )
}

export function AtlasHeader({
  a,
  data,
  kind,
  index,
  projects,
  projectId,
  onProjectChange,
  workspaceFilter,
  onWorkspaceChange,
}: {
  a: AtlasText
  data: AtlasData
  kind: 'board' | 'roadmap'
  index?: TaskIndex
  projects?: readonly { id: string; title: string }[]
  projectId?: string
  onProjectChange?: (id: string) => void
  workspaceFilter?: string
  onWorkspaceChange?: (value: string) => void
}) {
  const scopedIndex = index ?? data.index
  const stats = a('header.stats', {
    plans: scopedIndex.planCount,
    branches: scopedIndex.roots.length,
    tasks: scopedIndex.total,
  })
  const currentSession = data.sessions.find(session => session.id === data.sessionId)
  const currentWorkspaceKey = currentSession?.workspaceId || '__ungrouped'
  const workspaceGroups = new Map<string, {
    key: string
    title: string
    order: number
    sessions: SessionOption[]
  }>()
  for (const session of data.sessions) {
    const key = session.workspaceId || '__ungrouped'
    let group = workspaceGroups.get(key)
    if (group === undefined) {
      group = {
        key,
        title: session.workspaceTitle || a('header.ungrouped'),
        order: session.workspaceOrder ?? Number.MAX_SAFE_INTEGER,
        sessions: [],
      }
      workspaceGroups.set(key, group)
    }
    group.sessions.push(session)
  }
  const sessionGroups = [...workspaceGroups.values()].sort((left, right) => left.order - right.order)
  const requestedWorkspace = workspaceFilter === undefined || workspaceFilter === '__auto'
    ? currentWorkspaceKey
    : workspaceFilter
  const effectiveWorkspace = requestedWorkspace === 'all'
    || sessionGroups.some(group => group.key === requestedWorkspace)
    ? requestedWorkspace
    : 'all'
  const visibleSessions = effectiveWorkspace === 'all'
    ? data.sessions
    : data.sessions.filter(session => (session.workspaceId || '__ungrouped') === effectiveWorkspace)
  const visibleGroups = sessionGroups
    .map(group => ({
      ...group,
      sessions: group.sessions.filter(session => visibleSessions.includes(session)),
    }))
    .filter(group => group.sessions.length > 0)
  const showWorkspaceGroups = visibleGroups.length > 1
    || (visibleGroups[0] !== undefined && visibleGroups[0].key !== '__ungrouped')
  const sessionOption = (session: SessionOption) => (
    <option key={session.id} value={session.id}>
      {session.title}{session.taskCount === null ? '' : ` · ${session.taskCount}`}
    </option>
  )
  return (
    <header className="atlas-header">
      <div className="atlas-header-copy">
        <div className="atlas-eyebrow">
          <span className="atlas-eyebrow-dot" aria-hidden="true" />
          {a(kind === 'board' ? 'eyebrow.board' : 'eyebrow.roadmap')}
        </div>
        <div className="atlas-title-row">
          <h1>{a(kind === 'board' ? 'title.board' : 'title.roadmap')}</h1>
          <span className="atlas-title-rule" aria-hidden="true" />
          <span className="atlas-title-meta">{stats}</span>
        </div>
        <p className="atlas-description">{a(kind === 'board' ? 'description.board' : 'description.roadmap')}</p>
        <div className="atlas-header-legend">
          <StatusLegend a={a} counts={scopedIndex.counts} compact />
        </div>
      </div>
      <div className="atlas-header-side">
        {workspaceFilter !== undefined && onWorkspaceChange !== undefined && (
          <label className="atlas-session-picker atlas-workspace-picker">
            <span>{a('header.workspace')}</span>
            <select
              value={effectiveWorkspace}
              aria-label={a('header.workspaceAria')}
              onChange={(event) => {
                const next = event.currentTarget.value
                onWorkspaceChange(next)
                if (next === 'all') return
                if (currentWorkspaceKey === next) return
                const target = data.sessions.find(session => (session.workspaceId || '__ungrouped') === next)
                if (target !== undefined) data.setFocus(target.id)
              }}
            >
              <option value="all">{a('header.allWorkspaces')}</option>
              {sessionGroups.map(group => (
                <option key={group.key} value={group.key}>{group.title}</option>
              ))}
            </select>
          </label>
        )}
        <label className="atlas-session-picker">
          <span>{a('header.dataSource')}</span>
          <select
            value={data.sessionId ?? ''}
            aria-label={a('header.sessionAria')}
            disabled={data.sessions.length === 0}
            onChange={(event) => {
              const id = event.currentTarget.value
              if (id !== '') data.setFocus(id)
            }}
          >
            {visibleSessions.length === 0 && <option value="">{a('header.noSession')}</option>}
            {showWorkspaceGroups
              ? visibleGroups.map(group => (
                <optgroup key={group.key} label={group.title}>
                  {group.sessions.map(sessionOption)}
                </optgroup>
              ))
              : visibleSessions.map(sessionOption)}
          </select>
        </label>
        {projects !== undefined && projects.length > 1 && onProjectChange !== undefined && (
          <label className="atlas-session-picker atlas-project-picker">
            <span>{a('header.projectSource')}</span>
            <select
              value={projectId ?? 'all'}
              aria-label={a('header.projectAria')}
              onChange={(event) => { onProjectChange(event.currentTarget.value) }}
            >
              <option value="all">{a('header.allProjects', { count: projects.length })}</option>
              {projects.map(project => (
                <option key={project.id} value={project.id}>{project.title}</option>
              ))}
            </select>
          </label>
        )}
        <div className="atlas-header-actions" role="group" aria-label={a('header.switchAria')}>
          <button
            type="button"
            className="atlas-primary-button"
            onClick={kind === 'board' ? data.openRoadmap : data.openBoard}
          >
            {a(kind === 'board' ? 'header.switchRoadmap' : 'header.switchBoard')}
          </button>
          <button
            type="button"
            className="atlas-icon-button"
            aria-label={a('header.refresh')}
            title={a('header.refresh')}
            onClick={() => { void data.refresh() }}
          >
            <RefreshIcon size={17} />
          </button>
          <button
            type="button"
            className="atlas-secondary-button"
            onClick={data.openConversation}
          >
            {a('header.backToSession')}
          </button>
        </div>
      </div>
    </header>
  )
}

export function ProgressBar({
  value,
  status,
  label,
}: {
  value: number
  status: ViewStatus | string
  label: string
}) {
  return (
    <div
      className="atlas-progress"
      data-status={status}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
    >
      <span style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  )
}

function statusText(a: AtlasText, status: unknown): string {
  if (isViewStatus(status)) return a(`status.${status}`)
  if (status === 'retired') return a('status.retired')
  return typeof status === 'string' ? status : a('status.pending')
}

export type PriorityValue = 'P0' | 'P1' | 'P2' | 'P3' | null

export function PrioritySelect({
  a,
  value,
  disabled,
  onChange,
  inherited = false,
}: {
  a: AtlasText
  value: PriorityValue
  disabled?: boolean
  onChange: (value: PriorityValue) => void
  inherited?: boolean
}) {
  return (
    <select
      className="atlas-priority-select"
      aria-label={a('action.priority')}
      title={inherited ? a('action.inheritedPriority') : a('action.priority')}
      value={value ?? ''}
      disabled={disabled}
      data-priority={value ?? 'none'}
      data-inherited={inherited ? 'true' : undefined}
      onChange={(event) => {
        const next = event.currentTarget.value
        onChange(next === '' ? null : next as PriorityValue)
      }}
    >
      <option value="">{a('action.priorityNone')}</option>
      <option value="P0">P0</option>
      <option value="P1">P1</option>
      <option value="P2">P2</option>
      <option value="P3">P3</option>
    </select>
  )
}

/** Accessible sheet shared by the board and the roadmap. */
export function AtlasTaskDetail({
  entry,
  index,
  language,
  a,
  onClose,
  onSetPriority,
  onRequestControl,
  onAnnotate,
  focusDiscussion = false,
  pendingControl = null,
  annotations = [],
}: {
  entry: TaskEntry
  index: TaskIndex
  language: string
  a: AtlasText
  onClose: () => void
  onSetPriority?: (priority: PriorityValue) => Promise<void>
  onRequestControl?: (intent: 'pause' | 'resume') => Promise<{ notified: boolean }>
  onAnnotate?: (text: string) => Promise<{ notified: boolean }>
  focusDiscussion?: boolean
  pendingControl?: PendingControl | null
  annotations?: readonly ControlAnnotationLike[]
}): ReactNode {
  const titleId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLElement>(null)
  const restoreFocusRef = useRef<HTMLElement | null>(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  useEffect(() => {
    restoreFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    closeRef.current?.focus({ preventScroll: true })
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }
      if (event.key === 'Tab' && dialogRef.current !== null) {
        const focusable = [...dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        )].filter(element => element.offsetParent !== null)
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      restoreFocusRef.current?.focus({ preventScroll: true })
    }
  }, [])

  const { task } = entry
  const percent = progressPercent(task)
  const parent = entry.parentKey === null ? undefined : index.byKey.get(entry.parentKey)
  const history = [...(task.history ?? [])].sort((left, right) => (right.at ?? 0) - (left.at ?? 0))
  const schedule = taskSchedule(task)
  const inheritedPriority = entry.effectivePriority !== null && task.priority == null
  const priority = entry.effectivePriority ?? a('board.unprioritized')
  const mode = task.mode === 'parallel' ? a('detail.mode.parallel') : a('detail.mode.serial')
  const weight = typeof task.timeShare === 'number' ? task.timeShare.toLocaleString(language.toLowerCase().startsWith('zh') ? 'zh-CN' : 'en-US', { maximumFractionDigits: 2 }) : '—'
  const discussionId = useId()
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const discussionListRef = useRef<HTMLDivElement>(null)
  const [actionBusy, setActionBusy] = useState<'control' | 'priority' | 'discussion' | null>(null)
  const [actionNotice, setActionNotice] = useState<{ tone: 'success' | 'info' | 'error'; text: string } | null>(null)
  const [discussionNotice, setDiscussionNotice] = useState<{ tone: 'success' | 'info' | 'error'; text: string } | null>(null)
  const [discussionText, setDiscussionText] = useState('')
  const waitingForControl = pendingControl !== null
  const controlIntent = pendingControl?.action ?? (task.status === 'active' ? 'pause' : 'resume')
  const taskAnnotations = annotations
    .filter(annotation =>
      annotation.target?.kind === 'task'
      && annotation.target.tree === entry.tree.id
      && annotation.target.task === task.id
      && typeof annotation.text === 'string'
      && annotation.text.trim() !== '')
    .slice()
    .sort((left, right) => (left.createdAt ?? 0) - (right.createdAt ?? 0))

  useEffect(() => {
    const list = discussionListRef.current
    if (list !== null) list.scrollTop = list.scrollHeight
  }, [taskAnnotations.length])

  useEffect(() => {
    if (!focusDiscussion) return
    const timer = window.setTimeout(() => {
      textareaRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' })
      textareaRef.current?.focus({ preventScroll: true })
    }, 120)
    return () => { window.clearTimeout(timer) }
  }, [focusDiscussion])

  const runControl = async (): Promise<void> => {
    if (onRequestControl === undefined) return
    const intent = task.status === 'active' ? 'pause' : 'resume'
    setActionBusy('control')
    setActionNotice(null)
    try {
      const outcome = await onRequestControl(intent)
      setActionNotice(outcome.notified
        ? { tone: 'success', text: a(intent === 'pause' ? 'action.controlPauseRequested' : 'action.controlResumeRequested') }
        : { tone: 'info', text: a('action.controlRequestedUnnotified') })
    } catch {
      setActionNotice({ tone: 'error', text: a('action.controlFailed') })
    } finally {
      setActionBusy(null)
    }
  }

  const runPriority = async (next: PriorityValue): Promise<void> => {
    if (onSetPriority === undefined) return
    setActionBusy('priority')
    setActionNotice(null)
    try {
      await onSetPriority(next)
      setActionNotice({ tone: 'success', text: a('action.prioritySaved') })
    } catch {
      setActionNotice({ tone: 'error', text: a('action.priorityFailed') })
    } finally {
      setActionBusy(null)
    }
  }

  const runDiscussion = async (): Promise<void> => {
    const text = discussionText.trim()
    if (text === '' || onAnnotate === undefined) return
    setActionBusy('discussion')
    setDiscussionNotice(null)
    try {
      const outcome = await onAnnotate(text)
      setDiscussionText('')
      setDiscussionNotice(outcome.notified
        ? { tone: 'success', text: a('action.savedDiscussion') }
        : { tone: 'info', text: a('action.savedDiscussionUnnotified') })
    } catch {
      setDiscussionNotice({ tone: 'error', text: a('action.discussionFailed') })
    } finally {
      setActionBusy(null)
    }
  }

  return (
    <div
      className="atlas-modal-layer"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section ref={dialogRef} className="atlas-detail" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <header className="atlas-detail-header">
          <div className="atlas-detail-heading">
            <div className="atlas-eyebrow">
              <span className="atlas-eyebrow-dot" aria-hidden="true" />
              {a('detail.title')} · {entry.tree.title}
            </div>
            <h2 id={titleId}>{task.title}</h2>
            <div className="atlas-detail-badges">
              <span className="atlas-status-badge" data-status={task.status}>
                <span className="atlas-status-dot" aria-hidden="true" />
                {statusText(a, task.status)}
              </span>
              {typeof task.priority === 'string' && task.priority !== '' && (
                <span className="atlas-priority-badge" data-priority={task.priority}>{task.priority}</span>
              )}
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="atlas-icon-button atlas-detail-close"
            aria-label={a('detail.close')}
            title={a('detail.close')}
            onClick={onClose}
          >
            <CloseIcon size={18} />
          </button>
        </header>

        <div className="atlas-detail-body">
          <section className="atlas-detail-progress" data-status={task.status}>
            <div className="atlas-detail-progress-top">
              <span>{a('detail.progress')}</span>
              <strong>{percent}%</strong>
            </div>
            <ProgressBar value={percent} status={task.status} label={a('board.progress', { percent })} />
          </section>

          {(onRequestControl !== undefined || onSetPriority !== undefined) && (
            <section className="atlas-detail-actions" aria-label={a('action.actionsAria')}>
              <div className="atlas-detail-action-row">
                {onRequestControl !== undefined && task.status !== 'done' && (
                  <button
                    type="button"
                    className="atlas-secondary-button atlas-detail-control"
                    data-pending={waitingForControl ? 'true' : undefined}
                    disabled={actionBusy !== null || waitingForControl}
                    onClick={() => { void runControl() }}
                  >
                    {waitingForControl
                      ? <ClockIcon size={15} />
                      : controlIntent === 'pause' ? <PauseIcon size={15} /> : <PlayIcon size={15} />}
                    <span>{waitingForControl ? a('action.waitingConfirm') : a(controlIntent === 'pause' ? 'action.pauseTask' : 'action.resumeTask')}</span>
                  </button>
                )}
                {onSetPriority !== undefined && (
                  <label className="atlas-priority-control">
                    <span>{a('action.priority')}</span>
                    <PrioritySelect
                      a={a}
                      value={entry.effectivePriority}
                      inherited={inheritedPriority}
                      disabled={actionBusy !== null}
                      onChange={(value) => { void runPriority(value) }}
                    />
                  </label>
                )}
              </div>
              {actionNotice !== null && (
                <p className="atlas-action-notice" data-tone={actionNotice.tone} role="status">
                  {actionNotice.text}
                </p>
              )}
            </section>
          )}

          <dl className="atlas-detail-meta">
            <div><dt>{a('detail.status')}</dt><dd>{statusText(a, task.status)}</dd></div>
            <div><dt>{a('detail.priority')}</dt><dd>{priority}{inheritedPriority ? ` · ${a('action.inheritedPriority')}` : ''}</dd></div>
            <div><dt>{a('detail.plan')}</dt><dd>{entry.tree.title}</dd></div>
            <div><dt>{a('detail.parent')}</dt><dd>{parent?.task.title ?? a('detail.noParent')}</dd></div>
            <div><dt>{a('detail.created')}</dt><dd>{formatDateTime(task.createdAt, language)}</dd></div>
            <div><dt>{a('detail.updated')}</dt><dd>{formatDateTime(task.updatedAt, language)}</dd></div>
            <div>
              <dt>{a('detail.startedAt')}</dt>
              <dd>{schedule.startedAt === undefined ? a('detail.notStarted') : formatDateTime(schedule.startedAt, language)}</dd>
            </div>
            <div>
              <dt>{a('detail.completedAt')}</dt>
              <dd>{schedule.completedAt === undefined ? a('detail.notCompleted') : formatDateTime(schedule.completedAt, language)}</dd>
            </div>
            <div><dt>{a('detail.weight')}</dt><dd>{weight}</dd></div>
            <div><dt>{a('detail.mode')}</dt><dd>{mode}</dd></div>
          </dl>

          <section className="atlas-detail-section">
            <h3>{a('detail.description')}</h3>
            <p className={task.description ? undefined : 'atlas-muted'}>{task.description || a('detail.none')}</p>
          </section>

          {task.details && (
            <section className="atlas-detail-section">
              <h3>{a('detail.details')}</h3>
              <p className="atlas-detail-pre">{task.details}</p>
            </section>
          )}

          {task.note && (
            <section className="atlas-detail-section atlas-detail-note">
              <h3>{a('detail.note')}</h3>
              <p>{task.note}</p>
            </section>
          )}

          {onAnnotate !== undefined && (
            <section className="atlas-detail-section atlas-discussion">
              <div className="atlas-discussion-head">
                <h3>{a('action.discussTitle')}</h3>
                <span className="atlas-discussion-count">{taskAnnotations.length}</span>
              </div>
              {task.status === 'done' && (
                <p className="atlas-discussion-done-hint">{a('detail.discussionDoneHint')}</p>
              )}
              {taskAnnotations.length === 0 ? (
                <p className="atlas-discussion-empty">{a('detail.discussionEmpty')}</p>
              ) : (
                <div ref={discussionListRef} className="atlas-discussion-history">
                  <ol className="atlas-annotation-list">
                    {taskAnnotations.map((annotation, index) => {
                      const reply = annotation.reply
                      return (
                        <li
                          className="atlas-annotation"
                          data-resolved={reply ? 'true' : undefined}
                          key={annotation.id ?? `${annotation.createdAt ?? 'annotation'}-${index}`}
                        >
                          <div className="atlas-annotation-head">
                            <strong>{a(annotation.control === undefined ? 'detail.annotationUser' : 'detail.annotationControl')}</strong>
                            {annotation.createdAt !== undefined && (
                              <time dateTime={new Date(annotation.createdAt).toISOString()}>{formatDateTime(annotation.createdAt, language)}</time>
                            )}
                            {reply && <span className="atlas-annotation-state">{a('detail.annotationResolved')}</span>}
                          </div>
                          <p className="atlas-annotation-text" dir="auto">{annotation.text}</p>
                          {reply !== null && reply !== undefined && typeof reply.text === 'string' && reply.text.trim() !== '' && (
                            <div className="atlas-annotation-reply">
                              <div className="atlas-annotation-head">
                                <strong>{a('detail.annotationAgent')}</strong>
                                {reply.createdAt !== undefined && (
                                  <time dateTime={new Date(reply.createdAt).toISOString()}>{formatDateTime(reply.createdAt, language)}</time>
                                )}
                              </div>
                              <p className="atlas-annotation-text" dir="auto">{reply.text}</p>
                            </div>
                          )}
                        </li>
                      )
                    })}
                  </ol>
                </div>
              )}
              <label className="atlas-sr-only" htmlFor={discussionId}>{a('action.discussionLabel')}</label>
              <textarea
                ref={textareaRef}
                id={discussionId}
                className="atlas-discussion-input"
                rows={3}
                maxLength={4000}
                value={discussionText}
                disabled={actionBusy === 'discussion'}
                placeholder={a('action.discussionPlaceholder')}
                aria-label={a('action.discussionLabel')}
                onChange={(event) => { setDiscussionText(event.currentTarget.value) }}
              />
              <div className="atlas-discussion-foot">
                <small>{a('action.sendDiscussionHint')}</small>
                <button
                  type="button"
                  className="atlas-primary-button"
                  disabled={actionBusy !== null || discussionText.trim() === ''}
                  onClick={() => { void runDiscussion() }}
                >
                  <MessageIcon size={14} />
                  <span>{actionBusy === 'discussion' ? a('action.sending') : a('action.sendDiscussion')}</span>
                </button>
              </div>
              {discussionNotice !== null && (
                <p className="atlas-action-notice" data-tone={discussionNotice.tone} role="status">
                  {discussionNotice.text}
                </p>
              )}
            </section>
          )}

          <section className="atlas-detail-section">
            <h3>{a('detail.history')}</h3>
            {history.length === 0 ? (
              <p className="atlas-muted">{a('detail.historyEmpty')}</p>
            ) : (
              <ol className="atlas-history-list">
                {history.map((revision, revisionIndex) => {
                  const before = typeof revision.previousProgress === 'number'
                    ? `${Math.round(revision.previousProgress * 100)}%`
                    : '—'
                  const after = typeof revision.progress === 'number'
                    ? `${Math.round(revision.progress * 100)}%`
                    : '—'
                  return (
                    <li key={`${revision.at ?? 'history'}-${revisionIndex}`}>
                      <div className="atlas-history-head">
                        <time>{formatDateTime(revision.at, language)}</time>
                        <span className="atlas-status-badge" data-status={revision.status}>
                          <span className="atlas-status-dot" aria-hidden="true" />
                          {statusText(a, revision.status)}
                        </span>
                      </div>
                      <div className="atlas-history-progress">
                        <span>{a('detail.revisionProgress', { before, after })}</span>
                        {typeof revision.progress === 'number' && (
                          <ProgressBar
                            value={Math.round(revision.progress * 100)}
                            status={revision.status ?? task.status}
                            label={a('detail.progress')}
                          />
                        )}
                      </div>
                      {revision.title && revision.title !== task.title && <p><strong>{revision.title}</strong></p>}
                      {revision.note && <p>{revision.note}</p>}
                    </li>
                  )
                })}
              </ol>
            )}
          </section>
        </div>
      </section>
    </div>
  )
}

export function AtlasEmpty({
  kind,
  title,
  body,
  action,
}: {
  kind: 'no-session' | 'loading' | 'no-tree' | 'no-match'
  title: string
  body: string
  action?: ReactNode
}) {
  return (
    <section className="atlas-empty" data-kind={kind} role="status">
      <div className="atlas-empty-art" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div>
        <h2>{title}</h2>
        <p>{body}</p>
        {action}
      </div>
    </section>
  )
}
