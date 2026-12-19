# Task board & roadmap

English | [简体中文](README.md)

An independent DSH plugin that adds two full-width main pages over the built-in Timeline task tree. The built-in `@deepseek-ai/dsh-timeline` plugin is left untouched and is neither replaced nor disabled.

- **Task board** lays every non-retired task in one session out in status columns. A plan or task branch becomes an expandable, counted group card with task progress.
- **Task roadmap** puts task groups / teams on the vertical axis and time on the horizontal axis. It offers minute (1-minute minimum ticks), hour, 1-quarter, 2-quarter and year levels, plus continuous zoom and drag-to-pan.

## Install

Add `github:KulcBob/dsh-task-board` from the **Plugins** page in DSH Desktop, or download/unpack this repository and select its directory. Built for DSH `0.3.0-rc.4`; the bottom-right confirmation notifications are Windows-only, and other platforms fall back to the built-in DSH popup.

## Entry points and switching

After enabling the plugin, the bottom of the left sidebar shows **Task board** and **Task roadmap**. They can also be pinned in the left panel list.

- **Data source** switches the session being viewed.
- The header offers a **Workspace** picker: by default it shows only sessions in the current workspace, and can switch to another workspace or **All workspaces**. The session picker groups sessions by workspace. When the session has more than one task tree, a **Project** picker appears and scopes either view to one project or all projects. This gives a Workspace → Session → Project hierarchy; other workspaces remain hidden unless explicitly selected.
- Header buttons switch between the two views or return to the session. Search and status filters apply to the selected project.

## Task actions

Every task card on the board has quick controls:

- **New task** — the **New task** button in the board toolbar opens a form with a project, an optional parent, title (1–120 characters) and description (up to 320 characters). On submit, the request is recorded as a tree discussion in the built-in Timeline and sent to the current session's agent; the agent creates the task with the built-in `timeline_tasks` tool. It appears as Pending, after which priority, discussion and pause/resume work from the card as usual.
- **Discuss** opens the task detail sheet and focuses the discussion composer. The discussion section lists the task's existing Timeline discussions in time order, including user notes, control requests and agent replies; a sent message is appended to the list immediately. Sending saves a discussion through the built-in Timeline records and then notifies the agent.
- **Pause / resume** follows the built-in rule: an active task offers **Pause task**, while other unfinished tasks offer **Resume task**. The request goes to the agent, which updates the plan at a safe checkpoint.
- **Priority** can be set to none, P0, P1, P2 or P3; the accepted value appears immediately on the card and in detail.
- Priority display and sorting follow the built-in **parent inheritance** rule: a child without an explicit value inherits its nearest parent value, an explicit child value overrides it, and clearing the override falls back to the inherited value.
- After a pause/resume request, the button shows **Waiting for confirmation** and prevents duplicate sends during the built-in wait window. Re-triggering an already pending target is not reported as a notification failure; the action becomes available again after the wait expires.

The detail sheet on both views offers the same controls. Actions use the built-in `/timeline` edit channel and its discussion/control flow; they do not rewrite the task tree directly. New tasks go through a tree discussion record and an agent request; creation remains authoritative in the built-in Timeline projection. Inline feedback reports the result, including when a request or discussion was saved but the agent could not be notified. Completed tasks do not show the pause/resume control.

### Follow-up discussion on a completed task

The discussion area of a completed task notes that, when a discussion confirms new or changed work, the agent should first reopen the task with the built-in `timeline_tasks` (for example `status: active` with lowered `done` progress), then make the change and update progress/status again after verification. The prompt sent to the agent with the discussion includes the same requirement, so follow-up work is not left at 100% in the Done column. The actual task state remains authoritative in the built-in Timeline projection.

## Windows notifications and confirmations

The Host half listens to DSH's approval and user-question channels: every **tool approval** and **user question** (including permission decisions and plan reviews) that needs confirmation appears as a Windows bottom-right notification card instead of staying only in the app.

- Tool approvals offer **Allow once / Reject / Open in DSH**. **Permission decisions and plan reviews** use fixed decision buttons that answer on click. Ordinary questions show the prompt, detail and option descriptions; select single or multiple options in the card (selection shows ✓ and a highlight) and press **Submit answer**, or type a custom answer; multiple questions work the same way.
- **Open in DSH**, closing the notification, or pressing Esc hands the request back to the built-in DSH popup, so its normal UI and shortcuts remain available.
- The notification does not steal keyboard focus; it only activates when you click a custom text field. Several confirmations arriving together are cascaded inward from the bottom-right corner.
- If the notification helper is unavailable (non-Windows platforms, or PowerShell fails to start), the request automatically falls back to the built-in popup; cancelling or timing out the question also closes the notification.
- **High-DPI rendering**: the notification process declares Per-Monitor V2 DPI awareness and scales all controls and spacing to the current display scale. At 150% it renders at native physical pixels (the window height adapts to its content), so text no longer goes through Windows bitmap scaling and stays sharp.
- This is a custom bottom-right confirmation window. The prompt content is shown in it as you requested. It needs no push registration or third-party components; it uses the built-in Windows PowerShell / WinForms and is Windows-only.

The cards follow DSH's dark-theme tokens and control semantics: `bg-base` / `bg-layer-1` surfaces, a subtle border, `label-primary` / `label-secondary` text levels and the `deepseek-450` accent; primary actions use DSH's light solid button, reject uses an outlined button, ordinary actions use a dark-gray secondary button, and copy such as “Waiting for approval” matches the DSH approval card. The dialog, buttons and input fields are rounded; the window height adapts to its content, and detail/option descriptions wrap as text instead of showing light nested scrollbars. Custom answers use a large multiline text box for longer replies.

## Time scale

- **Minutes** shows a 15-minute window with one minute per column, aligned to the latest task activity. Hour bands sit above the minute row; the window shows `:00`…`:14` (or whichever 15-minute span applies). The arrows step by 15 minutes and **Latest activity** returns to the newest task time. The footer shows the 1-minute tick and current span.
- **1 quarter / 2 quarters / Year** keep the month columns and quarter groups; 2 quarters is the default overview. Quarter arrows step by a quarter; the year range steps by year.
- **Hours** shows a 12-hour window with one-hour columns, day bands above the hour row (`08:00`…`19:00`), previous/next 12-hour paging and **Latest activity** to return to the newest task time.
- **Continuous zoom** — the **Zoom** slider plus `−` (zoom out) and `+` (zoom in) change the window continuously from 15 minutes to 366 days around the current view center. Tick columns adapt through minutes, hours and days instead of snapping back to fixed presets (the minute preset keeps its 1-minute minimum tick). You can also point anywhere over the timeline and scroll the mouse wheel to zoom around the time under the pointer (wheel up zooms in, down zooms out), without clicking a control or holding Ctrl. Clicking a preset returns to its calendar-aligned view.
- **Drag to pan** — press and drag horizontally on the timeline area to shift the window continuously at the current zoom; the footer shows “Drag horizontally to pan · Scroll over the timeline to zoom”. While dragging, columns stay frozen and only the time-side header/data cells move by a CSS transform; the new window is committed once on release. This avoids header reflow/jitter during pointer moves. Pointer capture supports mouse and touch; arrows and **Back to now** remain available after a drag.
- Activity markers come only from real task timestamps (creation, updates and history). No activity is invented for months or minutes without timestamps. The dashed line marks the current time when it falls inside the displayed window.
- **Task start and completion times** are derived from creation timestamps, status history and update times. The earliest entry into `active` / `blocked` / `paused` / `done` (or progress above zero) is the start; when the current status is `done`, the last transition to `done` is the completion time. A pending task that never started has no start time, and an unfinished task has no completion time. Each started roadmap row shows `Started … → Completed / in progress`, its cells carry a start-to-completion range bar at the bottom (dashed at the open end while unfinished), and the detail sheet shows start and completion fields.

## Data and limits

- Reads the built-in `@deepseek-ai/dsh-timeline` `timeline` session projection. It does not import, wrap, disable or modify that plugin, so built-in Timeline updates keep feeding the same views.
- Display is read-only; only explicit user-triggered discussion, pause/resume, priority and new-task requests call the Timeline RPC or session prompts.
- The built-in Timeline and the agent own the resulting state. This plugin does not add session event types, create tasks directly, or change weights or progress; a new-task request records a tree discussion and asks the agent to call Timeline tools.
- Tasks with status `retired` are ignored. A session without a task tree, or a selected project with no tasks, shows an empty state.
- Chinese and English are supported, and all surfaces follow the host’s dark/light theme tokens.
- The project picker appears only when a session contains more than one task tree.

## Compatibility

Built against DSH `0.3.0-rc.4` (`engines.dsh: ^0.3.0-rc.4`). Source is under `src/client` (and `host/` for the notification helpers); `client.js` is the built browser bundle.
