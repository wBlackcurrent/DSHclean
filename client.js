window.__ModuleLoader__.load({
  id: 'dshclean',
  factory(require) {
    const React = require('react')
    const ReactDOM = require('react-dom')
    const h = React.createElement
    const NS = 'dshclean'

    const zh = {
      menu: { delete: '永久删除', deleteCurrent: '当前会话不可删除' },
      row: { delete: '永久删除会话' },
      dialog: {
        title: '永久删除会话？',
        lead: '将永久删除会话「{title}」。',
        total: '将删除 {total} 个会话记录。',
        descendants: '其中包含 {count} 个子代理/旁支会话。',
        running: '该会话正在运行，确认后会先停止它。',
        cleanup: '同时清理：不再被其他会话记录引用的附件、会话缓存，以及干净且独占的 Git worktree（DSH 只回收会话创建的第一个 worktree）。',
        keep: '仍被其他会话记录引用的附件、脏的或被引用的 worktree、Git 分支和项目文件会保留；未发送的草稿不计入共享判断。',
        irreversible: '此操作不可恢复，没有回收站。',
        loading: '正在核对会话…',
        retry: '重试',
        cancel: '取消',
        confirm: '永久删除',
        deleting: '正在停止并永久删除会话…',
        deletingAction: '正在删除…',
        close: '关闭',
      },
      toast: { deleted: '已永久删除「{title}」。', dismiss: '关闭提示' },
      result: {
        attentionTitle: '会话已删除，但有清理提示',
        lead: '「{title}」已永久删除，以下资源需要你留意。',
        deleted: '已删除会话记录：{count} 个。',
        attachments: '已清理附件：{removed} 个；保留共享附件：{shared} 个。',
        cache: '已清理投影缓存文件：{projection} 个；临时目录：{spill} 个。',
        attachmentCache: '已清空可自动重建的附件派生缓存。',
        worktreesRemoved: '已移除干净且独占的 worktree：{count} 个（Git 分支已保留）。',
        worktreesHeading: '保留或未能移除的 worktree',
        dismiss: '知道了',
      },
      worktree: {
        retained: '已保留：可能有未提交改动、仍被其他会话使用，或被 DSH 的 worktree 设置保留。',
        serviceUnavailable: '已保留：DSH 的 worktree 清理服务当前不可用。',
        shared: '已保留：仍被其他会话（包括已归档会话）引用。',
        additional: '已保留：DSH 的归档清理只处理会话创建的第一个 worktree。',
        archiveFailed: '已保留：无法临时归档会话以触发 worktree 清理。',
        cleanupFailed: '清理失败，目录已保留，Git 分支未删除。',
        cleanupError: '无法确认清理结果，目录可能仍然存在。',
        notScheduled: '未安排移除：可能被 DSH 设置保留，或清理服务没有响应。',
      },
      notice: {
        attachmentCleanupSkipped: '有仍存在的会话记录无法读取，因此跳过了附件清理，没有删除任何附件。',
        attachmentStoreUnavailable: '当前附件存储不支持本地对象清理，有 {count} 个附件未清理。',
        attachmentCleanupFailed: '有 {count} 个附件文件未能清除，请检查文件权限。',
        cacheCleanupFailed: '附件派生缓存未能完全清空，请检查文件权限。',
        projectionCacheCleanupFailed: '有 {count} 个投影缓存文件未能清除，请检查文件权限。',
        spillCleanupFailed: '有 {count} 个临时目录未能清除，请检查文件权限。',
        searchIndexRefreshFailed: '会话搜索索引暂时未能刷新。已删除的会话记录不会保留，但派生索引条目可能稍后才回收。',
        unknown: '有一项清理工作返回了未知提示。',
      },
      error: {
        current: '当前打开的会话不能删除。请先切换到其他会话，再重试。',
        notFound: '会话不存在，可能已被删除。',
        subagent: '这是子代理会话，只能随创建它的会话一起删除。',
        active: '会话未能及时停止，或仍被其他进程占用，请稍后重试。',
        plan: '无法读取会话的完整记录，已中止删除，没有修改任何内容。',
        network: '无法连接到 DSH，请确认应用仍在运行后重试。',
        unsupported: '当前会话存储不支持永久删除。',
        forbidden: 'DSH 拒绝了请求。请刷新页面或重启 DSH 后重试。',
        unavailable: '删除服务尚未就绪，请稍后再试。',
        deleteFailed: '删除没有完成，会话可能仍然存在。请确认没有其他进程占用后重试。',
        partial: '部分完成：已删除 {deleted} 个会话记录，仍有 {remaining} 个未删除。已删除记录的关联附件可能仍然存在，请重试删除剩余会话。',
        generic: '操作失败：{message}',
      },
    }

    const en = {
      menu: { delete: 'Delete permanently', deleteCurrent: 'Current session cannot be deleted' },
      row: { delete: 'Permanently delete session' },
      dialog: {
        title: 'Permanently delete session?',
        lead: 'Permanently delete “{title}”?',
        total: 'Session records to delete: {total}.',
        descendants: 'Subagent and side-conversation sessions included: {count}.',
        running: 'This session is running. It will be stopped first.',
        cleanup: 'Also cleans up attachments no longer referenced by another session log, session caches, and a clean, exclusively used Git worktree (DSH reclaims only the first worktree created by a session).',
        keep: 'Attachments still referenced by another session log, dirty or shared worktrees, Git branches, and project files are kept. Unsent drafts are not counted as shared.',
        irreversible: 'This action cannot be undone and has no recycle bin.',
        loading: 'Checking session…',
        retry: 'Try again',
        cancel: 'Cancel',
        confirm: 'Delete permanently',
        deleting: 'Stopping the session and permanently deleting it…',
        deletingAction: 'Deleting…',
        close: 'Close',
      },
      toast: { deleted: 'Permanently deleted “{title}”.', dismiss: 'Dismiss notification' },
      result: {
        attentionTitle: 'Session deleted — cleanup notices',
        lead: '“{title}” was permanently deleted. Review the following cleanup notices.',
        deleted: 'Deleted session records: {count}.',
        attachments: 'Attachments removed: {removed}; shared attachments kept: {shared}.',
        cache: 'Projection checkpoints removed: {projection}; spill directories removed: {spill}.',
        attachmentCache: 'The regenerable attachment derivative cache was cleared.',
        worktreesRemoved: 'Clean, exclusively used worktrees removed: {count} (Git branches kept).',
        worktreesHeading: 'Worktrees retained or not removed',
        dismiss: 'Got it',
      },
      worktree: {
        retained: 'Retained: it may have uncommitted changes, still be used by another session, or be kept by DSH worktree settings.',
        serviceUnavailable: 'Kept: the DSH worktree cleanup service is unavailable.',
        shared: 'Kept: another session, including an archived session, still references it.',
        additional: 'Kept: DSH archive cleanup handles only the first worktree created by a session.',
        archiveFailed: 'Kept: the session could not be temporarily archived to trigger worktree cleanup.',
        cleanupFailed: 'Cleanup failed. The directory was retained and the Git branch was kept.',
        cleanupError: 'Cleanup could not be confirmed. The directory may still exist.',
        notScheduled: 'Not scheduled for removal: DSH settings may retain it, or the service did not respond.',
      },
      notice: {
        attachmentCleanupSkipped: 'Attachment cleanup was skipped because a surviving session log could not be read. No attachment was deleted.',
        attachmentStoreUnavailable: 'The attachment store is not host-file-backed, so {count} attachments could not be cleaned locally.',
        attachmentCleanupFailed: 'Some attachment files could not be removed: {count}.',
        cacheCleanupFailed: 'The attachment derivative cache could not be cleared completely. Check file permissions.',
        projectionCacheCleanupFailed: 'Some projection checkpoint files could not be removed: {count}.',
        spillCleanupFailed: 'Some spill directories could not be removed: {count}.',
        searchIndexRefreshFailed: 'The session search index could not be refreshed now. Deleted sessions are no longer stored, but derived index entries may be reclaimed later.',
        unknown: 'A cleanup step returned an unknown notice.',
      },
      error: {
        current: 'The currently open session cannot be deleted. Switch to another session and try again.',
        notFound: 'The session no longer exists.',
        subagent: 'This subagent session can only be deleted together with the session that created it.',
        active: 'The session could not be stopped or is still in use by another process. Try again shortly.',
        plan: 'The complete session record could not be read. Nothing was changed.',
        network: 'Could not reach DSH. Make sure the app is still running, then try again.',
        unsupported: 'The current session store does not support permanent deletion.',
        forbidden: 'DSH refused the request. Reload the page or restart DSH and try again.',
        unavailable: 'The deletion service is not ready. Try again in a moment.',
        deleteFailed: 'Deletion did not finish. The session may still exist; retry once no other process is using it.',
        partial: 'Partially completed: {deleted} session records were deleted and {remaining} remain. Related attachments of the deleted records may still exist; retry to delete the remaining records.',
        generic: 'The operation failed: {message}',
      },
    }

    const CSS = `
.dshclean-row-btn {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: var(--dsw-radius-sm, 8px);
  background: transparent;
  color: var(--dsw-alias-label-secondary, #6b7280);
  cursor: pointer;
}
@media (hover: hover) {
  .dshclean-row-btn:hover {
    background: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, 0.12));
    color: var(--dsw-alias-state-error-primary, #c94a4a);
  }
}
.dshclean-row-btn:focus-visible,
.dshclean-icon-btn:focus-visible,
.dshclean-btn:focus-visible,
.dshclean-toast-close:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary, #3b82f6));
  outline-offset: 2px;
}
.dshclean-row-btn:focus-visible { outline-offset: -2px; }
.dshclean-overlay {
  pointer-events: auto;
  position: fixed;
  inset: 0;
  z-index: 1400;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  padding: max(24px, var(--dsh-frame-overlay-top, 24px)) 24px;
  animation: dshclean-fade 140ms ease-out;
}
.dshclean-mask {
  position: absolute;
  inset: var(--dsh-frame-chrome-top, 0px) 0 0;
  background: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, 0.38));
  backdrop-filter: var(--dsw-mask-blur, blur(8px));
}
.dshclean-dialog {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: min(440px, 100%);
  max-height: 100%;
  overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l1, rgba(127, 127, 127, 0.2));
  border-radius: var(--dsw-radius-panel, 20px);
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-layer-1, #1f1f1f));
  box-shadow: var(--dsw-elevation-prominent, 0 20px 60px rgba(0, 0, 0, 0.3));
  color: var(--dsw-alias-label-primary, #111827);
  font-family: inherit;
  font-size: 14px;
  line-height: 22px;
  text-align: left;
}
.dshclean-dialog:focus { outline: none; }
.dshclean-dialog-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  padding: 22px 24px 0;
}
.dshclean-dialog-title {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin: 0;
  font-size: 16px;
  line-height: 24px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary, #111827);
  overflow-wrap: anywhere;
}
.dshclean-title-icon {
  flex: none;
  margin-top: 3px;
  color: var(--dsw-alias-state-error-primary, #c94a4a);
}
.dshclean-title-icon-warn {
  flex: none;
  margin-top: 3px;
  color: var(--dsw-alias-state-warn-primary, #b7791f);
}
.dshclean-dialog-body {
  min-height: 0;
  padding: 14px 24px 0;
  overflow-y: auto;
}
.dshclean-dialog-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 20px 24px 24px;
}
.dshclean-icon-btn,
.dshclean-toast-close {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  border-radius: var(--dsw-radius-sm, 8px);
  background: transparent;
  color: var(--dsw-alias-label-secondary, #6b7280);
  cursor: pointer;
}
.dshclean-icon-btn { width: 28px; height: 28px; }
.dshclean-toast-close { width: 24px; height: 24px; }
.dshclean-icon-btn:disabled { opacity: 0.45; cursor: not-allowed; }
@media (hover: hover) {
  .dshclean-icon-btn:hover:not(:disabled),
  .dshclean-toast-close:hover {
    background: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, 0.12));
    color: var(--dsw-alias-label-primary, #111827);
  }
}
.dshclean-lead {
  margin: 0 0 12px;
  font-size: 14px;
  line-height: 22px;
  color: var(--dsw-alias-label-primary, #111827);
  overflow-wrap: anywhere;
}
.dshclean-facts {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.dshclean-fact {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-secondary, #6b7280);
}
.dshclean-fact-dot {
  flex: none;
  width: 5px;
  height: 5px;
  margin-top: 7.5px;
  border-radius: 50%;
  background: var(--dsw-alias-label-tertiary, #8f8f8f);
}
.dshclean-irreversible {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-top: 14px;
  padding: 10px 12px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary, #c94a4a) 38%, transparent);
  border-radius: var(--dsw-radius-md, 10px);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #c94a4a) 9%, transparent);
  color: var(--dsw-alias-state-error-primary, #c94a4a);
  font-size: 13px;
  line-height: 20px;
}
.dshclean-irreversible-icon {
  flex: none;
  margin-top: 2px;
}
.dshclean-warning-block {
  margin-top: 12px;
  padding: 10px 12px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary, #b7791f) 38%, transparent);
  border-radius: var(--dsw-radius-md, 10px);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary, #b7791f) 9%, transparent);
  color: var(--dsw-alias-label-primary, #111827);
  font-size: 12.5px;
  line-height: 19px;
}
.dshclean-warning-heading {
  margin-bottom: 4px;
  font-weight: 600;
  color: var(--dsw-alias-state-warn-primary, #b7791f);
}
.dshclean-warning-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.dshclean-path {
  display: block;
  color: var(--dsw-alias-label-secondary, #6b7280);
  font-family: ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", monospace;
  font-size: 12px;
  line-height: 18px;
  overflow-wrap: anywhere;
  word-break: break-word;
}
.dshclean-reason {
  display: block;
  margin-top: 2px;
  color: var(--dsw-alias-label-secondary, #6b7280);
}
.dshclean-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 36px;
  padding: 7px 14px;
  box-sizing: border-box;
  border: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.32));
  border-radius: var(--dsw-radius-lg, 12px);
  background: transparent;
  color: var(--dsw-alias-label-primary, #111827);
  font: inherit;
  font-size: 14px;
  line-height: 20px;
  white-space: nowrap;
  cursor: pointer;
}
@media (hover: hover) {
  .dshclean-btn:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, 0.1));
  }
}
.dshclean-btn:disabled { opacity: 0.5; cursor: not-allowed; }
.dshclean-btn-danger:not(:disabled) {
  color: var(--dsw-alias-state-error-primary, #c94a4a);
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary, #c94a4a) 50%, transparent);
}
@media (hover: hover) {
  .dshclean-btn-danger:hover:not(:disabled) {
    background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #c94a4a) 10%, transparent);
  }
}
.dshclean-retry { margin-top: 10px; min-height: 32px; padding: 5px 12px; font-size: 13px; }
.dshclean-loading {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--dsw-alias-label-secondary, #6b7280);
  font-size: 13px;
  line-height: 20px;
}
.dshclean-spinner {
  flex: none;
  display: inline-block;
  width: 14px;
  height: 14px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: dshclean-spin 800ms linear infinite;
}
.dshclean-error {
  margin-top: 12px;
  color: var(--dsw-alias-state-error-primary, #c94a4a);
  font-size: 12.5px;
  line-height: 19px;
  overflow-wrap: anywhere;
}
.dshclean-progress {
  height: 4px;
  margin-top: 16px;
  overflow: hidden;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary, #111827) 10%, transparent);
}
.dshclean-progress-bar {
  display: block;
  width: 38%;
  height: 100%;
  border-radius: inherit;
  background: var(--dsw-alias-state-error-primary, #c94a4a);
  animation: dshclean-indeterminate 1100ms ease-in-out infinite;
}
.dshclean-busy-text {
  margin-top: 8px;
  color: var(--dsw-alias-label-secondary, #6b7280);
  font-size: 12.5px;
  line-height: 19px;
}
.dshclean-toast {
  pointer-events: auto;
  position: fixed;
  left: 50%;
  bottom: 24px;
  z-index: 1450;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  box-sizing: border-box;
  max-width: min(540px, calc(100vw - 32px));
  padding: 10px 8px 10px 14px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.32));
  border-radius: var(--dsw-radius-lg, 12px);
  background: var(--dsw-alias-bg-overlay, var(--dsw-alias-bg-layer-2, #1f1f1f));
  box-shadow: var(--dsw-elevation-prominent, 0 16px 48px rgba(0, 0, 0, 0.24));
  color: var(--dsw-alias-label-primary, #111827);
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
  transform: translateX(-50%);
  animation: dshclean-toast-in 160ms ease-out;
}
.dshclean-toast-icon {
  flex: none;
  display: inline-flex;
  margin-top: 1px;
  color: var(--dsw-alias-state-success-primary, #2f9e6b);
}
.dshclean-toast-text { flex: 1; min-width: 0; overflow-wrap: anywhere; }
@keyframes dshclean-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes dshclean-spin { to { transform: rotate(360deg); } }
@keyframes dshclean-indeterminate {
  0% { transform: translateX(-110%); }
  100% { transform: translateX(300%); }
}
@keyframes dshclean-toast-in {
  from { opacity: 0; transform: translate(-50%, 8px); }
  to { opacity: 1; transform: translate(-50%, 0); }
}
@media (max-width: 520px) {
  .dshclean-overlay { padding: 16px; }
  .dshclean-dialog-header { padding: 20px 20px 0; }
  .dshclean-dialog-body { padding: 12px 20px 0; }
  .dshclean-dialog-footer { padding: 16px 20px 20px; }
  .dshclean-dialog-footer .dshclean-btn { flex: 1; }
  .dshclean-toast {
    left: 16px;
    right: 16px;
    bottom: 16px;
    max-width: none;
    transform: none;
    animation: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .dshclean-overlay,
  .dshclean-toast { animation: none; }
  .dshclean-spinner { animation: none; border-right-color: currentColor; opacity: 0.65; }
  .dshclean-progress-bar { animation: none; width: 100%; opacity: 0.65; }
}
`

    class HostError extends Error {
      constructor(code, message, details) {
        super(message)
        this.name = 'HostError'
        this.code = code
        this.details = details
      }
    }

    function createStore(initial) {
      let state = initial
      const listeners = new Set()
      return {
        getSnapshot: () => state,
        subscribe(listener) {
          listeners.add(listener)
          return () => listeners.delete(listener)
        },
        set(next) {
          if (Object.is(next, state)) return
          state = next
          for (const listener of [...listeners]) listener()
        },
      }
    }

    function flattenDictionary(source, prefix = '', target = {}) {
      for (const [key, value] of Object.entries(source)) {
        const name = prefix === '' ? key : `${prefix}.${key}`
        if (typeof value === 'string') target[name] = value
        else if (value !== null && typeof value === 'object') flattenDictionary(value, name, target)
      }
      return target
    }

    function currentSessionId(list) {
      if (!list || typeof list !== 'object' || !list.byId) return undefined
      const rows = Object.values(list.byId)
      const row = rows.find(candidate => ((candidate && candidate.retainedBy && candidate.retainedBy.mainView) || 0) > 0)
      return row ? row.id : undefined
    }

    function hostRouteUrl(path) {
      const base = typeof document !== 'undefined' && typeof document.baseURI === 'string' && document.baseURI !== ''
        ? document.baseURI
        : 'http://dsh.internal/'
      const url = new URL(base)
      url.search = ''
      url.hash = ''
      if (!url.pathname.endsWith('/')) url.pathname += '/'
      return new URL(String(path).replace(/^\/+/, ''), url).href
    }

    async function callHost(method, payload, signal) {
      let response
      try {
        response = await fetch(hostRouteUrl(`dshclean/api/${method}`), {
          method: 'POST',
          credentials: 'same-origin',
          cache: 'no-store',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(payload),
          signal,
        })
      } catch (error) {
        if (error && error.name === 'AbortError') throw error
        throw new HostError('NETWORK', error instanceof Error ? error.message : String(error))
      }
      let envelope = null
      try {
        envelope = await response.json()
      } catch {
        envelope = null
      }
      if (!response.ok || envelope === null || envelope.ok !== true) {
        const failure = envelope && envelope.error ? envelope.error : {}
        throw new HostError(failure.code || `HTTP_${response.status}`, failure.message || `HTTP ${response.status}`, failure.details)
      }
      return envelope.value
    }

    function TrashIcon({ size = 16 }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round',
        'aria-hidden': true, focusable: false,
      },
      h('path', { d: 'M4 7h16' }),
      h('path', { d: 'M9 7V4.6h6V7' }),
      h('path', { d: 'M6.5 7l.8 12.2a1.5 1.5 0 0 0 1.5 1.4h6.4a1.5 1.5 0 0 0 1.5-1.4L17.5 7' }),
      h('path', { d: 'M10 10.6v6.2' }),
      h('path', { d: 'M14 10.6v6.2' }))
    }

    function CloseIcon({ size = 14 }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round',
        'aria-hidden': true, focusable: false,
      },
      h('path', { d: 'M6 6l12 12' }),
      h('path', { d: 'M18 6L6 18' }))
    }

    function WarningIcon({ size = 18, className }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none', className,
        stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round',
        'aria-hidden': true, focusable: false,
      },
      h('path', { d: 'M10.4 4.3a1.85 1.85 0 0 1 3.2 0l7 12.2a1.85 1.85 0 0 1-1.6 2.8H5a1.85 1.85 0 0 1-1.6-2.8l7-12.2Z' }),
      h('path', { d: 'M12 9.2v4.5' }),
      h('path', { d: 'M12 16.7h.01' }))
    }

    function CheckCircleIcon({ size = 18 }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round',
        'aria-hidden': true, focusable: false,
      },
      h('circle', { cx: 12, cy: 12, r: 9 }),
      h('path', { d: 'M8 12.2l2.6 2.6 5.4-5.6' }))
    }

    function MenuDeleteIcon() {
      return h(TrashIcon, { size: 16 })
    }

    function localizeError(error, t) {
      const code = error && typeof error === 'object' ? error.code : undefined
      switch (code) {
        case 'CURRENT_SESSION': return t('error.current')
        case 'SESSION_NOT_FOUND': return t('error.notFound')
        case 'SUBAGENT_SESSION': return t('error.subagent')
        case 'SESSION_ACTIVE': return t('error.active')
        case 'PLAN_FAILED': return t('error.plan')
        case 'NETWORK': return t('error.network')
        case 'DELETE_UNSUPPORTED': return t('error.unsupported')
        case 'FORBIDDEN': return t('error.forbidden')
        case 'UNAVAILABLE': return t('error.unavailable')
        case 'DELETE_FAILED': {
          const cause = error.details && typeof error.details.causeMessage === 'string' ? error.details.causeMessage : ''
          return cause === '' ? t('error.deleteFailed') : `${t('error.deleteFailed')} ${cause}`
        }
        case 'DELETE_PARTIAL': {
          const deleted = error.details && Array.isArray(error.details.deletedSessionIds) ? error.details.deletedSessionIds.length : 0
          const remaining = error.details && Array.isArray(error.details.remainingSessionIds) ? error.details.remainingSessionIds.length : 0
          return t('error.partial', { deleted, remaining })
        }
        default: return t('error.generic', { message: error instanceof Error ? error.message : String(error) })
      }
    }

    function worktreeReason(reason, t) {
      switch (reason) {
        case 'service-unavailable': return t('worktree.serviceUnavailable')
        case 'shared': return t('worktree.shared')
        case 'additional-worktree': return t('worktree.additional')
        case 'archive-failed': return t('worktree.archiveFailed')
        case 'cleanup-failed': return t('worktree.cleanupFailed')
        case 'cleanup-error': return t('worktree.cleanupError')
        case 'not-scheduled': return t('worktree.notScheduled')
        case 'retained':
        default: return t('worktree.retained')
      }
    }

    function noticeText(notice, t) {
      if (!notice || typeof notice !== 'object') return t('notice.unknown')
      const count = notice.params && typeof notice.params.count === 'number' ? notice.params.count : 0
      switch (notice.code) {
        case 'attachmentCleanupSkipped': return t('notice.attachmentCleanupSkipped')
        case 'attachmentStoreUnavailable': return t('notice.attachmentStoreUnavailable', { count })
        case 'attachmentCleanupFailed': return t('notice.attachmentCleanupFailed', { count })
        case 'cacheCleanupFailed': return t('notice.cacheCleanupFailed', { count })
        case 'projectionCacheCleanupFailed': return t('notice.projectionCacheCleanupFailed', { count })
        case 'spillCleanupFailed': return t('notice.spillCleanupFailed', { count })
        case 'searchIndexRefreshFailed': return t('notice.searchIndexRefreshFailed')
        default: return t('notice.unknown')
      }
    }

    function needsAttention(result) {
      if (!result || typeof result !== 'object') return false
      if (Array.isArray(result.notices) && result.notices.length > 0) return true
      if (Array.isArray(result.worktrees) && result.worktrees.some(item => item && item.status !== 'removed')) return true
      return false
    }

    function DeleteRowButton({ sessionId, displayTitle, useSessions, openDelete, t }) {
      const isCurrent = useSessions(list => {
        const row = list && list.byId ? list.byId[sessionId] : undefined
        return !!row && ((row.retainedBy && row.retainedBy.mainView) || 0) > 0
      })
      if (isCurrent) return null
      return h('button', {
        type: 'button',
        className: 'dshclean-row-btn',
        'aria-label': t('row.delete'),
        title: t('row.delete'),
        onClick: () => openDelete(sessionId, displayTitle),
      }, h(TrashIcon, { size: 14 }))
    }

    function useDialogLayer(dialogRef, onClose, lockedRef, initialFocusRef) {
      const onCloseRef = React.useRef(onClose)
      onCloseRef.current = onClose
      React.useEffect(() => {
        const previous = document.activeElement
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        const target = (initialFocusRef && initialFocusRef.current) || dialogRef.current
        if (target && typeof target.focus === 'function') {
          try { target.focus({ preventScroll: true }) } catch { target.focus() }
        }
        const onKeyDown = (event) => {
          if (event.key === 'Escape') {
            if (lockedRef && lockedRef.current) return
            event.preventDefault()
            event.stopPropagation()
            onCloseRef.current()
            return
          }
          if (event.key !== 'Tab') return
          const root = dialogRef.current
          if (!root) return
          const focusables = [...root.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])')]
            .filter(element => element.getClientRects().length > 0)
          if (focusables.length === 0) {
            event.preventDefault()
            root.focus({ preventScroll: true })
            return
          }
          const first = focusables[0]
          const last = focusables[focusables.length - 1]
          const active = document.activeElement
          if (event.shiftKey) {
            if (active === first || active === root || !root.contains(active)) {
              event.preventDefault()
              last.focus()
            }
          } else if (active === last) {
            event.preventDefault()
            first.focus()
          }
        }
        document.addEventListener('keydown', onKeyDown, true)
        return () => {
          document.removeEventListener('keydown', onKeyDown, true)
          document.body.style.overflow = previousOverflow
          if (previous && previous.isConnected && typeof previous.focus === 'function') {
            try { previous.focus({ preventScroll: true }) } catch { /* removed controls need no focus */ }
          }
        }
      }, [])
    }

    function ModalShell({
      dialogRef, onClose, lockedRef, initialFocusRef, title, titleIcon, closeLabel, closeDisabled, children, footer,
    }) {
      useDialogLayer(dialogRef, onClose, lockedRef, initialFocusRef)
      const titleId = React.useId()
      return ReactDOM.createPortal(
        h('div', { className: 'dshclean-overlay', role: 'presentation' },
          h('div', {
            className: 'dshclean-mask',
            'aria-hidden': true,
            onClick: () => { if (!closeDisabled) onClose() },
          }),
          h('div', {
            ref: dialogRef,
            tabIndex: -1,
            className: 'dshclean-dialog',
            role: 'dialog',
            'aria-modal': 'true',
            'aria-labelledby': titleId,
          },
          h('div', { className: 'dshclean-dialog-header' },
            h('h2', { id: titleId, className: 'dshclean-dialog-title' }, titleIcon, h('span', null, title)),
            h('button', {
              type: 'button',
              className: 'dshclean-icon-btn',
              'aria-label': closeLabel,
              disabled: closeDisabled === true,
              onClick: onClose,
            }, h(CloseIcon, { size: 14 }))),
          h('div', { className: 'dshclean-dialog-body' }, children),
          footer !== undefined && footer !== null
            ? h('div', { className: 'dshclean-dialog-footer' }, footer)
            : null)),
        document.body,
      )
    }

    function Fact({ children }) {
      return h('li', { className: 'dshclean-fact' },
        h('span', { className: 'dshclean-fact-dot', 'aria-hidden': true }),
        h('span', null, children))
    }

    function Spinner() {
      return h('span', { className: 'dshclean-spinner', 'aria-hidden': true })
    }

    function DeleteConfirmDialog({
      request, useSessions, cancelDelete, completeDelete, getProtectedSessionId, t,
    }) {
      const [preflight, setPreflight] = React.useState({ status: 'loading' })
      const [retry, setRetry] = React.useState(0)
      const [busy, setBusy] = React.useState(false)
      const [error, setError] = React.useState(null)
      const busyRef = React.useRef(false)
      const dialogRef = React.useRef(null)
      const cancelRef = React.useRef(null)
      const tRef = React.useRef(t)
      tRef.current = t
      const running = useSessions(list => {
        const row = list && list.byId ? list.byId[request.sessionId] : undefined
        return !!row && row.running === true
      })

      React.useEffect(() => {
        let active = true
        const controller = new AbortController()
        const protectSessionId = getProtectedSessionId()
        if (protectSessionId === request.sessionId) {
          setPreflight({ status: 'error', message: tRef.current('error.current') })
          return () => { active = false; controller.abort() }
        }
        setPreflight({ status: 'loading' })
        callHost('preflight', {
          sessionId: request.sessionId,
          ...(protectSessionId === undefined ? {} : { protectSessionId }),
        }, controller.signal).then((data) => {
          if (active) setPreflight({ status: 'ready', data })
        }).catch((reason) => {
          if (!active || (reason && reason.name === 'AbortError')) return
          setPreflight({ status: 'error', message: localizeError(reason, tRef.current) })
        })
        return () => { active = false; controller.abort() }
      }, [request.sessionId, request.key, retry, getProtectedSessionId])

      const close = React.useCallback(() => {
        if (!busyRef.current) cancelDelete()
      }, [cancelDelete])

      const confirm = React.useCallback(() => {
        if (busyRef.current || preflight.status !== 'ready') return
        const protectSessionId = getProtectedSessionId()
        busyRef.current = true
        setBusy(true)
        setError(null)
        callHost('delete', {
          sessionId: request.sessionId,
          ...(protectSessionId === undefined ? {} : { protectSessionId }),
        }).then((result) => {
          completeDelete(request, result)
        }).catch((reason) => {
          busyRef.current = false
          setBusy(false)
          setError(localizeError(reason, tRef.current))
          if (reason && reason.code === 'DELETE_PARTIAL') setRetry(value => value + 1)
        })
      }, [preflight.status, request, getProtectedSessionId, completeDelete])

      const ready = preflight.status === 'ready'
      let body
      if (preflight.status === 'loading') {
        body = h('div', { className: 'dshclean-loading', role: 'status' },
          h(Spinner),
          h('span', null, t('dialog.loading')))
      } else if (preflight.status === 'error') {
        body = h(React.Fragment, null,
          h('div', { className: 'dshclean-error', role: 'alert' }, preflight.message),
          h('button', {
            type: 'button',
            className: 'dshclean-btn dshclean-retry',
            disabled: busy,
            onClick: () => setRetry(value => value + 1),
          }, t('dialog.retry')))
      } else {
        const data = preflight.data
        body = h(React.Fragment, null,
          h('p', { className: 'dshclean-lead' }, t('dialog.lead', { title: request.title })),
          h('ul', { className: 'dshclean-facts' },
            h(Fact, null, t('dialog.total', { total: data.totalCount })),
            data.descendantCount > 0 ? h(Fact, null, t('dialog.descendants', { count: data.descendantCount })) : null,
            running ? h(Fact, null, t('dialog.running')) : null,
            h(Fact, null, t('dialog.cleanup')),
            h(Fact, null, t('dialog.keep'))),
          h('div', { className: 'dshclean-irreversible' },
            h(WarningIcon, { size: 16, className: 'dshclean-irreversible-icon' }),
            h('span', null, t('dialog.irreversible'))))
      }

      const footer = h(React.Fragment, null,
        h('button', {
          ref: cancelRef,
          type: 'button',
          className: 'dshclean-btn',
          disabled: busy,
          onClick: close,
        }, t('dialog.cancel')),
        h('button', {
          type: 'button',
          className: 'dshclean-btn dshclean-btn-danger',
          disabled: busy || !ready,
          'aria-busy': busy ? 'true' : 'false',
          onClick: confirm,
        }, busy ? t('dialog.deletingAction') : t('dialog.confirm')))

      return h(ModalShell, {
        dialogRef,
        onClose: close,
        lockedRef: busyRef,
        initialFocusRef: cancelRef,
        title: t('dialog.title'),
        titleIcon: h(WarningIcon, { size: 18, className: 'dshclean-title-icon' }),
        closeLabel: t('dialog.close'),
        closeDisabled: busy,
        footer,
      },
      body,
      busy ? h('div', null,
        h('div', {
          className: 'dshclean-progress',
          role: 'progressbar',
          'aria-label': t('dialog.deleting'),
          'aria-valuetext': t('dialog.deleting'),
        }, h('span', { className: 'dshclean-progress-bar' })),
        h('div', { className: 'dshclean-busy-text', role: 'status' }, t('dialog.deleting'))) : null,
      error !== null ? h('div', { className: 'dshclean-error', role: 'alert' }, error) : null)
    }

    function DeleteResultDialog({ result, dismissResult, t }) {
      const dialogRef = React.useRef(null)
      const closeRef = React.useRef(null)
      const unlockedRef = React.useRef(false)
      const data = result.data
      const worktrees = Array.isArray(data.worktrees) ? data.worktrees : []
      const removedWorktrees = worktrees.filter(item => item.status === 'removed').length
      const attentionWorktrees = worktrees.filter(item => item.status !== 'removed')
      const notices = Array.isArray(data.notices) ? data.notices : []
      const attachments = data.attachments || {}
      const cache = data.cache || {}
      const deletedCount = Array.isArray(data.deletedSessionIds) ? data.deletedSessionIds.length : 0

      return h(ModalShell, {
        dialogRef,
        onClose: dismissResult,
        lockedRef: unlockedRef,
        initialFocusRef: closeRef,
        title: t('result.attentionTitle'),
        titleIcon: h(WarningIcon, { size: 18, className: 'dshclean-title-icon-warn' }),
        closeLabel: t('dialog.close'),
        footer: h('button', {
          ref: closeRef,
          type: 'button',
          className: 'dshclean-btn',
          onClick: dismissResult,
        }, t('result.dismiss')),
      },
      h('p', { className: 'dshclean-lead' }, t('result.lead', { title: result.title })),
      h('ul', { className: 'dshclean-facts' },
        h(Fact, null, t('result.deleted', { count: deletedCount })),
        h(Fact, null, t('result.attachments', { removed: attachments.removed || 0, shared: attachments.shared || 0 })),
        h(Fact, null, t('result.cache', { projection: cache.projectionFiles || 0, spill: cache.spillDirs || 0 })),
        cache.attachmentDerivedCacheCleared ? h(Fact, null, t('result.attachmentCache')) : null,
        removedWorktrees > 0 ? h(Fact, null, t('result.worktreesRemoved', { count: removedWorktrees })) : null),
      attentionWorktrees.length > 0
        ? h('div', { className: 'dshclean-warning-block' },
          h('div', { className: 'dshclean-warning-heading' }, t('result.worktreesHeading')),
          h('ul', { className: 'dshclean-warning-list' },
            attentionWorktrees.map((item, index) => h('li', { key: `${item.sessionId || 'session'}:${item.path || index}:${index}` },
              h('span', { className: 'dshclean-path' }, item.path || ''),
              h('span', { className: 'dshclean-reason' }, worktreeReason(item.reason, t))))))
        : null,
      notices.map((notice, index) => h('div', {
        key: `${notice && notice.code ? notice.code : 'notice'}:${index}`,
        className: 'dshclean-warning-block',
      }, noticeText(notice, t))))
    }

    function DeleteToast({ toast, dismissToast, t }) {
      return h('div', {
        className: 'dshclean-toast',
        role: 'status',
        'aria-live': 'polite',
        'aria-atomic': 'true',
      },
      h('span', { className: 'dshclean-toast-icon', 'aria-hidden': true }, h(CheckCircleIcon, { size: 18 })),
      h('span', { className: 'dshclean-toast-text' }, t('toast.deleted', { title: toast.title })),
      h('button', {
        type: 'button',
        className: 'dshclean-toast-close',
        'aria-label': t('toast.dismiss'),
        onClick: dismissToast,
      }, h(CloseIcon, { size: 12 })))
    }

    function DeleteUi({
      useDeleteUi, useSessions, cancelDelete, completeDelete, dismissResult, dismissToast, getProtectedSessionId, t,
    }) {
      const request = useDeleteUi(state => state.request)
      const result = useDeleteUi(state => state.result)
      const toast = useDeleteUi(state => state.toast)

      React.useEffect(() => {
        if (toast === null) return undefined
        const timer = setTimeout(() => dismissToast(), 6500)
        return () => clearTimeout(timer)
      }, [toast, dismissToast])

      return h(React.Fragment, null,
        h('style', { 'data-dshclean-style': 'true', dangerouslySetInnerHTML: { __html: CSS } }),
        request !== null
          ? h(DeleteConfirmDialog, {
            key: request.key,
            request,
            useSessions,
            cancelDelete,
            completeDelete,
            getProtectedSessionId,
            t,
          })
          : null,
        result !== null
          ? h(DeleteResultDialog, { key: result.key, result, dismissResult, t })
          : null,
        toast !== null
          ? h(DeleteToast, { key: toast.key, toast, dismissToast, t })
          : null)
    }

    return {
      inject: ['slots', 'locale', 'sessions', 'contextMenus'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, {
          zh: flattenDictionary(zh),
          en: flattenDictionary(en),
          ja: flattenDictionary(en),
          es: flattenDictionary(en),
          fr: flattenDictionary(en),
          de: flattenDictionary(en),
          ru: flattenDictionary(en),
          pt: flattenDictionary(en),
        }), 'dshclean: dictionaries')
        const t = ctx.locale.bind(NS)
        const uiStore = createStore({ request: null, result: null, toast: null })
        let sequence = 0

        const getProtectedSessionId = () => currentSessionId(ctx.sessions.list.getSnapshot())

        const openDelete = (sessionId, displayTitle) => {
          if (sessionId === undefined || sessionId === null) return
          if (getProtectedSessionId() === sessionId) return
          const state = uiStore.getSnapshot()
          if (state.request !== null) return
          const title = typeof displayTitle === 'string' && displayTitle.trim() !== ''
            ? displayTitle.trim()
            : sessionId
          uiStore.set({
            request: { key: ++sequence, sessionId, title },
            result: null,
            toast: null,
          })
        }

        const cancelDelete = () => {
          const state = uiStore.getSnapshot()
          if (state.request === null) return
          uiStore.set({ ...state, request: null })
        }

        const completeDelete = (request, result) => {
          const state = uiStore.getSnapshot()
          if (needsAttention(result)) {
            uiStore.set({
              request: null,
              result: { key: request.key, sessionId: request.sessionId, title: request.title, data: result },
              toast: null,
            })
          } else {
            uiStore.set({
              request: null,
              result: null,
              toast: { key: request.key, sessionId: request.sessionId, title: request.title },
            })
          }
        }

        const dismissResult = () => {
          const state = uiStore.getSnapshot()
          if (state.result === null) return
          uiStore.set({ ...state, result: null })
        }

        const dismissToast = () => {
          const state = uiStore.getSnapshot()
          if (state.toast === null) return
          uiStore.set({ ...state, toast: null })
        }

        ctx.effect(() => ctx.contextMenus.register({
          id: 'dshclean.delete',
          target: 'session',
          order: 700,
          observe: () => [ctx.sessions.list, ctx.locale],
          resolve: ({ sessionId, displayTitle }) => {
            const isCurrent = getProtectedSessionId() === sessionId
            return [{
              id: 'delete',
              label: isCurrent ? t('menu.deleteCurrent') : t('menu.delete'),
              icon: { key: 'dshclean.delete' },
              danger: true,
              separatorBefore: true,
              afterContent: true,
              disabled: isCurrent,
              run: () => {
                if (!isCurrent) openDelete(sessionId, displayTitle)
              },
            }]
          },
        }), 'dshclean: session delete menu')

        ctx.slots.inject('contextMenu.icon', () => ctx.slots.register({
          name: 'contextMenu.icon',
          key: 'dshclean.delete',
        }, MenuDeleteIcon))

        ctx.slots.inject('sidebar.workspaces.session.row.action', () => ctx.slots.register({
          name: 'sidebar.workspaces.session.row.action',
          id: 'dshclean.delete',
          order: 300,
          locale: NS,
          inject: () => ({ openDelete }),
        }, DeleteRowButton))

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'dshclean.session-delete',
          locale: NS,
          inject: () => ({
            hooks: { deleteUi: uiStore },
            cancelDelete,
            completeDelete,
            dismissResult,
            dismissToast,
            getProtectedSessionId,
          }),
        }, DeleteUi))
      },
    }
  },
})
