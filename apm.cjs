const { isMainThread } = require("worker_threads");
if (isMainThread) {
  const apm = require("elastic-apm-node");
  /** @type import("elastic-apm-node").AgentConfigOptions */
  const options = {
    serviceName: process.env.npm_package_name,
    logLevel: "error",
  };
  apm.start(options);
}
