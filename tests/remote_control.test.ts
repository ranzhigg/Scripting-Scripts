import {
  fetchEnabledModuleNames,
  getRemoteAPIURL,
  setRemoteModuleEnabled,
} from "../utils/remote_control"

const cfg: any = {
  remoteHost: "https://127.0.0.1/v1",
  remotePort: "6171",
  remotePassword: "test-key",
  remoteAuthMode: "x-key",
}

if (getRemoteAPIURL(cfg, "/modules") !== "https://127.0.0.1:6171/v1/modules") {
  throw new Error("Surge API path was not normalized")
}
if (getRemoteAPIURL({ ...cfg, remoteHost: "https://127.0.0.1:6171", remotePort: "" }, "/modules") !== "https://127.0.0.1:6171/v1/modules") {
  throw new Error("embedded Surge API port was not accepted")
}

const calls: { url: string; init: any }[] = []
const previousFetch = (globalThis as any).fetch
;(globalThis as any).fetch = async (url: string, init: any) => {
  calls.push({ url, init })
  if (init.method === "GET") {
    return { ok: true, status: 200, json: async () => ({ enabled: ["Module A", "Module B"] }) }
  }
  return { ok: true, status: 200, json: async () => ({}) }
}

async function run() {
  try {
    const enabled = await fetchEnabledModuleNames(cfg)
    if (!enabled.has("Module A") || enabled.size !== 2) throw new Error("module state response was not decoded")

    await setRemoteModuleEnabled(cfg, "Module A", false)
    const moduleWrite = calls.find((call) => call.init.method === "POST")
    const moduleBody = moduleWrite ? JSON.parse(moduleWrite.init.body) : undefined
    if (!moduleWrite || moduleBody?.["Module A"] !== false) {
      throw new Error("module state update was not sent")
    }
    if (moduleWrite.init.headers?.["X-Key"] !== "test-key") throw new Error("X-Key header was not sent")

    await fetchEnabledModuleNames({ ...cfg, remoteAuthMode: "bearer" })
    const bearerRead = calls[calls.length - 1]
    if (bearerRead.init.headers?.Authorization !== "Bearer test-key") throw new Error("Bearer header was not sent")
  } finally {
    ;(globalThis as any).fetch = previousFetch
  }
}

void run()
