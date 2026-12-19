/**
 * Runs the tiny WinForms notification helper as a short-lived Windows
 * PowerShell process. The helper never activates itself, so pending approvals
 * do not steal keyboard focus from whatever the user is doing.
 */
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const pluginDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const scriptPath = path.join(pluginDir, 'notify.ps1')
const activeSlots = new Set()
const wait = ms => new Promise(resolve => { setTimeout(resolve, ms) })

function powershellPath() {
  const systemRoot = process.env.SystemRoot || process.env.WINDIR || 'C:\\Windows'
  const candidate = path.join(systemRoot, 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe')
  try {
    if (fs.statSync(candidate).isFile()) return candidate
  } catch { /* fall back to PATH */ }
  return 'powershell.exe'
}

function allocateSlot() {
  for (let slot = 0; slot < 8; slot += 1) {
    if (!activeSlots.has(slot)) {
      activeSlots.add(slot)
      return slot
    }
  }
  return 8
}

/**
 * @param {object} model notification data from notification-model.js
 * @param {AbortSignal | undefined} signal cancels the pending question
 * @returns {Promise<{ status: 'answered' | 'delegate' | 'aborted' | 'unavailable', payload?: any }>}
 */
export async function runWindowsNotification(model, signal) {
  if (process.platform !== 'win32') return { status: 'unavailable' }
  if (signal?.aborted) return { status: 'aborted' }

  const slot = allocateSlot()
  const directory = await fs.promises.mkdtemp(path.join(os.tmpdir(), 'dsh-confirm-'))
  const inputPath = path.join(directory, 'request.json')
  const resultPath = path.join(directory, 'result.json')
  let child
  let abortListener
  let exitPromise

  try {
    await fs.promises.writeFile(inputPath, JSON.stringify(model), 'utf8')
    child = spawn(powershellPath(), [
      '-NoLogo', '-NoProfile', '-NonInteractive', '-STA',
      '-ExecutionPolicy', 'Bypass',
      '-File', scriptPath, '-InputPath', inputPath, '-ResultPath', resultPath, '-Slot', String(slot),
    ], {
      windowsHide: true,
      stdio: ['ignore', 'pipe', 'pipe'],
    })

    let ready = false
    let stdoutBuffer = ''
    let stderrTail = ''
    child.stdout.setEncoding('utf8')
    child.stderr.setEncoding('utf8')
    child.stdout.on('data', (chunk) => {
      stdoutBuffer += chunk
      for (;;) {
        const newline = stdoutBuffer.indexOf('\n')
        if (newline < 0) break
        const line = stdoutBuffer.slice(0, newline).trim()
        stdoutBuffer = stdoutBuffer.slice(newline + 1)
        if (line === '') continue
        try {
          const message = JSON.parse(line)
          if (message?.ready === true) ready = true
        } catch { /* diagnostics or stray output */ }
      }
    })
    child.stderr.on('data', (chunk) => { stderrTail = (stderrTail + chunk).slice(-4000) })
    exitPromise = new Promise((resolve) => {
      child.once('error', error => resolve({ error }))
      child.once('exit', (code, exitSignal) => resolve({ code, exitSignal }))
    })

    let aborted = false
    abortListener = () => {
      aborted = true
      try { child.kill() } catch { /* already gone */ }
    }
    if (signal !== undefined) {
      if (signal.aborted) abortListener()
      else signal.addEventListener('abort', abortListener, { once: true })
    }

    const readyDeadline = Date.now() + 15_000
    while (!ready && !aborted && Date.now() < readyDeadline) {
      if (child.exitCode !== null) break
      await wait(40)
    }
    if (!ready) {
      if (child.exitCode === null) {
        try { child.kill() } catch { /* already gone */ }
      }
      await Promise.race([exitPromise, wait(1_500)])
      return signal?.aborted || aborted ? { status: 'aborted' } : { status: 'unavailable' }
    }

    await exitPromise
    if (signal?.aborted || aborted) return { status: 'aborted' }

    let payload
    try {
      const text = await fs.promises.readFile(resultPath, 'utf8')
      payload = JSON.parse(text.replace(/^\uFEFF/, ''))
    } catch {
      return { status: 'unavailable' }
    }
    if (payload?.action === 'delegate') return { status: 'delegate' }
    if (payload?.action === 'answer') return { status: 'answered', payload }
    return { status: 'unavailable' }
  } catch {
    return signal?.aborted ? { status: 'aborted' } : { status: 'unavailable' }
  } finally {
    if (signal !== undefined && abortListener !== undefined) {
      signal.removeEventListener('abort', abortListener)
    }
    activeSlots.delete(slot)
    try {
      if (child !== undefined && child.exitCode === null) child.kill()
    } catch { /* already gone */ }
    try { await fs.promises.rm(directory, { recursive: true, force: true }) } catch { /* temp cleanup is best effort */ }
  }
}
