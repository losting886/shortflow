/** 插件进程入口前置：清掉宿主注入的 UDS 通道变量。 */
export function clearIpcEnv(): void {
  // 宿主给所有插件注入 AICODE_IPC_SOCKET / AICODE_IPC_TOKEN，SDK 一旦连上就把 hostCall 改走 UDS；
  // 但 PluginRuntimeManager 构造 PluginProcessTransport 时没绑定二进制请求回调，
  // 结果是所有 host.http.request 都返回 BINARY_UNSUPPORTED。清掉后 SDK 退回 NDJSON，一切正常。
  delete process.env.AICODE_IPC_SOCKET;
  delete process.env.AICODE_IPC_TOKEN;
}

clearIpcEnv();
