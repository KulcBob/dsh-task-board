/**
 * Host half of the bundle: also turns the interactive approval/question
 * waterfalls into Windows bottom-right notifications with inline controls.
 * The browser popups remain available through “Open in DSH”.
 */
import {
  approvalNotification,
  isApprovalOutcome,
  questionNotification,
  systemLocale,
  validQuestionAnswer,
} from './host/notification-model.js'
import { runWindowsNotification } from './host/windows-notification.js'

export const inject = []

function abortedNotification() {
  const error = new Error('The confirmation notification was cancelled')
  error.name = 'AbortError'
  return error
}

export function apply(ctx) {
  if (process.platform !== 'win32') return

  ctx.on('approval/request', async (request, next) => {
    if (!request || typeof request !== 'object') return next()
    let result
    try {
      result = await runWindowsNotification(approvalNotification(request, systemLocale()), request.signal)
    } catch {
      return next()
    }
    if (result.status === 'aborted') throw abortedNotification()
    if (result.status === 'answered' && isApprovalOutcome(result.payload?.outcome)) {
      return result.payload.outcome
    }
    return next()
  }, { prepend: true })

  ctx.on('user-questions/request', async (request, next) => {
    if (!request || typeof request !== 'object' || !Array.isArray(request.questions)) return next()
    let result
    try {
      result = await runWindowsNotification(questionNotification(request, systemLocale()), request.signal)
    } catch {
      return next()
    }
    if (result.status === 'aborted') throw abortedNotification()
    if (result.status === 'answered') {
      const candidate = { answers: Array.isArray(result.payload?.answers) ? result.payload.answers : [] }
      if (validQuestionAnswer(candidate, request)) return candidate
    }
    return next()
  }, { prepend: true })
}
