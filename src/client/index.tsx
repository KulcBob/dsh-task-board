/** Client half: adds two independent full-width views over the built-in Timeline projection. */
import { TaskBoardPage } from './TaskBoard'
import { TaskRoadmapPage } from './TaskRoadmap'
import { BoardIcon, RoadmapIcon } from './icons'
import { makeAtlasText } from './i18n'
import {
  annotateTask as sendTaskDiscussion,
  requestNewTask as sendNewTaskRequest,
  requestTaskControl as sendTaskControl,
  setTaskPriority as saveTaskPriority,
} from './taskActions'

const PANEL_BOARD = 'taskAtlas.board'
const PANEL_ROADMAP = 'taskAtlas.roadmap'

/** Client services used by the two global main panels. */
export const inject = ['slots', 'locale', 'layout', 'sessions', 'uiSession', 'connection']

interface Observable<T> {
  getSnapshot(): T
  subscribe(listener: () => void): () => void
}

function createStore<T>(initial: T): Observable<T> & { set(value: T): void } {
  let value = initial
  const listeners = new Set<() => void>()
  return {
    getSnapshot: () => value,
    subscribe(listener) {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    },
    set(next) {
      if (Object.is(value, next)) return
      value = next
      for (const listener of [...listeners]) listener()
    },
  }
}

const footerCss = `
.atlas-footer-links{display:flex;flex-direction:column;gap:2px;width:100%;box-sizing:border-box;padding:6px 0 2px}
.atlas-footer-link{display:flex;align-items:center;gap:9px;width:100%;height:36px;padding:0 12px;border:0;border-radius:11px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:13px;text-align:start;cursor:pointer;transition:background-color 120ms ease,color 120ms ease}
.atlas-footer-link:hover{background:var(--dsw-alias-interactive-bg-hover,color-mix(in srgb,var(--dsw-alias-label-primary) 8%,transparent));color:var(--dsw-alias-label-primary)}
.atlas-footer-link[data-active=true]{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 11%,var(--dsw-alias-bg-base));color:var(--dsw-alias-label-primary)}
.atlas-footer-link:focus-visible{outline:2px solid var(--dsw-alias-link,var(--dsw-alias-brand-primary));outline-offset:2px}
.atlas-footer-link svg{flex:none}
.atlas-footer-link-label{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.atlas-footer-links[data-wide=false]{align-items:center;padding-inline:0}
.atlas-footer-links[data-wide=false] .atlas-footer-link{justify-content:center;width:36px;padding:0}
`

function FooterLinks({
  wide,
  useLocale,
  usePanelInfo,
  openPanel,
}: any) {
  const activeLocale = useLocale((value: { active: string }) => value.active)
  const a = makeAtlasText(activeLocale)
  const activePanel = usePanelInfo((info: { activePanelId?: string | null }) => info.activePanelId)
  const boardActive = activePanel === PANEL_BOARD
  const roadmapActive = activePanel === PANEL_ROADMAP
  return (
    <>
      <style>{footerCss}</style>
      <div className="atlas-footer-links" data-wide={wide ? 'true' : 'false'}>
        <button
          type="button"
          className="atlas-footer-link"
          data-active={boardActive ? 'true' : 'false'}
          aria-label={a('nav.board')}
          title={a('nav.board')}
          aria-current={boardActive ? 'page' : undefined}
          onClick={() => { openPanel(PANEL_BOARD) }}
        >
          <BoardIcon size={wide ? 17 : 18} />
          {wide && <span className="atlas-footer-link-label">{a('nav.board')}</span>}
        </button>
        <button
          type="button"
          className="atlas-footer-link"
          data-active={roadmapActive ? 'true' : 'false'}
          aria-label={a('nav.roadmap')}
          title={a('nav.roadmap')}
          aria-current={roadmapActive ? 'page' : undefined}
          onClick={() => { openPanel(PANEL_ROADMAP) }}
        >
          <RoadmapIcon size={wide ? 17 : 18} />
          {wide && <span className="atlas-footer-link-label">{a('nav.roadmap')}</span>}
        </button>
      </div>
    </>
  )
}

function BoardPanelIcon({ size }: { size?: number }) {
  return <BoardIcon size={size ?? 18} />
}

function RoadmapPanelIcon({ size }: { size?: number }) {
  return <RoadmapIcon size={size ?? 18} />
}

/** Apply the independent Task board + Roadmap bundle; the built-in Timeline is untouched. */
export function apply(ctx: any): void {
  const focus = createStore<string | undefined>(undefined)
  const rememberCurrent = (): void => {
    const current = ctx.uiSession.adapter.current.getSnapshot() as { key?: unknown } | undefined
    if (typeof current?.key === 'string' && current.key !== '') focus.set(current.key)
  }
  ctx.effect(() => {
    const source = ctx.uiSession.adapter.current
    const stop = source.subscribe(rememberCurrent)
    rememberCurrent()
    return stop
  }, 'task-board: remember current session')
  const actionController = new AbortController()
  ctx.effect(() => () => actionController.abort(), 'task-board: task actions')
  const actionClient = {
    signal: actionController.signal,
    connection: ctx.connection,
    sessions: ctx.sessions,
  }

  const injected = (): Record<string, unknown> => ({
    hooks: { locale: ctx.locale, focus },
    setFocus: (sessionId: string) => { focus.set(sessionId) },
    openBoard: () => { ctx.layout.selectPanel(PANEL_BOARD) },
    openRoadmap: () => { ctx.layout.selectPanel(PANEL_ROADMAP) },
    openConversation: () => { ctx.layout.selectPanel(null) },
    retainSession: (sessionId: string, signal: AbortSignal) =>
      ctx.sessions.retain(sessionId, { source: 'taskAtlas', signal }),
    refreshProjections: (sessionId: string) => ctx.sessions.refreshProjections(sessionId),
    setTaskPriority: (request: any, priority: any) => saveTaskPriority(actionClient, request, priority),
    requestTaskControl: (request: any, intent: 'pause' | 'resume') =>
      sendTaskControl(actionClient, request, intent, ctx.locale.getSnapshot().active),
    annotateTask: (request: any, text: string) =>
      sendTaskDiscussion(actionClient, request, text, ctx.locale.getSnapshot().active),
    requestNewTask: (request: any) =>
      sendNewTaskRequest(actionClient, request, ctx.locale.getSnapshot().active),
  })

  ctx.slots.inject('main', () => ctx.slots.register({
    name: 'main',
    key: PANEL_BOARD,
    inject: injected,
  }, TaskBoardPage))

  ctx.slots.inject('main', () => ctx.slots.register({
    name: 'main',
    key: PANEL_ROADMAP,
    inject: injected,
  }, TaskRoadmapPage))

  ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
    name: 'sidebar.panellist',
    id: PANEL_BOARD,
    order: 10,
    label: () => makeAtlasText(ctx.locale.getSnapshot().active)('nav.board'),
  }, BoardPanelIcon))

  ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
    name: 'sidebar.panellist',
    id: PANEL_ROADMAP,
    order: 11,
    label: () => makeAtlasText(ctx.locale.getSnapshot().active)('nav.roadmap'),
  }, RoadmapPanelIcon))

  ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
    name: 'sidebar.footer.action',
    id: 'task-atlas.shortcuts',
    order: 10,
    inject: () => ({
      hooks: { locale: ctx.locale },
      openPanel: (id: string) => { ctx.layout.selectPanel(id) },
    }),
  }, FooterLinks))
}
