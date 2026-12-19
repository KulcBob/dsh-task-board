window.__ModuleLoader__.load({id:"@local/dsh-task-board",factory(require){
var module={exports:{}};var exports=module.exports;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// dsh-task-board/src/client/index.tsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);

// dsh-task-board/src/client/TaskBoard.tsx
var import_react3 = require("react");

// dsh-task-board/src/client/styles.css
var styles_default = `/* Task Atlas uses only DSH semantic tokens, so both themes retain the host's contrast. */
.atlas-page {
  --atlas-bg: var(--dsw-alias-bg-base);
  --atlas-surface: var(--dsw-alias-bg-layer-1);
  --atlas-line: var(--dsw-alias-border-l1);
  --atlas-line-strong: var(--dsw-alias-border-l2);
  --atlas-text: var(--dsw-alias-label-primary);
  --atlas-muted: var(--dsw-alias-label-secondary);
  --atlas-accent: var(--dsw-alias-state-business-primary, var(--dsw-alias-link, var(--dsw-alias-brand-primary)));
  --atlas-idle: var(--dsw-alias-state-idle-primary);
  --atlas-success: var(--dsw-alias-state-success-primary);
  --atlas-warning: var(--dsw-alias-state-warn-primary);
  --atlas-danger: var(--dsw-alias-state-error-primary);
  --atlas-hover: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, var(--atlas-text) 8%, transparent));
  --atlas-status-color: var(--atlas-idle);
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-height: 0;
  overflow: auto;
  color: var(--atlas-text);
  background-color: var(--atlas-bg);
  background-image:
    radial-gradient(ellipse 72% 52% at 88% -12%, color-mix(in srgb, var(--atlas-accent) 16%, transparent), transparent 72%),
    linear-gradient(180deg, color-mix(in srgb, var(--atlas-accent) 5%, var(--atlas-bg)) 0%, var(--atlas-bg) 42%);
  font-family: inherit;
  font-size: var(--dsh-content-font-size, 13px);
  line-height: 1.5;
  overflow-wrap: anywhere;
  scrollbar-color: color-mix(in srgb, var(--atlas-muted) 35%, transparent) transparent;
  scrollbar-width: thin;
}
.atlas-page *,
.atlas-page *::before,
.atlas-page *::after { box-sizing: border-box; }
.atlas-page [data-status="active"] { --atlas-status-color: var(--atlas-accent); }
.atlas-page [data-status="pending"] { --atlas-status-color: var(--atlas-idle); }
.atlas-page [data-status="blocked"] { --atlas-status-color: var(--atlas-danger); }
.atlas-page [data-status="paused"] { --atlas-status-color: var(--atlas-warning); }
.atlas-page [data-status="done"] { --atlas-status-color: var(--atlas-success); }
.atlas-page h1,
.atlas-page h2,
.atlas-page h3,
.atlas-page p { margin: 0; }
.atlas-page button,
.atlas-page select,
.atlas-page input { font: inherit; }
.atlas-page button { cursor: pointer; }
.atlas-page button:disabled { cursor: default; opacity: .5; }
.atlas-page :is(button, select, input, a, summary):focus-visible {
  outline: 2px solid var(--dsw-alias-link, var(--atlas-accent));
  outline-offset: 2px;
}
.atlas-page :is(.atlas-group-head, .atlas-task-open, .atlas-task-action, .atlas-priority-select,
  .atlas-period-tab, .atlas-quarter-arrow, .atlas-quarter-current, .atlas-activity):focus-visible {
  outline-offset: -2px;
}
.atlas-page ::selection { background: color-mix(in srgb, var(--atlas-accent) 30%, transparent); }
.atlas-sr-only {
  position: absolute !important;
  width: 1px !important;
  height: 1px !important;
  padding: 0 !important;
  margin: -1px !important;
  overflow: hidden !important;
  clip: rect(0, 0, 0, 0) !important;
  white-space: nowrap !important;
  border: 0 !important;
}
.atlas-shell {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 2240px;
  min-height: 100%;
  margin: 0 auto;
  padding: calc(var(--dsh-frame-top-clearance, 0px) + 20px) clamp(14px, 2vw, 30px) 30px;
}

/* Header */
.atlas-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 18px 28px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--atlas-line);
}
.atlas-header-copy { min-width: 0; flex: 1 1 520px; }
.atlas-eyebrow {
  display: flex;
  align-items: center;
  gap: 8px;
  color: color-mix(in srgb, var(--atlas-accent) 74%, var(--atlas-text));
  font-size: 10.5px;
  font-weight: 650;
  letter-spacing: .13em;
  line-height: 1.4;
  text-transform: uppercase;
}
.atlas-eyebrow-dot {
  flex: none;
  width: 16px;
  height: 5px;
  border-radius: 2px 0 2px 0;
  background: var(--atlas-accent);
  transform: skewX(-20deg);
  opacity: .9;
}
.atlas-title-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 13px;
  margin-top: 4px;
}
.atlas-title-row h1 {
  color: var(--atlas-text);
  font-size: clamp(27px, 2.7vw, 39px);
  font-weight: 480;
  letter-spacing: -.035em;
  line-height: 1.12;
}
.atlas-title-rule {
  width: 38px;
  height: 1px;
  margin-bottom: -4px;
  background: color-mix(in srgb, var(--atlas-muted) 38%, transparent);
}
.atlas-title-meta {
  color: var(--atlas-muted);
  font-size: 11.5px;
  letter-spacing: .015em;
}
.atlas-description {
  max-width: 790px;
  margin-top: 7px;
  color: var(--atlas-muted);
  font-size: 12.5px;
  line-height: 1.6;
}
.atlas-header-legend { margin-top: 10px; }
.atlas-legend {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
}
.atlas-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-height: 23px;
  padding: 2px 8px;
  border: 1px solid color-mix(in srgb, var(--atlas-status-color) 23%, var(--atlas-line));
  border-radius: 999px;
  background: color-mix(in srgb, var(--atlas-status-color) 7%, transparent);
  color: var(--atlas-muted);
  font-size: 10.5px;
  line-height: 1.4;
  white-space: nowrap;
}
.atlas-legend-item b {
  color: var(--atlas-text);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.atlas-legend-compact .atlas-legend-item { background: color-mix(in srgb, var(--atlas-surface) 55%, transparent); }
.atlas-status-dot {
  display: inline-block;
  flex: none;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--atlas-status-color, var(--atlas-idle));
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--atlas-status-color, var(--atlas-idle)) 14%, transparent);
}
.atlas-header-side {
  display: flex;
  flex: 0 1 370px;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
  min-width: 0;
}
.atlas-workspace-caption {
  display: flex;
  align-items: center;
  gap: 5px;
  max-width: 100%;
  color: var(--atlas-muted);
  font-size: 10px;
  line-height: 1.45;
}
.atlas-workspace-caption > span:first-child {
  flex: none;
  font-size: 9px;
  font-weight: 600;
  letter-spacing: .08em;
  text-transform: uppercase;
}
.atlas-workspace-separator { opacity: .55; }
.atlas-workspace-caption strong {
  min-width: 0;
  overflow: hidden;
  color: var(--atlas-text);
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.atlas-session-picker {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  max-width: 370px;
  min-height: 36px;
  padding: 3px 10px 3px 13px;
  border: 1px solid var(--atlas-line);
  border-radius: 12px;
  background: color-mix(in srgb, var(--atlas-surface) 62%, transparent);
  color: var(--atlas-muted);
  font-size: 11px;
}
.atlas-session-picker > span { flex: none; white-space: nowrap; }
.atlas-session-picker select {
  flex: 1;
  min-width: 0;
  height: 28px;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--atlas-text);
  font-size: 12px;
  cursor: pointer;
  text-overflow: ellipsis;
}
.atlas-session-picker select option { background: var(--dsw-alias-bg-overlay, var(--atlas-surface)); color: var(--atlas-text); }
.atlas-session-picker select optgroup {
  background: var(--dsw-alias-bg-overlay, var(--atlas-surface));
  color: var(--atlas-muted);
  font-size: 11px;
  font-style: normal;
  font-weight: 600;
}
.atlas-session-picker select optgroup option {
  color: var(--atlas-text);
  font-weight: 400;
}
.atlas-header-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 7px;
}
.atlas-primary-button,
.atlas-secondary-button,
.atlas-control-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 34px;
  padding: 0 12px;
  border: 1px solid var(--atlas-line);
  border-radius: 10px;
  background: color-mix(in srgb, var(--atlas-surface) 62%, transparent);
  color: var(--atlas-muted);
  font-size: 11.5px;
  line-height: 1.2;
  white-space: nowrap;
  transition: background-color 120ms ease, border-color 120ms ease, color 120ms ease;
}
.atlas-primary-button {
  border-color: color-mix(in srgb, var(--atlas-accent) 46%, var(--atlas-line));
  background: color-mix(in srgb, var(--atlas-accent) 13%, var(--atlas-surface));
  color: var(--atlas-text);
  font-weight: 600;
}
.atlas-primary-button:hover {
  border-color: color-mix(in srgb, var(--atlas-accent) 65%, var(--atlas-line));
  background: color-mix(in srgb, var(--atlas-accent) 19%, var(--atlas-surface));
}
.atlas-secondary-button:hover,
.atlas-control-button:hover {
  border-color: color-mix(in srgb, var(--atlas-accent) 30%, var(--atlas-line));
  background: color-mix(in srgb, var(--atlas-accent) 7%, var(--atlas-surface));
  color: var(--atlas-text);
}
.atlas-control-button[data-active="true"],
.atlas-filter-button[data-active="true"] {
  border-color: color-mix(in srgb, var(--atlas-accent) 50%, var(--atlas-line));
  background: color-mix(in srgb, var(--atlas-accent) 12%, var(--atlas-surface));
  color: var(--atlas-text);
}
.atlas-icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 34px;
  height: 34px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 10px;
  background: transparent;
  color: var(--atlas-muted);
  transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
}
.atlas-icon-button:hover {
  border-color: color-mix(in srgb, var(--atlas-accent) 22%, var(--atlas-line));
  background: var(--atlas-hover);
  color: var(--atlas-text);
}
.atlas-link-button {
  padding: 4px 2px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--dsw-alias-link, color-mix(in srgb, var(--atlas-accent) 82%, var(--atlas-text)));
  font-size: 11px;
  text-decoration: underline;
  text-decoration-thickness: .7px;
  text-underline-offset: 3px;
}
.atlas-link-button:hover { color: var(--atlas-text); }
.atlas-error {
  padding: 10px 13px;
  border: 1px solid color-mix(in srgb, var(--atlas-danger) 45%, var(--atlas-line));
  border-radius: 12px;
  background: color-mix(in srgb, var(--atlas-danger) 8%, transparent);
  color: var(--atlas-danger);
  font-size: 12px;
}

/* Shared toolbar controls */
.atlas-board-toolbar,
.atlas-roadmap-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 9px 14px;
}
.atlas-toolbar-group {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
}
.atlas-board-toolbar-right {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex: 1 1 380px;
  gap: 7px;
}
.atlas-roadmap-tools-left { flex: 1 1 330px; }
.atlas-roadmap-tools-right { justify-content: flex-end; margin-inline-start: auto; }
.atlas-zoom-controls {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 34px;
  padding: 0 5px 0 9px;
  border: 1px solid var(--atlas-line);
  border-radius: 10px;
  background: color-mix(in srgb, var(--atlas-surface) 58%, transparent);
}
.atlas-zoom-label {
  color: var(--atlas-muted);
  font-size: 10px;
  line-height: 1.2;
  white-space: nowrap;
}
.atlas-zoom-step {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 26px;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--atlas-muted);
  font-size: 17px;
  line-height: 1;
  cursor: pointer;
}
.atlas-zoom-step:hover { background: var(--atlas-hover); color: var(--atlas-text); }
.atlas-zoom-slider {
  width: 108px;
  height: 18px;
  margin: 0;
  accent-color: var(--atlas-accent);
  cursor: pointer;
}
.atlas-search {
  display: flex;
  align-items: center;
  gap: 7px;
  flex: 1 1 235px;
  min-width: 180px;
  max-width: 355px;
  height: 34px;
  padding: 0 11px;
  border: 1px solid var(--atlas-line);
  border-radius: 10px;
  background: color-mix(in srgb, var(--atlas-surface) 58%, transparent);
  color: var(--atlas-muted);
  transition: border-color 120ms ease, background-color 120ms ease;
}
.atlas-search:focus-within {
  border-color: color-mix(in srgb, var(--atlas-accent) 58%, var(--atlas-line));
  background: var(--atlas-surface);
}
.atlas-search svg { flex: none; opacity: .8; }
.atlas-search input {
  flex: 1;
  min-width: 0;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--atlas-text);
  font-size: 12px;
}
.atlas-search input::placeholder { color: color-mix(in srgb, var(--atlas-muted) 82%, transparent); }
.atlas-filter-panel {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px 16px;
  padding: 11px 13px;
  border: 1px solid color-mix(in srgb, var(--atlas-accent) 18%, var(--atlas-line));
  border-radius: 14px;
  background: color-mix(in srgb, var(--atlas-surface) 68%, transparent);
  animation: atlas-enter 150ms ease-out;
}
.atlas-filter-copy {
  display: flex;
  flex: 1 1 170px;
  flex-direction: column;
  gap: 1px;
  min-width: 140px;
}
.atlas-filter-copy strong { color: var(--atlas-text); font-size: 12px; font-weight: 600; }
.atlas-filter-copy span { color: var(--atlas-muted); font-size: 10.5px; }
.atlas-filter-chips { display: flex; align-items: center; flex-wrap: wrap; gap: 7px; }
.atlas-filter-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 29px;
  padding: 4px 10px;
  border: 1px solid var(--atlas-line);
  border-radius: 999px;
  background: transparent;
  color: var(--atlas-muted);
  font-size: 11px;
  line-height: 1.2;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 120ms ease, border-color 120ms ease, color 120ms ease;
}
.atlas-filter-chip:hover { border-color: color-mix(in srgb, var(--atlas-status-color) 38%, var(--atlas-line)); color: var(--atlas-text); }
.atlas-filter-chip[data-checked="true"] {
  border-color: color-mix(in srgb, var(--atlas-status-color) 49%, var(--atlas-line));
  background: color-mix(in srgb, var(--atlas-status-color) 11%, var(--atlas-surface));
  color: var(--atlas-text);
}
.atlas-filter-chip:focus-within { outline: 2px solid var(--dsw-alias-link, var(--atlas-accent)); outline-offset: 2px; }
.atlas-filter-chip b { color: var(--atlas-muted); font-size: 10px; font-weight: 600; font-variant-numeric: tabular-nums; }

/* Board */
.atlas-board-columns {
  display: grid;
  grid-template-columns: repeat(var(--atlas-columns, 5), minmax(180px, 1fr));
  align-items: stretch;
  gap: 10px;
  width: 100%;
  padding: 2px 2px 12px;
  overflow-x: auto;
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb, var(--atlas-muted) 32%, transparent) transparent;
}
.atlas-board-columns::-webkit-scrollbar,
.atlas-roadmap-scroll::-webkit-scrollbar { height: 10px; width: 10px; }
.atlas-board-columns::-webkit-scrollbar-thumb,
.atlas-roadmap-scroll::-webkit-scrollbar-thumb {
  border: 3px solid transparent;
  border-radius: 999px;
  background: color-mix(in srgb, var(--atlas-muted) 36%, transparent);
  background-clip: padding-box;
}
.atlas-column {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 0 8px 10px;
  border: 1px solid color-mix(in srgb, var(--atlas-accent) 17%, var(--atlas-line));
  border-radius: 18px;
  container-name: atlas-column;
  container-type: inline-size;
  background:
    linear-gradient(180deg, color-mix(in srgb, var(--atlas-accent) 18%, var(--atlas-surface)) 0, color-mix(in srgb, var(--atlas-accent) 7%, var(--atlas-surface)) 15%, color-mix(in srgb, var(--atlas-surface) 84%, transparent) 100%);
  box-shadow: 0 24px 46px -34px color-mix(in srgb, var(--atlas-accent) 62%, transparent);
}
.atlas-column-head {
  position: relative;
  padding: 17px 4px 11px;
  margin-bottom: 9px;
  border-bottom: 1px solid color-mix(in srgb, var(--atlas-accent) 15%, var(--atlas-line));
  text-align: center;
}
.atlas-column-head::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  width: 64px;
  height: 2px;
  border-radius: 0 0 4px 4px;
  background: var(--atlas-status-color);
  transform: translateX(-50%);
  opacity: .9;
}
.atlas-column-count {
  color: var(--atlas-text);
  font-size: 28px;
  font-weight: 300;
  letter-spacing: .015em;
  line-height: 1.05;
  font-variant-numeric: tabular-nums;
  opacity: .95;
}
.atlas-column-head h2 {
  margin: 3px 0 8px;
  color: var(--atlas-text);
  font-size: 14px;
  font-weight: 600;
  letter-spacing: .07em;
  line-height: 1.35;
}
.atlas-column-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  max-width: 100%;
  min-height: 26px;
  padding: 4px 8px 4px 6px;
  border: 1px solid color-mix(in srgb, var(--atlas-status-color) 35%, var(--atlas-line));
  border-radius: 999px;
  background: color-mix(in srgb, var(--atlas-status-color) 11%, var(--atlas-bg));
  color: color-mix(in srgb, var(--atlas-status-color) 46%, var(--atlas-text));
  font-size: 9.5px;
  font-weight: 650;
  letter-spacing: .045em;
  line-height: 1.4;
  white-space: nowrap;
}
.atlas-column-pill > span:last-child {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
.atlas-column-body {
  display: flex;
  flex-direction: column;
  gap: 9px;
  min-width: 0;
}
.atlas-column-empty {
  padding: 16px 8px 14px;
  color: var(--atlas-muted);
  font-size: 11px;
  text-align: center;
  opacity: .85;
}
.atlas-group {
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--atlas-line-strong) 72%, transparent);
  border-radius: 12px;
  background: color-mix(in srgb, var(--atlas-bg) 38%, transparent);
  transition: border-color 120ms ease, background-color 120ms ease;
}
.atlas-group:hover { border-color: color-mix(in srgb, var(--atlas-accent) 35%, var(--atlas-line)); }
.atlas-group[data-open="true"] {
  background: color-mix(in srgb, var(--atlas-surface) 56%, transparent);
  border-color: color-mix(in srgb, var(--atlas-accent) 24%, var(--atlas-line));
}
.atlas-group-head {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-height: 56px;
  padding: 9px 9px 9px 12px;
  border: 0;
  background: color-mix(in srgb, var(--atlas-accent) 7%, transparent);
  color: var(--atlas-text);
  text-align: start;
  transition: background-color 120ms ease;
}
.atlas-group-head:hover { background: color-mix(in srgb, var(--atlas-accent) 12%, transparent); }
.atlas-group-main {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.atlas-group-kind {
  color: var(--atlas-muted);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: .11em;
  line-height: 1.4;
  text-transform: uppercase;
}
.atlas-group[data-kind="plan"] .atlas-group-kind { color: color-mix(in srgb, var(--atlas-accent) 78%, var(--atlas-muted)); }
.atlas-group-main strong {
  display: -webkit-box;
  overflow: hidden;
  color: var(--atlas-text);
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.4;
  overflow-wrap: anywhere;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
.atlas-group-count {
  flex: none;
  color: var(--atlas-muted);
  font-size: 10px;
  line-height: 1.2;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.atlas-group-caret {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--atlas-accent) 10%, transparent);
  color: var(--atlas-muted);
  transition: transform 160ms ease, background-color 120ms ease;
}
.atlas-group-caret[data-open="false"] { transform: rotate(-90deg); }
.atlas-group:hover .atlas-group-caret { background: color-mix(in srgb, var(--atlas-accent) 17%, transparent); }
.atlas-task-list {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  border-top: 1px solid color-mix(in srgb, var(--atlas-line) 80%, transparent);
  list-style: none;
}
.atlas-task-list > li + li { border-top: 1px solid color-mix(in srgb, var(--atlas-line) 67%, transparent); }
.atlas-task-row {
  display: flex;
  flex-direction: column;
  width: 100%;
  background: transparent;
  color: var(--atlas-text);
  transition: background-color 120ms ease;
}
.atlas-task-row:hover { background: color-mix(in srgb, var(--atlas-accent) 5%, transparent); }
.atlas-task-open {
  display: flex;
  flex-direction: column;
  gap: 7px;
  width: 100%;
  padding: 10px 11px 7px;
  border: 0;
  border-radius: 9px 9px 0 0;
  background: transparent;
  color: var(--atlas-text);
  text-align: start;
  transition: background-color 120ms ease;
}
.atlas-task-open:hover { background: color-mix(in srgb, var(--atlas-accent) 7%, transparent); }
.atlas-task-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
  padding: 0 8px 7px 11px;
}
.atlas-task-action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 30px;
  height: 30px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: var(--atlas-muted);
  transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
}
.atlas-task-action:hover {
  border-color: color-mix(in srgb, var(--atlas-accent) 28%, var(--atlas-line));
  background: color-mix(in srgb, var(--atlas-accent) 9%, transparent);
  color: var(--atlas-text);
}
.atlas-task-action:disabled { opacity: .45; cursor: default; }
.atlas-task-action[data-pending="true"] {
  border-color: color-mix(in srgb, var(--atlas-warning) 42%, var(--atlas-line));
  background: color-mix(in srgb, var(--atlas-warning) 11%, transparent);
  color: var(--atlas-warning);
  opacity: 1;
  cursor: default;
}
.atlas-priority-select {
  height: 30px;
  max-width: 92px;
  margin-inline-start: auto;
  padding: 0 4px 0 6px;
  border: 1px solid var(--atlas-line);
  border-radius: 6px;
  background: color-mix(in srgb, var(--atlas-surface) 68%, transparent);
  color: var(--atlas-muted);
  font-size: 10.5px;
  line-height: 1.2;
  cursor: pointer;
}
.atlas-priority-select:hover { border-color: color-mix(in srgb, var(--atlas-accent) 38%, var(--atlas-line)); color: var(--atlas-text); }
.atlas-priority-select[data-priority="P0"] { color: var(--atlas-danger); }
.atlas-priority-select[data-priority="P1"] { color: var(--atlas-warning); }
.atlas-priority-select[data-priority="P2"] { color: color-mix(in srgb, var(--atlas-accent) 74%, var(--atlas-text)); }
.atlas-priority-select[data-inherited="true"] { border-style: dashed; }
.atlas-task-row-main {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  min-width: 0;
}
.atlas-task-row-main .atlas-status-dot { margin-top: 5px; }
.atlas-task-name {
  flex: 1;
  min-width: 0;
  color: var(--atlas-text);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.atlas-task-row-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  padding-inline-start: 14px;
}
.atlas-progress {
  position: relative;
  flex: 1;
  min-width: 34px;
  height: 5px;
  overflow: hidden;
  border-radius: 999px;
  background: color-mix(in srgb, var(--atlas-status-color) 18%, var(--atlas-line));
}
.atlas-progress > span {
  display: block;
  height: 100%;
  min-width: 0;
  border-radius: inherit;
  background: var(--atlas-status-color);
  transition: width 280ms cubic-bezier(.2, .8, .2, 1);
}
.atlas-progress[data-status="blocked"] > span {
  background: repeating-linear-gradient(135deg, var(--atlas-status-color) 0 3px, color-mix(in srgb, var(--atlas-status-color) 38%, transparent) 3px 6px);
}
.atlas-task-percent {
  flex: none;
  color: var(--atlas-text);
  font-size: 10px;
  font-variant-numeric: tabular-nums;
}
.atlas-task-updated {
  flex: none;
  overflow: hidden;
  max-width: 92px;
  color: var(--atlas-muted);
  font-size: 9px;
  line-height: 1.3;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.atlas-priority-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  padding: 1px 5px;
  border: 1px solid color-mix(in srgb, var(--atlas-muted) 26%, var(--atlas-line));
  border-radius: 5px;
  color: var(--atlas-muted);
  font-size: 9px;
  font-weight: 650;
  letter-spacing: .025em;
  line-height: 1.4;
}
.atlas-priority-badge[data-priority="P0"] { border-color: color-mix(in srgb, var(--atlas-danger) 45%, var(--atlas-line)); color: var(--atlas-danger); }
.atlas-priority-badge[data-priority="P1"] { border-color: color-mix(in srgb, var(--atlas-warning) 45%, var(--atlas-line)); color: var(--atlas-warning); }
.atlas-priority-badge[data-priority="P2"] { border-color: color-mix(in srgb, var(--atlas-accent) 40%, var(--atlas-line)); color: color-mix(in srgb, var(--atlas-accent) 80%, var(--atlas-text)); }

/* Roadmap */
.atlas-period-tabs,
.atlas-quarter-nav {
  display: inline-flex;
  align-items: stretch;
  height: 34px;
  overflow: hidden;
  border: 1px solid var(--atlas-line);
  border-radius: 10px;
  background: color-mix(in srgb, var(--atlas-surface) 58%, transparent);
}
.atlas-period-tab {
  min-width: 0;
  height: 32px;
  padding: 0 11px;
  border: 0;
  border-inline-end: 1px solid var(--atlas-line);
  background: transparent;
  color: var(--atlas-muted);
  font-size: 11px;
  line-height: 1.2;
  white-space: nowrap;
  transition: background-color 120ms ease, color 120ms ease;
}
.atlas-period-tab:last-child { border-inline-end: 0; }
.atlas-period-tab:hover { background: var(--atlas-hover); color: var(--atlas-text); }
.atlas-period-tab[data-active="true"] {
  background: color-mix(in srgb, var(--atlas-accent) 19%, var(--atlas-surface));
  color: var(--atlas-text);
  font-weight: 600;
}
.atlas-quarter-arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--atlas-muted);
  transition: background-color 120ms ease, color 120ms ease;
}
.atlas-quarter-arrow:hover { background: var(--atlas-hover); color: var(--atlas-text); }
.atlas-quarter-current {
  height: 32px;
  padding: 0 13px;
  border: 0;
  border-inline: 1px solid var(--atlas-line);
  background: transparent;
  color: var(--atlas-text);
  font-size: 11px;
  font-weight: 500;
  line-height: 1.2;
  white-space: nowrap;
  transition: background-color 120ms ease, color 120ms ease;
}
.atlas-quarter-current:hover { background: color-mix(in srgb, var(--atlas-accent) 10%, transparent); }
.atlas-roadmap-panel {
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--atlas-accent) 20%, var(--atlas-line));
  border-radius: 18px;
  background: color-mix(in srgb, var(--atlas-surface) 82%, var(--atlas-bg));
  box-shadow: 0 28px 56px -38px color-mix(in srgb, var(--atlas-accent) 58%, transparent);
}
.atlas-roadmap-scroll {
  overflow: auto;
  width: 100%;
  max-width: 100%;
  cursor: grab;
  touch-action: pan-y;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb, var(--atlas-muted) 33%, transparent) transparent;
}
.atlas-roadmap-scroll[data-panning="true"] { cursor: grabbing; user-select: none; }
.atlas-roadmap-scroll[data-panning="true"] * { cursor: grabbing !important; }
.atlas-roadmap-scroll[data-panning="true"] .atlas-roadmap-grid > :not(.atlas-grid-corner):not(.atlas-lane-label) {
  transform: translateX(var(--atlas-drag-x, 0px));
  will-change: transform;
}
.atlas-roadmap-grid {
  display: grid;
  grid-template-columns: minmax(240px, 340px) repeat(var(--atlas-month-count, 6), minmax(92px, 1fr));
  width: 100%;
  min-width: calc(340px + var(--atlas-month-count, 6) * 92px);
  background: color-mix(in srgb, var(--atlas-bg) 43%, transparent);
}
.atlas-grid-corner,
.atlas-month-head,
.atlas-quarter-head {
  background: color-mix(in srgb, var(--atlas-accent) 9%, var(--atlas-surface));
  border-bottom: 1px solid color-mix(in srgb, var(--atlas-accent) 17%, var(--atlas-line));
}
.atlas-grid-corner {
  position: sticky;
  left: 0;
  z-index: 4;
  min-width: 0;
  border-right: 1px solid color-mix(in srgb, var(--atlas-accent) 18%, var(--atlas-line));
}
.atlas-grid-corner-top {
  display: flex;
  align-items: center;
  min-height: 42px;
  padding: 0 14px;
  background: color-mix(in srgb, var(--atlas-accent) 13%, var(--atlas-surface));
}
.atlas-view-tabs {
  display: flex;
  align-items: center;
  gap: 18px;
  height: 42px;
}
.atlas-view-tab {
  position: relative;
  height: 42px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--atlas-muted);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: .085em;
  line-height: 1.2;
  text-transform: uppercase;
  white-space: nowrap;
  transition: color 120ms ease;
}
.atlas-view-tab:hover { color: var(--atlas-text); }
.atlas-view-tab[data-active="true"] { color: var(--atlas-text); }
.atlas-view-tab[data-active="true"]::after {
  content: '';
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 2px;
  border-radius: 2px 2px 0 0;
  background: var(--atlas-accent);
}
.atlas-quarter-head {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 42px;
  padding: 0 12px;
  border-left: 1px solid color-mix(in srgb, var(--atlas-accent) 17%, var(--atlas-line));
  color: color-mix(in srgb, var(--atlas-text) 84%, var(--atlas-accent));
  font-size: 11px;
  font-weight: 650;
  letter-spacing: .12em;
  line-height: 1.4;
  text-align: center;
  text-transform: uppercase;
}
.atlas-grid-corner-month {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 38px;
  padding: 0 14px;
  color: var(--atlas-muted);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: .06em;
  text-transform: uppercase;
}
.atlas-grid-corner-month small {
  color: var(--atlas-muted);
  font-size: 9.5px;
  font-weight: 500;
  letter-spacing: .02em;
  font-variant-numeric: tabular-nums;
  opacity: .8;
}
.atlas-month-head {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0;
  min-height: 38px;
  padding: 4px 6px;
  border-left: 1px solid color-mix(in srgb, var(--atlas-muted) 17%, transparent);
  color: var(--atlas-text);
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: .03em;
  line-height: 1.35;
  white-space: nowrap;
}
.atlas-month-year { color: var(--atlas-muted); font-size: 8.5px; font-weight: 500; letter-spacing: .06em; opacity: .7; }
.atlas-month-head[data-today="true"] {
  background: color-mix(in srgb, var(--atlas-accent) 22%, var(--atlas-surface));
  box-shadow: inset 0 2px 0 var(--atlas-accent);
}
.atlas-month-head[data-today="true"] .atlas-month-label { color: var(--atlas-text); }
.atlas-month-head[data-today="true"]::after,
.atlas-month-cell[data-today="true"]::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: calc(var(--atlas-today, .5) * 100%);
  z-index: 1;
  width: 0;
  border-left: 1.5px dashed color-mix(in srgb, var(--atlas-text) 54%, transparent);
  pointer-events: none;
}
.atlas-month-head[data-today="true"]::after { opacity: .58; }
.atlas-month-cell[data-today="true"]::before { opacity: .38; }
.atlas-lane-label {
  position: sticky;
  left: 0;
  z-index: 3;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  min-width: 0;
  min-height: 50px;
  padding: 6px 12px 6px 13px;
  border-right: 1px solid color-mix(in srgb, var(--atlas-accent) 16%, var(--atlas-line));
  border-bottom: 1px solid color-mix(in srgb, var(--atlas-muted) 17%, transparent);
  background: color-mix(in srgb, var(--atlas-surface) 94%, var(--atlas-bg));
  transition: background-color 120ms ease;
}
.atlas-lane-label[data-alt="true"] { background: color-mix(in srgb, var(--atlas-accent) 4%, var(--atlas-surface)); }
.atlas-lane-label[data-context="true"] { color: var(--atlas-muted); }
.atlas-lane-label[data-depth="1"] { min-height: 44px; }
.atlas-lane-label[data-depth="1"] .atlas-lane-title { font-size: 11.5px; font-weight: 500; }
.atlas-lane-main {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  min-width: 0;
}
.atlas-lane-main .atlas-status-dot { margin-top: 5px; }
.atlas-lane-caret {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 22px;
  height: 22px;
  margin-inline-start: -4px;
  margin-top: -1px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--atlas-muted);
  transition: background-color 120ms ease, color 120ms ease;
}
.atlas-lane-caret:hover { background: var(--atlas-hover); color: var(--atlas-text); }
.atlas-lane-caret-empty { visibility: hidden; }
.atlas-lane-title {
  flex: 1;
  min-width: 0;
  padding: 2px 0;
  display: -webkit-box;
  overflow: hidden;
  border: 0;
  background: transparent;
  color: inherit;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.35;
  text-align: start;
  overflow-wrap: anywhere;
  text-overflow: clip;
  white-space: normal;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  transition: color 120ms ease;
}
.atlas-lane-label[data-context="true"] .atlas-lane-title { text-decoration: underline dotted color-mix(in srgb, var(--atlas-muted) 62%, transparent); text-underline-offset: 3px; }
.atlas-lane-title:hover { color: color-mix(in srgb, var(--atlas-accent) 72%, var(--atlas-text)); text-decoration: underline; text-underline-offset: 3px; }
.atlas-lane-percent {
  flex: none;
  margin-top: 1px;
  padding: 1px 5px;
  border-radius: 5px;
  background: color-mix(in srgb, var(--atlas-status-color) 10%, transparent);
  color: color-mix(in srgb, var(--atlas-muted) 82%, var(--atlas-text));
  font-size: 9.5px;
  font-variant-numeric: tabular-nums;
  line-height: 1.5;
}
.atlas-lane-meta {
  display: flex;
  gap: 4px;
  min-width: 0;
  overflow: hidden;
  color: var(--atlas-muted);
  font-size: 9px;
  line-height: 1.3;
  white-space: nowrap;
}
.atlas-lane-meta > span { overflow: hidden; text-overflow: ellipsis; }
.atlas-lane-window {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
  min-width: 0;
  color: var(--atlas-muted);
  font-size: 9px;
  line-height: 1.3;
  white-space: nowrap;
}
.atlas-lane-window > span:nth-child(2) { opacity: .6; }
.atlas-month-cell {
  position: relative;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  align-content: center;
  gap: 5px;
  min-width: 0;
  min-height: 50px;
  padding: 6px 9px 14px;
  border-right: 1px solid color-mix(in srgb, var(--atlas-muted) 13%, transparent);
  border-bottom: 1px solid color-mix(in srgb, var(--atlas-muted) 17%, transparent);
  background: color-mix(in srgb, var(--atlas-bg) 25%, transparent);
  transition: background-color 120ms ease;
}
.atlas-gantt-track {
  position: absolute;
  right: 7px;
  bottom: 7px;
  left: 7px;
  z-index: 1;
  height: 5px;
  pointer-events: none;
}
.atlas-gantt-bar {
  position: absolute;
  top: 0;
  bottom: 0;
  min-width: 5px;
  border-radius: 999px;
  background: var(--atlas-status-color);
  opacity: .82;
}
.atlas-gantt-bar[data-open="true"] {
  border-right: 2px dashed var(--atlas-status-color);
  background: color-mix(in srgb, var(--atlas-status-color) 52%, transparent);
  opacity: .9;
}
.atlas-gantt-bar[data-aggregate="true"] { opacity: .58; }
.atlas-month-cell[data-alt="true"] { background: color-mix(in srgb, var(--atlas-accent) 3%, var(--atlas-bg)); }
.atlas-month-cell:hover { background: color-mix(in srgb, var(--atlas-accent) 8%, var(--atlas-bg)); }
.atlas-month-cell[data-today="true"] { background: color-mix(in srgb, var(--atlas-accent) 10%, var(--atlas-bg)); }
.atlas-lane-label[data-depth="1"] + .atlas-month-cell { min-height: 44px; }
.atlas-activity {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-height: 23px;
  padding: 2px 6px;
  border: 1px solid color-mix(in srgb, var(--atlas-status-color) 42%, transparent);
  border-radius: 999px;
  background: color-mix(in srgb, var(--atlas-status-color) 12%, var(--atlas-bg));
  color: color-mix(in srgb, var(--atlas-status-color) 58%, var(--atlas-text));
  font-size: 9.5px;
  line-height: 1.3;
  transition: background-color 120ms ease, border-color 120ms ease;
}
.atlas-activity:hover {
  border-color: color-mix(in srgb, var(--atlas-status-color) 68%, transparent);
  background: color-mix(in srgb, var(--atlas-status-color) 22%, var(--atlas-bg));
}
.atlas-activity .atlas-status-dot { width: 6px; height: 6px; box-shadow: none; }
.atlas-activity b { font-size: 9px; font-weight: 600; font-variant-numeric: tabular-nums; }
.atlas-roadmap-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 5px 18px;
  padding: 9px 16px;
  border-top: 1px solid color-mix(in srgb, var(--atlas-accent) 15%, var(--atlas-line));
  background: color-mix(in srgb, var(--atlas-accent) 5%, var(--atlas-surface));
  color: var(--atlas-muted);
  font-size: 10px;
  line-height: 1.5;
}
.atlas-roadmap-foot > span:first-child { max-width: 50%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--atlas-text); }

/* Empty / loading */
.atlas-empty {
  display: flex;
  align-items: center;
  gap: 22px;
  min-height: 150px;
  padding: 24px 26px;
  border: 1px dashed color-mix(in srgb, var(--atlas-accent) 30%, var(--atlas-line));
  border-radius: 18px;
  background: color-mix(in srgb, var(--atlas-surface) 54%, transparent);
}
.atlas-empty-art {
  display: grid;
  grid-template-columns: repeat(3, 16px);
  align-items: end;
  gap: 6px;
  flex: none;
  width: 92px;
  height: 76px;
  padding: 15px 16px;
  border: 1px solid color-mix(in srgb, var(--atlas-accent) 30%, var(--atlas-line));
  border-radius: 15px;
  background: linear-gradient(145deg, color-mix(in srgb, var(--atlas-accent) 18%, var(--atlas-surface)), color-mix(in srgb, var(--atlas-surface) 84%, transparent));
}
.atlas-empty-art span { display: block; border-radius: 5px 5px 2px 2px; background: color-mix(in srgb, var(--atlas-accent) 56%, transparent); }
.atlas-empty-art span:nth-child(1) { height: 29px; opacity: .65; }
.atlas-empty-art span:nth-child(2) { height: 42px; opacity: .9; }
.atlas-empty-art span:nth-child(3) { height: 21px; opacity: .5; }
.atlas-empty h2 { color: var(--atlas-text); font-size: 17px; font-weight: 600; line-height: 1.4; }
.atlas-empty p { max-width: 680px; margin-top: 5px; color: var(--atlas-muted); font-size: 12px; line-height: 1.65; }
.atlas-empty p:empty { display: none; }
.atlas-empty > div:last-child { min-width: 0; }
.atlas-empty .atlas-primary-button { margin-top: 12px; }
.atlas-empty[data-kind="loading"] { border-style: solid; }
.atlas-empty[data-kind="loading"] .atlas-empty-art { animation: atlas-breathe 1.4s ease-in-out infinite; }
@keyframes atlas-breathe { 50% { opacity: .55; transform: translateY(-2px); } }
@keyframes atlas-enter { from { opacity: .65; transform: translateY(3px); } to { opacity: 1; transform: translateY(0); } }

/* Detail sheet */
.atlas-modal-layer {
  position: fixed;
  inset: 0;
  z-index: 1500;
  display: flex;
  justify-content: flex-end;
  box-sizing: border-box;
  padding-top: var(--dsh-frame-top-clearance, 0px);
  background: color-mix(in srgb, var(--atlas-bg) 66%, transparent);
}
.atlas-detail {
  display: flex;
  flex-direction: column;
  align-self: stretch;
  width: min(465px, calc(100vw - 26px));
  max-height: calc(100vh - 26px - var(--dsh-frame-top-clearance, 0px));
  margin: 13px;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--atlas-accent) 28%, var(--atlas-line));
  border-radius: 18px;
  background: var(--dsw-alias-bg-overlay, var(--atlas-surface));
  box-shadow: 0 28px 80px -28px color-mix(in srgb, var(--atlas-muted) 55%, transparent);
  animation: atlas-slide-in 180ms cubic-bezier(.2, .8, .2, 1);
}
@keyframes atlas-slide-in { from { opacity: .5; transform: translateX(18px); } to { opacity: 1; transform: translateX(0); } }
.atlas-detail-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 19px 18px 15px 21px;
  border-bottom: 1px solid var(--atlas-line);
  background:
    radial-gradient(ellipse 110% 130% at 10% 0%, color-mix(in srgb, var(--atlas-accent) 18%, transparent), transparent 70%),
    var(--dsw-alias-bg-overlay, var(--atlas-surface));
}
.atlas-detail-heading { min-width: 0; }
.atlas-detail-heading h2 {
  margin-top: 7px;
  color: var(--atlas-text);
  font-size: 21px;
  font-weight: 600;
  letter-spacing: -.015em;
  line-height: 1.35;
  overflow-wrap: anywhere;
}
.atlas-detail-badges { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 10px; }
.atlas-status-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 9px 3px 7px;
  border: 1px solid color-mix(in srgb, var(--atlas-status-color) 38%, var(--atlas-line));
  border-radius: 999px;
  background: color-mix(in srgb, var(--atlas-status-color) 10%, transparent);
  color: color-mix(in srgb, var(--atlas-status-color) 48%, var(--atlas-text));
  font-size: 10.5px;
  line-height: 1.45;
  white-space: nowrap;
}
.atlas-detail-close { margin-top: 2px; }
.atlas-detail-body {
  display: flex;
  flex-direction: column;
  gap: 17px;
  padding: 18px 21px 24px;
  overflow: auto;
  overscroll-behavior: contain;
}
.atlas-detail-progress {
  padding: 12px 14px 14px;
  border: 1px solid color-mix(in srgb, var(--atlas-status-color) 24%, var(--atlas-line));
  border-radius: 12px;
  background: color-mix(in srgb, var(--atlas-status-color) 6%, transparent);
}
.atlas-detail-progress-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 9px;
  color: var(--atlas-muted);
  font-size: 11px;
}
.atlas-detail-progress-top strong { color: var(--atlas-text); font-size: 24px; font-weight: 500; line-height: 1; font-variant-numeric: tabular-nums; }
.atlas-detail-progress .atlas-progress { height: 7px; }
.atlas-detail-meta {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px 16px;
  margin: 0;
}
.atlas-detail-meta > div { min-width: 0; padding-bottom: 9px; border-bottom: 1px solid color-mix(in srgb, var(--atlas-line) 70%, transparent); }
.atlas-detail-meta dt { margin-bottom: 2px; color: var(--atlas-muted); font-size: 9.5px; font-weight: 600; letter-spacing: .09em; text-transform: uppercase; }
.atlas-detail-meta dd { margin: 0; color: var(--atlas-text); font-size: 11.5px; line-height: 1.5; overflow-wrap: anywhere; }
.atlas-detail-section h3 {
  margin-bottom: 7px;
  color: var(--atlas-muted);
  font-size: 10px;
  font-weight: 650;
  letter-spacing: .1em;
  text-transform: uppercase;
}
.atlas-detail-section p { color: var(--atlas-text); font-size: 12px; line-height: 1.7; overflow-wrap: anywhere; }
.atlas-detail-pre { white-space: pre-wrap; }
.atlas-detail-note {
  padding: 11px 13px;
  border-left: 2px solid var(--atlas-accent);
  border-radius: 0 10px 10px 0;
  background: color-mix(in srgb, var(--atlas-accent) 7%, transparent);
}
.atlas-muted { color: var(--atlas-muted) !important; }
.atlas-history-list { display: flex; flex-direction: column; gap: 9px; margin: 0; padding: 0; list-style: none; }
.atlas-history-list > li {
  padding: 10px 11px;
  border: 1px solid var(--atlas-line);
  border-radius: 10px;
  background: color-mix(in srgb, var(--atlas-surface) 56%, transparent);
}
.atlas-history-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.atlas-history-head time { color: var(--atlas-muted); font-size: 10px; font-variant-numeric: tabular-nums; }
.atlas-history-progress { display: flex; align-items: center; gap: 9px; margin-top: 7px; color: var(--atlas-muted); font-size: 10px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.atlas-history-progress .atlas-progress { flex: 1; height: 4px; }
.atlas-history-list p { margin-top: 6px; color: var(--atlas-text); font-size: 11px; line-height: 1.6; }

.atlas-notice {
  position: sticky;
  top: 8px;
  z-index: 6;
  padding: 8px 12px;
  border: 1px solid color-mix(in srgb, var(--atlas-status-color, var(--atlas-accent)) 34%, var(--atlas-line));
  border-radius: 11px;
  background: color-mix(in srgb, var(--atlas-status-color, var(--atlas-accent)) 8%, var(--atlas-surface));
  color: var(--atlas-text);
  font-size: 11.5px;
  line-height: 1.55;
  backdrop-filter: blur(7px);
}
.atlas-notice[data-tone="success"] { --atlas-status-color: var(--atlas-success); }
.atlas-notice[data-tone="error"] { --atlas-status-color: var(--atlas-danger); }
.atlas-notice[data-tone="info"] { --atlas-status-color: var(--atlas-accent); }
.atlas-detail-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 11px;
  border: 1px solid color-mix(in srgb, var(--atlas-accent) 22%, var(--atlas-line));
  border-radius: 12px;
  background: color-mix(in srgb, var(--atlas-accent) 5%, transparent);
}
.atlas-detail-action-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.atlas-detail-control { min-height: 32px; height: 32px; padding: 0 10px; }
.atlas-detail-control[data-pending="true"] {
  border-color: color-mix(in srgb, var(--atlas-warning) 42%, var(--atlas-line));
  color: var(--atlas-warning);
  opacity: 1;
}
.atlas-priority-control {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-inline-start: auto;
  color: var(--atlas-muted);
  font-size: 10.5px;
}
.atlas-priority-control .atlas-priority-select {
  width: auto;
  max-width: 112px;
  height: 30px;
  margin: 0;
  padding-inline: 7px;
  font-size: 11px;
}
.atlas-action-notice {
  margin: 0 !important;
  padding: 7px 9px;
  border: 1px solid color-mix(in srgb, var(--atlas-accent) 28%, var(--atlas-line));
  border-radius: 8px;
  background: color-mix(in srgb, var(--atlas-accent) 7%, transparent);
  color: var(--atlas-text);
  font-size: 10.5px;
  line-height: 1.5;
}
.atlas-action-notice[data-tone="success"] {
  border-color: color-mix(in srgb, var(--atlas-success) 37%, var(--atlas-line));
  background: color-mix(in srgb, var(--atlas-success) 8%, transparent);
}
.atlas-action-notice[data-tone="error"] {
  border-color: color-mix(in srgb, var(--atlas-danger) 42%, var(--atlas-line));
  background: color-mix(in srgb, var(--atlas-danger) 8%, transparent);
  color: var(--atlas-danger);
}
.atlas-discussion-input {
  display: block;
  width: 100%;
  min-height: 76px;
  resize: vertical;
  padding: 9px 10px;
  border: 1px solid var(--atlas-line);
  border-radius: 10px;
  outline: 0;
  background: color-mix(in srgb, var(--atlas-bg) 76%, transparent);
  color: var(--atlas-text);
  font: inherit;
  font-size: 12px;
  line-height: 1.55;
  transition: border-color 120ms ease, background-color 120ms ease;
}
.atlas-discussion-input:focus {
  border-color: color-mix(in srgb, var(--atlas-accent) 58%, var(--atlas-line));
  background: var(--atlas-bg);
}
.atlas-discussion-input::placeholder { color: color-mix(in srgb, var(--atlas-muted) 80%, transparent); }
.atlas-discussion-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}
.atlas-discussion-foot small { flex: 1 1 170px; color: var(--atlas-muted); font-size: 10px; line-height: 1.5; }
.atlas-discussion-foot .atlas-primary-button { min-height: 30px; height: 30px; padding-inline: 10px; font-size: 11px; }
.atlas-discussion-head { display: flex; align-items: center; gap: 7px; margin-bottom: 8px; }
.atlas-discussion-head h3 { margin-bottom: 0; }
.atlas-discussion-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--atlas-accent) 11%, transparent);
  color: var(--atlas-muted);
  font-size: 9.5px;
  font-variant-numeric: tabular-nums;
}
.atlas-discussion-empty { margin: 0 0 9px !important; color: var(--atlas-muted) !important; font-size: 10.5px; line-height: 1.55; }
.atlas-discussion-done-hint {
  margin: -1px 0 9px !important;
  padding: 6px 8px;
  border-left: 2px solid color-mix(in srgb, var(--atlas-warning) 58%, var(--atlas-line));
  border-radius: 0 7px 7px 0;
  background: color-mix(in srgb, var(--atlas-warning) 6%, transparent);
  color: var(--atlas-muted) !important;
  font-size: 10px;
  line-height: 1.55;
}
.atlas-discussion-history {
  max-height: 260px;
  margin-bottom: 11px;
  padding-right: 3px;
  overflow-y: auto;
  scrollbar-width: thin;
}
.atlas-annotation-list { display: flex; flex-direction: column; gap: 8px; margin: 0; padding: 0; list-style: none; }
.atlas-annotation {
  padding: 9px 10px;
  border: 1px solid var(--atlas-line);
  border-radius: 10px;
  background: color-mix(in srgb, var(--atlas-surface) 60%, transparent);
}
.atlas-annotation[data-resolved="true"] { border-color: color-mix(in srgb, var(--atlas-accent) 22%, var(--atlas-line)); }
.atlas-annotation-head { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; margin-bottom: 5px; color: var(--atlas-muted); font-size: 9.5px; }
.atlas-annotation-head strong { color: var(--atlas-text); font-size: 10px; font-weight: 600; }
.atlas-annotation-head time { margin-inline-start: auto; color: var(--atlas-muted); font-size: 9.5px; font-variant-numeric: tabular-nums; }
.atlas-annotation-state {
  padding: 1px 6px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--atlas-success) 10%, transparent);
  color: var(--atlas-success);
  font-size: 9px;
  line-height: 1.5;
}
.atlas-annotation-text {
  margin: 0 !important;
  color: var(--atlas-text) !important;
  font-size: 11.5px !important;
  line-height: 1.65 !important;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.atlas-annotation-reply {
  margin-top: 9px;
  padding: 8px 0 0 10px;
  border-top: 1px solid color-mix(in srgb, var(--atlas-line) 75%, transparent);
  border-left: 2px solid color-mix(in srgb, var(--atlas-accent) 55%, var(--atlas-line));
  border-radius: 0 0 0 8px;
}

.atlas-roadmap-grid[data-unit="minute"] {
  grid-template-columns: minmax(240px, 340px) repeat(var(--atlas-month-count, 15), minmax(36px, 1fr));
  min-width: calc(340px + var(--atlas-month-count, 15) * 36px);
}
.atlas-roadmap-grid[data-unit="minute"] .atlas-month-head {
  min-height: 34px;
  padding: 4px 2px;
  font-size: 10px;
  letter-spacing: 0;
}
.atlas-roadmap-grid[data-unit="minute"] .atlas-quarter-head {
  min-height: 38px;
  font-size: 10px;
  letter-spacing: .055em;
}
.atlas-roadmap-grid[data-unit="minute"] .atlas-grid-corner-top,
.atlas-roadmap-grid[data-unit="minute"] .atlas-view-tabs,
.atlas-roadmap-grid[data-unit="minute"] .atlas-view-tab { height: 38px; min-height: 38px; }
.atlas-roadmap-grid[data-unit="minute"] .atlas-grid-corner-month { min-height: 34px; }
.atlas-roadmap-grid[data-unit="minute"] .atlas-month-cell {
  min-height: 46px;
  justify-content: center;
  padding: 4px 3px 12px;
}
.atlas-roadmap-grid[data-unit="minute"] .atlas-gantt-track { right: 3px; bottom: 5px; left: 3px; height: 4px; }
.atlas-roadmap-grid[data-unit="minute"] .atlas-activity { padding: 2px 4px; }
.atlas-roadmap-grid[data-unit="minute"] .atlas-activity b { font-size: 8.5px; }

.atlas-roadmap-grid[data-unit="hour"] {
  grid-template-columns: minmax(240px, 340px) repeat(var(--atlas-month-count, 12), minmax(56px, 1fr));
  min-width: calc(340px + var(--atlas-month-count, 12) * 56px);
}
.atlas-roadmap-grid[data-unit="hour"] .atlas-month-head {
  min-height: 36px;
  padding: 4px 2px;
  font-size: 10px;
  letter-spacing: 0;
}
.atlas-roadmap-grid[data-unit="hour"] .atlas-quarter-head {
  min-height: 40px;
  font-size: 10px;
  letter-spacing: .055em;
}
.atlas-roadmap-grid[data-unit="hour"] .atlas-month-cell { gap: 4px; padding: 5px 4px 13px; }
.atlas-roadmap-grid[data-unit="hour"] .atlas-gantt-track { right: 4px; left: 4px; }
.atlas-roadmap-grid[data-unit="hour"] .atlas-activity { padding: 2px 5px; }

.atlas-modal-layer.atlas-new-task-layer {
  align-items: center;
  justify-content: center;
  padding: calc(var(--dsh-frame-top-clearance, 0px) + 18px) 16px 18px;
  overflow: auto;
}
.atlas-new-task {
  display: flex;
  flex-direction: column;
  width: min(570px, calc(100vw - 28px));
  max-height: calc(100vh - var(--dsh-frame-top-clearance, 0px) - 36px);
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--atlas-accent) 28%, var(--atlas-line));
  border-radius: 18px;
  background: var(--dsw-alias-bg-overlay, var(--atlas-surface));
  box-shadow: 0 28px 80px -28px color-mix(in srgb, var(--atlas-muted) 55%, transparent);
  animation: atlas-enter 170ms ease-out;
}
.atlas-new-task-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 18px 14px 22px;
  border-bottom: 1px solid var(--atlas-line);
  background:
    radial-gradient(ellipse 110% 130% at 8% 0%, color-mix(in srgb, var(--atlas-accent) 18%, transparent), transparent 70%),
    var(--dsw-alias-bg-overlay, var(--atlas-surface));
}
.atlas-new-task-header h2 {
  margin-top: 6px;
  color: var(--atlas-text);
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -.015em;
  line-height: 1.35;
}
.atlas-new-task-header p {
  max-width: 440px;
  margin-top: 5px;
  color: var(--atlas-muted);
  font-size: 11.5px;
  line-height: 1.65;
}
.atlas-new-task-form {
  display: flex;
  flex-direction: column;
  gap: 13px;
  padding: 17px 22px 20px;
  overflow: auto;
  overscroll-behavior: contain;
}
.atlas-form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.atlas-form-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  color: var(--atlas-muted);
  font-size: 11px;
  line-height: 1.4;
}
.atlas-form-field > span {
  color: var(--atlas-muted);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: .03em;
}
.atlas-form-field em { color: var(--atlas-danger); font-style: normal; }
.atlas-form-input,
.atlas-form-select {
  box-sizing: border-box;
  width: 100%;
  min-height: 36px;
  padding: 0 10px;
  border: 1px solid var(--atlas-line);
  border-radius: 10px;
  outline: 0;
  background: color-mix(in srgb, var(--atlas-bg) 76%, transparent);
  color: var(--atlas-text);
  font: inherit;
  font-size: 12px;
  line-height: 1.5;
  transition: border-color 120ms ease, background-color 120ms ease;
}
.atlas-form-textarea {
  min-height: 82px;
  padding: 9px 10px;
  resize: vertical;
}
.atlas-form-input:focus,
.atlas-form-select:focus {
  border-color: color-mix(in srgb, var(--atlas-accent) 58%, var(--atlas-line));
  background: var(--atlas-bg);
}
.atlas-form-input::placeholder { color: color-mix(in srgb, var(--atlas-muted) 80%, transparent); }
.atlas-form-select option { background: var(--dsw-alias-bg-overlay, var(--atlas-surface)); color: var(--atlas-text); }
.atlas-form-hint {
  margin: -5px 0 0;
  color: var(--atlas-muted);
  font-size: 10px;
  line-height: 1.55;
}
.atlas-form-error {
  margin: 0;
  padding: 8px 10px;
  border: 1px solid color-mix(in srgb, var(--atlas-danger) 42%, var(--atlas-line));
  border-radius: 9px;
  background: color-mix(in srgb, var(--atlas-danger) 8%, transparent);
  color: var(--atlas-danger);
  font-size: 11px;
  line-height: 1.5;
}
.atlas-new-task-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 4px;
}
@media (max-width: 620px) {
  .atlas-form-grid { grid-template-columns: 1fr; }
  .atlas-new-task-header { padding: 16px 12px 12px 16px; }
  .atlas-new-task-form { padding: 14px 16px 16px; }
}

@container atlas-column (max-width: 230px) {
  .atlas-column-head { padding-top: 14px; }
  .atlas-column-count { font-size: 24px; }
  .atlas-column-head h2 { margin-bottom: 7px; font-size: 13px; letter-spacing: .045em; }
  .atlas-column-pill { gap: 4px; padding-inline: 6px; font-size: 8.5px; letter-spacing: .025em; }
  .atlas-group-head { min-height: 48px; gap: 6px; padding: 7px 6px 7px 8px; }
  .atlas-group-main strong { font-size: 11.5px; }
  .atlas-group-count { font-size: 9px; }
  .atlas-group-caret { width: 22px; height: 22px; }
  .atlas-task-open { padding: 9px 7px 6px; }
  .atlas-task-actions { gap: 3px; padding: 0 5px 6px 7px; }
  .atlas-task-action { width: 28px; height: 28px; }
  .atlas-priority-select { height: 28px; max-width: 78px; padding-inline: 3px 2px; font-size: 9.5px; }
  .atlas-task-name { font-size: 11.5px; }
  .atlas-task-updated { display: none; }
  .atlas-task-row-meta { gap: 5px; padding-inline-start: 0; }
  .atlas-column-body { gap: 8px; }
}

@media (max-width: 980px) {
  .atlas-header { flex-direction: column; }
  .atlas-header-side { align-items: flex-start; flex-basis: auto; width: 100%; }
  .atlas-session-picker { max-width: 100%; }
  .atlas-title-rule { display: none; }
  .atlas-roadmap-tools-right { justify-content: flex-start; margin-inline-start: 0; }
  .atlas-board-columns { grid-template-columns: repeat(var(--atlas-columns, 5), minmax(238px, 82vw)); }
}
@media (max-width: 620px) {
  .atlas-shell { padding-inline: 13px; }
  .atlas-empty { align-items: flex-start; flex-direction: column; gap: 14px; }
  .atlas-detail-meta { grid-template-columns: 1fr; }
  .atlas-board-toolbar-right { flex-basis: 100%; justify-content: flex-start; }
  .atlas-search { max-width: none; }
  .atlas-control-button { padding-inline: 9px; }
  .atlas-roadmap-grid { grid-template-columns: 220px repeat(var(--atlas-month-count, 6), minmax(118px, 1fr)); min-width: calc(220px + var(--atlas-month-count, 6) * 118px); }
}
@media (prefers-reduced-motion: reduce) {
  .atlas-page *,
  .atlas-page *::before,
  .atlas-page *::after {
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}
`;

// dsh-task-board/src/client/i18n.ts
var zh = {
  "nav.board": "\u4EFB\u52A1\u770B\u677F",
  "nav.roadmap": "\u4EFB\u52A1\u8DEF\u7EBF\u56FE",
  "eyebrow.board": "TASK BOARD \xB7 \u591A\u72B6\u6001\u603B\u89C8",
  "eyebrow.roadmap": "PROGRESS TRACKER \xB7 \u56E2\u961F\u4E0E\u6708\u4EFD",
  "title.board": "\u4EFB\u52A1\u770B\u677F",
  "title.roadmap": "\u4EFB\u52A1\u8DEF\u7EBF\u56FE",
  "description.board": "\u628A\u540C\u4E00\u4F1A\u8BDD\u91CC\u7684\u5168\u90E8\u4EFB\u52A1\u94FA\u5F00\uFF1A\u6309\u72B6\u6001\u5206\u680F\uFF0C\u5FEB\u901F\u770B\u6E05\u63A8\u8FDB\u3001\u963B\u585E\u4E0E\u5B8C\u6210\u3002",
  "description.roadmap": "\u50CF\u8FDB\u5EA6\u8FFD\u8E2A\u5668\u4E00\u6837\u770B\u8BA1\u5212\uFF1A\u4EFB\u52A1\u7EC4\u6CBF\u6708\u4EFD\u5C55\u5F00\uFF0C\u4ECA\u5929\u4E0E\u6BCF\u9879\u6D3B\u52A8\u90FD\u7559\u5728\u65F6\u95F4\u8F74\u4E0A\u3002",
  "header.dataSource": "\u6570\u636E\u6765\u6E90",
  "header.sessionAria": "\u9009\u62E9\u4EFB\u52A1\u770B\u677F\u7684\u6570\u636E\u6765\u6E90\u4F1A\u8BDD",
  "header.projectSource": "\u9879\u76EE",
  "header.workspace": "\u5DE5\u4F5C\u533A",
  "header.ungrouped": "\u672A\u5206\u7EC4",
  "header.allWorkspaces": "\u5168\u90E8\u5DE5\u4F5C\u533A",
  "header.workspaceAria": "\u9009\u62E9\u8981\u67E5\u770B\u7684\u5DE5\u4F5C\u533A",
  "header.projectAria": "\u9009\u62E9\u8981\u67E5\u770B\u7684\u4EFB\u52A1\u6811\u6216\u9879\u76EE",
  "header.allProjects": "\u5168\u90E8\u9879\u76EE\uFF08{count}\uFF09",
  "header.noSession": "\u672A\u9009\u62E9\u4F1A\u8BDD",
  "header.stats": "{plans} \u4E2A\u8BA1\u5212 \xB7 {branches} \u4E2A\u5206\u652F \xB7 {tasks} \u9879\u4EFB\u52A1",
  "header.refresh": "\u91CD\u65B0\u8F7D\u5165\u5F53\u524D\u4F1A\u8BDD\u7684\u4EFB\u52A1",
  "header.backToSession": "\u8FD4\u56DE\u4F1A\u8BDD",
  "header.switchBoard": "\u4EFB\u52A1\u770B\u677F",
  "header.switchRoadmap": "\u4EFB\u52A1\u8DEF\u7EBF\u56FE",
  "header.switchAria": "\u5207\u6362\u4EFB\u52A1\u89C6\u56FE",
  "common.loading": "\u6B63\u5728\u8BFB\u53D6\u5F53\u524D\u4F1A\u8BDD\u7684\u65F6\u95F4\u7EBF\u2026",
  "common.noSessions": "\u8FD8\u6CA1\u6709\u53EF\u7528\u7684\u4F1A\u8BDD\u3002\u5148\u5728\u5DE6\u4FA7\u6253\u5F00\u4E00\u4E2A\u4F1A\u8BDD\uFF0C\u518D\u521B\u5EFA\u4EFB\u52A1\u6811\u3002",
  "common.searchPlaceholder": "\u641C\u7D22\u4EFB\u52A1\u3001\u5206\u7C7B\u6216\u63CF\u8FF0\u2026",
  "common.searchLabel": "\u641C\u7D22\u4EFB\u52A1\u3001\u5206\u7C7B\u6216\u63CF\u8FF0",
  "common.filter": "\u7B5B\u9009",
  "common.filterCount": "\u7B5B\u9009 {count}",
  "common.filters": "\u6309\u72B6\u6001\u7B5B\u9009",
  "common.filterHint": "\u52FE\u9009\u8981\u663E\u793A\u7684\u4EFB\u52A1\u72B6\u6001\u3002",
  "common.clearFilters": "\u6E05\u9664\u7B5B\u9009",
  "common.clearAll": "\u6E05\u9664\u641C\u7D22\u548C\u7B5B\u9009",
  "common.expandAll": "\u5C55\u5F00\u6240\u6709\u5206\u7C7B",
  "common.collapseAll": "\u6536\u8D77\u6240\u6709\u5206\u7C7B",
  "common.expandAllShort": "\u5168\u90E8\u5C55\u5F00",
  "common.collapseAllShort": "\u5168\u90E8\u6536\u8D77",
  "common.close": "\u5173\u95ED",
  "common.cancel": "\u53D6\u6D88",
  "status.active": "\u8FDB\u884C\u4E2D",
  "status.pending": "\u5F85\u5904\u7406",
  "status.blocked": "\u5DF2\u963B\u585E",
  "status.paused": "\u5DF2\u6682\u505C",
  "status.done": "\u5DF2\u5B8C\u6210",
  "status.retired": "\u5DF2\u79FB\u9664",
  "status.active.caption": "ACTIVE \xB7 \u6B63\u5728\u63A8\u8FDB",
  "status.pending.caption": "PENDING \xB7 \u7B49\u5F85\u5F00\u59CB",
  "status.blocked.caption": "BLOCKED \xB7 \u9700\u8981\u5904\u7406",
  "status.paused.caption": "PAUSED \xB7 \u6682\u7F13\u63A8\u8FDB",
  "status.done.caption": "DONE \xB7 \u5DF2\u7ECF\u5B8C\u6210",
  "board.column.empty": "\u6B64\u72B6\u6001\u6682\u65E0\u4EFB\u52A1",
  "board.kind.plan": "\u8BA1\u5212",
  "board.kind.branch": "\u4EFB\u52A1\u5206\u652F",
  "board.groupCount": "{count} \u9879",
  "board.progress": "\u8FDB\u5EA6 {percent}%",
  "board.updatedAt": "\u66F4\u65B0\u4E8E {time}",
  "board.priority": "\u4F18\u5148\u7EA7 {priority}",
  "board.unprioritized": "\u672A\u8BBE\u7F6E\u4F18\u5148\u7EA7",
  "board.columnsAria": "\u4EFB\u52A1\u72B6\u6001\u5217",
  "board.bulkAria": "\u5206\u7C7B\u5C55\u5F00\u4E0E\u6536\u8D77",
  "board.taskRowAria": "\u67E5\u770B\u4EFB\u52A1\u8BE6\u60C5\uFF1A{title}",
  "empty.noTree.title": "\u5F53\u524D\u4F1A\u8BDD\u8FD8\u6CA1\u6709\u4EFB\u52A1\u6811",
  "empty.noTree.body": "\u8BA9\u4EE3\u7406\u7528 timeline_tree \u89C4\u5212\u4EFB\u52A1\uFF0C\u6216\u5728\u5DE6\u4FA7\u5207\u6362\u5230\u6709\u4EFB\u52A1\u7684\u4F1A\u8BDD\u3002\u65B0\u7684\u65F6\u95F4\u7EBF\u6570\u636E\u4F1A\u81EA\u52A8\u51FA\u73B0\u5728\u8FD9\u91CC\u3002",
  "empty.noMatch.title": "\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u4EFB\u52A1",
  "empty.noMatch.body": "\u8BD5\u8BD5\u66F4\u77ED\u7684\u5173\u952E\u8BCD\uFF0C\u6216\u8005\u6062\u590D\u5168\u90E8\u72B6\u6001\u7B5B\u9009\u3002",
  "roadmap.period.1q": "1 \u5B63\u5EA6",
  "roadmap.period.2q": "2 \u5B63\u5EA6",
  "roadmap.period.year": "\u5168\u5E74",
  "roadmap.period.minute": "\u5206\u949F",
  "roadmap.period.minuteHint": "15 \u5206\u949F\u7A97\u53E3\uFF0C1 \u5206\u949F\u523B\u5EA6",
  "roadmap.period.hour": "\u5C0F\u65F6",
  "roadmap.period.hourHint": "12 \u5C0F\u65F6\u7A97\u53E3\uFF0C1 \u5C0F\u65F6\u523B\u5EA6",
  "roadmap.prev": "\u4E0A\u4E00\u5B63\u5EA6",
  "roadmap.next": "\u4E0B\u4E00\u5B63\u5EA6",
  "roadmap.prevMinute": "\u524D 15 \u5206\u949F",
  "roadmap.nextMinute": "\u540E 15 \u5206\u949F",
  "roadmap.prevHour": "\u524D 12 \u5C0F\u65F6",
  "roadmap.nextHour": "\u540E 12 \u5C0F\u65F6",
  "roadmap.prevWindow": "\u5411\u524D\u5E73\u79FB\u4E00\u4E2A\u7A97\u53E3",
  "roadmap.nextWindow": "\u5411\u540E\u5E73\u79FB\u4E00\u4E2A\u7A97\u53E3",
  "roadmap.current": "\u5F53\u524D\u5B63\u5EA6",
  "roadmap.resetView": "\u56DE\u5230\u5F53\u524D",
  "roadmap.latest": "\u6700\u65B0\u6D3B\u52A8",
  "roadmap.tickMinute": "1 \u5206\u949F\u523B\u5EA6",
  "roadmap.tickPrefix": "\u523B\u5EA6",
  "roadmap.zoom": "\u8FDE\u7EED\u7F29\u653E",
  "roadmap.zoomAria": "\u8FDE\u7EED\u7F29\u653E\u65F6\u95F4\u523B\u5EA6",
  "roadmap.zoomIn": "\u653E\u5927\u65F6\u95F4\u523B\u5EA6",
  "roadmap.zoomOut": "\u7F29\u5C0F\u65F6\u95F4\u523B\u5EA6",
  "roadmap.dragHint": "\u5DE6\u53F3\u62D6\u52A8\u65F6\u95F4\u8F74\u53EF\u5E73\u79FB",
  "roadmap.wheelHint": "\u5728\u65F6\u95F4\u533A\u57DF\u6EDA\u52A8\u6EDA\u8F6E\u7F29\u653E",
  "roadmap.view.groups": "\u4EFB\u52A1\u7EC4",
  "roadmap.view.tasks": "\u5168\u90E8\u4EFB\u52A1",
  "roadmap.viewAria": "\u8DEF\u7EBF\u56FE\u884C\u7C7B\u578B",
  "roadmap.controlsAria": "\u8DEF\u7EBF\u56FE\u7684\u641C\u7D22\u3001\u65F6\u95F4\u8303\u56F4\u548C\u7B5B\u9009",
  "roadmap.periodAria": "\u65F6\u95F4\u8303\u56F4",
  "roadmap.navAria": "\u65F6\u95F4\u5BFC\u822A",
  "roadmap.gridAria": "\u4EFB\u52A1\u4E0E\u6708\u4EFD\u8DEF\u7EBF\u56FE",
  "roadmap.column.groups": "\u4EFB\u52A1\u7EC4 / \u56E2\u961F",
  "roadmap.column.tasks": "\u4EFB\u52A1\u6E05\u5355",
  "roadmap.today": "\u4ECA\u5929",
  "roadmap.rangeStarted": "\u5F00\u59CB {time}",
  "roadmap.rangeCompleted": "\u5B8C\u6210 {time}",
  "roadmap.rangeOngoingShort": "\u8FDB\u884C\u4E2D",
  "roadmap.rangeTitleCompleted": "\u5F00\u59CB {start} \xB7 \u5B8C\u6210 {end}",
  "roadmap.rangeTitleOngoing": "\u5F00\u59CB {start} \xB7 \u6700\u8FD1\u66F4\u65B0 {end}",
  "roadmap.plan": "\u8BA1\u5212\uFF1A{title}",
  "roadmap.subtasks": "{count} \u9879\u5B50\u4EFB\u52A1",
  "roadmap.noChildren": "\u53F6\u4EFB\u52A1",
  "roadmap.cellAria": "{month}\uFF1A{summary}",
  "roadmap.cellEmpty": "\u65E0\u6D3B\u52A8",
  "roadmap.cellSummary": "{status} {count} \u9879",
  "roadmap.todayLine": "\u4ECA\u5929\u7684\u4F4D\u7F6E",
  "roadmap.more": "+{count}",
  "roadmap.legendAria": "\u72B6\u6001\u6570\u91CF\u56FE\u4F8B",
  "detail.title": "\u4EFB\u52A1\u8BE6\u60C5",
  "detail.close": "\u5173\u95ED\u4EFB\u52A1\u8BE6\u60C5",
  "detail.status": "\u72B6\u6001",
  "detail.priority": "\u4F18\u5148\u7EA7",
  "detail.progress": "\u8FDB\u5EA6",
  "detail.plan": "\u6240\u5C5E\u8BA1\u5212",
  "detail.parent": "\u4E0A\u7EA7\u4EFB\u52A1",
  "detail.noParent": "\u9876\u5C42\u4EFB\u52A1",
  "detail.created": "\u521B\u5EFA\u65F6\u95F4",
  "detail.updated": "\u6700\u8FD1\u66F4\u65B0",
  "detail.startedAt": "\u5F00\u59CB\u65F6\u95F4",
  "detail.completedAt": "\u5B8C\u6210\u65F6\u95F4",
  "detail.notStarted": "\u5C1A\u672A\u5F00\u59CB",
  "detail.notCompleted": "\u5C1A\u672A\u5B8C\u6210",
  "detail.weight": "\u6743\u91CD",
  "detail.mode": "\u6267\u884C\u65B9\u5F0F",
  "detail.description": "\u8BF4\u660E",
  "detail.details": "\u8BE6\u7EC6\u8BB0\u5F55",
  "detail.note": "\u6700\u65B0\u8FDB\u5C55",
  "detail.history": "\u8FDB\u5EA6\u5386\u53F2",
  "detail.discussionEmpty": "\u8FD8\u6CA1\u6709\u8BA8\u8BBA\u3002\u5728\u4E0B\u65B9\u5199\u4E0B\u7B2C\u4E00\u6761\u6D88\u606F\uFF0C\u4EE3\u7406\u7684\u56DE\u590D\u4E5F\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002",
  "detail.discussionDoneHint": "\u6B64\u4EFB\u52A1\u5DF2\u5B8C\u6210\u3002\u82E5\u8BA8\u8BBA\u786E\u8BA4\u9700\u8981\u589E\u6539\uFF0C\u4EE3\u7406\u4F1A\u5148\u5C06\u4EFB\u52A1\u91CD\u65B0\u6253\u5F00\u5E76\u4E0B\u8C03\u8FDB\u5EA6\uFF0C\u5B8C\u6210\u540E\u518D\u66F4\u65B0\u4E3A\u5DF2\u5B8C\u6210\u3002",
  "detail.annotationUser": "\u7528\u6237",
  "detail.annotationAgent": "\u4EE3\u7406",
  "detail.annotationControl": "\u72B6\u6001\u8BF7\u6C42",
  "detail.annotationResolved": "\u5DF2\u56DE\u590D",
  "detail.historyEmpty": "\u6682\u65E0\u5386\u53F2\u8BB0\u5F55\u3002",
  "detail.none": "\u6CA1\u6709\u5199\u4E0B\u8865\u5145\u8BF4\u660E\u3002",
  "detail.mode.serial": "\u987A\u5E8F",
  "detail.mode.parallel": "\u5E76\u884C",
  "detail.revisionProgress": "{before} \u2192 {after}",
  "detail.historyAt": "{time} \xB7 {status}",
  "action.quickAria": "\u4EFB\u52A1\u5FEB\u6377\u64CD\u4F5C",
  "action.discuss": "\u8BA8\u8BBA",
  "action.pause": "\u6682\u505C",
  "action.resume": "\u7EE7\u7EED",
  "action.pauseTask": "\u6682\u505C\u4EFB\u52A1",
  "action.resumeTask": "\u7EE7\u7EED\u4EFB\u52A1",
  "action.priority": "\u4F18\u5148\u7EA7",
  "action.priorityNone": "\u65E0\u4F18\u5148\u7EA7",
  "action.discussTitle": "\u7ED9\u4EFB\u52A1\u6DFB\u52A0\u8BA8\u8BBA",
  "action.discussionLabel": "\u8BA8\u8BBA\u5185\u5BB9",
  "action.discussionPlaceholder": "\u5199\u4E0B\u95EE\u9898\u3001\u53CD\u9988\u6216\u4E0B\u4E00\u6B65\u5EFA\u8BAE\u2026",
  "action.sendDiscussion": "\u53D1\u9001\u8BA8\u8BBA",
  "action.sendDiscussionHint": "\u4FDD\u5B58\u8BA8\u8BBA\uFF0C\u5E76\u63D0\u9192\u4EE3\u7406\u56DE\u5E94\u3002",
  "action.sending": "\u6B63\u5728\u53D1\u9001\u2026",
  "action.savedDiscussion": "\u8BA8\u8BBA\u5DF2\u4FDD\u5B58\u5E76\u901A\u77E5\u4EE3\u7406\u3002",
  "action.savedDiscussionUnnotified": "\u8BA8\u8BBA\u5DF2\u4FDD\u5B58\uFF0C\u4F46\u672A\u80FD\u901A\u77E5\u4EE3\u7406\uFF1B\u53EF\u5728\u4F1A\u8BDD\u4E2D\u7EE7\u7EED\u3002",
  "action.discussionFailed": "\u8BA8\u8BBA\u53D1\u9001\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002",
  "action.controlPauseRequested": "\u5DF2\u53D1\u9001\u6682\u505C\u8BF7\u6C42\uFF0C\u7B49\u5F85\u4EE3\u7406\u786E\u8BA4\u3002",
  "action.controlResumeRequested": "\u5DF2\u53D1\u9001\u7EE7\u7EED\u8BF7\u6C42\uFF0C\u7B49\u5F85\u4EE3\u7406\u786E\u8BA4\u3002",
  "action.controlRequestedUnnotified": "\u8BF7\u6C42\u5DF2\u8BB0\u5F55\uFF0C\u4F46\u672A\u80FD\u901A\u77E5\u4EE3\u7406\uFF1B\u53EF\u5728\u4F1A\u8BDD\u4E2D\u7EE7\u7EED\u3002",
  "action.controlFailed": "\u8BF7\u6C42\u53D1\u9001\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002",
  "action.prioritySaved": "\u4F18\u5148\u7EA7\u5DF2\u66F4\u65B0\u3002",
  "action.priorityFailed": "\u4F18\u5148\u7EA7\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002",
  "action.inheritedPriority": "\u7EE7\u627F\u81EA\u7236\u4EFB\u52A1",
  "action.waitingConfirm": "\u7B49\u5F85\u786E\u8BA4",
  "newTask.open": "\u65B0\u589E\u4EFB\u52A1",
  "newTask.title": "\u65B0\u589E\u4EFB\u52A1",
  "newTask.subtitle": "\u586B\u5199\u4EFB\u52A1\u4FE1\u606F\u5E76\u53D1\u9001\u7ED9\u4EE3\u7406\uFF1B\u4EE3\u7406\u4F7F\u7528\u65F6\u95F4\u7EBF\u5DE5\u5177\u521B\u5EFA\u540E\uFF0C\u4EFB\u52A1\u4F1A\u81EA\u52A8\u51FA\u73B0\u5728\u770B\u677F\u4E2D\u3002",
  "newTask.project": "\u9879\u76EE",
  "newTask.projectAria": "\u9009\u62E9\u65B0\u4EFB\u52A1\u6240\u5C5E\u9879\u76EE",
  "newTask.noProjects": "\u5F53\u524D\u4F1A\u8BDD\u8FD8\u6CA1\u6709\u4EFB\u52A1\u6811\uFF0C\u65E0\u6CD5\u65B0\u589E\u4EFB\u52A1\u3002",
  "newTask.parent": "\u7236\u4EFB\u52A1",
  "newTask.parentAria": "\u9009\u62E9\u65B0\u4EFB\u52A1\u7684\u7236\u4EFB\u52A1",
  "newTask.topLevel": "\u9876\u5C42\u4EFB\u52A1\uFF08\u65E0\u7236\u4EFB\u52A1\uFF09",
  "newTask.parentHint": "\u53EF\u9009\uFF1B\u9009\u62E9\u7236\u4EFB\u52A1\u540E\uFF0C\u65B0\u4EFB\u52A1\u4F1A\u4F5C\u4E3A\u5B83\u7684\u5B50\u4EFB\u52A1\u521B\u5EFA\u3002",
  "newTask.titleLabel": "\u4EFB\u52A1\u6807\u9898",
  "newTask.titlePlaceholder": "\u4F8B\u5982\uFF1A\u6574\u7406\u53D1\u5E03\u8BF4\u660E",
  "newTask.descriptionLabel": "\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09",
  "newTask.descriptionPlaceholder": "\u8865\u5145\u8303\u56F4\u3001\u9A8C\u6536\u6807\u51C6\u6216\u4E0A\u4E0B\u6587\u2026",
  "newTask.helper": "\u4EFB\u52A1\u7531\u4EE3\u7406\u901A\u8FC7\u65F6\u95F4\u7EBF\u5DE5\u5177\u521B\u5EFA\u4E3A\u5F85\u5904\u7406\u72B6\u6001\uFF1B\u521B\u5EFA\u540E\u53EF\u5728\u4EFB\u52A1\u5361\u4E0A\u8C03\u6574\u4F18\u5148\u7EA7\u3001\u8BA8\u8BBA\u6216\u6682\u505C/\u7EE7\u7EED\u3002",
  "newTask.cancel": "\u53D6\u6D88",
  "newTask.submit": "\u521B\u5EFA\u4EFB\u52A1",
  "newTask.sending": "\u6B63\u5728\u53D1\u9001\u8BF7\u6C42\u2026",
  "newTask.titleRequired": "\u8BF7\u586B\u5199\u4EFB\u52A1\u6807\u9898\u3002",
  "newTask.projectRequired": "\u8BF7\u9009\u62E9\u9879\u76EE\u3002",
  "newTask.failed": "\u65B0\u589E\u4EFB\u52A1\u8BF7\u6C42\u53D1\u9001\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002",
  "newTask.sent": "\u5DF2\u53D1\u9001\u65B0\u589E\u4EFB\u52A1\u8BF7\u6C42\uFF1B\u4EE3\u7406\u521B\u5EFA\u540E\u4F1A\u81EA\u52A8\u51FA\u73B0\u5728\u770B\u677F\u4E2D\u3002",
  "newTask.savedUnnotified": "\u65B0\u589E\u8BF7\u6C42\u5DF2\u8BB0\u5F55\uFF0C\u4F46\u672A\u80FD\u901A\u77E5\u4EE3\u7406\uFF1B\u8BF7\u5728\u4F1A\u8BDD\u4E2D\u7EE7\u7EED\u3002",
  "action.actionsAria": "\u4EFB\u52A1\u64CD\u4F5C"
};
var en = {
  "nav.board": "Task board",
  "nav.roadmap": "Task roadmap",
  "eyebrow.board": "TASK BOARD \xB7 MULTI-STATUS OVERVIEW",
  "eyebrow.roadmap": "PROGRESS TRACKER \xB7 TEAMS & MONTHS",
  "title.board": "Task board",
  "title.roadmap": "Task roadmap",
  "description.board": "Lay out every task in the same session by status and see what is moving, blocked, or done at a glance.",
  "description.roadmap": "Read plans like a progress tracker: task groups unfold across months, with today and every recorded activity on the axis.",
  "header.dataSource": "Data source",
  "header.sessionAria": "Choose the session shown in this task view",
  "header.projectSource": "Project",
  "header.workspace": "Workspace",
  "header.ungrouped": "Ungrouped",
  "header.allWorkspaces": "All workspaces",
  "header.workspaceAria": "Choose the workspace to show",
  "header.projectAria": "Choose the task tree or project to show",
  "header.allProjects": "All projects ({count})",
  "header.noSession": "No session selected",
  "header.stats": "{plans} plans \xB7 {branches} branches \xB7 {tasks} tasks",
  "header.refresh": "Reload this session\u2019s Timeline tasks",
  "header.backToSession": "Back to session",
  "header.switchBoard": "Task board",
  "header.switchRoadmap": "Task roadmap",
  "header.switchAria": "Switch task view",
  "common.loading": "Reading this session\u2019s Timeline\u2026",
  "common.noSessions": "No sessions yet. Open a session on the left and create a task tree first.",
  "common.searchPlaceholder": "Search tasks, groups, or descriptions\u2026",
  "common.searchLabel": "Search tasks, groups, or descriptions",
  "common.filter": "Filter",
  "common.filterCount": "Filter {count}",
  "common.filters": "Filter by status",
  "common.filterHint": "Select the task statuses to show.",
  "common.clearFilters": "Clear filters",
  "common.clearAll": "Clear search and filters",
  "common.expandAll": "Expand all categories",
  "common.collapseAll": "Collapse all categories",
  "common.expandAllShort": "Expand all",
  "common.collapseAllShort": "Collapse all",
  "common.close": "Close",
  "common.cancel": "Cancel",
  "status.active": "Active",
  "status.pending": "Pending",
  "status.blocked": "Blocked",
  "status.paused": "Paused",
  "status.done": "Done",
  "status.retired": "Retired",
  "status.active.caption": "ACTIVE \xB7 In progress",
  "status.pending.caption": "PENDING \xB7 Waiting to start",
  "status.blocked.caption": "BLOCKED \xB7 Needs attention",
  "status.paused.caption": "PAUSED \xB7 On hold",
  "status.done.caption": "DONE \xB7 Completed",
  "board.column.empty": "No tasks in this status",
  "board.kind.plan": "Plan",
  "board.kind.branch": "Task branch",
  "board.groupCount": "{count}",
  "board.progress": "Progress {percent}%",
  "board.updatedAt": "Updated {time}",
  "board.priority": "Priority {priority}",
  "board.unprioritized": "No priority",
  "board.columnsAria": "Task status columns",
  "board.bulkAria": "Category expand and collapse controls",
  "board.taskRowAria": "Open task details: {title}",
  "empty.noTree.title": "This session has no task tree yet",
  "empty.noTree.body": "Ask the agent to create a plan with timeline_tree, or pick a session with tasks on the left. New Timeline data appears here automatically.",
  "empty.noMatch.title": "No tasks match",
  "empty.noMatch.body": "Try a shorter keyword or restore all status filters.",
  "roadmap.period.1q": "1 quarter",
  "roadmap.period.2q": "2 quarters",
  "roadmap.period.year": "Year",
  "roadmap.period.minute": "Minutes",
  "roadmap.period.minuteHint": "15-minute window with 1-minute ticks",
  "roadmap.period.hour": "Hours",
  "roadmap.period.hourHint": "12-hour window with 1-hour ticks",
  "roadmap.prev": "Previous quarter",
  "roadmap.next": "Next quarter",
  "roadmap.prevMinute": "Previous 15 minutes",
  "roadmap.nextMinute": "Next 15 minutes",
  "roadmap.prevHour": "Previous 12 hours",
  "roadmap.nextHour": "Next 12 hours",
  "roadmap.prevWindow": "Pan one window backward",
  "roadmap.nextWindow": "Pan one window forward",
  "roadmap.current": "Current quarter",
  "roadmap.resetView": "Back to now",
  "roadmap.latest": "Latest activity",
  "roadmap.tickMinute": "1-minute ticks",
  "roadmap.tickPrefix": "Tick",
  "roadmap.zoom": "Zoom",
  "roadmap.zoomAria": "Continuous timeline zoom",
  "roadmap.zoomIn": "Zoom in timeline",
  "roadmap.zoomOut": "Zoom out timeline",
  "roadmap.dragHint": "Drag horizontally to pan",
  "roadmap.wheelHint": "Scroll over the timeline to zoom",
  "roadmap.view.groups": "Teams",
  "roadmap.view.tasks": "Deliverables",
  "roadmap.viewAria": "Roadmap row type",
  "roadmap.controlsAria": "Roadmap search, time range, and filters",
  "roadmap.periodAria": "Time range",
  "roadmap.navAria": "Time navigation",
  "roadmap.gridAria": "Task and month roadmap",
  "roadmap.column.groups": "Teams / task groups",
  "roadmap.column.tasks": "Task list",
  "roadmap.today": "Today",
  "roadmap.rangeStarted": "Started {time}",
  "roadmap.rangeCompleted": "Completed {time}",
  "roadmap.rangeOngoingShort": "in progress",
  "roadmap.rangeTitleCompleted": "Started {start} \xB7 completed {end}",
  "roadmap.rangeTitleOngoing": "Started {start} \xB7 last update {end}",
  "roadmap.plan": "Plan: {title}",
  "roadmap.subtasks": "{count} subtasks",
  "roadmap.noChildren": "Leaf task",
  "roadmap.cellAria": "{month}: {summary}",
  "roadmap.cellEmpty": "No activity",
  "roadmap.cellSummary": "{status} {count}",
  "roadmap.todayLine": "Position of today",
  "roadmap.more": "+{count}",
  "roadmap.legendAria": "Status totals legend",
  "detail.title": "Task details",
  "detail.close": "Close task details",
  "detail.status": "Status",
  "detail.priority": "Priority",
  "detail.progress": "Progress",
  "detail.plan": "Plan",
  "detail.parent": "Parent task",
  "detail.noParent": "Top-level task",
  "detail.created": "Created",
  "detail.updated": "Last updated",
  "detail.startedAt": "Started",
  "detail.completedAt": "Completed",
  "detail.notStarted": "Not started yet",
  "detail.notCompleted": "Not completed yet",
  "detail.weight": "Weight",
  "detail.mode": "Execution mode",
  "detail.description": "Description",
  "detail.details": "Details",
  "detail.note": "Latest note",
  "detail.history": "Progress history",
  "detail.discussionEmpty": "No discussion yet. Write the first message below; the agent's replies will appear here too.",
  "detail.discussionDoneHint": "This task is done. If the discussion confirms more or changed work, the agent first reopens it with a lower progress value, then marks it done again after the change is verified.",
  "detail.annotationUser": "User",
  "detail.annotationAgent": "Agent",
  "detail.annotationControl": "Control request",
  "detail.annotationResolved": "Replied",
  "detail.historyEmpty": "No history recorded yet.",
  "detail.none": "No extra description was recorded.",
  "detail.mode.serial": "Serial",
  "detail.mode.parallel": "Parallel",
  "detail.revisionProgress": "{before} \u2192 {after}",
  "detail.historyAt": "{time} \xB7 {status}",
  "action.quickAria": "Quick task actions",
  "action.discuss": "Discuss",
  "action.pause": "Pause",
  "action.resume": "Resume",
  "action.pauseTask": "Pause task",
  "action.resumeTask": "Resume task",
  "action.priority": "Priority",
  "action.priorityNone": "No priority",
  "action.discussTitle": "Add a discussion to this task",
  "action.discussionLabel": "Discussion",
  "action.discussionPlaceholder": "Ask a question, leave feedback, or suggest the next step\u2026",
  "action.sendDiscussion": "Send discussion",
  "action.sendDiscussionHint": "Saves the discussion and asks the agent to respond.",
  "action.sending": "Sending\u2026",
  "action.savedDiscussion": "Discussion saved and the agent was notified.",
  "action.savedDiscussionUnnotified": "Discussion saved, but the agent could not be notified. Continue in the conversation.",
  "action.discussionFailed": "Could not send the discussion. Try again.",
  "action.controlPauseRequested": "Pause request sent; waiting for the agent to confirm.",
  "action.controlResumeRequested": "Resume request sent; waiting for the agent to confirm.",
  "action.controlRequestedUnnotified": "Request recorded, but the agent could not be notified. Continue in the conversation.",
  "action.controlFailed": "Could not send the request. Try again.",
  "action.prioritySaved": "Priority updated.",
  "action.priorityFailed": "Could not save the priority. Try again.",
  "action.inheritedPriority": "Inherited from parent task",
  "action.waitingConfirm": "Waiting for confirmation",
  "newTask.open": "New task",
  "newTask.title": "New task",
  "newTask.subtitle": "Fill in the task and send it to the agent; once Timeline creates it, it appears on the board automatically.",
  "newTask.project": "Project",
  "newTask.projectAria": "Choose the project for the new task",
  "newTask.noProjects": "This session has no task tree yet, so a task cannot be added.",
  "newTask.parent": "Parent task",
  "newTask.parentAria": "Choose a parent task for the new task",
  "newTask.topLevel": "Top-level task (no parent)",
  "newTask.parentHint": "Optional; the new task is created as a child of this task.",
  "newTask.titleLabel": "Task title",
  "newTask.titlePlaceholder": "For example: Draft release notes",
  "newTask.descriptionLabel": "Description (optional)",
  "newTask.descriptionPlaceholder": "Add scope, acceptance criteria, or context\u2026",
  "newTask.helper": "The agent creates the task as Pending through Timeline tools; after creation use the card for priority, discussion, or pause/resume.",
  "newTask.cancel": "Cancel",
  "newTask.submit": "Create task",
  "newTask.sending": "Sending request\u2026",
  "newTask.titleRequired": "Enter a task title.",
  "newTask.projectRequired": "Choose a project.",
  "newTask.failed": "Could not send the new-task request. Try again.",
  "newTask.sent": "New-task request sent; the task will appear on the board once the agent creates it.",
  "newTask.savedUnnotified": "New-task request recorded, but the agent could not be notified. Continue in the conversation.",
  "action.actionsAria": "Task actions"
};
function prefersChinese(active) {
  return (active ?? "").toLowerCase().startsWith("zh");
}
function makeAtlasText(active) {
  const dictionary = prefersChinese(active) ? zh : en;
  return (key, vars) => {
    let value = dictionary[key] ?? en[key] ?? key;
    if (vars !== void 0) {
      value = value.replace(/\{(\w+)\}/g, (_, name) => String(vars[name] ?? `{${name}}`));
    }
    return value;
  };
}

// dsh-task-board/src/client/model.ts
var VIEW_STATUSES = ["active", "pending", "blocked", "paused", "done"];
function isViewStatus(value) {
  return typeof value === "string" && VIEW_STATUSES.includes(value);
}
function readTimeline(value) {
  if (value === null || typeof value !== "object") return void 0;
  const candidate = value;
  if (!Array.isArray(candidate.trees)) return void 0;
  return value;
}
function taskKey(treeId, taskId) {
  return `${treeId}:${taskId}`;
}
function buildIndex(trees) {
  const entries = [];
  const byKey = /* @__PURE__ */ new Map();
  const byTree = /* @__PURE__ */ new Map();
  const counts = { active: 0, pending: 0, blocked: 0, paused: 0, done: 0 };
  for (const tree of trees) {
    const local = /* @__PURE__ */ new Map();
    for (const task of tree.tasks ?? []) {
      if (task.status === "retired" || !isViewStatus(task.status)) continue;
      const key = taskKey(tree.id, task.id);
      const entry = {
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
        effectivePriority: null
      };
      entries.push(entry);
      byKey.set(key, entry);
      local.set(task.id, entry);
      byTree.set(tree.id, local);
      counts[task.status] += 1;
    }
  }
  for (const entry of entries) {
    const parentId = entry.task.parent;
    const parent = parentId === null || parentId === void 0 ? void 0 : byTree.get(entry.tree.id)?.get(parentId);
    if (parent !== void 0 && parent !== entry) {
      entry.parentKey = parent.key;
      parent.childKeys.push(entry.key);
    }
  }
  const roots = entries.filter((entry) => entry.parentKey === null);
  const visited = /* @__PURE__ */ new Set();
  const ordered = [];
  let serial = 0;
  const visit = (entry, depth, ancestors, rootKey) => {
    if (visited.has(entry.key)) return;
    visited.add(entry.key);
    entry.depth = depth;
    entry.ancestorKeys = ancestors;
    entry.rootKey = rootKey;
    const explicit = normalizePriority(entry.task.priority);
    const parent = entry.parentKey === null ? void 0 : byKey.get(entry.parentKey);
    entry.effectivePriority = explicit ?? parent?.effectivePriority ?? null;
    entry.order = serial++;
    ordered.push(entry);
    const descendants = [];
    for (const childKey of entry.childKeys) {
      const child = byKey.get(childKey);
      if (child === void 0) continue;
      visit(child, depth + 1, [...ancestors, entry.key], rootKey);
      descendants.push(childKey, ...child.descendantKeys);
    }
    entry.descendantKeys = descendants;
  };
  for (const root of roots) visit(root, 0, [], root.key);
  for (const entry of entries) {
    if (!visited.has(entry.key)) {
      entry.parentKey = null;
      roots.push(entry);
      visit(entry, 0, [], entry.key);
    }
  }
  ordered.sort((left, right) => left.order - right.order);
  return { entries: ordered, roots, byKey, counts, total: entries.length, planCount: trees.length };
}
function taskProgress(task) {
  if (task.status === "done") return 1;
  const [done, total] = task.done ?? [0, 0];
  if (typeof total === "number" && total > 0 && typeof done === "number") {
    return Math.max(0, Math.min(1, done / total));
  }
  return 0;
}
function validTime(value) {
  return typeof value === "number" && Number.isFinite(value);
}
function taskSchedule(task) {
  const history = [...task.history ?? []].filter((revision) => validTime(revision.at)).sort((left, right) => (left.at ?? 0) - (right.at ?? 0));
  const firstWork = history.find((revision) => isViewStatus(revision.status) && revision.status !== "pending" || typeof revision.progress === "number" && revision.progress > 0);
  let startedAt = firstWork?.at;
  if (startedAt === void 0 && task.status !== "pending" && task.status !== "retired") {
    startedAt = validTime(task.createdAt) ? task.createdAt : validTime(task.updatedAt) ? task.updatedAt : void 0;
  }
  let completedAt;
  if (task.status === "done") {
    const doneTimes = history.filter((revision) => revision.status === "done" && validTime(revision.at)).map((revision) => revision.at);
    completedAt = doneTimes.length > 0 ? Math.max(...doneTimes) : validTime(task.updatedAt) ? task.updatedAt : validTime(task.createdAt) ? task.createdAt : void 0;
  }
  if (startedAt === void 0 && completedAt !== void 0) startedAt = completedAt;
  const times = taskEventTimes(task);
  const latest = times.length > 0 ? times[times.length - 1] : void 0;
  const endsAt = startedAt === void 0 ? void 0 : completedAt !== void 0 ? Math.max(completedAt, startedAt) : Math.max(startedAt, latest ?? startedAt);
  return { startedAt, completedAt, endsAt, completed: completedAt !== void 0 };
}
function progressPercent(task) {
  return Math.round(taskProgress(task) * 100);
}
function priorityRank(priority) {
  if (priority === "P0") return 0;
  if (priority === "P1") return 1;
  if (priority === "P2") return 2;
  if (priority === "P3") return 3;
  return 4;
}
function normalizePriority(value) {
  return value === "P0" || value === "P1" || value === "P2" || value === "P3" ? value : null;
}
var CONTROL_WAIT_MS = 2 * 60 * 1e3;
function pendingControlFor(entry, index, annotations, now) {
  for (let position = annotations.length - 1; position >= 0; position--) {
    const annotation = annotations[position];
    const control = annotation?.control;
    if (control === null || control === void 0 || control.outcome !== null) continue;
    if (typeof annotation.createdAt !== "number" || now - annotation.createdAt >= CONTROL_WAIT_MS) continue;
    const action = control.action;
    if (action !== "pause" && action !== "resume") continue;
    const target = annotation.target;
    if (target === void 0 || target.kind === "report" || target.tree !== entry.tree.id) continue;
    if (target.kind === "tree") return { action, createdAt: annotation.createdAt };
    if (target.kind === "task" && typeof target.task === "string") {
      const other = index.byKey.get(taskKey(entry.tree.id, target.task));
      if (other === void 0) continue;
      if (other.key === entry.key || other.ancestorKeys.includes(entry.key) || entry.ancestorKeys.includes(other.key)) return { action, createdAt: annotation.createdAt };
    }
  }
  return void 0;
}
function laneEntries(entry, index, includeDescendants) {
  if (!includeDescendants) return [entry];
  const result = [entry];
  for (const key of entry.descendantKeys) {
    const child = index.byKey.get(key);
    if (child !== void 0) result.push(child);
  }
  return result;
}
function startOfQuarter(date) {
  return new Date(date.getFullYear(), Math.floor(date.getMonth() / 3) * 3, 1, 0, 0, 0, 0);
}
function addMonths(date, amount) {
  return new Date(date.getFullYear(), date.getMonth() + amount, 1, 0, 0, 0, 0);
}
function daysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}
function makeMonths(start, count, language) {
  const tag = language.toLowerCase().startsWith("zh") ? "zh-CN" : "en-US";
  return Array.from({ length: count }, (_, index) => {
    const base2 = addMonths(start, index);
    const year = base2.getFullYear();
    const month = base2.getMonth();
    const days = daysInMonth(year, month);
    return {
      key: `${year}-${String(month + 1).padStart(2, "0")}`,
      year,
      month,
      quarter: Math.floor(month / 3) + 1,
      start: base2.getTime(),
      end: new Date(year, month + 1, 1).getTime(),
      days,
      label: new Intl.DateTimeFormat(tag, { month: "long" }).format(base2),
      shortLabel: new Intl.DateTimeFormat(tag, { month: "short" }).format(base2)
    };
  });
}
function taskEventTimes(task) {
  const values = /* @__PURE__ */ new Set();
  if (typeof task.createdAt === "number" && Number.isFinite(task.createdAt)) values.add(task.createdAt);
  if (typeof task.updatedAt === "number" && Number.isFinite(task.updatedAt)) values.add(task.updatedAt);
  for (const revision of task.history ?? []) {
    if (typeof revision.at === "number" && Number.isFinite(revision.at)) values.add(revision.at);
  }
  return [...values].sort((a, b) => a - b);
}
function statusAtTime(task, time) {
  const history = [...task.history ?? []].filter((revision) => typeof revision.at === "number" && Number.isFinite(revision.at)).sort((left, right) => (left.at ?? 0) - (right.at ?? 0));
  let status = isViewStatus(history[0]?.status) ? history[0].status : isViewStatus(task.status) ? task.status : "pending";
  for (const revision of history) {
    if ((revision.at ?? Infinity) <= time && isViewStatus(revision.status)) status = revision.status;
  }
  if (isViewStatus(task.status) && (task.updatedAt ?? -Infinity) <= time) status = task.status;
  return status;
}
function monthlySelfActivity(task, months) {
  const times = taskEventTimes(task);
  return months.map((month) => {
    const inside = times.filter((time) => time >= month.start && time < month.end);
    if (inside.length === 0) return {};
    return { [statusAtTime(task, inside[inside.length - 1])]: 1 };
  });
}
function taskHaystack(entry) {
  return [
    entry.task.title,
    entry.task.description,
    entry.task.note,
    entry.task.details,
    entry.tree.title
  ].filter(Boolean).join(" ").toLocaleLowerCase();
}
function formatDateTime(timestamp, language) {
  if (typeof timestamp !== "number" || !Number.isFinite(timestamp)) return "\u2014";
  const tag = language.toLowerCase().startsWith("zh") ? "zh-CN" : "en-US";
  return new Intl.DateTimeFormat(tag, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(timestamp));
}
function formatCompactDateTime(timestamp, language) {
  const tag = language.toLowerCase().startsWith("zh") ? "zh-CN" : "en-US";
  return new Intl.DateTimeFormat(tag, {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(new Date(timestamp));
}

// dsh-task-board/src/client/shared.tsx
var import_react = require("react");

// dsh-task-board/src/client/icons.tsx
var import_jsx_runtime = require("react/jsx-runtime");
function base({ size = 16, ...props }) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    focusable: "false",
    ...props
  };
}
function BoardIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { ...base(props), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "3", y: "4", width: "5", height: "16", rx: "1.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "9.5", y: "4", width: "5", height: "16", rx: "1.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "16", y: "4", width: "5", height: "16", rx: "1.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4.5 8h2M11 11h2M17.5 7h2", strokeWidth: "2.4" })
  ] });
}
function RoadmapIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { ...base(props), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "3", y: "4", width: "18", height: "16", rx: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8.5 8v12M14.5 8v12M3 8h18M3 13h18", opacity: "0.7" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4.6 10.4h2.5M9.8 15.3h3.4M15.7 11.2h3.5", strokeWidth: "2.6" })
  ] });
}
function ChevronIcon({ direction = "down", ...props }) {
  const rotate = direction === "right" ? 0 : direction === "down" ? 90 : direction === "left" ? 180 : 270;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { ...base(props), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9 5l7 7-7 7", transform: `rotate(${rotate} 12 12)` }) });
}
function SearchIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { ...base(props), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "10.5", cy: "10.5", r: "6.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M16 16l4.5 4.5" })
  ] });
}
function FilterIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { ...base(props), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 5h16l-6.2 7.4v5.2l-3.6 1.8v-7L4 5z" }) });
}
function RefreshIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { ...base(props), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M20 7v5h-5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M18.5 15.5A7.5 7.5 0 1 1 19.4 9" })
  ] });
}
function DoubleLeftIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { ...base(props), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12.5 6l-6 6 6 6M19 6l-6 6 6 6" }) });
}
function DoubleRightIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { ...base(props), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5 6l6 6-6 6M11.5 6l6 6-6 6" }) });
}
function ExpandAllIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { ...base(props), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6 9l6 6 6-6M6 4l6 6 6-6" }) });
}
function CollapseAllIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { ...base(props), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6 15l6-6 6 6M6 20l6-6 6 6" }) });
}
function CloseIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { ...base(props), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6 6l12 12M18 6L6 18" }) });
}
function MessageIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { ...base(props), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4.5 5.5h15a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-7.2L8 20.5v-4H4.5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1z" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 10h8M8 13h5.5" })
  ] });
}
function PauseIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { ...base(props), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9 5v14M15 5v14", strokeWidth: "2.4" }) });
}
function PlayIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { ...base(props), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 5.5l10 6.5-10 6.5v-13z" }) });
}
function ClockIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { ...base(props), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "12", cy: "12", r: "8.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 7.5v5l3.2 1.9" })
  ] });
}
function PlusIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { ...base(props), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 5v14M5 12h14" }) });
}

// dsh-task-board/src/client/shared.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
function chooseSessionId(list, focused) {
  if (focused !== void 0 && focused !== "" && list.byId?.[focused] !== void 0) return focused;
  const ids = list.ids ?? [];
  const nonBlank = ids.filter((id) => {
    const summary = list.byId?.[id];
    return summary !== void 0 && summary.blank !== true;
  });
  const pool = nonBlank.length > 0 ? nonBlank : ids;
  return [...pool].sort((left, right) => {
    const a = list.byId?.[left]?.updatedAt ?? 0;
    const b = list.byId?.[right]?.updatedAt ?? 0;
    return b - a;
  })[0];
}
function useAtlasData(props) {
  const list = props.useSessions((state) => state);
  const workspaces = props.useWorkspaces !== void 0 ? props.useWorkspaces((state) => state) : void 0;
  const focused = props.useFocus((value) => value);
  const active = props.useLocale((value) => value.active);
  const language = active ?? "";
  const sessionId = (0, import_react.useMemo)(() => chooseSessionId(list, focused), [list, focused]);
  const [settledId, setSettledId] = (0, import_react.useState)();
  const latestProps = (0, import_react.useRef)(props);
  latestProps.current = props;
  (0, import_react.useEffect)(() => {
    if (sessionId === void 0) return;
    const currentProps = latestProps.current;
    const controller = new AbortController();
    let reference;
    try {
      reference = currentProps.retainSession(sessionId, controller.signal);
    } catch {
    }
    let cancelled = false;
    const ready = reference?.ready ?? Promise.resolve();
    Promise.resolve(ready).then(() => currentProps.refreshProjections(sessionId)).catch(() => void 0).finally(() => {
      if (!cancelled) setSettledId(sessionId);
    });
    return () => {
      cancelled = true;
      controller.abort();
      try {
        reference?.release();
      } catch {
      }
    };
  }, [sessionId]);
  const timelineRaw = props.useSessions((state) => {
    if (sessionId === void 0) return void 0;
    return state.projectionsBySession?.[sessionId]?.values?.timeline;
  });
  const view = readTimeline(timelineRaw);
  const index = (0, import_react.useMemo)(() => buildIndex(view?.trees ?? []), [view]);
  const sessions = (0, import_react.useMemo)(() => {
    const ids = list.ids ?? [];
    const workspaceBySession = /* @__PURE__ */ new Map();
    workspaces?.items?.forEach((workspace, order) => {
      for (const id of workspace.sessionIds ?? []) {
        workspaceBySession.set(id, {
          id: workspace.workspaceId ?? "",
          title: workspace.title ?? "",
          order
        });
      }
    });
    return ids.filter((id) => {
      const summary2 = list.byId?.[id];
      return summary2 !== void 0 && (summary2.blank !== true || id === sessionId);
    }).map((id) => {
      const summary2 = list.byId?.[id];
      const projected = readTimeline(list.projectionsBySession?.[id]?.values?.timeline);
      const workspace = workspaceBySession.get(id);
      return {
        id,
        title: summary2?.title ?? summary2?.displayTitle ?? id,
        updatedAt: summary2?.updatedAt ?? 0,
        workspaceId: workspace?.id,
        workspaceTitle: workspace?.title,
        workspaceOrder: workspace?.order,
        taskCount: projected === void 0 ? null : projected.trees.reduce((sum, tree) => sum + tree.tasks.filter((task) => task.status !== "retired").length, 0)
      };
    }).sort((left, right) => right.updatedAt - left.updatedAt);
  }, [list, sessionId, workspaces]);
  const summary = sessionId === void 0 ? void 0 : list.byId?.[sessionId];
  return {
    language,
    sessionId,
    sessionTitle: summary?.title ?? summary?.displayTitle ?? "",
    sessions,
    view,
    index,
    loading: sessionId !== void 0 && view === void 0 && settledId !== sessionId,
    refresh: () => sessionId === void 0 ? Promise.resolve() : props.refreshProjections(sessionId),
    setFocus: props.setFocus,
    openBoard: props.openBoard,
    openRoadmap: props.openRoadmap,
    openConversation: props.openConversation
  };
}
function useNow(intervalMs = 1e4) {
  const [now, setNow] = (0, import_react.useState)(() => Date.now());
  (0, import_react.useEffect)(() => {
    const timer = window.setInterval(() => {
      setNow(Date.now());
    }, intervalMs);
    return () => {
      window.clearInterval(timer);
    };
  }, [intervalMs]);
  return now;
}
function AtlasSearch({
  a,
  value,
  onChange,
  compact = false
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: compact ? "atlas-search atlas-search-compact" : "atlas-search", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(SearchIcon, { size: 15 }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "atlas-sr-only", children: a("common.searchLabel") }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "input",
      {
        type: "search",
        value,
        spellCheck: false,
        autoComplete: "off",
        placeholder: a("common.searchPlaceholder"),
        "aria-label": a("common.searchLabel"),
        onChange: (event) => {
          onChange(event.currentTarget.value);
        }
      }
    )
  ] });
}
function StatusLegend({
  a,
  counts,
  compact = false
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: compact ? "atlas-legend atlas-legend-compact" : "atlas-legend", "aria-label": a("roadmap.legendAria"), children: VIEW_STATUSES.map((status) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "atlas-legend-item", "data-status": status, title: `${a(`status.${status}`)} \xB7 ${counts[status]}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "atlas-status-dot", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: a(`status.${status}`) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: counts[status] })
  ] }, status)) });
}
function StatusFilterPanel({
  a,
  filters,
  counts,
  onChange,
  onClear
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "atlas-filter-panel", role: "group", "aria-label": a("common.filters"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "atlas-filter-copy", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: a("common.filters") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: a("common.filterHint") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "atlas-filter-chips", children: VIEW_STATUSES.map((status) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "atlas-filter-chip", "data-status": status, "data-checked": filters[status] ? "true" : "false", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "input",
        {
          className: "atlas-sr-only",
          type: "checkbox",
          checked: filters[status],
          onChange: (event) => {
            onChange(status, event.currentTarget.checked);
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "atlas-status-dot", "aria-hidden": "true" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: a(`status.${status}`) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: counts[status] })
    ] }, status)) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "atlas-link-button", onClick: onClear, children: a("common.clearFilters") })
  ] });
}
function FilterButton({
  a,
  open,
  activeCount,
  onClick
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "button",
    {
      type: "button",
      className: "atlas-control-button atlas-filter-button",
      "aria-expanded": open,
      "data-active": activeCount > 0 ? "true" : "false",
      onClick,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(FilterIcon, { size: 15 }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: activeCount > 0 ? a("common.filterCount", { count: activeCount }) : a("common.filter") })
      ]
    }
  );
}
function AtlasHeader({
  a,
  data,
  kind,
  index,
  projects,
  projectId,
  onProjectChange,
  workspaceFilter,
  onWorkspaceChange
}) {
  const scopedIndex = index ?? data.index;
  const stats = a("header.stats", {
    plans: scopedIndex.planCount,
    branches: scopedIndex.roots.length,
    tasks: scopedIndex.total
  });
  const currentSession = data.sessions.find((session) => session.id === data.sessionId);
  const currentWorkspaceKey = currentSession?.workspaceId || "__ungrouped";
  const workspaceGroups = /* @__PURE__ */ new Map();
  for (const session of data.sessions) {
    const key = session.workspaceId || "__ungrouped";
    let group = workspaceGroups.get(key);
    if (group === void 0) {
      group = {
        key,
        title: session.workspaceTitle || a("header.ungrouped"),
        order: session.workspaceOrder ?? Number.MAX_SAFE_INTEGER,
        sessions: []
      };
      workspaceGroups.set(key, group);
    }
    group.sessions.push(session);
  }
  const sessionGroups = [...workspaceGroups.values()].sort((left, right) => left.order - right.order);
  const requestedWorkspace = workspaceFilter === void 0 || workspaceFilter === "__auto" ? currentWorkspaceKey : workspaceFilter;
  const effectiveWorkspace = requestedWorkspace === "all" || sessionGroups.some((group) => group.key === requestedWorkspace) ? requestedWorkspace : "all";
  const visibleSessions = effectiveWorkspace === "all" ? data.sessions : data.sessions.filter((session) => (session.workspaceId || "__ungrouped") === effectiveWorkspace);
  const visibleGroups = sessionGroups.map((group) => ({
    ...group,
    sessions: group.sessions.filter((session) => visibleSessions.includes(session))
  })).filter((group) => group.sessions.length > 0);
  const showWorkspaceGroups = visibleGroups.length > 1 || visibleGroups[0] !== void 0 && visibleGroups[0].key !== "__ungrouped";
  const sessionOption = (session) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("option", { value: session.id, children: [
    session.title,
    session.taskCount === null ? "" : ` \xB7 ${session.taskCount}`
  ] }, session.id);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("header", { className: "atlas-header", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "atlas-header-copy", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "atlas-eyebrow", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "atlas-eyebrow-dot", "aria-hidden": "true" }),
        a(kind === "board" ? "eyebrow.board" : "eyebrow.roadmap")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "atlas-title-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h1", { children: a(kind === "board" ? "title.board" : "title.roadmap") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "atlas-title-rule", "aria-hidden": "true" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "atlas-title-meta", children: stats })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "atlas-description", children: a(kind === "board" ? "description.board" : "description.roadmap") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "atlas-header-legend", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StatusLegend, { a, counts: scopedIndex.counts, compact: true }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "atlas-header-side", children: [
      workspaceFilter !== void 0 && onWorkspaceChange !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "atlas-session-picker atlas-workspace-picker", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: a("header.workspace") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "select",
          {
            value: effectiveWorkspace,
            "aria-label": a("header.workspaceAria"),
            onChange: (event) => {
              const next = event.currentTarget.value;
              onWorkspaceChange(next);
              if (next === "all") return;
              if (currentWorkspaceKey === next) return;
              const target = data.sessions.find((session) => (session.workspaceId || "__ungrouped") === next);
              if (target !== void 0) data.setFocus(target.id);
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "all", children: a("header.allWorkspaces") }),
              sessionGroups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: group.key, children: group.title }, group.key))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "atlas-session-picker", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: a("header.dataSource") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "select",
          {
            value: data.sessionId ?? "",
            "aria-label": a("header.sessionAria"),
            disabled: data.sessions.length === 0,
            onChange: (event) => {
              const id = event.currentTarget.value;
              if (id !== "") data.setFocus(id);
            },
            children: [
              visibleSessions.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "", children: a("header.noSession") }),
              showWorkspaceGroups ? visibleGroups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("optgroup", { label: group.title, children: group.sessions.map(sessionOption) }, group.key)) : visibleSessions.map(sessionOption)
            ]
          }
        )
      ] }),
      projects !== void 0 && projects.length > 1 && onProjectChange !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "atlas-session-picker atlas-project-picker", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: a("header.projectSource") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "select",
          {
            value: projectId ?? "all",
            "aria-label": a("header.projectAria"),
            onChange: (event) => {
              onProjectChange(event.currentTarget.value);
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "all", children: a("header.allProjects", { count: projects.length }) }),
              projects.map((project) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: project.id, children: project.title }, project.id))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "atlas-header-actions", role: "group", "aria-label": a("header.switchAria"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            type: "button",
            className: "atlas-primary-button",
            onClick: kind === "board" ? data.openRoadmap : data.openBoard,
            children: a(kind === "board" ? "header.switchRoadmap" : "header.switchBoard")
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            type: "button",
            className: "atlas-icon-button",
            "aria-label": a("header.refresh"),
            title: a("header.refresh"),
            onClick: () => {
              void data.refresh();
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(RefreshIcon, { size: 17 })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            type: "button",
            className: "atlas-secondary-button",
            onClick: data.openConversation,
            children: a("header.backToSession")
          }
        )
      ] })
    ] })
  ] });
}
function ProgressBar({
  value,
  status,
  label
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    "div",
    {
      className: "atlas-progress",
      "data-status": status,
      role: "progressbar",
      "aria-label": label,
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": value,
      children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { width: `${Math.max(0, Math.min(100, value))}%` } })
    }
  );
}
function statusText(a, status) {
  if (isViewStatus(status)) return a(`status.${status}`);
  if (status === "retired") return a("status.retired");
  return typeof status === "string" ? status : a("status.pending");
}
function PrioritySelect({
  a,
  value,
  disabled,
  onChange,
  inherited = false
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "select",
    {
      className: "atlas-priority-select",
      "aria-label": a("action.priority"),
      title: inherited ? a("action.inheritedPriority") : a("action.priority"),
      value: value ?? "",
      disabled,
      "data-priority": value ?? "none",
      "data-inherited": inherited ? "true" : void 0,
      onChange: (event) => {
        const next = event.currentTarget.value;
        onChange(next === "" ? null : next);
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "", children: a("action.priorityNone") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "P0", children: "P0" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "P1", children: "P1" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "P2", children: "P2" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "P3", children: "P3" })
      ]
    }
  );
}
function AtlasTaskDetail({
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
  annotations = []
}) {
  const titleId = (0, import_react.useId)();
  const closeRef = (0, import_react.useRef)(null);
  const dialogRef = (0, import_react.useRef)(null);
  const restoreFocusRef = (0, import_react.useRef)(null);
  const onCloseRef = (0, import_react.useRef)(onClose);
  onCloseRef.current = onClose;
  (0, import_react.useEffect)(() => {
    restoreFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus({ preventScroll: true });
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key === "Tab" && dialogRef.current !== null) {
        const focusable = [...dialogRef.current.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )].filter((element) => element.offsetParent !== null);
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      restoreFocusRef.current?.focus({ preventScroll: true });
    };
  }, []);
  const { task } = entry;
  const percent = progressPercent(task);
  const parent = entry.parentKey === null ? void 0 : index.byKey.get(entry.parentKey);
  const history = [...task.history ?? []].sort((left, right) => (right.at ?? 0) - (left.at ?? 0));
  const schedule = taskSchedule(task);
  const inheritedPriority = entry.effectivePriority !== null && task.priority == null;
  const priority = entry.effectivePriority ?? a("board.unprioritized");
  const mode = task.mode === "parallel" ? a("detail.mode.parallel") : a("detail.mode.serial");
  const weight = typeof task.timeShare === "number" ? task.timeShare.toLocaleString(language.toLowerCase().startsWith("zh") ? "zh-CN" : "en-US", { maximumFractionDigits: 2 }) : "\u2014";
  const discussionId = (0, import_react.useId)();
  const textareaRef = (0, import_react.useRef)(null);
  const discussionListRef = (0, import_react.useRef)(null);
  const [actionBusy, setActionBusy] = (0, import_react.useState)(null);
  const [actionNotice, setActionNotice] = (0, import_react.useState)(null);
  const [discussionNotice, setDiscussionNotice] = (0, import_react.useState)(null);
  const [discussionText, setDiscussionText] = (0, import_react.useState)("");
  const waitingForControl = pendingControl !== null;
  const controlIntent = pendingControl?.action ?? (task.status === "active" ? "pause" : "resume");
  const taskAnnotations = annotations.filter((annotation) => annotation.target?.kind === "task" && annotation.target.tree === entry.tree.id && annotation.target.task === task.id && typeof annotation.text === "string" && annotation.text.trim() !== "").slice().sort((left, right) => (left.createdAt ?? 0) - (right.createdAt ?? 0));
  (0, import_react.useEffect)(() => {
    const list = discussionListRef.current;
    if (list !== null) list.scrollTop = list.scrollHeight;
  }, [taskAnnotations.length]);
  (0, import_react.useEffect)(() => {
    if (!focusDiscussion) return;
    const timer = window.setTimeout(() => {
      textareaRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
      textareaRef.current?.focus({ preventScroll: true });
    }, 120);
    return () => {
      window.clearTimeout(timer);
    };
  }, [focusDiscussion]);
  const runControl = async () => {
    if (onRequestControl === void 0) return;
    const intent = task.status === "active" ? "pause" : "resume";
    setActionBusy("control");
    setActionNotice(null);
    try {
      const outcome = await onRequestControl(intent);
      setActionNotice(outcome.notified ? { tone: "success", text: a(intent === "pause" ? "action.controlPauseRequested" : "action.controlResumeRequested") } : { tone: "info", text: a("action.controlRequestedUnnotified") });
    } catch {
      setActionNotice({ tone: "error", text: a("action.controlFailed") });
    } finally {
      setActionBusy(null);
    }
  };
  const runPriority = async (next) => {
    if (onSetPriority === void 0) return;
    setActionBusy("priority");
    setActionNotice(null);
    try {
      await onSetPriority(next);
      setActionNotice({ tone: "success", text: a("action.prioritySaved") });
    } catch {
      setActionNotice({ tone: "error", text: a("action.priorityFailed") });
    } finally {
      setActionBusy(null);
    }
  };
  const runDiscussion = async () => {
    const text = discussionText.trim();
    if (text === "" || onAnnotate === void 0) return;
    setActionBusy("discussion");
    setDiscussionNotice(null);
    try {
      const outcome = await onAnnotate(text);
      setDiscussionText("");
      setDiscussionNotice(outcome.notified ? { tone: "success", text: a("action.savedDiscussion") } : { tone: "info", text: a("action.savedDiscussionUnnotified") });
    } catch {
      setDiscussionNotice({ tone: "error", text: a("action.discussionFailed") });
    } finally {
      setActionBusy(null);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    "div",
    {
      className: "atlas-modal-layer",
      onMouseDown: (event) => {
        if (event.target === event.currentTarget) onClose();
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { ref: dialogRef, className: "atlas-detail", role: "dialog", "aria-modal": "true", "aria-labelledby": titleId, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("header", { className: "atlas-detail-header", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "atlas-detail-heading", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "atlas-eyebrow", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "atlas-eyebrow-dot", "aria-hidden": "true" }),
              a("detail.title"),
              " \xB7 ",
              entry.tree.title
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { id: titleId, children: task.title }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "atlas-detail-badges", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "atlas-status-badge", "data-status": task.status, children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "atlas-status-dot", "aria-hidden": "true" }),
                statusText(a, task.status)
              ] }),
              typeof task.priority === "string" && task.priority !== "" && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "atlas-priority-badge", "data-priority": task.priority, children: task.priority })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              ref: closeRef,
              type: "button",
              className: "atlas-icon-button atlas-detail-close",
              "aria-label": a("detail.close"),
              title: a("detail.close"),
              onClick: onClose,
              children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(CloseIcon, { size: 18 })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "atlas-detail-body", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "atlas-detail-progress", "data-status": task.status, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "atlas-detail-progress-top", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: a("detail.progress") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("strong", { children: [
                percent,
                "%"
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ProgressBar, { value: percent, status: task.status, label: a("board.progress", { percent }) })
          ] }),
          (onRequestControl !== void 0 || onSetPriority !== void 0) && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "atlas-detail-actions", "aria-label": a("action.actionsAria"), children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "atlas-detail-action-row", children: [
              onRequestControl !== void 0 && task.status !== "done" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                "button",
                {
                  type: "button",
                  className: "atlas-secondary-button atlas-detail-control",
                  "data-pending": waitingForControl ? "true" : void 0,
                  disabled: actionBusy !== null || waitingForControl,
                  onClick: () => {
                    void runControl();
                  },
                  children: [
                    waitingForControl ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ClockIcon, { size: 15 }) : controlIntent === "pause" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(PauseIcon, { size: 15 }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(PlayIcon, { size: 15 }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: waitingForControl ? a("action.waitingConfirm") : a(controlIntent === "pause" ? "action.pauseTask" : "action.resumeTask") })
                  ]
                }
              ),
              onSetPriority !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "atlas-priority-control", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: a("action.priority") }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  PrioritySelect,
                  {
                    a,
                    value: entry.effectivePriority,
                    inherited: inheritedPriority,
                    disabled: actionBusy !== null,
                    onChange: (value) => {
                      void runPriority(value);
                    }
                  }
                )
              ] })
            ] }),
            actionNotice !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "atlas-action-notice", "data-tone": actionNotice.tone, role: "status", children: actionNotice.text })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("dl", { className: "atlas-detail-meta", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: a("detail.status") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: statusText(a, task.status) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: a("detail.priority") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("dd", { children: [
                priority,
                inheritedPriority ? ` \xB7 ${a("action.inheritedPriority")}` : ""
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: a("detail.plan") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: entry.tree.title })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: a("detail.parent") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: parent?.task.title ?? a("detail.noParent") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: a("detail.created") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: formatDateTime(task.createdAt, language) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: a("detail.updated") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: formatDateTime(task.updatedAt, language) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: a("detail.startedAt") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: schedule.startedAt === void 0 ? a("detail.notStarted") : formatDateTime(schedule.startedAt, language) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: a("detail.completedAt") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: schedule.completedAt === void 0 ? a("detail.notCompleted") : formatDateTime(schedule.completedAt, language) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: a("detail.weight") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: weight })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: a("detail.mode") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: mode })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "atlas-detail-section", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { children: a("detail.description") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: task.description ? void 0 : "atlas-muted", children: task.description || a("detail.none") })
          ] }),
          task.details && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "atlas-detail-section", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { children: a("detail.details") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "atlas-detail-pre", children: task.details })
          ] }),
          task.note && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "atlas-detail-section atlas-detail-note", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { children: a("detail.note") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { children: task.note })
          ] }),
          onAnnotate !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "atlas-detail-section atlas-discussion", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "atlas-discussion-head", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { children: a("action.discussTitle") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "atlas-discussion-count", children: taskAnnotations.length })
            ] }),
            task.status === "done" && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "atlas-discussion-done-hint", children: a("detail.discussionDoneHint") }),
            taskAnnotations.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "atlas-discussion-empty", children: a("detail.discussionEmpty") }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { ref: discussionListRef, className: "atlas-discussion-history", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ol", { className: "atlas-annotation-list", children: taskAnnotations.map((annotation, index2) => {
              const reply = annotation.reply;
              return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                "li",
                {
                  className: "atlas-annotation",
                  "data-resolved": reply ? "true" : void 0,
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "atlas-annotation-head", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: a(annotation.control === void 0 ? "detail.annotationUser" : "detail.annotationControl") }),
                      annotation.createdAt !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("time", { dateTime: new Date(annotation.createdAt).toISOString(), children: formatDateTime(annotation.createdAt, language) }),
                      reply && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "atlas-annotation-state", children: a("detail.annotationResolved") })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "atlas-annotation-text", dir: "auto", children: annotation.text }),
                    reply !== null && reply !== void 0 && typeof reply.text === "string" && reply.text.trim() !== "" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "atlas-annotation-reply", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "atlas-annotation-head", children: [
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: a("detail.annotationAgent") }),
                        reply.createdAt !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("time", { dateTime: new Date(reply.createdAt).toISOString(), children: formatDateTime(reply.createdAt, language) })
                      ] }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "atlas-annotation-text", dir: "auto", children: reply.text })
                    ] })
                  ]
                },
                annotation.id ?? `${annotation.createdAt ?? "annotation"}-${index2}`
              );
            }) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: "atlas-sr-only", htmlFor: discussionId, children: a("action.discussionLabel") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "textarea",
              {
                ref: textareaRef,
                id: discussionId,
                className: "atlas-discussion-input",
                rows: 3,
                maxLength: 4e3,
                value: discussionText,
                disabled: actionBusy === "discussion",
                placeholder: a("action.discussionPlaceholder"),
                "aria-label": a("action.discussionLabel"),
                onChange: (event) => {
                  setDiscussionText(event.currentTarget.value);
                }
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "atlas-discussion-foot", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: a("action.sendDiscussionHint") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                "button",
                {
                  type: "button",
                  className: "atlas-primary-button",
                  disabled: actionBusy !== null || discussionText.trim() === "",
                  onClick: () => {
                    void runDiscussion();
                  },
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(MessageIcon, { size: 14 }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: actionBusy === "discussion" ? a("action.sending") : a("action.sendDiscussion") })
                  ]
                }
              )
            ] }),
            discussionNotice !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "atlas-action-notice", "data-tone": discussionNotice.tone, role: "status", children: discussionNotice.text })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "atlas-detail-section", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { children: a("detail.history") }),
            history.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "atlas-muted", children: a("detail.historyEmpty") }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ol", { className: "atlas-history-list", children: history.map((revision, revisionIndex) => {
              const before = typeof revision.previousProgress === "number" ? `${Math.round(revision.previousProgress * 100)}%` : "\u2014";
              const after = typeof revision.progress === "number" ? `${Math.round(revision.progress * 100)}%` : "\u2014";
              return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("li", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "atlas-history-head", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("time", { children: formatDateTime(revision.at, language) }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "atlas-status-badge", "data-status": revision.status, children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "atlas-status-dot", "aria-hidden": "true" }),
                    statusText(a, revision.status)
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "atlas-history-progress", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: a("detail.revisionProgress", { before, after }) }),
                  typeof revision.progress === "number" && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                    ProgressBar,
                    {
                      value: Math.round(revision.progress * 100),
                      status: revision.status ?? task.status,
                      label: a("detail.progress")
                    }
                  )
                ] }),
                revision.title && revision.title !== task.title && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: revision.title }) }),
                revision.note && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { children: revision.note })
              ] }, `${revision.at ?? "history"}-${revisionIndex}`);
            }) })
          ] })
        ] })
      ] })
    }
  );
}
function AtlasEmpty({
  kind,
  title,
  body,
  action
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "atlas-empty", "data-kind": kind, role: "status", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "atlas-empty-art", "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", {}),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", {}),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", {})
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { children: body }),
      action
    ] })
  ] });
}

// dsh-task-board/src/client/NewTaskDialog.tsx
var import_react2 = require("react");
var import_jsx_runtime3 = require("react/jsx-runtime");
function NewTaskDialog({
  a,
  data,
  projects,
  defaultProjectId,
  onClose,
  onSubmit
}) {
  const headingId = (0, import_react2.useId)();
  const titleId = (0, import_react2.useId)();
  const dialogRef = (0, import_react2.useRef)(null);
  const titleInputRef = (0, import_react2.useRef)(null);
  const restoreFocusRef = (0, import_react2.useRef)(null);
  const onCloseRef = (0, import_react2.useRef)(onClose);
  onCloseRef.current = onClose;
  const [projectId, setProjectId] = (0, import_react2.useState)(() => projects.some((project) => project.id === defaultProjectId) ? defaultProjectId : projects[0]?.id ?? "");
  const [parentId, setParentId] = (0, import_react2.useState)("");
  const [title, setTitle] = (0, import_react2.useState)("");
  const [description, setDescription] = (0, import_react2.useState)("");
  const [busy, setBusy] = (0, import_react2.useState)(false);
  const busyRef = (0, import_react2.useRef)(busy);
  busyRef.current = busy;
  const [error, setError] = (0, import_react2.useState)(null);
  const selectedTree = data.view?.trees.find((tree) => tree.id === projectId);
  const parentIndex = (0, import_react2.useMemo)(() => buildIndex(selectedTree === void 0 ? [] : [selectedTree]), [selectedTree]);
  (0, import_react2.useEffect)(() => {
    setParentId("");
  }, [projectId]);
  (0, import_react2.useEffect)(() => {
    restoreFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    titleInputRef.current?.focus({ preventScroll: true });
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        if (busyRef.current) return;
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key === "Tab" && dialogRef.current !== null) {
        const focusable = [...dialogRef.current.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )].filter((element) => element.offsetParent !== null);
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      restoreFocusRef.current?.focus({ preventScroll: true });
    };
  }, []);
  const submit = async (event) => {
    event.preventDefault();
    if (busyRef.current) return;
    if (selectedTree === void 0) {
      setError(a("newTask.projectRequired"));
      return;
    }
    const cleanedTitle = title.trim();
    if (cleanedTitle === "") {
      setError(a("newTask.titleRequired"));
      titleInputRef.current?.focus();
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await onSubmit({
        projectId: selectedTree.id,
        parentId: parentId === "" ? null : parentId,
        title: cleanedTitle,
        description: description.trim()
      });
    } catch {
      setBusy(false);
      setError(a("newTask.failed"));
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
    "div",
    {
      className: "atlas-modal-layer atlas-new-task-layer",
      onMouseDown: (event) => {
        if (event.target === event.currentTarget && !busyRef.current) onCloseRef.current();
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { ref: dialogRef, className: "atlas-new-task", role: "dialog", "aria-modal": "true", "aria-labelledby": headingId, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("header", { className: "atlas-new-task-header", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-eyebrow", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "atlas-eyebrow-dot", "aria-hidden": "true" }),
              a("nav.board")
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { id: headingId, children: a("newTask.title") }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { children: a("newTask.subtitle") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "button",
            {
              type: "button",
              className: "atlas-icon-button",
              "aria-label": a("common.close"),
              title: a("common.close"),
              disabled: busy,
              onClick: () => {
                onCloseRef.current();
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(CloseIcon, { size: 18 })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("form", { className: "atlas-new-task-form", onSubmit: (event) => {
          void submit(event);
        }, children: [
          projects.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "atlas-form-error", role: "alert", children: a("newTask.noProjects") }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atlas-form-grid", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: "atlas-form-field", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: a("newTask.project") }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "select",
                  {
                    className: "atlas-form-select",
                    value: projectId,
                    "aria-label": a("newTask.projectAria"),
                    disabled: busy,
                    onChange: (event) => {
                      setProjectId(event.currentTarget.value);
                    },
                    children: projects.map((project) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: project.id, children: project.title }, project.id))
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: "atlas-form-field", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: a("newTask.parent") }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                  "select",
                  {
                    className: "atlas-form-select",
                    value: parentId,
                    "aria-label": a("newTask.parentAria"),
                    disabled: busy,
                    onChange: (event) => {
                      setParentId(event.currentTarget.value);
                    },
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "", children: a("newTask.topLevel") }),
                      parentIndex.entries.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("option", { value: entry.task.id, children: [
                        "\xB7 ".repeat(entry.depth),
                        entry.task.title
                      ] }, entry.key))
                    ]
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "atlas-form-hint", children: a("newTask.parentHint") }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: "atlas-form-field", htmlFor: titleId, children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
                a("newTask.titleLabel"),
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("em", { "aria-hidden": "true", children: "*" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                "input",
                {
                  ref: titleInputRef,
                  id: titleId,
                  className: "atlas-form-input",
                  type: "text",
                  required: true,
                  maxLength: 120,
                  autoComplete: "off",
                  spellCheck: false,
                  disabled: busy,
                  value: title,
                  placeholder: a("newTask.titlePlaceholder"),
                  onChange: (event) => {
                    setTitle(event.currentTarget.value);
                  }
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: "atlas-form-field", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: a("newTask.descriptionLabel") }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                "textarea",
                {
                  className: "atlas-form-input atlas-form-textarea",
                  rows: 3,
                  maxLength: 320,
                  disabled: busy,
                  value: description,
                  placeholder: a("newTask.descriptionPlaceholder"),
                  onChange: (event) => {
                    setDescription(event.currentTarget.value);
                  }
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "atlas-form-hint", children: a("newTask.helper") })
          ] }),
          error !== null && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "atlas-form-error", role: "alert", children: error }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("footer", { className: "atlas-new-task-footer", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "button",
              {
                type: "button",
                className: "atlas-secondary-button",
                disabled: busy,
                onClick: () => {
                  onCloseRef.current();
                },
                children: a("newTask.cancel")
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "button",
              {
                type: "submit",
                className: "atlas-primary-button",
                disabled: busy || projects.length === 0 || title.trim() === "",
                children: busy ? a("newTask.sending") : a("newTask.submit")
              }
            )
          ] })
        ] })
      ] })
    }
  );
}

// dsh-task-board/src/client/TaskBoard.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
var ALL_FILTERS = {
  active: true,
  pending: true,
  blocked: true,
  paused: true,
  done: true
};
function allFiltersOff(filters) {
  return VIEW_STATUSES.every((status) => !filters[status]);
}
function buildBoardColumns(index, query, filters) {
  const needle = query.trim().toLocaleLowerCase();
  const maps = {
    active: /* @__PURE__ */ new Map(),
    pending: /* @__PURE__ */ new Map(),
    blocked: /* @__PURE__ */ new Map(),
    paused: /* @__PURE__ */ new Map(),
    done: /* @__PURE__ */ new Map()
  };
  for (const entry of index.entries) {
    if (!isViewStatus(entry.task.status) || !filters[entry.task.status]) continue;
    let baseKey;
    let title;
    let kind;
    let sort;
    if (entry.parentKey === null) {
      baseKey = `plan:${entry.tree.id}`;
      title = entry.tree.title;
      kind = "plan";
      sort = -1;
    } else {
      const root = index.byKey.get(entry.rootKey);
      if (root === void 0) continue;
      baseKey = `branch:${root.key}`;
      title = root.task.title;
      kind = "branch";
      sort = root.order;
    }
    if (needle !== "") {
      const ownText = [
        entry.task.title,
        entry.task.description,
        entry.task.note,
        entry.task.details
      ].filter(Boolean).join(" ").toLocaleLowerCase();
      const titleText = `${title} ${entry.tree.title}`.toLocaleLowerCase();
      if (!ownText.includes(needle) && !titleText.includes(needle)) continue;
    }
    const status = entry.task.status;
    const columns = maps[status];
    let group = columns.get(baseKey);
    if (group === void 0) {
      group = { key: baseKey, title, kind, sort, entries: [] };
      columns.set(baseKey, group);
    }
    group.entries.push(entry);
  }
  const result = {};
  for (const status of VIEW_STATUSES) {
    const groups = [...maps[status].values()];
    groups.sort((left, right) => left.sort - right.sort || left.title.localeCompare(right.title));
    for (const group of groups) {
      group.entries.sort((left, right) => {
        const priority = priorityRank(left.effectivePriority) - priorityRank(right.effectivePriority);
        return priority !== 0 ? priority : left.order - right.order;
      });
    }
    result[status] = groups;
  }
  return result;
}
function columnCount(groups) {
  return groups.reduce((sum, group) => sum + group.entries.length, 0);
}
function groupId(status, groupKey) {
  return `${status}::${groupKey}`;
}
function TaskBoardPage(props) {
  const data = useAtlasData(props);
  const a = makeAtlasText(data.language);
  const [query, setQuery] = (0, import_react3.useState)("");
  const [filters, setFilters] = (0, import_react3.useState)(ALL_FILTERS);
  const [filterOpen, setFilterOpen] = (0, import_react3.useState)(false);
  const [collapsed, setCollapsed] = (0, import_react3.useState)(/* @__PURE__ */ new Set());
  const [detailKey, setDetailKey] = (0, import_react3.useState)(null);
  const [detailFocus, setDetailFocus] = (0, import_react3.useState)(null);
  const [projectId, setProjectId] = (0, import_react3.useState)("all");
  const [workspaceFilter, setWorkspaceFilter] = (0, import_react3.useState)("__auto");
  const [busyKey, setBusyKey] = (0, import_react3.useState)(null);
  const [notice, setNotice] = (0, import_react3.useState)(null);
  const [newTaskOpen, setNewTaskOpen] = (0, import_react3.useState)(false);
  (0, import_react3.useEffect)(() => {
    setQuery("");
    setFilters(ALL_FILTERS);
    setFilterOpen(false);
    setCollapsed(/* @__PURE__ */ new Set());
    setDetailKey(null);
    setDetailFocus(null);
    setProjectId("all");
    setNotice(null);
    setNewTaskOpen(false);
  }, [data.sessionId]);
  (0, import_react3.useEffect)(() => {
    if (notice === null) return;
    const timer = window.setTimeout(() => {
      setNotice(null);
    }, 4200);
    return () => {
      window.clearTimeout(timer);
    };
  }, [notice]);
  const projects = (0, import_react3.useMemo)(
    () => (data.view?.trees ?? []).map((tree) => ({ id: tree.id, title: tree.title })),
    [data.view]
  );
  const activeProjectId = projectId !== "all" && projects.some((project) => project.id === projectId) ? projectId : "all";
  const scopedTrees = (0, import_react3.useMemo)(
    () => activeProjectId === "all" ? data.view?.trees ?? [] : (data.view?.trees ?? []).filter((tree) => tree.id === activeProjectId),
    [data.view, activeProjectId]
  );
  const scopedIndex = (0, import_react3.useMemo)(() => buildIndex(scopedTrees), [scopedTrees]);
  const now = useNow(1e4);
  const annotations = (0, import_react3.useMemo)(
    () => Array.isArray(data.view?.annotations) ? data.view.annotations : [],
    [data.view?.annotations]
  );
  const pendingByEntry = (0, import_react3.useMemo)(() => {
    const pending = /* @__PURE__ */ new Map();
    for (const entry of scopedIndex.entries) {
      const control = pendingControlFor(entry, scopedIndex, annotations, now);
      if (control !== void 0) pending.set(entry.key, control);
    }
    return pending;
  }, [scopedIndex, annotations, now]);
  (0, import_react3.useEffect)(() => {
    setDetailKey(null);
    setDetailFocus(null);
  }, [activeProjectId]);
  const columns = (0, import_react3.useMemo)(
    () => buildBoardColumns(scopedIndex, query, filters),
    [scopedIndex, query, filters]
  );
  const visibleStatuses = VIEW_STATUSES.filter((status) => filters[status]);
  const activeFilterCount = VIEW_STATUSES.filter((status) => !filters[status]).length;
  const hasQuery = query.trim() !== "";
  const visibleTotal = visibleStatuses.reduce((sum, status) => sum + columnCount(columns[status]), 0);
  const detailEntry = detailKey === null ? void 0 : scopedIndex.byKey.get(detailKey);
  const toggleGroup = (id) => {
    setCollapsed((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };
  const expandAll = () => {
    setCollapsed(/* @__PURE__ */ new Set());
  };
  const collapseAll = () => {
    const ids = /* @__PURE__ */ new Set();
    for (const status of visibleStatuses) {
      for (const group of columns[status]) ids.add(groupId(status, group.key));
    }
    setCollapsed(ids);
  };
  const clearAll = () => {
    setQuery("");
    setFilters(ALL_FILTERS);
    setFilterOpen(false);
  };
  const actionRequest = (entry) => ({
    sessionId: data.sessionId ?? "",
    tree: { id: entry.tree.id, title: entry.tree.title },
    task: { id: entry.task.id, title: entry.task.title },
    taskStatus: entry.task.status
  });
  const openDetail = (key) => {
    setDetailKey(key);
    setDetailFocus(null);
  };
  const openDiscussion = (key) => {
    setDetailKey(key);
    setDetailFocus("discussion");
  };
  const runControl = async (entry) => {
    if (data.sessionId === void 0) return;
    const intent = entry.task.status === "active" ? "pause" : "resume";
    setBusyKey(entry.key);
    setNotice(null);
    try {
      const outcome = await props.requestTaskControl(actionRequest(entry), intent);
      setNotice(outcome.notified ? {
        tone: "success",
        text: a(intent === "pause" ? "action.controlPauseRequested" : "action.controlResumeRequested")
      } : { tone: "info", text: a("action.controlRequestedUnnotified") });
    } catch {
      setNotice({ tone: "error", text: a("action.controlFailed") });
    } finally {
      setBusyKey(null);
    }
  };
  const runPriority = async (entry, priority) => {
    if (data.sessionId === void 0) return;
    setBusyKey(entry.key);
    setNotice(null);
    try {
      await props.setTaskPriority(actionRequest(entry), priority);
      setNotice({ tone: "success", text: a("action.prioritySaved") });
    } catch {
      setNotice({ tone: "error", text: a("action.priorityFailed") });
    } finally {
      setBusyKey(null);
    }
  };
  const submitNewTask = async (draft) => {
    if (data.sessionId === void 0) throw new Error("No session selected");
    const tree = data.view?.trees.find((item) => item.id === draft.projectId);
    if (tree === void 0) throw new Error("Unknown project");
    const parent = draft.parentId === null ? void 0 : tree.tasks.find((item) => item.id === draft.parentId);
    if (draft.parentId !== null && parent === void 0) throw new Error("Unknown parent task");
    const outcome = await props.requestNewTask({
      sessionId: data.sessionId,
      tree: { id: tree.id, title: tree.title },
      parent: parent === void 0 ? null : { id: parent.id, title: parent.title },
      title: draft.title,
      description: draft.description
    });
    setNewTaskOpen(false);
    setNotice({
      tone: outcome.notified ? "success" : "info",
      text: a(outcome.notified ? "newTask.sent" : "newTask.savedUnnotified")
    });
  };
  const boardCssVars = { "--atlas-columns": visibleStatuses.length };
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("main", { className: "atlas-page atlas-page-board", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("style", { children: styles_default }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "atlas-shell", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        AtlasHeader,
        {
          a,
          data,
          kind: "board",
          index: scopedIndex,
          projects,
          projectId: activeProjectId,
          onProjectChange: setProjectId,
          workspaceFilter,
          onWorkspaceChange: setWorkspaceFilter
        }
      ),
      data.loading && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(AtlasEmpty, { kind: "loading", title: a("common.loading"), body: data.sessionTitle }),
      !data.loading && data.sessionId === void 0 && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(AtlasEmpty, { kind: "no-session", title: a("common.noSessions"), body: a("empty.noTree.body") }),
      !data.loading && data.sessionId !== void 0 && scopedIndex.total === 0 && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        AtlasEmpty,
        {
          kind: "no-tree",
          title: a("empty.noTree.title"),
          body: a("empty.noTree.body")
        }
      ),
      !data.loading && scopedIndex.total > 0 && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
        data.view?.error && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "atlas-error", role: "alert", children: data.view.error }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "atlas-board-toolbar", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "atlas-toolbar-group", role: "group", "aria-label": a("board.bulkAria"), children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { type: "button", className: "atlas-control-button", onClick: expandAll, children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(ExpandAllIcon, { size: 16 }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: a("common.expandAll") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { type: "button", className: "atlas-control-button", onClick: collapseAll, children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(CollapseAllIcon, { size: 16 }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: a("common.collapseAll") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
              "button",
              {
                type: "button",
                className: "atlas-primary-button",
                onClick: () => {
                  setNotice(null);
                  setNewTaskOpen(true);
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(PlusIcon, { size: 15 }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: a("newTask.open") })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "atlas-board-toolbar-right", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(AtlasSearch, { a, value: query, onChange: setQuery, compact: true }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              FilterButton,
              {
                a,
                open: filterOpen,
                activeCount: activeFilterCount,
                onClick: () => {
                  setFilterOpen((open) => !open);
                }
              }
            )
          ] })
        ] }),
        filterOpen && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          StatusFilterPanel,
          {
            a,
            filters,
            counts: scopedIndex.counts,
            onChange: (status, checked) => {
              setFilters((previous) => ({ ...previous, [status]: checked }));
            },
            onClear: () => {
              setFilters(ALL_FILTERS);
            }
          }
        ),
        notice !== null && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "atlas-notice", "data-tone": notice.tone, role: "status", children: notice.text }),
        visibleTotal === 0 || allFiltersOff(filters) ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          AtlasEmpty,
          {
            kind: "no-match",
            title: a("empty.noMatch.title"),
            body: a("empty.noMatch.body"),
            action: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "atlas-primary-button", onClick: clearAll, children: a("common.clearAll") })
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("section", { className: "atlas-board-columns", style: boardCssVars, "aria-label": a("board.columnsAria"), children: visibleStatuses.map((status) => {
          const groups = columns[status];
          const count = columnCount(groups);
          return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "atlas-column", "data-status": status, "aria-label": a(`status.${status}`), children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("header", { className: "atlas-column-head", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "atlas-column-count", "aria-hidden": "true", children: String(count).padStart(2, "0") }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { children: a(`status.${status}`) }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "atlas-column-pill", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "atlas-status-dot", "aria-hidden": "true" }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: a(`status.${status}.caption`) })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "atlas-column-body", children: [
              groups.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "atlas-column-empty", children: a("board.column.empty") }),
              groups.map((group) => {
                const id = groupId(status, group.key);
                const open = hasQuery || !collapsed.has(id);
                return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("article", { className: "atlas-group", "data-kind": group.kind, "data-open": open, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
                    "button",
                    {
                      type: "button",
                      className: "atlas-group-head",
                      "aria-expanded": open,
                      onClick: () => {
                        toggleGroup(id);
                      },
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "atlas-group-main", children: [
                          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "atlas-group-kind", children: a(group.kind === "plan" ? "board.kind.plan" : "board.kind.branch") }),
                          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("strong", { children: group.title })
                        ] }),
                        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "atlas-group-count", children: a("board.groupCount", { count: group.entries.length }) }),
                        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "atlas-group-caret", "data-open": open, "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(ChevronIcon, { size: 15, direction: "down" }) })
                      ]
                    }
                  ),
                  open && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("ul", { className: "atlas-task-list", children: group.entries.map((entry) => {
                    const percent = progressPercent(entry.task);
                    const pending = pendingByEntry.get(entry.key);
                    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "atlas-task-row", "data-status": entry.task.status, children: [
                      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
                        "button",
                        {
                          type: "button",
                          className: "atlas-task-open",
                          "aria-label": a("board.taskRowAria", { title: entry.task.title }),
                          onClick: () => {
                            openDetail(entry.key);
                          },
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "atlas-task-row-main", children: [
                              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "atlas-status-dot", "aria-hidden": "true" }),
                              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "atlas-task-name", children: entry.task.title })
                            ] }),
                            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "atlas-task-row-meta", children: [
                              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                                ProgressBar,
                                {
                                  value: percent,
                                  status: entry.task.status,
                                  label: a("board.progress", { percent })
                                }
                              ),
                              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "atlas-task-percent", children: [
                                percent,
                                "%"
                              ] }),
                              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "atlas-task-updated", children: formatDateTime(entry.task.updatedAt, data.language) })
                            ] })
                          ]
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "atlas-task-actions", role: "group", "aria-label": a("action.quickAria"), children: [
                        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                          "button",
                          {
                            type: "button",
                            className: "atlas-task-action",
                            "aria-label": a("action.discuss"),
                            title: a("action.discuss"),
                            onClick: () => {
                              openDiscussion(entry.key);
                            },
                            children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(MessageIcon, { size: 13 })
                          }
                        ),
                        entry.task.status !== "done" && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                          "button",
                          {
                            type: "button",
                            className: "atlas-task-action",
                            "aria-label": a(pending !== void 0 ? "action.waitingConfirm" : entry.task.status === "active" ? "action.pauseTask" : "action.resumeTask"),
                            title: a(pending !== void 0 ? "action.waitingConfirm" : entry.task.status === "active" ? "action.pauseTask" : "action.resumeTask"),
                            "data-pending": pending !== void 0 ? "true" : void 0,
                            disabled: busyKey === entry.key || pending !== void 0,
                            onClick: () => {
                              void runControl(entry);
                            },
                            children: pending !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(ClockIcon, { size: 14 }) : entry.task.status === "active" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(PauseIcon, { size: 14 }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(PlayIcon, { size: 14 })
                          }
                        ),
                        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                          PrioritySelect,
                          {
                            a,
                            value: entry.effectivePriority,
                            inherited: entry.effectivePriority !== null && entry.task.priority == null,
                            disabled: busyKey === entry.key,
                            onChange: (value) => {
                              void runPriority(entry, value);
                            }
                          }
                        )
                      ] })
                    ] }) }, entry.key);
                  }) })
                ] }, group.key);
              })
            ] })
          ] }, status);
        }) })
      ] })
    ] }),
    detailEntry !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      AtlasTaskDetail,
      {
        entry: detailEntry,
        index: scopedIndex,
        language: data.language,
        a,
        annotations,
        focusDiscussion: detailFocus === "discussion",
        pendingControl: pendingByEntry.get(detailEntry.key) ?? null,
        onSetPriority: (priority) => props.setTaskPriority(actionRequest(detailEntry), priority),
        onRequestControl: (intent) => props.requestTaskControl(actionRequest(detailEntry), intent),
        onAnnotate: (text) => props.annotateTask(actionRequest(detailEntry), text),
        onClose: () => {
          setDetailKey(null);
          setDetailFocus(null);
        }
      },
      detailEntry.key
    ),
    newTaskOpen && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      NewTaskDialog,
      {
        a,
        data,
        projects,
        defaultProjectId: activeProjectId !== "all" ? activeProjectId : data.view?.activeTreeId ?? projects[0]?.id ?? "",
        onClose: () => {
          setNewTaskOpen(false);
        },
        onSubmit: submitNewTask
      }
    )
  ] });
}

// dsh-task-board/src/client/TaskRoadmap.tsx
var import_react4 = require("react");
var import_jsx_runtime5 = require("react/jsx-runtime");
var ALL_FILTERS2 = {
  active: true,
  pending: true,
  blocked: true,
  paused: true,
  done: true
};
var MINUTE_WINDOW = 15;
var HOUR_WINDOW = 12;
var TICK_DAY_MS = 24 * 60 * 60 * 1e3;
var TICK_HOUR_MS = 60 * 60 * 1e3;
var ZOOM_MIN_MS = MINUTE_WINDOW * 60 * 1e3;
var ZOOM_MAX_MS = 366 * TICK_DAY_MS;
var NICE_TICKS = [
  6e4,
  2 * 6e4,
  5 * 6e4,
  10 * 6e4,
  15 * 6e4,
  30 * 6e4,
  TICK_HOUR_MS,
  2 * TICK_HOUR_MS,
  3 * TICK_HOUR_MS,
  6 * TICK_HOUR_MS,
  12 * TICK_HOUR_MS,
  TICK_DAY_MS,
  2 * TICK_DAY_MS,
  3 * TICK_DAY_MS,
  7 * TICK_DAY_MS,
  14 * TICK_DAY_MS,
  30 * TICK_DAY_MS,
  90 * TICK_DAY_MS,
  180 * TICK_DAY_MS,
  365 * TICK_DAY_MS
];
function hasAnyFilterOff(filters) {
  return VIEW_STATUSES.some((status) => !filters[status]);
}
function monthColumns(start, count, chinese) {
  return makeMonths(start, count, chinese ? "zh" : "en").map((month) => ({
    ...month,
    bandKey: `${month.year}-Q${month.quarter}`,
    bandLabel: chinese ? `${month.year} \u5E74 Q${month.quarter}` : `Q${month.quarter} ${month.year}`,
    fullLabel: `${month.year}-${String(month.month + 1).padStart(2, "0")}`
  }));
}
function minuteColumns(latestActivity, offset, chinese) {
  const windowMs = MINUTE_WINDOW * 6e4;
  const anchorMinute = Math.floor(latestActivity / 6e4) * 6e4;
  const startMs = anchorMinute - Math.floor(MINUTE_WINDOW / 2) * 6e4 + offset * windowMs;
  return Array.from({ length: MINUTE_WINDOW }, (_, index) => {
    const start = startMs + index * 6e4;
    const date = new Date(start);
    const year = date.getFullYear();
    const month = date.getMonth();
    const day = date.getDate();
    const hour = date.getHours();
    const minute = date.getMinutes();
    const hh = String(hour).padStart(2, "0");
    const mm = String(minute).padStart(2, "0");
    return {
      key: `${year}-${month + 1}-${day}-${hh}-${mm}`,
      year,
      month,
      quarter: Math.floor(month / 3) + 1,
      start,
      end: start + 6e4,
      days: 1,
      label: `:${mm}`,
      shortLabel: `:${mm}`,
      bandKey: `${year}-${month + 1}-${day}-${hh}`,
      bandLabel: chinese ? `${month + 1}\u6708${day}\u65E5 ${hh}\u65F6` : `${new Intl.DateTimeFormat("en-US", { month: "short" }).format(date)} ${day}, ${hh}:00`,
      fullLabel: `${hh}:${mm}`
    };
  });
}
function hourColumns(latestActivity, offset, chinese) {
  const anchorHour = Math.floor(latestActivity / TICK_HOUR_MS) * TICK_HOUR_MS;
  const startMs = anchorHour - Math.floor(HOUR_WINDOW / 2) * TICK_HOUR_MS + offset * HOUR_WINDOW * TICK_HOUR_MS;
  const tag = chinese ? "zh-CN" : "en-US";
  return Array.from({ length: HOUR_WINDOW }, (_, index) => {
    const start = startMs + index * TICK_HOUR_MS;
    const date = new Date(start);
    const year = date.getFullYear();
    const month = date.getMonth();
    const day = date.getDate();
    const hour = String(date.getHours()).padStart(2, "0");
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
      bandLabel: chinese ? `${year}\u5E74${month + 1}\u6708${day}\u65E5` : new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(date),
      fullLabel: formatCompactDateTime(start, tag)
    };
  });
}
function niceTickMs(spanMs) {
  const target = spanMs / 12;
  let chosen = NICE_TICKS[0];
  let distance = Number.POSITIVE_INFINITY;
  for (const tick of NICE_TICKS) {
    const current = Math.abs(Math.log(tick / target));
    if (current < distance) {
      chosen = tick;
      distance = current;
    }
  }
  return chosen;
}
function pad2(value) {
  return String(value).padStart(2, "0");
}
function autoColumns(startMs, spanMs, chinese) {
  const tick = niceTickMs(spanMs);
  const localOffset = tick >= TICK_DAY_MS ? -new Date(startMs).getTimezoneOffset() * 6e4 : 0;
  const aligned = Math.floor((startMs - localOffset) / tick) * tick + localOffset;
  const count = Math.min(48, Math.max(1, Math.ceil((startMs + spanMs - aligned) / tick)));
  const tag = chinese ? "zh-CN" : "en-US";
  return Array.from({ length: count }, (_, index) => {
    const start = aligned + index * tick;
    const date = new Date(start);
    const year = date.getFullYear();
    const month = date.getMonth();
    const day = date.getDate();
    const hour = date.getHours();
    const quarter = Math.floor(month / 3) + 1;
    let label;
    let bandKey;
    let bandLabel;
    if (tick < TICK_HOUR_MS) {
      label = `${pad2(hour)}:${pad2(date.getMinutes())}`;
      bandKey = `${year}-${month + 1}-${day}-${hour}`;
      bandLabel = chinese ? `${month + 1}\u6708${day}\u65E5 ${pad2(hour)}\u65F6` : `${new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(date)}, ${pad2(hour)}:00`;
    } else if (tick < TICK_DAY_MS) {
      label = `${pad2(hour)}:00`;
      bandKey = `${year}-${month + 1}-${day}`;
      bandLabel = chinese ? `${year}\u5E74${month + 1}\u6708${day}\u65E5` : new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(date);
    } else if (tick < 25 * TICK_DAY_MS) {
      label = `${month + 1}/${day}`;
      bandKey = `${year}-${month + 1}`;
      bandLabel = chinese ? `${year}\u5E74${month + 1}\u6708` : new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" }).format(date);
    } else {
      label = `${month + 1}/${day}`;
      bandKey = `${year}-Q${quarter}`;
      bandLabel = chinese ? `${year} \u5E74 Q${quarter}` : `Q${quarter} ${year}`;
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
      fullLabel: formatCompactDateTime(start, tag)
    };
  });
}
function formatTickSpan(tickMs, chinese) {
  if (tickMs < TICK_HOUR_MS) return chinese ? `${Math.round(tickMs / 6e4)} \u5206\u949F` : `${Math.round(tickMs / 6e4)} min`;
  if (tickMs < TICK_DAY_MS) return chinese ? `${Math.round(tickMs / TICK_HOUR_MS)} \u5C0F\u65F6` : `${Math.round(tickMs / TICK_HOUR_MS)} h`;
  return chinese ? `${Math.round(tickMs / TICK_DAY_MS)} \u5929` : `${Math.round(tickMs / TICK_DAY_MS)} d`;
}
function buildBands(columns) {
  const bands = [];
  for (let index = 0; index < columns.length; ) {
    const first = columns[index];
    let count = 1;
    while (index + count < columns.length && columns[index + count].bandKey === first.bandKey) count += 1;
    bands.push({
      key: first.bandKey,
      label: first.bandLabel,
      startIndex: index,
      count
    });
    index += count;
  }
  return bands;
}
function visibleEntries(index, query, filters) {
  const needle = query.trim().toLocaleLowerCase();
  const result = /* @__PURE__ */ new Set();
  for (const entry of index.entries) {
    if (!isViewStatus(entry.task.status) || !filters[entry.task.status]) continue;
    if (needle !== "") {
      let matches = taskHaystack(entry).includes(needle);
      if (!matches) {
        matches = entry.ancestorKeys.some((key) => {
          const ancestor = index.byKey.get(key);
          return ancestor !== void 0 && taskHaystack(ancestor).includes(needle);
        });
      }
      if (!matches) continue;
    }
    result.add(entry.key);
  }
  return result;
}
function makeRoadmapRows(index, visible, mode, expanded, forceExpand) {
  if (mode === "tasks") {
    return index.entries.filter((entry) => visible.has(entry.key)).map((entry) => ({ entry, depth: 0 }));
  }
  const renderable = /* @__PURE__ */ new Set();
  for (const key of visible) {
    renderable.add(key);
    for (const ancestorKey of index.byKey.get(key)?.ancestorKeys ?? []) renderable.add(ancestorKey);
  }
  const rows = [];
  const walk = (entry, depth) => {
    if (!renderable.has(entry.key)) return;
    rows.push({ entry, depth });
    if (entry.childKeys.length === 0) return;
    if (!forceExpand && !expanded.has(entry.key)) return;
    for (const childKey of entry.childKeys) {
      const child = index.byKey.get(childKey);
      if (child !== void 0) walk(child, depth + 1);
    }
  };
  for (const root of index.roots) walk(root, 0);
  return rows;
}
function columnFraction(now, column) {
  return Math.max(0, Math.min(1, (now - column.start) / (column.end - column.start)));
}
function TaskRoadmapPage(props) {
  const data = useAtlasData(props);
  const a = makeAtlasText(data.language);
  const chinese = prefersChinese(data.language);
  const [today, setToday] = (0, import_react4.useState)(() => /* @__PURE__ */ new Date());
  const [query, setQuery] = (0, import_react4.useState)("");
  const [filters, setFilters] = (0, import_react4.useState)(ALL_FILTERS2);
  const [filterOpen, setFilterOpen] = (0, import_react4.useState)(false);
  const [mode, setMode] = (0, import_react4.useState)("groups");
  const [range, setRange] = (0, import_react4.useState)(6);
  const [quarterOffset, setQuarterOffset] = (0, import_react4.useState)(0);
  const [minuteOffset, setMinuteOffset] = (0, import_react4.useState)(0);
  const [hourOffset, setHourOffset] = (0, import_react4.useState)(0);
  const [customZoom, setCustomZoom] = (0, import_react4.useState)(null);
  const [expanded, setExpanded] = (0, import_react4.useState)(/* @__PURE__ */ new Set());
  const [detailKey, setDetailKey] = (0, import_react4.useState)(null);
  const [detailFocus, setDetailFocus] = (0, import_react4.useState)(null);
  const [projectId, setProjectId] = (0, import_react4.useState)("all");
  const [workspaceFilter, setWorkspaceFilter] = (0, import_react4.useState)("__auto");
  const [panning, setPanning] = (0, import_react4.useState)(false);
  const [dragDx, setDragDx] = (0, import_react4.useState)(0);
  const scrollRef = (0, import_react4.useRef)(null);
  const panRef = (0, import_react4.useRef)(null);
  (0, import_react4.useEffect)(() => {
    const timer = window.setInterval(() => {
      setToday(/* @__PURE__ */ new Date());
    }, 15e3);
    return () => {
      window.clearInterval(timer);
    };
  }, []);
  (0, import_react4.useEffect)(() => {
    setQuery("");
    setFilters(ALL_FILTERS2);
    setFilterOpen(false);
    setMode("groups");
    setQuarterOffset(0);
    setMinuteOffset(0);
    setHourOffset(0);
    setCustomZoom(null);
    setExpanded(/* @__PURE__ */ new Set());
    setDetailKey(null);
    setDetailFocus(null);
    setProjectId("all");
  }, [data.sessionId]);
  const projects = (0, import_react4.useMemo)(
    () => (data.view?.trees ?? []).map((tree) => ({ id: tree.id, title: tree.title })),
    [data.view]
  );
  const activeProjectId = projectId !== "all" && projects.some((project) => project.id === projectId) ? projectId : "all";
  const scopedTrees = (0, import_react4.useMemo)(
    () => activeProjectId === "all" ? data.view?.trees ?? [] : (data.view?.trees ?? []).filter((tree) => tree.id === activeProjectId),
    [data.view, activeProjectId]
  );
  const scopedIndex = (0, import_react4.useMemo)(() => buildIndex(scopedTrees), [scopedTrees]);
  (0, import_react4.useEffect)(() => {
    setDetailKey(null);
    setDetailFocus(null);
  }, [activeProjectId]);
  const visible = (0, import_react4.useMemo)(
    () => visibleEntries(scopedIndex, query, filters),
    [scopedIndex, query, filters]
  );
  const hasQuery = query.trim() !== "";
  const filterActive = hasAnyFilterOff(filters);
  const forceExpand = hasQuery || filterActive;
  const rows = (0, import_react4.useMemo)(
    () => makeRoadmapRows(scopedIndex, visible, mode, expanded, forceExpand),
    [scopedIndex, visible, mode, expanded, forceExpand]
  );
  const currentQuarter = startOfQuarter(today);
  const start = (0, import_react4.useMemo)(() => {
    const quarterStart = new Date(
      currentQuarter.getFullYear(),
      currentQuarter.getMonth() + quarterOffset * 3,
      1,
      0,
      0,
      0,
      0
    );
    if (range === 12) return new Date(quarterStart.getFullYear(), 0, 1, 0, 0, 0, 0);
    return quarterStart;
  }, [currentQuarter, quarterOffset, range]);
  const latestActivity = (0, import_react4.useMemo)(() => {
    let latest = 0;
    for (const entry of scopedIndex.entries) {
      for (const time of taskEventTimes(entry.task)) {
        if (time > latest) latest = time;
      }
    }
    return latest > 0 ? latest : today.getTime();
  }, [scopedIndex, today]);
  const columns = (0, import_react4.useMemo)(
    () => customZoom !== null ? autoColumns(customZoom.start, customZoom.spanMs, chinese) : range === 0 ? minuteColumns(latestActivity, minuteOffset, chinese) : range === 1 ? hourColumns(latestActivity, hourOffset, chinese) : monthColumns(start, range, chinese),
    [customZoom, range, latestActivity, minuteOffset, hourOffset, chinese, start]
  );
  const bands = (0, import_react4.useMemo)(() => buildBands(columns), [columns]);
  const todayColumnIndex = columns.findIndex((column) => today.getTime() >= column.start && today.getTime() < column.end);
  const todayFraction = todayColumnIndex === -1 ? void 0 : columnFraction(today.getTime(), columns[todayColumnIndex]);
  const currentColumnKey = todayColumnIndex === -1 ? void 0 : columns[todayColumnIndex].key;
  const selfActivity = (0, import_react4.useMemo)(() => {
    const map = /* @__PURE__ */ new Map();
    for (const entry of scopedIndex.entries) {
      map.set(entry.key, monthlySelfActivity(entry.task, columns));
    }
    return map;
  }, [scopedIndex, columns]);
  const rowActivity = (0, import_react4.useMemo)(() => {
    const map = /* @__PURE__ */ new Map();
    for (const row of rows) {
      const includeDescendants = mode === "groups" && row.entry.childKeys.length > 0;
      const laneKeys = laneEntries(row.entry, scopedIndex, includeDescendants).map((entry) => entry.key).filter((key) => visible.has(key));
      const totals = columns.map(() => ({}));
      for (const key of laneKeys) {
        const source = selfActivity.get(key);
        if (source === void 0) continue;
        for (let index = 0; index < source.length; index++) {
          for (const [status, count] of Object.entries(source[index])) {
            if (!isViewStatus(status) || count === void 0) continue;
            totals[index][status] = (totals[index][status] ?? 0) + count;
          }
        }
      }
      map.set(row.entry.key, totals);
    }
    return map;
  }, [rows, mode, scopedIndex, visible, selfActivity, columns]);
  const rowRanges = (0, import_react4.useMemo)(() => {
    const map = /* @__PURE__ */ new Map();
    for (const row of rows) {
      const includeDescendants = mode === "groups" && row.entry.childKeys.length > 0;
      const lane = laneEntries(row.entry, scopedIndex, includeDescendants).filter((entry) => visible.has(entry.key));
      const started = lane.map((entry) => ({ entry, schedule: taskSchedule(entry.task) })).filter((item) => item.schedule.startedAt !== void 0 && item.schedule.endsAt !== void 0);
      if (started.length === 0) continue;
      const start2 = Math.min(...started.map((item) => item.schedule.startedAt));
      const end = Math.max(...started.map((item) => item.schedule.endsAt));
      const completed = started.every((item) => item.schedule.completed);
      const statuses = lane.map((entry) => entry.task.status).filter(isViewStatus);
      const ownStatus = started.length === 1 && isViewStatus(started[0].entry.task.status) ? started[0].entry.task.status : void 0;
      const status = ownStatus ?? (completed ? "done" : statuses.includes("active") ? "active" : statuses.includes("blocked") ? "blocked" : statuses.includes("paused") ? "paused" : "pending");
      map.set(row.entry.key, { start: start2, end, completed, status, aggregate: lane.length > 1 });
    }
    return map;
  }, [rows, mode, scopedIndex, visible]);
  const activeFilterCount = VIEW_STATUSES.filter((status) => !filters[status]).length;
  const now = useNow(1e4);
  const annotations = (0, import_react4.useMemo)(
    () => Array.isArray(data.view?.annotations) ? data.view.annotations : [],
    [data.view?.annotations]
  );
  const detailEntry = detailKey === null ? void 0 : scopedIndex.byKey.get(detailKey);
  const pendingDetail = (0, import_react4.useMemo)(
    () => detailEntry === void 0 ? null : pendingControlFor(detailEntry, scopedIndex, annotations, now) ?? null,
    [detailEntry, scopedIndex, annotations, now]
  );
  const hasFilteredOutEverything = scopedIndex.total > 0 && visible.size === 0;
  const quarterStep = range === 12 ? 4 : 1;
  const monthView = customZoom === null && (range === 3 || range === 6 || range === 12);
  const minuteMode = customZoom === null && range === 0;
  const hourMode = customZoom === null && range === 1;
  const followLatest = customZoom !== null || minuteMode || hourMode;
  const tickMs = columns.length > 1 ? Math.max(1, columns[1].start - columns[0].start) : Math.max(1, (columns[0]?.end ?? 0) - (columns[0]?.start ?? 0));
  const unit = monthView ? "month" : tickMs < TICK_HOUR_MS ? "minute" : tickMs < TICK_DAY_MS ? "hour" : "month";
  const viewStart = columns[0]?.start ?? today.getTime();
  const viewEnd = columns[columns.length - 1]?.end ?? today.getTime();
  const viewSpan = Math.max(1, viewEnd - viewStart);
  const viewCenter = viewStart + viewSpan / 2;
  const zoomSliderValue = 1e3 - Math.max(0, Math.min(1e3, Math.round(
    1e3 * Math.log(viewSpan / ZOOM_MIN_MS) / Math.log(ZOOM_MAX_MS / ZOOM_MIN_MS)
  )));
  const minuteHint = a("roadmap.period.minuteHint");
  const hourHint = a("roadmap.period.hourHint");
  const toggleExpanded = (key) => {
    setExpanded((previous) => {
      const next = new Set(previous);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };
  const expandAll = () => {
    setExpanded(new Set(scopedIndex.entries.filter((entry) => entry.childKeys.length > 0).map((entry) => entry.key)));
  };
  const collapseAll = () => {
    setExpanded(/* @__PURE__ */ new Set());
  };
  const clearAll = () => {
    setQuery("");
    setFilters(ALL_FILTERS2);
    setFilterOpen(false);
  };
  const resetQuarter = () => {
    setCustomZoom(null);
    setQuarterOffset(0);
    setMinuteOffset(0);
    setHourOffset(0);
  };
  const goPrevious = () => {
    if (customZoom !== null) {
      setCustomZoom((value) => value === null ? null : { ...value, start: value.start - value.spanMs });
    } else if (minuteMode) {
      setMinuteOffset((value) => value - 1);
    } else if (hourMode) {
      setHourOffset((value) => value - 1);
    } else {
      setQuarterOffset((value) => value - quarterStep);
    }
  };
  const goNext = () => {
    if (customZoom !== null) {
      setCustomZoom((value) => value === null ? null : { ...value, start: value.start + value.spanMs });
    } else if (minuteMode) {
      setMinuteOffset((value) => value + 1);
    } else if (hourMode) {
      setHourOffset((value) => value + 1);
    } else {
      setQuarterOffset((value) => value + quarterStep);
    }
  };
  const selectRange = (value) => {
    setCustomZoom(null);
    setRange(value);
    if (value === 0) setMinuteOffset(0);
    if (value === 1) setHourOffset(0);
  };
  const setZoomSpan = (spanMs, center = viewCenter) => {
    const next = Math.max(ZOOM_MIN_MS, Math.min(ZOOM_MAX_MS, spanMs));
    setCustomZoom({ start: center - next / 2, spanMs: next });
  };
  const zoomToSlider = (value) => {
    setZoomSpan(ZOOM_MIN_MS * Math.pow(ZOOM_MAX_MS / ZOOM_MIN_MS, (1e3 - value) / 1e3));
  };
  const zoomBy = (factor) => {
    setZoomSpan(viewSpan * factor);
  };
  const beginPan = (event) => {
    const target = event.target;
    if (event.button !== 0 || target?.closest("button, a, input, select, textarea") !== null) return;
    const scroller = scrollRef.current;
    if (scroller === null) return;
    const corner = scroller.querySelector(".atlas-grid-corner");
    const cornerWidth = corner?.getBoundingClientRect().width ?? 340;
    panRef.current = {
      id: event.pointerId,
      x: event.clientX,
      dx: 0,
      start: viewStart,
      span: viewSpan,
      area: Math.max(120, scroller.getBoundingClientRect().width - cornerWidth)
    };
    setDragDx(0);
    try {
      scroller.setPointerCapture(event.pointerId);
    } catch {
    }
    setPanning(true);
  };
  const movePan = (event) => {
    const pan = panRef.current;
    if (pan === null || pan.id !== event.pointerId) return;
    const dx = event.clientX - pan.x;
    pan.dx = dx;
    setDragDx(dx);
  };
  const endPan = (event) => {
    const pan = panRef.current;
    if (pan === null || pan.id !== event.pointerId) return;
    const scroller = scrollRef.current;
    panRef.current = null;
    setPanning(false);
    setDragDx(0);
    if (Math.abs(pan.dx) >= 2) {
      setCustomZoom({
        start: pan.start - pan.dx * pan.span / pan.area,
        spanMs: pan.span
      });
    }
    try {
      scroller?.releasePointerCapture(event.pointerId);
    } catch {
    }
  };
  const zoomContextRef = (0, import_react4.useRef)({ start: viewStart, span: viewSpan });
  zoomContextRef.current = { start: viewStart, span: viewSpan };
  (0, import_react4.useEffect)(() => {
    const scroller = scrollRef.current;
    if (scroller === null) return;
    const onWheel = (event) => {
      const target = event.target;
      if (target?.closest("input, select, textarea") !== null) return;
      if (panRef.current !== null) return;
      const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      if (delta === 0) return;
      event.preventDefault();
      const context = zoomContextRef.current;
      const corner = scroller.querySelector(".atlas-grid-corner");
      const cornerWidth = corner?.getBoundingClientRect().width ?? 340;
      const rect = scroller.getBoundingClientRect();
      const areaWidth = Math.max(120, rect.width - cornerWidth);
      const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left - cornerWidth) / areaWidth));
      const factor = Math.exp(Math.max(-1, Math.min(1, delta * 15e-4)));
      const nextSpan = Math.max(ZOOM_MIN_MS, Math.min(ZOOM_MAX_MS, context.span * factor));
      const anchor = context.start + context.span * ratio;
      setCustomZoom({ start: anchor - nextSpan * ratio, spanMs: nextSpan });
    };
    scroller.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      scroller.removeEventListener("wheel", onWheel);
    };
  }, [data.loading, data.sessionId, scopedIndex.total, hasFilteredOutEverything]);
  const detailRequest = (entry) => ({
    sessionId: data.sessionId ?? "",
    tree: { id: entry.tree.id, title: entry.tree.title },
    task: { id: entry.task.id, title: entry.task.title },
    taskStatus: entry.task.status
  });
  const gridStyle = {
    "--atlas-month-count": columns.length,
    ...todayFraction === void 0 ? {} : { "--atlas-today": todayFraction }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("main", { className: "atlas-page atlas-page-roadmap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("style", { children: styles_default }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "atlas-shell", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        AtlasHeader,
        {
          a,
          data,
          kind: "roadmap",
          index: scopedIndex,
          projects,
          projectId: activeProjectId,
          onProjectChange: setProjectId,
          workspaceFilter,
          onWorkspaceChange: setWorkspaceFilter
        }
      ),
      data.loading && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(AtlasEmpty, { kind: "loading", title: a("common.loading"), body: data.sessionTitle }),
      !data.loading && data.sessionId === void 0 && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(AtlasEmpty, { kind: "no-session", title: a("common.noSessions"), body: a("empty.noTree.body") }),
      !data.loading && data.sessionId !== void 0 && scopedIndex.total === 0 && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(AtlasEmpty, { kind: "no-tree", title: a("empty.noTree.title"), body: a("empty.noTree.body") }),
      !data.loading && scopedIndex.total > 0 && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
        data.view?.error && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "atlas-error", role: "alert", children: data.view.error }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: "atlas-roadmap-toolbar", "aria-label": a("roadmap.controlsAria"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "atlas-toolbar-group atlas-roadmap-tools-left", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(AtlasSearch, { a, value: query, onChange: setQuery, compact: true }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "button",
              {
                type: "button",
                className: "atlas-icon-button",
                "aria-label": a("common.expandAll"),
                title: a("common.expandAllShort"),
                onClick: expandAll,
                children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ExpandAllIcon, { size: 16 })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "button",
              {
                type: "button",
                className: "atlas-icon-button",
                "aria-label": a("common.collapseAll"),
                title: a("common.collapseAllShort"),
                onClick: collapseAll,
                children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(CollapseAllIcon, { size: 16 })
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "atlas-toolbar-group atlas-roadmap-tools-right", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "atlas-zoom-controls", role: "group", "aria-label": a("roadmap.zoomAria"), children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "atlas-zoom-label", children: a("roadmap.zoom") }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "button",
                {
                  type: "button",
                  className: "atlas-zoom-step",
                  "aria-label": a("roadmap.zoomOut"),
                  title: a("roadmap.zoomOut"),
                  onClick: () => {
                    zoomBy(1.3);
                  },
                  children: "\u2212"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "input",
                {
                  type: "range",
                  className: "atlas-zoom-slider",
                  min: 0,
                  max: 1e3,
                  step: 1,
                  value: zoomSliderValue,
                  "aria-label": a("roadmap.zoomAria"),
                  onChange: (event) => {
                    zoomToSlider(Number(event.currentTarget.value));
                  }
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "button",
                {
                  type: "button",
                  className: "atlas-zoom-step",
                  "aria-label": a("roadmap.zoomIn"),
                  title: a("roadmap.zoomIn"),
                  onClick: () => {
                    zoomBy(1 / 1.3);
                  },
                  children: "+"
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "atlas-period-tabs", role: "group", "aria-label": a("roadmap.periodAria"), children: [
              { value: 0, label: a("roadmap.period.minute"), title: minuteHint },
              { value: 1, label: a("roadmap.period.hour"), title: hourHint },
              { value: 3, label: a("roadmap.period.1q") },
              { value: 6, label: a("roadmap.period.2q") },
              { value: 12, label: a("roadmap.period.year") }
            ].map((option) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "button",
              {
                type: "button",
                className: "atlas-period-tab",
                "data-active": customZoom === null && range === option.value ? "true" : "false",
                "aria-pressed": customZoom === null && range === option.value,
                title: option.title,
                onClick: () => {
                  selectRange(option.value);
                },
                children: option.label
              },
              option.value
            )) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "atlas-quarter-nav", role: "group", "aria-label": a("roadmap.navAria"), children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "button",
                {
                  type: "button",
                  className: "atlas-quarter-arrow",
                  "aria-label": a(minuteMode ? "roadmap.prevMinute" : hourMode ? "roadmap.prevHour" : customZoom !== null ? "roadmap.prevWindow" : "roadmap.prev"),
                  title: a(minuteMode ? "roadmap.prevMinute" : hourMode ? "roadmap.prevHour" : customZoom !== null ? "roadmap.prevWindow" : "roadmap.prev"),
                  onClick: goPrevious,
                  children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(DoubleLeftIcon, { size: 15 })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "atlas-quarter-current", onClick: resetQuarter, children: a(customZoom !== null ? "roadmap.resetView" : minuteMode || hourMode ? "roadmap.latest" : "roadmap.current") }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "button",
                {
                  type: "button",
                  className: "atlas-quarter-arrow",
                  "aria-label": a(minuteMode ? "roadmap.nextMinute" : hourMode ? "roadmap.nextHour" : customZoom !== null ? "roadmap.nextWindow" : "roadmap.next"),
                  title: a(minuteMode ? "roadmap.nextMinute" : hourMode ? "roadmap.nextHour" : customZoom !== null ? "roadmap.nextWindow" : "roadmap.next"),
                  onClick: goNext,
                  children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(DoubleRightIcon, { size: 15 })
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              FilterButton,
              {
                a,
                open: filterOpen,
                activeCount: activeFilterCount,
                onClick: () => {
                  setFilterOpen((open) => !open);
                }
              }
            )
          ] })
        ] }),
        filterOpen && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          StatusFilterPanel,
          {
            a,
            filters,
            counts: scopedIndex.counts,
            onChange: (status, checked) => {
              setFilters((previous) => ({ ...previous, [status]: checked }));
            },
            onClear: () => {
              setFilters(ALL_FILTERS2);
            }
          }
        ),
        hasFilteredOutEverything ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          AtlasEmpty,
          {
            kind: "no-match",
            title: a("empty.noMatch.title"),
            body: a("empty.noMatch.body"),
            action: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "atlas-primary-button", onClick: clearAll, children: a("common.clearAll") })
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: "atlas-roadmap-panel", "aria-label": a("roadmap.gridAria"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "div",
            {
              ref: scrollRef,
              className: "atlas-roadmap-scroll",
              "data-panning": panning ? "true" : void 0,
              style: { "--atlas-drag-x": `${dragDx}px` },
              onPointerDown: beginPan,
              onPointerMove: movePan,
              onPointerUp: endPan,
              onPointerCancel: endPan,
              onLostPointerCapture: endPan,
              children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
                "div",
                {
                  className: "atlas-roadmap-grid",
                  "data-unit": unit,
                  style: gridStyle,
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "atlas-grid-corner atlas-grid-corner-top", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "atlas-view-tabs", role: "group", "aria-label": a("roadmap.viewAria"), children: [
                      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                        "button",
                        {
                          type: "button",
                          className: "atlas-view-tab",
                          "data-active": mode === "groups" ? "true" : "false",
                          "aria-pressed": mode === "groups",
                          onClick: () => {
                            setMode("groups");
                          },
                          children: a("roadmap.view.groups")
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                        "button",
                        {
                          type: "button",
                          className: "atlas-view-tab",
                          "data-active": mode === "tasks" ? "true" : "false",
                          "aria-pressed": mode === "tasks",
                          onClick: () => {
                            setMode("tasks");
                          },
                          children: a("roadmap.view.tasks")
                        }
                      )
                    ] }) }),
                    bands.map((quarter) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                      "div",
                      {
                        className: "atlas-quarter-head",
                        style: { gridRow: 1, gridColumn: `${quarter.startIndex + 2} / span ${quarter.count}` },
                        children: quarter.label
                      },
                      quarter.key
                    )),
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
                      "div",
                      {
                        className: "atlas-grid-corner atlas-grid-corner-month",
                        style: { gridRow: 2, gridColumn: 1 },
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: mode === "groups" ? a("roadmap.column.groups") : a("roadmap.column.tasks") }),
                          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("small", { children: rows.length })
                        ]
                      }
                    ),
                    columns.map((column, monthIndex) => {
                      const isToday = column.key === currentColumnKey;
                      return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
                        "div",
                        {
                          className: "atlas-month-head",
                          "data-today": isToday ? "true" : void 0,
                          style: { gridRow: 2, gridColumn: monthIndex + 2 },
                          title: `${column.fullLabel}${isToday ? ` \xB7 ${a("roadmap.today")}` : ""}`,
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "atlas-month-label", children: column.label }),
                            monthView && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "atlas-month-year", children: column.year })
                          ]
                        },
                        column.key
                      );
                    }),
                    rows.map((row, rowIndex) => {
                      const { entry, depth } = row;
                      const hasChildren = entry.childKeys.length > 0;
                      const open = hasChildren && (forceExpand || expanded.has(entry.key));
                      const status = entry.task.status;
                      const percent = Math.round(taskProgress(entry.task) * 100);
                      const activities = rowActivity.get(entry.key);
                      const range2 = rowRanges.get(entry.key);
                      const rangeTitle = range2 === void 0 ? void 0 : range2.completed ? a("roadmap.rangeTitleCompleted", {
                        start: formatCompactDateTime(range2.start, data.language),
                        end: formatCompactDateTime(range2.end, data.language)
                      }) : a("roadmap.rangeTitleOngoing", {
                        start: formatCompactDateTime(range2.start, data.language),
                        end: formatCompactDateTime(range2.end, data.language)
                      });
                      const rowNumber = rowIndex + 3;
                      const alt = rowIndex % 2 === 1;
                      return [
                        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
                          "div",
                          {
                            className: "atlas-lane-label",
                            "data-depth": depth,
                            "data-status": status,
                            "data-open": open ? "true" : void 0,
                            "data-context": visible.has(entry.key) ? void 0 : "true",
                            "data-alt": alt ? "true" : void 0,
                            style: { gridRow: rowNumber, gridColumn: 1 },
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "atlas-lane-main", style: { paddingInlineStart: `${depth * 20}px` }, children: [
                                hasChildren ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                                  "button",
                                  {
                                    type: "button",
                                    className: "atlas-lane-caret",
                                    "aria-label": entry.task.title,
                                    "aria-expanded": open,
                                    onClick: () => {
                                      toggleExpanded(entry.key);
                                    },
                                    children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ChevronIcon, { size: 14, direction: open ? "down" : "right" })
                                  }
                                ) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "atlas-lane-caret atlas-lane-caret-empty", "aria-hidden": "true" }),
                                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "atlas-status-dot", "aria-hidden": "true" }),
                                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                                  "button",
                                  {
                                    type: "button",
                                    className: "atlas-lane-title",
                                    title: rangeTitle === void 0 ? entry.task.title : `${entry.task.title}
${rangeTitle}`,
                                    onClick: () => {
                                      setDetailKey(entry.key);
                                    },
                                    children: entry.task.title
                                  }
                                ),
                                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "atlas-lane-percent", children: [
                                  percent,
                                  "%"
                                ] })
                              ] }),
                              mode === "groups" && depth === 0 && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "atlas-lane-meta", style: { paddingInlineStart: `${depth * 20 + 24}px` }, children: [
                                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: a("roadmap.plan", { title: entry.tree.title }) }),
                                hasChildren && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { children: [
                                  "\xB7 ",
                                  a("roadmap.subtasks", { count: entry.descendantKeys.length })
                                ] })
                              ] }),
                              range2 !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
                                "div",
                                {
                                  className: "atlas-lane-window",
                                  title: rangeTitle,
                                  style: { paddingInlineStart: `${depth * 20 + 24}px` },
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: a("roadmap.rangeStarted", { time: formatCompactDateTime(range2.start, data.language) }) }),
                                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { "aria-hidden": "true", children: "\u2192" }),
                                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: range2.completed ? a("roadmap.rangeCompleted", { time: formatCompactDateTime(range2.end, data.language) }) : a("roadmap.rangeOngoingShort") })
                                  ]
                                }
                              )
                            ]
                          },
                          `${entry.key}-label`
                        ),
                        ...columns.map((column, monthIndex) => {
                          const counts = activities?.[monthIndex] ?? {};
                          const present = VIEW_STATUSES.filter((cellStatus) => (counts[cellStatus] ?? 0) > 0);
                          const summary = present.length === 0 ? a("roadmap.cellEmpty") : present.map((cellStatus) => a("roadmap.cellSummary", {
                            status: a(`status.${cellStatus}`),
                            count: counts[cellStatus] ?? 0
                          })).join(" \xB7 ");
                          const isToday = column.key === currentColumnKey;
                          const segment = range2 === void 0 || range2.end < column.start || range2.start >= column.end ? void 0 : {
                            left: Math.max(0, (range2.start - column.start) / (column.end - column.start)),
                            right: Math.min(1, Math.max(0, (range2.end - column.start) / (column.end - column.start)))
                          };
                          return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
                            "div",
                            {
                              className: "atlas-month-cell",
                              "data-today": isToday ? "true" : void 0,
                              "data-alt": alt ? "true" : void 0,
                              "data-status": status,
                              title: summary,
                              style: { gridRow: rowNumber, gridColumn: monthIndex + 2 },
                              children: [
                                range2 !== void 0 && segment !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "atlas-gantt-track", "aria-hidden": "true", title: rangeTitle, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                                  "span",
                                  {
                                    className: "atlas-gantt-bar",
                                    "data-status": range2.status,
                                    "data-open": range2.completed ? void 0 : "true",
                                    "data-aggregate": range2.aggregate ? "true" : void 0,
                                    style: {
                                      left: `${segment.left * 100}%`,
                                      width: `${Math.max(0, segment.right - segment.left) * 100}%`
                                    }
                                  }
                                ) }),
                                present.map((cellStatus) => {
                                  const count = counts[cellStatus] ?? 0;
                                  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
                                    "button",
                                    {
                                      type: "button",
                                      className: "atlas-activity",
                                      "data-status": cellStatus,
                                      title: `${a(`status.${cellStatus}`)} \xB7 ${count}`,
                                      "aria-label": a("roadmap.cellAria", {
                                        month: column.fullLabel,
                                        summary: a("roadmap.cellSummary", { status: a(`status.${cellStatus}`), count })
                                      }),
                                      onClick: () => {
                                        setDetailKey(entry.key);
                                      },
                                      children: [
                                        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "atlas-status-dot", "aria-hidden": "true" }),
                                        count > 1 && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: count })
                                      ]
                                    },
                                    cellStatus
                                  );
                                })
                              ]
                            },
                            `${entry.key}-${column.key}`
                          );
                        })
                      ];
                    })
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("footer", { className: "atlas-roadmap-foot", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { children: [
              data.sessionTitle,
              " \xB7 ",
              a("roadmap.dragHint"),
              " \xB7 ",
              a("roadmap.wheelHint")
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: monthView ? a("header.stats", {
              plans: scopedIndex.planCount,
              branches: scopedIndex.roots.length,
              tasks: scopedIndex.total
            }) : `${a("roadmap.tickPrefix")} ${formatTickSpan(tickMs, chinese)} \xB7 ${columns[0]?.fullLabel ?? "--:--"}\u2013${columns[columns.length - 1]?.fullLabel ?? "--:--"}` }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: formatDateTime(today.getTime(), data.language) })
          ] })
        ] })
      ] })
    ] }),
    detailEntry !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
      AtlasTaskDetail,
      {
        entry: detailEntry,
        index: scopedIndex,
        language: data.language,
        a,
        annotations,
        focusDiscussion: detailFocus === "discussion",
        pendingControl: pendingDetail,
        onSetPriority: (priority) => props.setTaskPriority(detailRequest(detailEntry), priority),
        onRequestControl: (intent) => props.requestTaskControl(detailRequest(detailEntry), intent),
        onAnnotate: (text) => props.annotateTask(detailRequest(detailEntry), text),
        onClose: () => {
          setDetailKey(null);
          setDetailFocus(null);
        }
      },
      detailEntry.key
    )
  ] });
}

// dsh-task-board/src/client/taskActions.ts
var TIMELINE_CHANNEL = "/timeline";
var TIMELINE_EDIT = "edit";
function newNoteId() {
  return `note-${globalThis.crypto.randomUUID().replaceAll("-", "").slice(0, 16)}`;
}
async function edit(client, value) {
  client.signal.throwIfAborted();
  const result = await client.connection.rpc.call(TIMELINE_CHANNEL, TIMELINE_EDIT, value, client.signal);
  if (!result.ok) throw new Error(result.error?.message ?? "Timeline request failed");
  return result.value;
}
async function promptSession(client, sessionId, text) {
  await client.sessions.using(sessionId, { source: "taskAtlasAction", signal: client.signal }, async (reference) => {
    const { session } = await reference.ready;
    client.signal.throwIfAborted();
    const current = session.getSnapshot();
    if (current.removed || current.openState !== "open") throw new Error("The task session is unavailable");
    const result = await session.prompt(
      [{ type: "text", text }],
      current.running ? "steer" : "queue",
      client.signal
    );
    if (!result.ok) throw new Error(result.error?.message ?? "Could not notify the agent");
  });
}
function taskLines(request, chinese) {
  return chinese ? [`\u4EFB\u52A1\uFF1A${request.task.title} (${request.task.id})`, `\u8BA1\u5212\uFF1A${request.tree.title} (${request.tree.id})`] : [`Task: ${request.task.title} (${request.task.id})`, `Plan: ${request.tree.title} (${request.tree.id})`];
}
async function requestTaskControl(client, request, intent, language) {
  const chinese = language.toLowerCase().startsWith("zh");
  const id = newNoteId();
  const requestText = intent === "pause" ? chinese ? "\u8BF7\u6682\u505C\u5F53\u524D\u4EFB\u52A1" : "Pause this task" : chinese ? "\u8BF7\u7EE7\u7EED\u5F53\u524D\u4EFB\u52A1" : "Resume this task";
  const result = await edit(client, {
    action: "control",
    sessionId: request.sessionId,
    id,
    intent,
    text: requestText,
    target: { kind: "task", tree: request.tree.id, task: request.task.id }
  });
  if (result?.action !== "control") throw new Error("Invalid Timeline control response");
  if (!result.dispatch) return { notified: true };
  let delivery = "accepted";
  try {
    const message = [
      chinese ? "\u65F6\u95F4\u7EBF \xB7 \u4EFB\u52A1\u63A7\u5236" : "Timeline \xB7 Task control",
      ...taskLines(request, chinese),
      chinese ? `\u8BF7\u6C42\uFF1A${requestText}\u3002` : `Request: ${requestText}.`,
      chinese ? `\u8BF7\u6C42\u7F16\u53F7\uFF1A${result.annotation.id}` : `Request id: ${result.annotation.id}`,
      chinese ? "\u7528\u6237\u901A\u8FC7\u4EFB\u52A1\u770B\u677F/\u8DEF\u7EBF\u56FE\u53D1\u51FA\u8BF7\u6C42\u3002\u8BF7\u5728\u4E0D\u4E2D\u65AD\u5B89\u5168\u64CD\u4F5C\u7684\u524D\u63D0\u4E0B\uFF0C\u4E8E\u4E0B\u4E00\u4E2A\u5B89\u5168\u8282\u70B9\u66F4\u65B0\u8BA1\u5212\u5E76\u56DE\u5E94\u3002" : "The user sent this from the Task board / Roadmap. Please update the plan at the next safe checkpoint and respond."
    ].join("\n");
    await promptSession(client, request.sessionId, message);
  } catch {
    delivery = "unknown";
  }
  await edit(client, { action: "delivery", sessionId: request.sessionId, id: result.annotation.id, delivery });
  return { notified: delivery === "accepted" };
}
async function annotateTask(client, request, text, language) {
  const discussion = text.trim();
  if (discussion === "") throw new Error("A discussion cannot be empty");
  const chinese = language.toLowerCase().startsWith("zh");
  const doneTask = request.taskStatus === "done";
  const result = await edit(client, {
    action: "annotate",
    sessionId: request.sessionId,
    id: newNoteId(),
    text: discussion,
    target: { kind: "task", tree: request.tree.id, task: request.task.id }
  });
  if (result?.action !== "annotate") throw new Error("Invalid Timeline discussion response");
  if (result.annotation.reply !== null) return { notified: true };
  try {
    const message = [
      chinese ? "\u65F6\u95F4\u7EBF \xB7 \u4EFB\u52A1\u8BA8\u8BBA" : "Timeline \xB7 Task discussion",
      ...taskLines(request, chinese),
      ...doneTask ? [chinese ? "\u4EFB\u52A1\u72B6\u6001\uFF1A\u5DF2\u5B8C\u6210" : "Task status: done"] : [],
      chinese ? `\u8BA8\u8BBA\u7F16\u53F7\uFF1A${result.annotation.id}` : `Discussion id: ${result.annotation.id}`,
      chinese ? "\u7528\u6237\u7559\u8A00\uFF1A" : "User message:",
      discussion,
      ...doneTask ? [chinese ? "\u8BE5\u4EFB\u52A1\u5F53\u524D\u6807\u8BB0\u4E3A\u5DF2\u5B8C\u6210\u3002\u5982\u679C\u8FD9\u6761\u8BA8\u8BBA\u786E\u8BA4\u9700\u8981\u65B0\u589E\u6216\u4FEE\u6539\u5DE5\u4F5C\uFF0C\u8BF7\u5148\u7528 timeline_tasks \u5C06\u4EFB\u52A1\u91CD\u65B0\u6253\u5F00\uFF08\u4F8B\u5982 status \u8BBE\u4E3A active\uFF0C\u5E76\u628A done \u4E0B\u8C03\uFF09\uFF0C\u518D\u5F00\u59CB\u6539\u52A8\uFF1B\u5B8C\u6210\u5E76\u9A8C\u8BC1\u540E\u518D\u66F4\u65B0\u8FDB\u5EA6\u548C\u72B6\u6001\u3002\u4E0D\u8981\u53EA\u56DE\u590D\u8BA8\u8BBA\u800C\u628A\u589E\u6539\u540E\u7684\u4EFB\u52A1\u7559\u5728 100% \u5DF2\u5B8C\u6210\u3002" : 'This task is currently marked done. If this discussion confirms new or changed work, first reopen it with timeline_tasks (for example status "active" with lowered done counts) before making changes, then update progress and status after verification. Do not reply only while leaving changed work at 100% done.'] : [],
      chinese ? "\u8BF7\u56DE\u5E94\u8FD9\u6761\u8BA8\u8BBA\uFF0C\u5E76\u5728\u9700\u8981\u65F6\u66F4\u65B0\u4EFB\u52A1\u8BA1\u5212\u3002" : "Please respond to this discussion and update the plan when needed."
    ].join("\n");
    await promptSession(client, request.sessionId, message);
    return { notified: true };
  } catch {
    return { notified: false };
  }
}
async function requestNewTask(client, request, language) {
  const title = request.title.trim();
  const description = request.description.trim();
  if (title === "" || title.length > 120) throw new Error("Task title must contain 1\u2013120 characters");
  if (description.length > 320) throw new Error("Task description must be at most 320 characters");
  const chinese = language.toLowerCase().startsWith("zh");
  const id = newNoteId();
  const suggestedId = `task-${Date.now().toString(36)}-${id.slice(-4)}`;
  const parentLabel = request.parent?.title ?? (chinese ? "\u9876\u5C42\u4EFB\u52A1" : "Top-level task");
  const text = [
    chinese ? `\u65B0\u589E\u4EFB\u52A1\uFF1A${title}` : `New task: ${title}`,
    chinese ? `\u9879\u76EE\uFF1A${request.tree.title}` : `Project: ${request.tree.title}`,
    chinese ? `\u7236\u4EFB\u52A1\uFF1A${parentLabel}` : `Parent: ${parentLabel}`,
    description === "" ? "" : chinese ? `\u63CF\u8FF0\uFF1A${description}` : `Description: ${description}`
  ].filter(Boolean).join("\n");
  const result = await edit(client, {
    action: "annotate",
    sessionId: request.sessionId,
    id,
    text,
    target: { kind: "tree", tree: request.tree.id }
  });
  if (result?.action !== "annotate") throw new Error("Invalid Timeline new-task response");
  const argumentsPayload = JSON.stringify({
    tree: request.tree.id,
    tasks: [{
      id: suggestedId,
      title,
      parent: request.parent?.id ?? null,
      description
    }]
  });
  try {
    const message = chinese ? [
      "\u65F6\u95F4\u7EBF \xB7 \u65B0\u589E\u4EFB\u52A1\u8BF7\u6C42",
      `\u9879\u76EE\uFF1A${request.tree.title} (${request.tree.id})`,
      `\u7528\u6237\u901A\u8FC7\u4EFB\u52A1\u770B\u677F\u8BF7\u6C42\u65B0\u589E\u4E00\u4E2A\u4EFB\u52A1\u3002\u8BF7\u8C03\u7528 timeline_tasks \u5DE5\u5177\uFF0C\u5728\u6307\u5B9A\u9879\u76EE\u4E0B\u521B\u5EFA\u4E0B\u5217\u4EFB\u52A1\uFF1B\u4FDD\u6301\u6807\u9898\u3001\u7236\u4EFB\u52A1\u548C\u63CF\u8FF0\u4E0D\u53D8\uFF0C\u4EFB\u52A1 id \u53EF\u4EE5\u4F7F\u7528\u5EFA\u8BAE\u503C\u3002`,
      "\u5EFA\u8BAE\u8C03\u7528\u53C2\u6570\uFF1A",
      argumentsPayload,
      "\u521B\u5EFA\u540E\u8BF7\u7B80\u77ED\u786E\u8BA4\uFF1B\u4E0D\u8981\u4FEE\u6539\u5176\u4ED6\u4EFB\u52A1\u3002"
    ].join("\n") : [
      "Timeline \xB7 New task request",
      `Project: ${request.tree.title} (${request.tree.id})`,
      "The user requested a new task from the Task board. Call timeline_tasks to create it in the specified project, keeping the title, parent and description; you may use the suggested task id.",
      "Suggested arguments:",
      argumentsPayload,
      "Reply briefly once created; do not modify other tasks."
    ].join("\n");
    await promptSession(client, request.sessionId, message);
    return { notified: true };
  } catch {
    return { notified: false };
  }
}
async function setTaskPriority(client, request, priority) {
  const result = await edit(client, {
    action: "priority",
    sessionId: request.sessionId,
    tree: request.tree.id,
    task: request.task.id,
    priority
  });
  if (result?.action !== "priority") throw new Error("Invalid Timeline priority response");
}

// dsh-task-board/src/client/index.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
var PANEL_BOARD = "taskAtlas.board";
var PANEL_ROADMAP = "taskAtlas.roadmap";
var inject = ["slots", "locale", "layout", "sessions", "uiSession", "connection"];
function createStore(initial) {
  let value = initial;
  const listeners = /* @__PURE__ */ new Set();
  return {
    getSnapshot: () => value,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    set(next) {
      if (Object.is(value, next)) return;
      value = next;
      for (const listener of [...listeners]) listener();
    }
  };
}
var footerCss = `
.atlas-footer-links{display:flex;flex-direction:column;gap:2px;width:100%;box-sizing:border-box;padding:6px 0 2px}
.atlas-footer-link{display:flex;align-items:center;gap:9px;width:100%;height:36px;padding:0 12px;border:0;border-radius:11px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:13px;text-align:start;cursor:pointer;transition:background-color 120ms ease,color 120ms ease}
.atlas-footer-link:hover{background:var(--dsw-alias-interactive-bg-hover,color-mix(in srgb,var(--dsw-alias-label-primary) 8%,transparent));color:var(--dsw-alias-label-primary)}
.atlas-footer-link[data-active=true]{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 11%,var(--dsw-alias-bg-base));color:var(--dsw-alias-label-primary)}
.atlas-footer-link:focus-visible{outline:2px solid var(--dsw-alias-link,var(--dsw-alias-brand-primary));outline-offset:2px}
.atlas-footer-link svg{flex:none}
.atlas-footer-link-label{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.atlas-footer-links[data-wide=false]{align-items:center;padding-inline:0}
.atlas-footer-links[data-wide=false] .atlas-footer-link{justify-content:center;width:36px;padding:0}
`;
function FooterLinks({
  wide,
  useLocale,
  usePanelInfo,
  openPanel
}) {
  const activeLocale = useLocale((value) => value.active);
  const a = makeAtlasText(activeLocale);
  const activePanel = usePanelInfo((info) => info.activePanelId);
  const boardActive = activePanel === PANEL_BOARD;
  const roadmapActive = activePanel === PANEL_ROADMAP;
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("style", { children: footerCss }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "atlas-footer-links", "data-wide": wide ? "true" : "false", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
        "button",
        {
          type: "button",
          className: "atlas-footer-link",
          "data-active": boardActive ? "true" : "false",
          "aria-label": a("nav.board"),
          title: a("nav.board"),
          "aria-current": boardActive ? "page" : void 0,
          onClick: () => {
            openPanel(PANEL_BOARD);
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(BoardIcon, { size: wide ? 17 : 18 }),
            wide && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "atlas-footer-link-label", children: a("nav.board") })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
        "button",
        {
          type: "button",
          className: "atlas-footer-link",
          "data-active": roadmapActive ? "true" : "false",
          "aria-label": a("nav.roadmap"),
          title: a("nav.roadmap"),
          "aria-current": roadmapActive ? "page" : void 0,
          onClick: () => {
            openPanel(PANEL_ROADMAP);
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(RoadmapIcon, { size: wide ? 17 : 18 }),
            wide && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "atlas-footer-link-label", children: a("nav.roadmap") })
          ]
        }
      )
    ] })
  ] });
}
function BoardPanelIcon({ size }) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(BoardIcon, { size: size ?? 18 });
}
function RoadmapPanelIcon({ size }) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(RoadmapIcon, { size: size ?? 18 });
}
function apply(ctx) {
  const focus = createStore(void 0);
  const rememberCurrent = () => {
    const current = ctx.uiSession.adapter.current.getSnapshot();
    if (typeof current?.key === "string" && current.key !== "") focus.set(current.key);
  };
  ctx.effect(() => {
    const source = ctx.uiSession.adapter.current;
    const stop = source.subscribe(rememberCurrent);
    rememberCurrent();
    return stop;
  }, "task-board: remember current session");
  const actionController = new AbortController();
  ctx.effect(() => () => actionController.abort(), "task-board: task actions");
  const actionClient = {
    signal: actionController.signal,
    connection: ctx.connection,
    sessions: ctx.sessions
  };
  const injected = () => ({
    hooks: { locale: ctx.locale, focus },
    setFocus: (sessionId) => {
      focus.set(sessionId);
    },
    openBoard: () => {
      ctx.layout.selectPanel(PANEL_BOARD);
    },
    openRoadmap: () => {
      ctx.layout.selectPanel(PANEL_ROADMAP);
    },
    openConversation: () => {
      ctx.layout.selectPanel(null);
    },
    retainSession: (sessionId, signal) => ctx.sessions.retain(sessionId, { source: "taskAtlas", signal }),
    refreshProjections: (sessionId) => ctx.sessions.refreshProjections(sessionId),
    setTaskPriority: (request, priority) => setTaskPriority(actionClient, request, priority),
    requestTaskControl: (request, intent) => requestTaskControl(actionClient, request, intent, ctx.locale.getSnapshot().active),
    annotateTask: (request, text) => annotateTask(actionClient, request, text, ctx.locale.getSnapshot().active),
    requestNewTask: (request) => requestNewTask(actionClient, request, ctx.locale.getSnapshot().active)
  });
  ctx.slots.inject("main", () => ctx.slots.register({
    name: "main",
    key: PANEL_BOARD,
    inject: injected
  }, TaskBoardPage));
  ctx.slots.inject("main", () => ctx.slots.register({
    name: "main",
    key: PANEL_ROADMAP,
    inject: injected
  }, TaskRoadmapPage));
  ctx.slots.inject("sidebar.panellist", () => ctx.slots.register({
    name: "sidebar.panellist",
    id: PANEL_BOARD,
    order: 10,
    label: () => makeAtlasText(ctx.locale.getSnapshot().active)("nav.board")
  }, BoardPanelIcon));
  ctx.slots.inject("sidebar.panellist", () => ctx.slots.register({
    name: "sidebar.panellist",
    id: PANEL_ROADMAP,
    order: 11,
    label: () => makeAtlasText(ctx.locale.getSnapshot().active)("nav.roadmap")
  }, RoadmapPanelIcon));
  ctx.slots.inject("sidebar.footer.action", () => ctx.slots.register({
    name: "sidebar.footer.action",
    id: "task-atlas.shortcuts",
    order: 10,
    inject: () => ({
      hooks: { locale: ctx.locale },
      openPanel: (id) => {
        ctx.layout.selectPanel(id);
      }
    })
  }, FooterLinks));
}

return module.exports;
}});
