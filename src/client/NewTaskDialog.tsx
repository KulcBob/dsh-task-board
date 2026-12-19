/** Accessible new-task form. It records the request and asks the agent to create the task with Timeline tools. */
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import type { AtlasText } from './i18n'
import { buildIndex } from './model'
import { CloseIcon } from './icons'
import type { AtlasData } from './shared'

export interface NewTaskDraft {
  projectId: string
  parentId: string | null
  title: string
  description: string
}

export function NewTaskDialog({
  a,
  data,
  projects,
  defaultProjectId,
  onClose,
  onSubmit,
}: {
  a: AtlasText
  data: AtlasData
  projects: readonly { id: string; title: string }[]
  defaultProjectId: string
  onClose: () => void
  onSubmit: (draft: NewTaskDraft) => Promise<void>
}): ReactNode {
  const headingId = useId()
  const titleId = useId()
  const dialogRef = useRef<HTMLElement>(null)
  const titleInputRef = useRef<HTMLInputElement>(null)
  const restoreFocusRef = useRef<HTMLElement | null>(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  const [projectId, setProjectId] = useState(() =>
    projects.some(project => project.id === defaultProjectId) ? defaultProjectId : (projects[0]?.id ?? ''))
  const [parentId, setParentId] = useState('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [busy, setBusy] = useState(false)
  const busyRef = useRef(busy)
  busyRef.current = busy
  const [error, setError] = useState<string | null>(null)

  const selectedTree = data.view?.trees.find(tree => tree.id === projectId)
  const parentIndex = useMemo(() => buildIndex(selectedTree === undefined ? [] : [selectedTree]), [selectedTree])
  useEffect(() => { setParentId('') }, [projectId])

  useEffect(() => {
    restoreFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    titleInputRef.current?.focus({ preventScroll: true })
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (busyRef.current) return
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

  const submit = async (event: any): Promise<void> => {
    event.preventDefault()
    if (busyRef.current) return
    if (selectedTree === undefined) {
      setError(a('newTask.projectRequired'))
      return
    }
    const cleanedTitle = title.trim()
    if (cleanedTitle === '') {
      setError(a('newTask.titleRequired'))
      titleInputRef.current?.focus()
      return
    }
    setBusy(true)
    setError(null)
    try {
      await onSubmit({
        projectId: selectedTree.id,
        parentId: parentId === '' ? null : parentId,
        title: cleanedTitle,
        description: description.trim(),
      })
    } catch {
      setBusy(false)
      setError(a('newTask.failed'))
    }
  }

  return (
    <div
      className="atlas-modal-layer atlas-new-task-layer"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !busyRef.current) onCloseRef.current()
      }}
    >
      <section ref={dialogRef} className="atlas-new-task" role="dialog" aria-modal="true" aria-labelledby={headingId}>
        <header className="atlas-new-task-header">
          <div>
            <div className="atlas-eyebrow">
              <span className="atlas-eyebrow-dot" aria-hidden="true" />
              {a('nav.board')}
            </div>
            <h2 id={headingId}>{a('newTask.title')}</h2>
            <p>{a('newTask.subtitle')}</p>
          </div>
          <button
            type="button"
            className="atlas-icon-button"
            aria-label={a('common.close')}
            title={a('common.close')}
            disabled={busy}
            onClick={() => { onCloseRef.current() }}
          >
            <CloseIcon size={18} />
          </button>
        </header>

        <form className="atlas-new-task-form" onSubmit={(event) => { void submit(event) }}>
          {projects.length === 0 ? (
            <p className="atlas-form-error" role="alert">{a('newTask.noProjects')}</p>
          ) : (
            <>
              <div className="atlas-form-grid">
                <label className="atlas-form-field">
                  <span>{a('newTask.project')}</span>
                  <select
                    className="atlas-form-select"
                    value={projectId}
                    aria-label={a('newTask.projectAria')}
                    disabled={busy}
                    onChange={(event) => { setProjectId(event.currentTarget.value) }}
                  >
                    {projects.map(project => (
                      <option key={project.id} value={project.id}>{project.title}</option>
                    ))}
                  </select>
                </label>
                <label className="atlas-form-field">
                  <span>{a('newTask.parent')}</span>
                  <select
                    className="atlas-form-select"
                    value={parentId}
                    aria-label={a('newTask.parentAria')}
                    disabled={busy}
                    onChange={(event) => { setParentId(event.currentTarget.value) }}
                  >
                    <option value="">{a('newTask.topLevel')}</option>
                    {parentIndex.entries.map(entry => (
                      <option key={entry.key} value={entry.task.id}>
                        {'· '.repeat(entry.depth)}{entry.task.title}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <p className="atlas-form-hint">{a('newTask.parentHint')}</p>

              <label className="atlas-form-field" htmlFor={titleId}>
                <span>{a('newTask.titleLabel')} <em aria-hidden="true">*</em></span>
                <input
                  ref={titleInputRef}
                  id={titleId}
                  className="atlas-form-input"
                  type="text"
                  required
                  maxLength={120}
                  autoComplete="off"
                  spellCheck={false}
                  disabled={busy}
                  value={title}
                  placeholder={a('newTask.titlePlaceholder')}
                  onChange={(event) => { setTitle(event.currentTarget.value) }}
                />
              </label>

              <label className="atlas-form-field">
                <span>{a('newTask.descriptionLabel')}</span>
                <textarea
                  className="atlas-form-input atlas-form-textarea"
                  rows={3}
                  maxLength={320}
                  disabled={busy}
                  value={description}
                  placeholder={a('newTask.descriptionPlaceholder')}
                  onChange={(event) => { setDescription(event.currentTarget.value) }}
                />
              </label>
              <p className="atlas-form-hint">{a('newTask.helper')}</p>
            </>
          )}

          {error !== null && <p className="atlas-form-error" role="alert">{error}</p>}

          <footer className="atlas-new-task-footer">
            <button
              type="button"
              className="atlas-secondary-button"
              disabled={busy}
              onClick={() => { onCloseRef.current() }}
            >
              {a('newTask.cancel')}
            </button>
            <button
              type="submit"
              className="atlas-primary-button"
              disabled={busy || projects.length === 0 || title.trim() === ''}
            >
              {busy ? a('newTask.sending') : a('newTask.submit')}
            </button>
          </footer>
        </form>
      </section>
    </div>
  )
}
