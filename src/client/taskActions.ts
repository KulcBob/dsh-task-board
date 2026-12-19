/** Task discussions and controls sent through the built-in Timeline RPC channel. */
import type { NewTaskActionRequest, TaskRefLike } from './shared'

const TIMELINE_CHANNEL = '/timeline'
const TIMELINE_EDIT = 'edit'

export interface TaskActionRequest {
  sessionId: string
  tree: TaskRefLike
  task: TaskRefLike
  taskStatus?: string
}

export interface TaskActionClient {
  readonly signal: AbortSignal
  readonly connection: {
    rpc: {
      call(channel: string, method: string, value: unknown, signal?: AbortSignal): Promise<
        { ok: true; value: unknown } | { ok: false; error?: { message?: string } }
      >
    }
  }
  readonly sessions: {
    using<T>(
      target: string,
      options: { source: string; signal?: AbortSignal },
      operation: (reference: { ready: Promise<{ session: any }> }) => Promise<T>,
    ): Promise<T>
  }
}

export function newNoteId(): string {
  return `note-${globalThis.crypto.randomUUID().replaceAll('-', '').slice(0, 16)}`
}

async function edit(client: TaskActionClient, value: Record<string, unknown>): Promise<any> {
  client.signal.throwIfAborted()
  const result = await client.connection.rpc.call(TIMELINE_CHANNEL, TIMELINE_EDIT, value, client.signal)
  if (!result.ok) throw new Error(result.error?.message ?? 'Timeline request failed')
  return result.value
}

async function promptSession(client: TaskActionClient, sessionId: string, text: string): Promise<void> {
  await client.sessions.using(sessionId, { source: 'taskAtlasAction', signal: client.signal }, async (reference) => {
    const { session } = await reference.ready
    client.signal.throwIfAborted()
    const current = session.getSnapshot()
    if (current.removed || current.openState !== 'open') throw new Error('The task session is unavailable')
    const result = await session.prompt(
      [{ type: 'text', text }],
      current.running ? 'steer' : 'queue',
      client.signal,
    )
    if (!result.ok) throw new Error(result.error?.message ?? 'Could not notify the agent')
  })
}

function taskLines(request: TaskActionRequest, chinese: boolean): string[] {
  return chinese
    ? [`任务：${request.task.title} (${request.task.id})`, `计划：${request.tree.title} (${request.tree.id})`]
    : [`Task: ${request.task.title} (${request.task.id})`, `Plan: ${request.tree.title} (${request.tree.id})`]
}

/** Pause or resume one task, using the same annotation + prompt flow as the built-in Timeline. */
export async function requestTaskControl(
  client: TaskActionClient,
  request: TaskActionRequest,
  intent: 'pause' | 'resume',
  language: string,
): Promise<{ notified: boolean }> {
  const chinese = language.toLowerCase().startsWith('zh')
  const id = newNoteId()
  const requestText = intent === 'pause'
    ? (chinese ? '请暂停当前任务' : 'Pause this task')
    : (chinese ? '请继续当前任务' : 'Resume this task')
  const result = await edit(client, {
    action: 'control',
    sessionId: request.sessionId,
    id,
    intent,
    text: requestText,
    target: { kind: 'task', tree: request.tree.id, task: request.task.id },
  })
  if (result?.action !== 'control') throw new Error('Invalid Timeline control response')
  // A non-dispatching control is the built-in deduplication path: the same
  // request is already awaiting confirmation, so it is not a notification error.
  if (!result.dispatch) return { notified: true }

  let delivery: 'accepted' | 'unknown' = 'accepted'
  try {
    const message = [
      chinese ? '时间线 · 任务控制' : 'Timeline · Task control',
      ...taskLines(request, chinese),
      chinese ? `请求：${requestText}。` : `Request: ${requestText}.`,
      chinese ? `请求编号：${result.annotation.id}` : `Request id: ${result.annotation.id}`,
      chinese
        ? '用户通过任务看板/路线图发出请求。请在不中断安全操作的前提下，于下一个安全节点更新计划并回应。'
        : 'The user sent this from the Task board / Roadmap. Please update the plan at the next safe checkpoint and respond.',
    ].join('\n')
    await promptSession(client, request.sessionId, message)
  } catch {
    delivery = 'unknown'
  }
  await edit(client, { action: 'delivery', sessionId: request.sessionId, id: result.annotation.id, delivery })
  return { notified: delivery === 'accepted' }
}

/** Save a task discussion and notify the agent; a saved note survives notification failure. */
export async function annotateTask(
  client: TaskActionClient,
  request: TaskActionRequest,
  text: string,
  language: string,
): Promise<{ notified: boolean }> {
  const discussion = text.trim()
  if (discussion === '') throw new Error('A discussion cannot be empty')
  const chinese = language.toLowerCase().startsWith('zh')
  const doneTask = request.taskStatus === 'done'
  const result = await edit(client, {
    action: 'annotate',
    sessionId: request.sessionId,
    id: newNoteId(),
    text: discussion,
    target: { kind: 'task', tree: request.tree.id, task: request.task.id },
  })
  if (result?.action !== 'annotate') throw new Error('Invalid Timeline discussion response')
  if (result.annotation.reply !== null) return { notified: true }

  try {
    const message = [
      chinese ? '时间线 · 任务讨论' : 'Timeline · Task discussion',
      ...taskLines(request, chinese),
      ...(doneTask
        ? [chinese ? '任务状态：已完成' : 'Task status: done']
        : []),
      chinese ? `讨论编号：${result.annotation.id}` : `Discussion id: ${result.annotation.id}`,
      chinese ? '用户留言：' : 'User message:',
      discussion,
      ...(doneTask
        ? [chinese
          ? '该任务当前标记为已完成。如果这条讨论确认需要新增或修改工作，请先用 timeline_tasks 将任务重新打开（例如 status 设为 active，并把 done 下调），再开始改动；完成并验证后再更新进度和状态。不要只回复讨论而把增改后的任务留在 100% 已完成。'
          : 'This task is currently marked done. If this discussion confirms new or changed work, first reopen it with timeline_tasks (for example status "active" with lowered done counts) before making changes, then update progress and status after verification. Do not reply only while leaving changed work at 100% done.']
        : []),
      chinese ? '请回应这条讨论，并在需要时更新任务计划。' : 'Please respond to this discussion and update the plan when needed.',
    ].join('\n')
    await promptSession(client, request.sessionId, message)
    return { notified: true }
  } catch {
    return { notified: false }
  }
}

/**
 * Record a tree-scoped request for a new task and ask the agent to create it
 * through the built-in Timeline tools. The projection remains the source of truth.
 */
export async function requestNewTask(
  client: TaskActionClient,
  request: NewTaskActionRequest,
  language: string,
): Promise<{ notified: boolean }> {
  const title = request.title.trim()
  const description = request.description.trim()
  if (title === '' || title.length > 120) throw new Error('Task title must contain 1–120 characters')
  if (description.length > 320) throw new Error('Task description must be at most 320 characters')
  const chinese = language.toLowerCase().startsWith('zh')
  const id = newNoteId()
  const suggestedId = `task-${Date.now().toString(36)}-${id.slice(-4)}`
  const parentLabel = request.parent?.title ?? (chinese ? '顶层任务' : 'Top-level task')
  const text = [
    chinese ? `新增任务：${title}` : `New task: ${title}`,
    chinese ? `项目：${request.tree.title}` : `Project: ${request.tree.title}`,
    chinese ? `父任务：${parentLabel}` : `Parent: ${parentLabel}`,
    description === '' ? '' : (chinese ? `描述：${description}` : `Description: ${description}`),
  ].filter(Boolean).join('\n')
  const result = await edit(client, {
    action: 'annotate',
    sessionId: request.sessionId,
    id,
    text,
    target: { kind: 'tree', tree: request.tree.id },
  })
  if (result?.action !== 'annotate') throw new Error('Invalid Timeline new-task response')

  const argumentsPayload = JSON.stringify({
    tree: request.tree.id,
    tasks: [{
      id: suggestedId,
      title,
      parent: request.parent?.id ?? null,
      description,
    }],
  })
  try {
    const message = chinese
      ? [
        '时间线 · 新增任务请求',
        `项目：${request.tree.title} (${request.tree.id})`,
        `用户通过任务看板请求新增一个任务。请调用 timeline_tasks 工具，在指定项目下创建下列任务；保持标题、父任务和描述不变，任务 id 可以使用建议值。`,
        '建议调用参数：',
        argumentsPayload,
        '创建后请简短确认；不要修改其他任务。',
      ].join('\n')
      : [
        'Timeline · New task request',
        `Project: ${request.tree.title} (${request.tree.id})`,
        'The user requested a new task from the Task board. Call timeline_tasks to create it in the specified project, keeping the title, parent and description; you may use the suggested task id.',
        'Suggested arguments:',
        argumentsPayload,
        'Reply briefly once created; do not modify other tasks.',
      ].join('\n')
    await promptSession(client, request.sessionId, message)
    return { notified: true }
  } catch {
    return { notified: false }
  }
}

/** Update one task's user priority; the projection publishes the accepted value. */
export async function setTaskPriority(
  client: TaskActionClient,
  request: TaskActionRequest,
  priority: 'P0' | 'P1' | 'P2' | 'P3' | null,
): Promise<void> {
  const result = await edit(client, {
    action: 'priority',
    sessionId: request.sessionId,
    tree: request.tree.id,
    task: request.task.id,
    priority,
  })
  if (result?.action !== 'priority') throw new Error('Invalid Timeline priority response')
}
