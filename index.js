import { DshcleanError, errorMessage } from './lib/plan.js'
import { createCleanupService } from './lib/service.js'

/** Cordis plugin name. */
export const name = 'dshclean'

/** Services required by the host half. */
export const inject = [
  'webServer',
  'connection',
  'workspaceRegistry',
  'sessionPersistence',
  'sessionQuery',
]

const MAX_BODY_BYTES = 16 * 1024

function respond(res, status, body) {
  if (res.headersSent) return
  const payload = Buffer.from(JSON.stringify(body), 'utf8')
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Content-Length', String(payload.byteLength))
  res.end(payload)
}

function respondError(res, error) {
  if (error instanceof DshcleanError) {
    respond(res, error.status, { ok: false, error: { code: error.code, message: error.message, ...(error.details === undefined ? {} : { details: error.details }) } })
    return
  }
  respond(res, 500, { ok: false, error: { code: 'INTERNAL', message: 'The deletion operation failed.' } })
}

async function readJson(req) {
  const contentType = String(req.headers['content-type'] ?? '').toLowerCase()
  if (!contentType.startsWith('application/json')) {
    throw new DshcleanError('UNSUPPORTED_MEDIA_TYPE', 'Content-Type must be application/json.', 415)
  }
  const chunks = []
  let bytes = 0
  for await (const chunk of req) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)
    bytes += buffer.byteLength
    if (bytes > MAX_BODY_BYTES) {
      throw new DshcleanError('BAD_REQUEST', 'Request body is too large.', 413)
    }
    chunks.push(buffer)
  }
  if (bytes === 0) return {}
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    throw new DshcleanError('BAD_REQUEST', 'Request body is not valid JSON.', 400)
  }
}

/** Register the two same-origin, admission-fenced DSHclean routes. */
export function apply(ctx) {
  const service = createCleanupService(ctx)

  // Admission is the same Connection service the /api gateway uses. Work on
  // the injected child so the nested authentication provider is declared.
  let admit
  ctx.inject(['connection:authentication'], (providerCtx) => {
    const connection = providerCtx.connection
    const call = connection.admit
    admit = (req) => {
      const verdict = call.call(connection, req)
      return verdict === null || typeof verdict !== 'object' || !('rejection' in verdict)
    }
  })

  const register = (route, operation) => {
    ctx.effect(() => ctx.webServer.register({
      auth: 'anonymous',
      kind: 'exact',
      path: route,
      handler: async (req, res) => {
        if (admit === undefined) {
          respond(res, 503, { ok: false, error: { code: 'UNAVAILABLE', message: 'Connection admission is not ready.' } })
          return
        }
        if (!admit(req)) {
          respond(res, 403, { ok: false, error: { code: 'FORBIDDEN', message: 'Forbidden.' } })
          return
        }
        if (req.method !== 'POST') {
          res.setHeader('Allow', 'POST')
          respond(res, 405, { ok: false, error: { code: 'METHOD_NOT_ALLOWED', message: 'Only POST is supported.' } })
          return
        }
        try {
          const body = await readJson(req)
          const value = await operation(body)
          respond(res, 200, { ok: true, value })
        } catch (error) {
          if (!(error instanceof DshcleanError)) {
            ctx.logger?.warn?.(`dshclean: ${route} failed: ${errorMessage(error)}`)
          }
          respondError(res, error)
        }
      },
    }), `dshclean: ${route} route`)
  }

  register('/dshclean/api/preflight', body => service.preflight(body))
  register('/dshclean/api/delete', body => service.deleteSession(body))
}
