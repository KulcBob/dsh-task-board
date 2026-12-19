/** Read-only view model over the built-in Timeline session projection. */

export type ViewStatus = 'active' | 'pending' | 'blocked' | 'paused' | 'done'
export type TaskStatus = ViewStatus | 'retired'
export type Priority = 'P0' | 'P1' | 'P2' | 'P3' | null

export interface TaskRevision {
  at?: number
  status?: string
  progress?: number
  previousProgress?: number | null
  note?: string
  description?: string
  details?: string
  title?: string
}

export interface Task {
  id: string
  parent: string | null
  title: string
  description?: string
  details?: string
  note?: string
  status: TaskStatus | string
  done?: [number, number] | number[]
  timeShare?: number
  mode?: 'serial' | 'parallel'
  priority?: Priority | string
  createdAt?: number
  updatedAt?: number
  history?: TaskRevision[]
}

export interface Tree {
  id: string
  title: string
  description?: string
  tasks: Task[]
  createdAt?: number
  lastTaskUpdate?: number
}

export interface TimelineView {
  trees: Tree[]
  reports?: unknown[]
  annotations?: unknown[]
  activeTreeId?: string | null
  error?: string | null
}

export const VIEW_STATUSES: readonly ViewStatus[] = ['active', 'pending', 'blocked', 'paused', 'done']

export function isViewStatus(value: unknown): value is ViewStatus {
  return typeof value === 'string' && (VIEW_STATUSES as readonly string[]).includes(value)
}

export function isTaskStatus(value: unknown): value is TaskStatus {
  return value === 'retired' || isViewStatus(value)
}

export function readTimeline(value: unknown): TimelineView | undefined {
  if (value === null || typeof value !== 'object') return undefined
  const candidate = value as { trees?: unknown }
  if (!Array.isArray(candidate.trees)) return undefined
  return value as TimelineView
}

export interface TaskEntry {
  key: string
  tree: Tree
  task: Task
  order: number
  depth: number
  parentKey: string | null
  childKeys: string[]
  ancestorKeys: string[]
  descendantKeys: string[]
  rootKey: string
  /** Built-in Timeline semantics: an explicit child value overrides an inherited parent value. */
  effectivePriority: Priority
}

export interface TaskIndex {
  entries: TaskEntry[]
  roots: TaskEntry[]
  byKey: Map<string, TaskEntry>
  counts: Record<ViewStatus, number>
  total: number
  planCount: number
}

export function taskKey(treeId: string, taskId: string): string {
  return `${treeId}:${taskId}`
}

/** Build a stable, parent-before-child index while ignoring retired work. */
export function buildIndex(trees: readonly Tree[]): TaskIndex {
  const entries: TaskEntry[] = []
  const byKey = new Map<string, TaskEntry>()
  const byTree = new Map<string, Map<string, TaskEntry>>()
  const counts: Record<ViewStatus, number> = { active: 0, pending: 0, blocked: 0, paused: 0, done: 0 }

  for (const tree of trees) {
    const local = new Map<string, TaskEntry>()
    for (const task of tree.tasks ?? []) {
      if (task.status === 'retired' || !isViewStatus(task.status)) continue
      const key = taskKey(tree.id, task.id)
      const entry: TaskEntry = {
        key,
        tree,
        task,
        order: 0,
        depth: 0,
        parentKey: null,
        childKeys: [],
        ancestorKeys: [],
        descendantKeys: [],
        rootKey: key,
        effectivePriority: null,
      }
      entries.push(entry)
      byKey.set(key, entry)
      local.set(task.id, entry)
      byTree.set(tree.id, local)
      counts[task.status] += 1
    }
  }

  // Resolve parent links only after every task exists, so a missing parent cannot hide a child.
  for (const entry of entries) {
    const parentId = entry.task.parent
    const parent = parentId === null || parentId === undefined
      ? undefined
      : byTree.get(entry.tree.id)?.get(parentId)
    if (parent !== undefined && parent !== entry) {
      entry.parentKey = parent.key
      parent.childKeys.push(entry.key)
    }
  }

  const roots = entries.filter(entry => entry.parentKey === null)
  const visited = new Set<string>()
  const ordered: TaskEntry[] = []
  let serial = 0

  const visit = (entry: TaskEntry, depth: number, ancestors: string[], rootKey: string): void => {
    if (visited.has(entry.key)) return
    visited.add(entry.key)
    entry.depth = depth
    entry.ancestorKeys = ancestors
    entry.rootKey = rootKey
    const explicit = normalizePriority(entry.task.priority)
    const parent = entry.parentKey === null ? undefined : byKey.get(entry.parentKey)
    entry.effectivePriority = explicit ?? parent?.effectivePriority ?? null
    entry.order = serial++
    ordered.push(entry)
    const descendants: string[] = []
    for (const childKey of entry.childKeys) {
      const child = byKey.get(childKey)
      if (child === undefined) continue
      visit(child, depth + 1, [...ancestors, entry.key], rootKey)
      descendants.push(childKey, ...child.descendantKeys)
    }
    entry.descendantKeys = descendants
  }

  for (const root of roots) visit(root, 0, [], root.key)
  // Malformed cycles have no parentless root; still make them visible and finite.
  for (const entry of entries) {
    if (!visited.has(entry.key)) {
      entry.parentKey = null
      roots.push(entry)
      visit(entry, 0, [], entry.key)
    }
  }

  ordered.sort((left, right) => left.order - right.order)
  return { entries: ordered, roots, byKey, counts, total: entries.length, planCount: trees.length }
}

export function taskProgress(task: Task): number {
  if (task.status === 'done') return 1
  const [done, total] = task.done ?? [0, 0]
  if (typeof total === 'number' && total > 0 && typeof done === 'number') {
    return Math.max(0, Math.min(1, done / total))
  }
  return 0
}

export interface TaskSchedule {
  startedAt?: number
  completedAt?: number
  endsAt?: number
  completed: boolean
}

function validTime(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

/**
 * Derive a task's working interval from the timestamps Timeline already records.
 * A pending task that never entered a working state has no start. Completion is
 * the last recorded transition to done (or updatedAt for legacy done records).
 */
export function taskSchedule(task: Task): TaskSchedule {
  const history = [...(task.history ?? [])]
    .filter(revision => validTime(revision.at))
    .sort((left, right) => (left.at ?? 0) - (right.at ?? 0))
  const firstWork = history.find(revision =>
    (isViewStatus(revision.status) && revision.status !== 'pending')
    || (typeof revision.progress === 'number' && revision.progress > 0))
  let startedAt: number | undefined = firstWork?.at
  if (
    startedAt === undefined
    && task.status !== 'pending'
    && task.status !== 'retired'
  ) {
    startedAt = validTime(task.createdAt) ? task.createdAt : validTime(task.updatedAt) ? task.updatedAt : undefined
  }

  let completedAt: number | undefined
  if (task.status === 'done') {
    const doneTimes = history
      .filter(revision => revision.status === 'done' && validTime(revision.at))
      .map(revision => revision.at as number)
    completedAt = doneTimes.length > 0
      ? Math.max(...doneTimes)
      : validTime(task.updatedAt) ? task.updatedAt : validTime(task.createdAt) ? task.createdAt : undefined
  }

  if (startedAt === undefined && completedAt !== undefined) startedAt = completedAt
  const times = taskEventTimes(task)
  const latest = times.length > 0 ? times[times.length - 1] : undefined
  const endsAt = startedAt === undefined
    ? undefined
    : completedAt !== undefined
      ? Math.max(completedAt, startedAt)
      : Math.max(startedAt, latest ?? startedAt)
  return { startedAt, completedAt, endsAt, completed: completedAt !== undefined }
}

export function progressPercent(task: Task): number {
  return Math.round(taskProgress(task) * 100)
}

export function priorityRank(priority: Priority | string | undefined): number {
  if (priority === 'P0') return 0
  if (priority === 'P1') return 1
  if (priority === 'P2') return 2
  if (priority === 'P3') return 3
  return 4
}

export function normalizePriority(value: unknown): Priority {
  return value === 'P0' || value === 'P1' || value === 'P2' || value === 'P3' ? value : null
}

export const CONTROL_WAIT_MS = 2 * 60 * 1000

export interface ControlAnnotationLike {
  id?: string
  createdAt?: number
  text?: string
  reply?: { text?: string; createdAt?: number } | null
  control?: { action?: string; outcome?: unknown } | null
  target?: { kind?: string; tree?: string; task?: string }
}

export interface PendingControl {
  action: 'pause' | 'resume'
  createdAt: number
}

/**
 * Match the built-in Timeline's wait window for an unconfirmed user control.
 * Tree requests overlap every task; task requests overlap the task and its branch.
 */
export function pendingControlFor(
  entry: TaskEntry,
  index: TaskIndex,
  annotations: readonly ControlAnnotationLike[],
  now: number,
): PendingControl | undefined {
  for (let position = annotations.length - 1; position >= 0; position--) {
    const annotation = annotations[position]
    const control = annotation?.control
    if (control === null || control === undefined || control.outcome !== null) continue
    if (typeof annotation.createdAt !== 'number' || now - annotation.createdAt >= CONTROL_WAIT_MS) continue
    const action = control.action
    if (action !== 'pause' && action !== 'resume') continue
    const target = annotation.target
    if (target === undefined || target.kind === 'report' || target.tree !== entry.tree.id) continue
    if (target.kind === 'tree') return { action, createdAt: annotation.createdAt }
    if (target.kind === 'task' && typeof target.task === 'string') {
      const other = index.byKey.get(taskKey(entry.tree.id, target.task))
      if (other === undefined) continue
      if (
        other.key === entry.key
        || other.ancestorKeys.includes(entry.key)
        || entry.ancestorKeys.includes(other.key)
      ) return { action, createdAt: annotation.createdAt }
    }
  }
  return undefined
}

export function laneEntries(entry: TaskEntry, index: TaskIndex, includeDescendants: boolean): TaskEntry[] {
  if (!includeDescendants) return [entry]
  const result = [entry]
  for (const key of entry.descendantKeys) {
    const child = index.byKey.get(key)
    if (child !== undefined) result.push(child)
  }
  return result
}

export interface MonthInfo {
  key: string
  year: number
  month: number
  quarter: number
  start: number
  end: number
  days: number
  label: string
  shortLabel: string
}

export function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1, 0, 0, 0, 0)
}

export function startOfQuarter(date: Date): Date {
  return new Date(date.getFullYear(), Math.floor(date.getMonth() / 3) * 3, 1, 0, 0, 0, 0)
}

export function addMonths(date: Date, amount: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + amount, 1, 0, 0, 0, 0)
}

export function daysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate()
}

export function makeMonths(start: Date, count: number, language: string): MonthInfo[] {
  const tag = language.toLowerCase().startsWith('zh') ? 'zh-CN' : 'en-US'
  return Array.from({ length: count }, (_, index) => {
    const base = addMonths(start, index)
    const year = base.getFullYear()
    const month = base.getMonth()
    const days = daysInMonth(year, month)
    return {
      key: `${year}-${String(month + 1).padStart(2, '0')}`,
      year,
      month,
      quarter: Math.floor(month / 3) + 1,
      start: base.getTime(),
      end: new Date(year, month + 1, 1).getTime(),
      days,
      label: new Intl.DateTimeFormat(tag, { month: 'long' }).format(base),
      shortLabel: new Intl.DateTimeFormat(tag, { month: 'short' }).format(base),
    }
  })
}

/** The actual Timeline timestamps for one task, sorted and deduplicated. */
export function taskEventTimes(task: Task): number[] {
  const values = new Set<number>()
  if (typeof task.createdAt === 'number' && Number.isFinite(task.createdAt)) values.add(task.createdAt)
  if (typeof task.updatedAt === 'number' && Number.isFinite(task.updatedAt)) values.add(task.updatedAt)
  for (const revision of task.history ?? []) {
    if (typeof revision.at === 'number' && Number.isFinite(revision.at)) values.add(revision.at)
  }
  return [...values].sort((a, b) => a - b)
}

function statusAtTime(task: Task, time: number): ViewStatus {
  const history = [...(task.history ?? [])]
    .filter(revision => typeof revision.at === 'number' && Number.isFinite(revision.at))
    .sort((left, right) => (left.at ?? 0) - (right.at ?? 0))
  let status: ViewStatus = isViewStatus(history[0]?.status) ? history[0].status : (isViewStatus(task.status) ? task.status : 'pending')
  for (const revision of history) {
    if ((revision.at ?? Infinity) <= time && isViewStatus(revision.status)) status = revision.status
  }
  if (isViewStatus(task.status) && (task.updatedAt ?? -Infinity) <= time) status = task.status
  return status
}

/**
 * Status counts for the task itself during each displayed month.
 * A task is present in a month only when it has a real Timeline timestamp there.
 */
export function monthlySelfActivity(task: Task, months: readonly MonthInfo[]): Array<Partial<Record<ViewStatus, number>>> {
  const times = taskEventTimes(task)
  return months.map((month) => {
    const inside = times.filter(time => time >= month.start && time < month.end)
    if (inside.length === 0) return {}
    return { [statusAtTime(task, inside[inside.length - 1])]: 1 }
  })
}

export function combineActivity(
  keys: readonly string[],
  index: TaskIndex,
  months: readonly MonthInfo[],
): Array<Partial<Record<ViewStatus, number>>> {
  const totals: Array<Partial<Record<ViewStatus, number>>> = months.map(() => ({}))
  for (const key of keys) {
    const entry = index.byKey.get(key)
    if (entry === undefined) continue
    const perMonth = monthlySelfActivity(entry.task, months)
    for (let index = 0; index < perMonth.length; index++) {
      for (const [status, count] of Object.entries(perMonth[index])) {
        if (!isViewStatus(status) || count === undefined) continue
        totals[index][status] = (totals[index][status] ?? 0) + (count as number)
      }
    }
  }
  return totals
}

export function taskHaystack(entry: TaskEntry): string {
  return [
    entry.task.title,
    entry.task.description,
    entry.task.note,
    entry.task.details,
    entry.tree.title,
  ].filter(Boolean).join(' ').toLocaleLowerCase()
}

export function formatDateTime(timestamp: number | undefined, language: string): string {
  if (typeof timestamp !== 'number' || !Number.isFinite(timestamp)) return '—'
  const tag = language.toLowerCase().startsWith('zh') ? 'zh-CN' : 'en-US'
  return new Intl.DateTimeFormat(tag, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(timestamp))
}

export function formatFullDate(timestamp: number | undefined, language: string): string {
  if (typeof timestamp !== 'number' || !Number.isFinite(timestamp)) return '—'
  const tag = language.toLowerCase().startsWith('zh') ? 'zh-CN' : 'en-US'
  return new Intl.DateTimeFormat(tag, { year: 'numeric', month: 'short', day: 'numeric' }).format(new Date(timestamp))
}

export function formatCompactDateTime(timestamp: number, language: string): string {
  const tag = language.toLowerCase().startsWith('zh') ? 'zh-CN' : 'en-US'
  return new Intl.DateTimeFormat(tag, {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date(timestamp))
}
