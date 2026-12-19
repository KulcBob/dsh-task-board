/**
 * Pure conversion from DSH approval/question requests into the data consumed
 * by the Windows notification helper. Kept separate so it can be unit tested
 * without showing UI or mounting a Cordis plugin.
 */

const MAX_DETAIL = 20_000

function localeIsChinese(locale) {
  return String(locale ?? '').toLowerCase().startsWith('zh')
}

export function systemLocale() {
  try {
    const resolved = Intl.DateTimeFormat().resolvedOptions().locale
    if (typeof resolved === 'string' && resolved !== '') return resolved
  } catch { /* fall through */ }
  return process.env.LANG || 'en-US'
}

function localized(value, locale) {
  if (value === undefined || value === null) return ''
  if (typeof value === 'string') return value
  if (typeof value !== 'object') return ''
  if (localeIsChinese(locale)) return value.zh ?? value['zh-CN'] ?? value.en ?? Object.values(value)[0] ?? ''
  return value.en ?? value['en-US'] ?? value.zh ?? Object.values(value)[0] ?? ''
}

function truncate(text, limit = MAX_DETAIL) {
  const value = String(text ?? '')
  return value.length <= limit ? value : `${value.slice(0, limit)}\n…`
}

function optionTone(intent, label) {
  if (intent === undefined || intent === null) return 'neutral'
  if (intent.kind === 'approval') {
    if (label === intent.approve || label === intent.remember?.approve) return 'approve'
    if (label === intent.reject || label === intent.remember?.reject) return 'reject'
    return 'neutral'
  }
  if (intent.kind === 'plan-review') return label === intent.approve ? 'approve' : 'neutral'
  return 'neutral'
}

function normalQuestion(question, locale) {
  const intent = question.intent
  return {
    id: String(question.id),
    header: typeof question.header === 'string' ? question.header : '',
    question: String(question.question ?? ''),
    detail: truncate(question.detail ?? ''),
    multiSelect: question.multiSelect === true,
    allowCustom: intent === undefined || intent === null,
    intentKind: intent?.kind ?? '',
    options: (question.options ?? []).map(option => ({
      label: String(option.label ?? ''),
      description: typeof option.description === 'string' ? option.description : '',
      tone: optionTone(intent, String(option.label ?? '')),
    })),
  }
}

export function approvalNotification(request, locale = systemLocale()) {
  const chinese = localeIsChinese(locale)
  const display = request.displayReason
  const reason = localized(display, locale) || request.reason || (chinese ? '此操作需要你的确认。' : 'This action needs your confirmation.')
  return {
    schema: 1,
    kind: 'approval',
    eyebrow: 'DeepSeek Harness',
    title: chinese ? '等待审批' : 'Waiting for approval',
    subjectLabel: chinese ? '工具' : 'Tool',
    subject: request.toolName || (chinese ? '未知操作' : 'Unknown action'),
    reasonLabel: chinese ? '原因' : 'Reason',
    reason: truncate(reason),
    allowLabel: chinese ? '允许一次' : 'Allow once',
    rejectLabel: chinese ? '拒绝' : 'Reject',
    delegateLabel: chinese ? '在 DSH 中处理' : 'Open in DSH',
  }
}

export function questionNotification(request, locale = systemLocale()) {
  const chinese = localeIsChinese(locale)
  const questions = (request.questions ?? []).map(question => normalQuestion(question, locale))
  const first = questions[0]
  const intentKind = first?.intentKind ?? ''
  const title = intentKind === 'approval'
    ? (chinese ? '等待审批' : 'Waiting for approval')
    : intentKind === 'plan-review'
      ? (chinese ? '请审阅计划' : 'Review the plan')
      : (chinese ? '需要你的回答' : 'Your answer is needed')
  return {
    schema: 1,
    kind: 'questions',
    eyebrow: 'DeepSeek Harness',
    title,
    questions,
    multiHint: chinese ? '可多选' : 'Select any that apply',
    delegateLabel: chinese ? '在 DSH 中处理' : 'Open in DSH',
    submitLabel: chinese ? '提交回答' : 'Submit answer',
    customLabel: chinese ? '或输入自定义回答…' : 'Or type a custom answer…',
    customSubmitLabel: chinese ? '提交自定义回答' : 'Submit custom answer',
    closeLabel: chinese ? '稍后处理' : 'Later',
  }
}

export function isApprovalOutcome(value) {
  return value === 'allowed-once' || value === 'rejected' || value === 'cancelled' || value === 'unavailable'
}

export function validQuestionAnswer(value, request) {
  if (value === null || typeof value !== 'object' || !Array.isArray(value.answers)) return false
  const wanted = new Set((request.questions ?? []).map(question => String(question.id)))
  if (value.answers.length !== wanted.size) return false
  const seen = new Set()
  for (const answer of value.answers) {
    if (answer === null || typeof answer !== 'object') return false
    if (typeof answer.id !== 'string' || !wanted.has(answer.id) || seen.has(answer.id)) return false
    seen.add(answer.id)
    if (!Array.isArray(answer.selected) || !answer.selected.every(item => typeof item === 'string')) return false
    if (answer.custom !== undefined && typeof answer.custom !== 'string') return false
  }
  return seen.size === wanted.size
}
