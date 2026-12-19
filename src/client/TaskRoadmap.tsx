/** Reference-image 2 reinterpretation: task groups on the vertical axis, months on the horizontal axis. */
import { useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import styles from './styles.css'
import { makeAtlasText, prefersChinese } from './i18n'
import {
  VIEW_STATUSES,
  buildIndex,
  formatCompactDateTime,
  formatDateTime,
  isViewStatus,
  laneEntries,
  makeMonths,
  monthlySelfActivity,
  pendingControlFor,
  startOfQuarter,
  taskHaystack,
  taskEventTimes,
  taskProgress,
  taskSchedule,
  type MonthInfo,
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
  StatusFilterPanel,
  useAtlasData,
  useNow,
  type AtlasPageProps,
  type TaskActionRequest,
} from './shared'
import {
  ChevronIcon,
  CollapseAllIcon,
  DoubleLeftIcon,
  DoubleRightIcon,
  ExpandAllIcon,
} from './icons'

type FilterState = Record<ViewStatus, boolean>
type RoadmapRange = 0 | 1 | 3 | 6 | 12
type RoadmapMode = 'groups' | 'tasks'

const ALL_FILTERS: FilterState = {
  active: true,
  pending: true,
  blocked: true,
  paused: true,
  done: true,
}

interface RoadmapRow {
  entry: TaskEntry
  depth: number
}

interface QuarterBand {
  key: string
  label: string
  startIndex: number
  count: number
}

interface RoadmapColumn extends MonthInfo {
  bandKey: string
  bandLabel: string
  fullLabel: string
}

const MINUTE_WINDOW = 15
const HOUR_WINDOW = 12
const TICK_DAY_MS = 24 * 60 * 60 * 1000
const TICK_HOUR_MS = 60 * 60 * 1000
const ZOOM_MIN_MS = MINUTE_WINDOW * 60 * 1000
const ZOOM_MAX_MS = 366 * TICK_DAY_MS
const NICE_TICKS = [
  60_000, 2 * 60_000, 5 * 60_000, 10 * 60_000, 15 * 60_000, 30 * 60_000,
  TICK_HOUR_MS, 2 * TICK_HOUR_MS, 3 * TICK_HOUR_MS, 6 * TICK_HOUR_MS, 12 * TICK_HOUR_MS,
  TICK_DAY_MS, 2 * TICK_DAY_MS, 3 * TICK_DAY_MS, 7 * TICK_DAY_MS, 14 * TICK_DAY_MS,
  30 * TICK_DAY_MS, 90 * TICK_DAY_MS, 180 * TICK_DAY_MS, 365 * TICK_DAY_MS,
]

function hasAnyFilterOff(filters: FilterState): boolean {
  return VIEW_STATUSES.some(status => !filters[status])
}

function monthColumns(start: Date, count: number, chinese: boolean): RoadmapColumn[] {
  return makeMonths(start, count, chinese ? 'zh' : 'en').map((month) => ({
    ...month,
    bandKey: `${month.year}-Q${month.quarter}`,
    bandLabel: chinese ? `${month.year} 年 Q${month.quarter}` : `Q${month.quarter} ${month.year}`,
    fullLabel: `${month.year}-${String(month.month + 1).padStart(2, '0')}`,
  }))
}

/**
 * The finest scale is one minute per column. The 15-minute window is anchored
 * to the latest recorded task activity, not to an arbitrary clock boundary.
 */
function minuteColumns(latestActivity: number, offset: number, chinese: boolean): RoadmapColumn[] {
  const windowMs = MINUTE_WINDOW * 60_000
  const anchorMinute = Math.floor(latestActivity / 60_000) * 60_000
  const startMs = anchorMinute - Math.floor(MINUTE_WINDOW / 2) * 60_000 + offset * windowMs
  return Array.from({ length: MINUTE_WINDOW }, (_, index) => {
    const start = startMs + index * 60_000
    const date = new Date(start)
    const year = date.getFullYear()
    const month = date.getMonth()
    const day = date.getDate()
    const hour = date.getHours()
    const minute = date.getMinutes()
    const hh = String(hour).padStart(2, '0')
    const mm = String(minute).padStart(2, '0')
    return {
      key: `${year}-${month + 1}-${day}-${hh}-${mm}`,
      year,
      month,
      quarter: Math.floor(month / 3) + 1,
      start,
      end: start + 60_000,
      days: 1,
      label: `:${mm}`,
      shortLabel: `:${mm}`,
      bandKey: `${year}-${month + 1}-${day}-${hh}`,
      bandLabel: chinese
        ? `${month + 1}月${day}日 ${hh}时`
        : `${new Intl.DateTimeFormat('en-US', { month: 'short' }).format(date)} ${day}, ${hh}:00`,
      fullLabel: `${hh}:${mm}`,
    }
  })
}

/** Twelve one-hour columns centred near the latest recorded activity. */
function hourColumns(latestActivity: number, offset: number, chinese: boolean): RoadmapColumn[] {
  const anchorHour = Math.floor(latestActivity / TICK_HOUR_MS) * TICK_HOUR_MS
  const startMs = anchorHour - Math.floor(HOUR_WINDOW / 2) * TICK_HOUR_MS + offset * HOUR_WINDOW * TICK_HOUR_MS
  const tag = chinese ? 'zh-CN' : 'en-US'
  return Array.from({ length: HOUR_WINDOW }, (_, index) => {
    const start = startMs + index * TICK_HOUR_MS
    const date = new Date(start)
    const year = date.getFullYear()
    const month = date.getMonth()
    const day = date.getDate()
    const hour = String(date.getHours()).padStart(2, '0')
    return {
      key: `${year}-${month + 1}-${day}-${hour}-hour`,
      year,
      month,
      quarter: Math.floor(month / 3) + 1,
      start,
      end: start + TICK_HOUR_MS,
      days: 1,
      label: `${hour}:00`,
      shortLabel: `${hour}:00`,
      bandKey: `${year}-${month + 1}-${day}`,
      bandLabel: chinese
        ? `${year}年${month + 1}月${day}日`
        : new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(date),
      fullLabel: formatCompactDateTime(start, tag),
    }
  })
}

function niceTickMs(spanMs: number): number {
  const target = spanMs / 12
  let chosen = NICE_TICKS[0]
  let distance = Number.POSITIVE_INFINITY
  for (const tick of NICE_TICKS) {
    const current = Math.abs(Math.log(tick / target))
    if (current < distance) {
      chosen = tick
      distance = current
    }
  }
  return chosen
}

function pad2(value: number): string {
  return String(value).padStart(2, '0')
}

/**
 * Adaptive tick columns for the continuous zoom range. The tick unit moves
 * through minutes → hours → days → months-equivalent spans without fixed
 * preset boundaries; the window itself stays at whatever span the zoom has.
 */
function autoColumns(startMs: number, spanMs: number, chinese: boolean): RoadmapColumn[] {
  const tick = niceTickMs(spanMs)
  // Day-sized ticks align to local midnight; sub-day ticks are offset-invariant.
  const localOffset = tick >= TICK_DAY_MS ? -new Date(startMs).getTimezoneOffset() * 60_000 : 0
  const aligned = Math.floor((startMs - localOffset) / tick) * tick + localOffset
  const count = Math.min(48, Math.max(1, Math.ceil((startMs + spanMs - aligned) / tick)))
  const tag = chinese ? 'zh-CN' : 'en-US'
  return Array.from({ length: count }, (_, index) => {
    const start = aligned + index * tick
    const date = new Date(start)
    const year = date.getFullYear()
    const month = date.getMonth()
    const day = date.getDate()
    const hour = date.getHours()
    const quarter = Math.floor(month / 3) + 1
    let label: string
    let bandKey: string
    let bandLabel: string
    if (tick < TICK_HOUR_MS) {
      label = `${pad2(hour)}:${pad2(date.getMinutes())}`
      bandKey = `${year}-${month + 1}-${day}-${hour}`
      bandLabel = chinese
        ? `${month + 1}月${day}日 ${pad2(hour)}时`
        : `${new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(date)}, ${pad2(hour)}:00`
    } else if (tick < TICK_DAY_MS) {
      label = `${pad2(hour)}:00`
      bandKey = `${year}-${month + 1}-${day}`
      bandLabel = chinese
        ? `${year}年${month + 1}月${day}日`
        : new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(date)
    } else if (tick < 25 * TICK_DAY_MS) {
      label = `${month + 1}/${day}`
      bandKey = `${year}-${month + 1}`
      bandLabel = chinese
        ? `${year}年${month + 1}月`
        : new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' }).format(date)
    } else {
      label = `${month + 1}/${day}`
      bandKey = `${year}-Q${quarter}`
      bandLabel = chinese ? `${year} 年 Q${quarter}` : `Q${quarter} ${year}`
    }
    return {
      key: `auto-${start}`,
      year,
      month,
      quarter,
      start,
      end: start + tick,
      days: Math.max(1, Math.round(tick / TICK_DAY_MS)),
      label,
      shortLabel: label,
      bandKey,
      bandLabel,
      fullLabel: formatCompactDateTime(start, tag),
    }
  })
}

function formatTickSpan(tickMs: number, chinese: boolean): string {
  if (tickMs < TICK_HOUR_MS) return chinese ? `${Math.round(tickMs / 60_000)} 分钟` : `${Math.round(tickMs / 60_000)} min`
  if (tickMs < TICK_DAY_MS) return chinese ? `${Math.round(tickMs / TICK_HOUR_MS)} 小时` : `${Math.round(tickMs / TICK_HOUR_MS)} h`
  return chinese ? `${Math.round(tickMs / TICK_DAY_MS)} 天` : `${Math.round(tickMs / TICK_DAY_MS)} d`
}

function buildBands(columns: readonly RoadmapColumn[]): QuarterBand[] {
  const bands: QuarterBand[] = []
  for (let index = 0; index < columns.length;) {
    const first = columns[index]
    let count = 1
    while (
      index + count < columns.length
      && columns[index + count].bandKey === first.bandKey
    ) count += 1
    bands.push({
      key: first.bandKey,
      label: first.bandLabel,
      startIndex: index,
      count,
    })
    index += count
  }
  return bands
}

function visibleEntries(
  index: TaskIndex,
  query: string,
  filters: FilterState,
): Set<string> {
  const needle = query.trim().toLocaleLowerCase()
  const result = new Set<string>()
  for (const entry of index.entries) {
    if (!isViewStatus(entry.task.status) || !filters[entry.task.status]) continue
    if (needle !== '') {
      let matches = taskHaystack(entry).includes(needle)
      if (!matches) {
        matches = entry.ancestorKeys.some((key) => {
          const ancestor = index.byKey.get(key)
          return ancestor !== undefined && taskHaystack(ancestor).includes(needle)
        })
      }
      if (!matches) continue
    }
    result.add(entry.key)
  }
  return result
}

function makeRoadmapRows(
  index: TaskIndex,
  visible: ReadonlySet<string>,
  mode: RoadmapMode,
  expanded: ReadonlySet<string>,
  forceExpand: boolean,
): RoadmapRow[] {
  if (mode === 'tasks') {
    return index.entries
      .filter(entry => visible.has(entry.key))
      .map(entry => ({ entry, depth: 0 }))
  }

  const renderable = new Set<string>()
  for (const key of visible) {
    renderable.add(key)
    for (const ancestorKey of index.byKey.get(key)?.ancestorKeys ?? []) renderable.add(ancestorKey)
  }

  const rows: RoadmapRow[] = []
  const walk = (entry: TaskEntry, depth: number): void => {
    if (!renderable.has(entry.key)) return
    rows.push({ entry, depth })
    if (entry.childKeys.length === 0) return
    if (!forceExpand && !expanded.has(entry.key)) return
    for (const childKey of entry.childKeys) {
      const child = index.byKey.get(childKey)
      if (child !== undefined) walk(child, depth + 1)
    }
  }
  for (const root of index.roots) walk(root, 0)
  return rows
}

function columnFraction(now: number, column: MonthInfo): number {
  return Math.max(0, Math.min(1, (now - column.start) / (column.end - column.start)))
}

/** Full-width roadmap built from Timeline task records; it is a read-only presentation. */
export function TaskRoadmapPage(props: AtlasPageProps): ReactNode {
  const data = useAtlasData(props)
  const a = makeAtlasText(data.language)
  const chinese = prefersChinese(data.language)
  const [today, setToday] = useState(() => new Date())
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState<FilterState>(ALL_FILTERS)
  const [filterOpen, setFilterOpen] = useState(false)
  const [mode, setMode] = useState<RoadmapMode>('groups')
  const [range, setRange] = useState<RoadmapRange>(6)
  const [quarterOffset, setQuarterOffset] = useState(0)
  const [minuteOffset, setMinuteOffset] = useState(0)
  const [hourOffset, setHourOffset] = useState(0)
  const [customZoom, setCustomZoom] = useState<{ start: number; spanMs: number } | null>(null)
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(new Set())
  const [detailKey, setDetailKey] = useState<string | null>(null)
  const [detailFocus, setDetailFocus] = useState<'discussion' | null>(null)
  const [projectId, setProjectId] = useState('all')
  const [workspaceFilter, setWorkspaceFilter] = useState('__auto')
  const [panning, setPanning] = useState(false)
  const [dragDx, setDragDx] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)
  const panRef = useRef<{ id: number; x: number; dx: number; start: number; span: number; area: number } | null>(null)

  useEffect(() => {
    const timer = window.setInterval(() => { setToday(new Date()) }, 15000)
    return () => { window.clearInterval(timer) }
  }, [])

  useEffect(() => {
    setQuery('')
    setFilters(ALL_FILTERS)
    setFilterOpen(false)
    setMode('groups')
    setQuarterOffset(0)
    setMinuteOffset(0)
    setHourOffset(0)
    setCustomZoom(null)
    setExpanded(new Set())
    setDetailKey(null)
    setDetailFocus(null)
    setProjectId('all')
  }, [data.sessionId])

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
  useEffect(() => {
    setDetailKey(null)
    setDetailFocus(null)
  }, [activeProjectId])

  const visible = useMemo(
    () => visibleEntries(scopedIndex, query, filters),
    [scopedIndex, query, filters],
  )
  const hasQuery = query.trim() !== ''
  const filterActive = hasAnyFilterOff(filters)
  const forceExpand = hasQuery || filterActive
  const rows = useMemo(
    () => makeRoadmapRows(scopedIndex, visible, mode, expanded, forceExpand),
    [scopedIndex, visible, mode, expanded, forceExpand],
  )

  const currentQuarter = startOfQuarter(today)
  const start = useMemo(() => {
    const quarterStart = new Date(
      currentQuarter.getFullYear(),
      currentQuarter.getMonth() + quarterOffset * 3,
      1,
      0,
      0,
      0,
      0,
    )
    if (range === 12) return new Date(quarterStart.getFullYear(), 0, 1, 0, 0, 0, 0)
    return quarterStart
  }, [currentQuarter, quarterOffset, range])
  const latestActivity = useMemo(() => {
    let latest = 0
    for (const entry of scopedIndex.entries) {
      for (const time of taskEventTimes(entry.task)) {
        if (time > latest) latest = time
      }
    }
    return latest > 0 ? latest : today.getTime()
  }, [scopedIndex, today])
  const columns = useMemo(
    () => customZoom !== null
      ? autoColumns(customZoom.start, customZoom.spanMs, chinese)
      : range === 0
        ? minuteColumns(latestActivity, minuteOffset, chinese)
        : range === 1
          ? hourColumns(latestActivity, hourOffset, chinese)
          : monthColumns(start, range, chinese),
    [customZoom, range, latestActivity, minuteOffset, hourOffset, chinese, start],
  )
  const bands = useMemo(() => buildBands(columns), [columns])
  const todayColumnIndex = columns.findIndex(column => today.getTime() >= column.start && today.getTime() < column.end)
  const todayFraction = todayColumnIndex === -1 ? undefined : columnFraction(today.getTime(), columns[todayColumnIndex])
  const currentColumnKey = todayColumnIndex === -1 ? undefined : columns[todayColumnIndex].key

  const selfActivity = useMemo(() => {
    const map = new Map<string, Array<Partial<Record<ViewStatus, number>>>>()
    for (const entry of scopedIndex.entries) {
      map.set(entry.key, monthlySelfActivity(entry.task, columns))
    }
    return map
  }, [scopedIndex, columns])

  const rowActivity = useMemo(() => {
    const map = new Map<string, Array<Partial<Record<ViewStatus, number>>>>()
    for (const row of rows) {
      const includeDescendants = mode === 'groups' && row.entry.childKeys.length > 0
      const laneKeys = laneEntries(row.entry, scopedIndex, includeDescendants)
        .map(entry => entry.key)
        .filter(key => visible.has(key))
      const totals: Array<Partial<Record<ViewStatus, number>>> = columns.map(() => ({}))
      for (const key of laneKeys) {
        const source = selfActivity.get(key)
        if (source === undefined) continue
        for (let index = 0; index < source.length; index++) {
          for (const [status, count] of Object.entries(source[index])) {
            if (!isViewStatus(status) || count === undefined) continue
            totals[index][status] = (totals[index][status] ?? 0) + (count as number)
          }
        }
      }
      map.set(row.entry.key, totals)
    }
    return map
  }, [rows, mode, scopedIndex, visible, selfActivity, columns])

  const rowRanges = useMemo(() => {
    const map = new Map<string, {
      start: number
      end: number
      completed: boolean
      status: ViewStatus
      aggregate: boolean
    }>()
    for (const row of rows) {
      const includeDescendants = mode === 'groups' && row.entry.childKeys.length > 0
      const lane = laneEntries(row.entry, scopedIndex, includeDescendants)
        .filter(entry => visible.has(entry.key))
      const started = lane
        .map(entry => ({ entry, schedule: taskSchedule(entry.task) }))
        .filter(item => item.schedule.startedAt !== undefined && item.schedule.endsAt !== undefined)
      if (started.length === 0) continue
      const start = Math.min(...started.map(item => item.schedule.startedAt as number))
      const end = Math.max(...started.map(item => item.schedule.endsAt as number))
      const completed = started.every(item => item.schedule.completed)
      const statuses = lane.map(entry => entry.task.status).filter(isViewStatus)
      const ownStatus = started.length === 1 && isViewStatus(started[0].entry.task.status)
        ? started[0].entry.task.status
        : undefined
      const status: ViewStatus = ownStatus ?? (completed
        ? 'done'
        : statuses.includes('active')
          ? 'active'
          : statuses.includes('blocked')
            ? 'blocked'
            : statuses.includes('paused')
              ? 'paused'
              : 'pending')
      map.set(row.entry.key, { start, end, completed, status, aggregate: lane.length > 1 })
    }
    return map
  }, [rows, mode, scopedIndex, visible])

  const activeFilterCount = VIEW_STATUSES.filter(status => !filters[status]).length
  const now = useNow(10000)
  const annotations = useMemo(
    () => Array.isArray(data.view?.annotations) ? data.view.annotations as ControlAnnotationLike[] : [],
    [data.view?.annotations],
  )
  const detailEntry = detailKey === null ? undefined : scopedIndex.byKey.get(detailKey)
  const pendingDetail = useMemo(
    () => detailEntry === undefined ? null : pendingControlFor(detailEntry, scopedIndex, annotations, now) ?? null,
    [detailEntry, scopedIndex, annotations, now],
  )
  const hasFilteredOutEverything = scopedIndex.total > 0 && visible.size === 0
  const quarterStep = range === 12 ? 4 : 1
  const monthView = customZoom === null && (range === 3 || range === 6 || range === 12)
  const minuteMode = customZoom === null && range === 0
  const hourMode = customZoom === null && range === 1
  const followLatest = customZoom !== null || minuteMode || hourMode
  const tickMs = columns.length > 1
    ? Math.max(1, columns[1].start - columns[0].start)
    : Math.max(1, (columns[0]?.end ?? 0) - (columns[0]?.start ?? 0))
  const unit = monthView ? 'month' : tickMs < TICK_HOUR_MS ? 'minute' : tickMs < TICK_DAY_MS ? 'hour' : 'month'
  const viewStart = columns[0]?.start ?? today.getTime()
  const viewEnd = columns[columns.length - 1]?.end ?? today.getTime()
  const viewSpan = Math.max(1, viewEnd - viewStart)
  const viewCenter = viewStart + viewSpan / 2
  const zoomSliderValue = 1000 - Math.max(0, Math.min(1000, Math.round(
    1000 * Math.log(viewSpan / ZOOM_MIN_MS) / Math.log(ZOOM_MAX_MS / ZOOM_MIN_MS),
  )))
  const minuteHint = a('roadmap.period.minuteHint')
  const hourHint = a('roadmap.period.hourHint')

  const toggleExpanded = (key: string): void => {
    setExpanded((previous) => {
      const next = new Set(previous)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }
  const expandAll = (): void => {
    setExpanded(new Set(scopedIndex.entries.filter(entry => entry.childKeys.length > 0).map(entry => entry.key)))
  }
  const collapseAll = (): void => { setExpanded(new Set()) }
  const clearAll = (): void => {
    setQuery('')
    setFilters(ALL_FILTERS)
    setFilterOpen(false)
  }
  const resetQuarter = (): void => {
    setCustomZoom(null)
    setQuarterOffset(0)
    setMinuteOffset(0)
    setHourOffset(0)
  }
  const goPrevious = (): void => {
    if (customZoom !== null) {
      setCustomZoom(value => value === null ? null : { ...value, start: value.start - value.spanMs })
    } else if (minuteMode) {
      setMinuteOffset(value => value - 1)
    } else if (hourMode) {
      setHourOffset(value => value - 1)
    } else {
      setQuarterOffset(value => value - quarterStep)
    }
  }
  const goNext = (): void => {
    if (customZoom !== null) {
      setCustomZoom(value => value === null ? null : { ...value, start: value.start + value.spanMs })
    } else if (minuteMode) {
      setMinuteOffset(value => value + 1)
    } else if (hourMode) {
      setHourOffset(value => value + 1)
    } else {
      setQuarterOffset(value => value + quarterStep)
    }
  }
  const selectRange = (value: RoadmapRange): void => {
    setCustomZoom(null)
    setRange(value)
    if (value === 0) setMinuteOffset(0)
    if (value === 1) setHourOffset(0)
  }
  const setZoomSpan = (spanMs: number, center = viewCenter): void => {
    const next = Math.max(ZOOM_MIN_MS, Math.min(ZOOM_MAX_MS, spanMs))
    setCustomZoom({ start: center - next / 2, spanMs: next })
  }
  const zoomToSlider = (value: number): void => {
    setZoomSpan(ZOOM_MIN_MS * Math.pow(ZOOM_MAX_MS / ZOOM_MIN_MS, (1000 - value) / 1000))
  }
  const zoomBy = (factor: number): void => { setZoomSpan(viewSpan * factor) }
  const beginPan = (event: any): void => {
    const target = event.target as Element | null
    if (event.button !== 0 || target?.closest('button, a, input, select, textarea') !== null) return
    const scroller = scrollRef.current
    if (scroller === null) return
    const corner = scroller.querySelector('.atlas-grid-corner') as HTMLElement | null
    const cornerWidth = corner?.getBoundingClientRect().width ?? 340
    panRef.current = {
      id: event.pointerId,
      x: event.clientX,
      dx: 0,
      start: viewStart,
      span: viewSpan,
      area: Math.max(120, scroller.getBoundingClientRect().width - cornerWidth),
    }
    setDragDx(0)
    try { scroller.setPointerCapture(event.pointerId) } catch { /* capture is optional */ }
    setPanning(true)
  }
  const movePan = (event: any): void => {
    const pan = panRef.current
    if (pan === null || pan.id !== event.pointerId) return
    const dx = event.clientX - pan.x
    pan.dx = dx
    // Move only the time-side cells with a paint-only transform while the
    // pointer is down. Columns stay frozen, so the header cannot reflow/jitter
    // under a high-frequency stream of pointermove events.
    setDragDx(dx)
  }
  const endPan = (event: any): void => {
    const pan = panRef.current
    if (pan === null || pan.id !== event.pointerId) return
    const scroller = scrollRef.current
    panRef.current = null
    setPanning(false)
    setDragDx(0)
    if (Math.abs(pan.dx) >= 2) {
      setCustomZoom({
        start: pan.start - pan.dx * pan.span / pan.area,
        spanMs: pan.span,
      })
    }
    try { scroller?.releasePointerCapture(event.pointerId) } catch { /* already released */ }
  }
  const zoomContextRef = useRef({ start: viewStart, span: viewSpan })
  zoomContextRef.current = { start: viewStart, span: viewSpan }
  useEffect(() => {
    const scroller = scrollRef.current
    if (scroller === null) return
    const onWheel = (event: WheelEvent) => {
      const target = event.target as Element | null
      if (target?.closest('input, select, textarea') !== null) return
      if (panRef.current !== null) return
      const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX
      if (delta === 0) return
      event.preventDefault()
      const context = zoomContextRef.current
      const corner = scroller.querySelector('.atlas-grid-corner') as HTMLElement | null
      const cornerWidth = corner?.getBoundingClientRect().width ?? 340
      const rect = scroller.getBoundingClientRect()
      const areaWidth = Math.max(120, rect.width - cornerWidth)
      const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left - cornerWidth) / areaWidth))
      const factor = Math.exp(Math.max(-1, Math.min(1, delta * 0.0015)))
      const nextSpan = Math.max(ZOOM_MIN_MS, Math.min(ZOOM_MAX_MS, context.span * factor))
      const anchor = context.start + context.span * ratio
      setCustomZoom({ start: anchor - nextSpan * ratio, spanMs: nextSpan })
    }
    scroller.addEventListener('wheel', onWheel, { passive: false })
    return () => { scroller.removeEventListener('wheel', onWheel) }
  }, [data.loading, data.sessionId, scopedIndex.total, hasFilteredOutEverything])
  const detailRequest = (entry: TaskEntry): TaskActionRequest => ({
    sessionId: data.sessionId ?? '',
    tree: { id: entry.tree.id, title: entry.tree.title },
    task: { id: entry.task.id, title: entry.task.title },
    taskStatus: entry.task.status,
  })

  const gridStyle = {
    '--atlas-month-count': columns.length,
    ...(todayFraction === undefined ? {} : { '--atlas-today': todayFraction }),
  } as CSSProperties

  return (
    <main className="atlas-page atlas-page-roadmap">
      <style>{styles}</style>
      <div className="atlas-shell">
        <AtlasHeader
          a={a}
          data={data}
          kind="roadmap"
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
          <AtlasEmpty kind="no-tree" title={a('empty.noTree.title')} body={a('empty.noTree.body')} />
        )}

        {!data.loading && scopedIndex.total > 0 && (
          <>
            {data.view?.error && <p className="atlas-error" role="alert">{data.view.error}</p>}

            <section className="atlas-roadmap-toolbar" aria-label={a('roadmap.controlsAria')}>
              <div className="atlas-toolbar-group atlas-roadmap-tools-left">
                <AtlasSearch a={a} value={query} onChange={setQuery} compact />
                <button
                  type="button"
                  className="atlas-icon-button"
                  aria-label={a('common.expandAll')}
                  title={a('common.expandAllShort')}
                  onClick={expandAll}
                >
                  <ExpandAllIcon size={16} />
                </button>
                <button
                  type="button"
                  className="atlas-icon-button"
                  aria-label={a('common.collapseAll')}
                  title={a('common.collapseAllShort')}
                  onClick={collapseAll}
                >
                  <CollapseAllIcon size={16} />
                </button>
              </div>

              <div className="atlas-toolbar-group atlas-roadmap-tools-right">
                <div className="atlas-zoom-controls" role="group" aria-label={a('roadmap.zoomAria')}>
                  <span className="atlas-zoom-label">{a('roadmap.zoom')}</span>
                  <button
                    type="button"
                    className="atlas-zoom-step"
                    aria-label={a('roadmap.zoomOut')}
                    title={a('roadmap.zoomOut')}
                    onClick={() => { zoomBy(1.3) }}
                  >
                    −
                  </button>
                  <input
                    type="range"
                    className="atlas-zoom-slider"
                    min={0}
                    max={1000}
                    step={1}
                    value={zoomSliderValue}
                    aria-label={a('roadmap.zoomAria')}
                    onChange={(event) => { zoomToSlider(Number(event.currentTarget.value)) }}
                  />
                  <button
                    type="button"
                    className="atlas-zoom-step"
                    aria-label={a('roadmap.zoomIn')}
                    title={a('roadmap.zoomIn')}
                    onClick={() => { zoomBy(1 / 1.3) }}
                  >
                    +
                  </button>
                </div>

                <div className="atlas-period-tabs" role="group" aria-label={a('roadmap.periodAria')}>
                  {([
                    { value: 0 as const, label: a('roadmap.period.minute'), title: minuteHint },
                    { value: 1 as const, label: a('roadmap.period.hour'), title: hourHint },
                    { value: 3 as const, label: a('roadmap.period.1q') },
                    { value: 6 as const, label: a('roadmap.period.2q') },
                    { value: 12 as const, label: a('roadmap.period.year') },
                  ]).map(option => (
                    <button
                      key={option.value}
                      type="button"
                      className="atlas-period-tab"
                      data-active={customZoom === null && range === option.value ? 'true' : 'false'}
                      aria-pressed={customZoom === null && range === option.value}
                      title={option.title}
                      onClick={() => { selectRange(option.value) }}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>

                <div className="atlas-quarter-nav" role="group" aria-label={a('roadmap.navAria')}>
                  <button
                    type="button"
                    className="atlas-quarter-arrow"
                    aria-label={a(minuteMode ? 'roadmap.prevMinute' : hourMode ? 'roadmap.prevHour' : customZoom !== null ? 'roadmap.prevWindow' : 'roadmap.prev')}
                    title={a(minuteMode ? 'roadmap.prevMinute' : hourMode ? 'roadmap.prevHour' : customZoom !== null ? 'roadmap.prevWindow' : 'roadmap.prev')}
                    onClick={goPrevious}
                  >
                    <DoubleLeftIcon size={15} />
                  </button>
                  <button type="button" className="atlas-quarter-current" onClick={resetQuarter}>
                    {a(customZoom !== null ? 'roadmap.resetView' : minuteMode || hourMode ? 'roadmap.latest' : 'roadmap.current')}
                  </button>
                  <button
                    type="button"
                    className="atlas-quarter-arrow"
                    aria-label={a(minuteMode ? 'roadmap.nextMinute' : hourMode ? 'roadmap.nextHour' : customZoom !== null ? 'roadmap.nextWindow' : 'roadmap.next')}
                    title={a(minuteMode ? 'roadmap.nextMinute' : hourMode ? 'roadmap.nextHour' : customZoom !== null ? 'roadmap.nextWindow' : 'roadmap.next')}
                    onClick={goNext}
                  >
                    <DoubleRightIcon size={15} />
                  </button>
                </div>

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

            {hasFilteredOutEverything ? (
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
              <section className="atlas-roadmap-panel" aria-label={a('roadmap.gridAria')}>
                <div
                  ref={scrollRef}
                  className="atlas-roadmap-scroll"
                  data-panning={panning ? 'true' : undefined}
                  style={{ '--atlas-drag-x': `${dragDx}px` } as CSSProperties}
                  onPointerDown={beginPan}
                  onPointerMove={movePan}
                  onPointerUp={endPan}
                  onPointerCancel={endPan}
                  onLostPointerCapture={endPan}
                >
                  <div
                    className="atlas-roadmap-grid"
                    data-unit={unit}
                    style={gridStyle}
                  >
                    <div className="atlas-grid-corner atlas-grid-corner-top">
                      <div className="atlas-view-tabs" role="group" aria-label={a('roadmap.viewAria')}>
                        <button
                          type="button"
                          className="atlas-view-tab"
                          data-active={mode === 'groups' ? 'true' : 'false'}
                          aria-pressed={mode === 'groups'}
                          onClick={() => { setMode('groups') }}
                        >
                          {a('roadmap.view.groups')}
                        </button>
                        <button
                          type="button"
                          className="atlas-view-tab"
                          data-active={mode === 'tasks' ? 'true' : 'false'}
                          aria-pressed={mode === 'tasks'}
                          onClick={() => { setMode('tasks') }}
                        >
                          {a('roadmap.view.tasks')}
                        </button>
                      </div>
                    </div>

                    {bands.map((quarter) => (
                      <div
                        className="atlas-quarter-head"
                        key={quarter.key}
                        style={{ gridRow: 1, gridColumn: `${quarter.startIndex + 2} / span ${quarter.count}` }}
                      >
                        {quarter.label}
                      </div>
                    ))}

                    <div
                      className="atlas-grid-corner atlas-grid-corner-month"
                      style={{ gridRow: 2, gridColumn: 1 }}
                    >
                      <span>{mode === 'groups' ? a('roadmap.column.groups') : a('roadmap.column.tasks')}</span>
                      <small>{rows.length}</small>
                    </div>

                    {columns.map((column, monthIndex) => {
                      const isToday = column.key === currentColumnKey
                      return (
                        <div
                          key={column.key}
                          className="atlas-month-head"
                          data-today={isToday ? 'true' : undefined}
                          style={{ gridRow: 2, gridColumn: monthIndex + 2 }}
                          title={`${column.fullLabel}${isToday ? ` · ${a('roadmap.today')}` : ''}`}
                        >
                          <span className="atlas-month-label">{column.label}</span>
                          {monthView && <span className="atlas-month-year">{column.year}</span>}
                        </div>
                      )
                    })}

                    {rows.map((row, rowIndex) => {
                      const { entry, depth } = row
                      const hasChildren = entry.childKeys.length > 0
                      const open = hasChildren && (forceExpand || expanded.has(entry.key))
                      const status = entry.task.status
                      const percent = Math.round(taskProgress(entry.task) * 100)
                      const activities = rowActivity.get(entry.key)
                      const range = rowRanges.get(entry.key)
                      const rangeTitle = range === undefined
                        ? undefined
                        : range.completed
                          ? a('roadmap.rangeTitleCompleted', {
                            start: formatCompactDateTime(range.start, data.language),
                            end: formatCompactDateTime(range.end, data.language),
                          })
                          : a('roadmap.rangeTitleOngoing', {
                            start: formatCompactDateTime(range.start, data.language),
                            end: formatCompactDateTime(range.end, data.language),
                          })
                      const rowNumber = rowIndex + 3
                      const alt = rowIndex % 2 === 1
                      return [
                        <div
                          key={`${entry.key}-label`}
                          className="atlas-lane-label"
                          data-depth={depth}
                          data-status={status}
                          data-open={open ? 'true' : undefined}
                          data-context={visible.has(entry.key) ? undefined : 'true'}
                          data-alt={alt ? 'true' : undefined}
                          style={{ gridRow: rowNumber, gridColumn: 1 }}
                        >
                          <div className="atlas-lane-main" style={{ paddingInlineStart: `${depth * 20}px` }}>
                            {hasChildren ? (
                              <button
                                type="button"
                                className="atlas-lane-caret"
                                aria-label={entry.task.title}
                                aria-expanded={open}
                                onClick={() => { toggleExpanded(entry.key) }}
                              >
                                <ChevronIcon size={14} direction={open ? 'down' : 'right'} />
                              </button>
                            ) : (
                              <span className="atlas-lane-caret atlas-lane-caret-empty" aria-hidden="true" />
                            )}
                            <span className="atlas-status-dot" aria-hidden="true" />
                            <button
                              type="button"
                              className="atlas-lane-title"
                              title={rangeTitle === undefined ? entry.task.title : `${entry.task.title}\n${rangeTitle}`}
                              onClick={() => { setDetailKey(entry.key) }}
                            >
                              {entry.task.title}
                            </button>
                            <span className="atlas-lane-percent">{percent}%</span>
                          </div>
                          {mode === 'groups' && depth === 0 && (
                            <div className="atlas-lane-meta" style={{ paddingInlineStart: `${depth * 20 + 24}px` }}>
                              <span>{a('roadmap.plan', { title: entry.tree.title })}</span>
                              {hasChildren && <span>· {a('roadmap.subtasks', { count: entry.descendantKeys.length })}</span>}
                            </div>
                          )}
                          {range !== undefined && (
                            <div
                              className="atlas-lane-window"
                              title={rangeTitle}
                              style={{ paddingInlineStart: `${depth * 20 + 24}px` }}
                            >
                              <span>{a('roadmap.rangeStarted', { time: formatCompactDateTime(range.start, data.language) })}</span>
                              <span aria-hidden="true">→</span>
                              <span>
                                {range.completed
                                  ? a('roadmap.rangeCompleted', { time: formatCompactDateTime(range.end, data.language) })
                                  : a('roadmap.rangeOngoingShort')}
                              </span>
                            </div>
                          )}
                        </div>,

                        ...columns.map((column, monthIndex) => {
                          const counts = activities?.[monthIndex] ?? {}
                          const present = VIEW_STATUSES.filter(cellStatus => (counts[cellStatus] ?? 0) > 0)
                          const summary = present.length === 0
                            ? a('roadmap.cellEmpty')
                            : present.map(cellStatus => a('roadmap.cellSummary', {
                              status: a(`status.${cellStatus}`),
                              count: counts[cellStatus] ?? 0,
                            })).join(' · ')
                          const isToday = column.key === currentColumnKey
                          const segment = range === undefined || range.end < column.start || range.start >= column.end
                            ? undefined
                            : {
                              left: Math.max(0, (range.start - column.start) / (column.end - column.start)),
                              right: Math.min(1, Math.max(0, (range.end - column.start) / (column.end - column.start))),
                            }
                          return (
                            <div
                              key={`${entry.key}-${column.key}`}
                              className="atlas-month-cell"
                              data-today={isToday ? 'true' : undefined}
                              data-alt={alt ? 'true' : undefined}
                              data-status={status}
                              title={summary}
                              style={{ gridRow: rowNumber, gridColumn: monthIndex + 2 }}
                            >
                              {range !== undefined && segment !== undefined && (
                                <span className="atlas-gantt-track" aria-hidden="true" title={rangeTitle}>
                                  <span
                                    className="atlas-gantt-bar"
                                    data-status={range.status}
                                    data-open={range.completed ? undefined : 'true'}
                                    data-aggregate={range.aggregate ? 'true' : undefined}
                                    style={{
                                      left: `${segment.left * 100}%`,
                                      width: `${Math.max(0, segment.right - segment.left) * 100}%`,
                                    }}
                                  />
                                </span>
                              )}
                              {present.map(cellStatus => {
                                const count = counts[cellStatus] ?? 0
                                return (
                                  <button
                                    key={cellStatus}
                                    type="button"
                                    className="atlas-activity"
                                    data-status={cellStatus}
                                    title={`${a(`status.${cellStatus}`)} · ${count}`}
                                    aria-label={a('roadmap.cellAria', {
                                      month: column.fullLabel,
                                      summary: a('roadmap.cellSummary', { status: a(`status.${cellStatus}`), count }),
                                    })}
                                    onClick={() => { setDetailKey(entry.key) }}
                                  >
                                    <span className="atlas-status-dot" aria-hidden="true" />
                                    {count > 1 && <b>{count}</b>}
                                  </button>
                                )
                              })}
                            </div>
                          )
                        }),
                      ]
                    })}
                  </div>
                </div>
                <footer className="atlas-roadmap-foot">
                  <span>{data.sessionTitle} · {a('roadmap.dragHint')} · {a('roadmap.wheelHint')}</span>
                  <span>
                    {monthView
                      ? a('header.stats', {
                        plans: scopedIndex.planCount,
                        branches: scopedIndex.roots.length,
                        tasks: scopedIndex.total,
                      })
                      : `${a('roadmap.tickPrefix')} ${formatTickSpan(tickMs, chinese)} · ${columns[0]?.fullLabel ?? '--:--'}–${columns[columns.length - 1]?.fullLabel ?? '--:--'}`}
                  </span>
                  <span>{formatDateTime(today.getTime(), data.language)}</span>
                </footer>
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
          pendingControl={pendingDetail}
          onSetPriority={(priority) => props.setTaskPriority(detailRequest(detailEntry), priority)}
          onRequestControl={(intent) => props.requestTaskControl(detailRequest(detailEntry), intent)}
          onAnnotate={(text) => props.annotateTask(detailRequest(detailEntry), text)}
          onClose={() => { setDetailKey(null); setDetailFocus(null) }}
        />
      )}
    </main>
  )
}
