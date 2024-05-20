const { isMainThread } = require("worker_threads")
if (isMainThread) {
  const apm = require("elastic-apm-node")
  /** @type import("elastic-apm-node").AgentConfigOptions */
  const options = {
    serviceName: process.env.npm_package_name,
    serverUrl: process.env.APM_SERVER ?? "https://apm-server.kgs.live",
    environment: process.env.APP_ENV ?? "development",
    secretToken: "8gteZ8IV396xS5HTjZ9CE925",
    logLevel: "error",
    ignoreUrls: ["/api/eks-health"],
  }
  apm.start(options)
}