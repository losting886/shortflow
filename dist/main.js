"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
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
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/@jieapi/plugin-sdk/dist/ipc.js
var require_ipc = __commonJS({
  "node_modules/@jieapi/plugin-sdk/dist/ipc.js"(exports2) {
    "use strict";
    var __createBinding = exports2 && exports2.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __setModuleDefault = exports2 && exports2.__setModuleDefault || (Object.create ? (function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    }) : function(o, v) {
      o["default"] = v;
    });
    var __importStar = exports2 && exports2.__importStar || /* @__PURE__ */ (function() {
      var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function(o2) {
          var ar = [];
          for (var k in o2) if (Object.prototype.hasOwnProperty.call(o2, k)) ar[ar.length] = k;
          return ar;
        };
        return ownKeys(o);
      };
      return function(mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) {
          for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        }
        __setModuleDefault(result, mod);
        return result;
      };
    })();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.CoalescedEventSender = exports2.PluginIpcServer = exports2.FrameDecoder = exports2.IpcError = exports2.FrameType = exports2.DEFAULT_CHUNK_BYTES = exports2.STREAM_WINDOW_BYTES = exports2.MAX_PAYLOAD_BYTES = exports2.MAX_META_BYTES = exports2.IPC_HEADER_BYTES = exports2.IPC_VERSION = exports2.IPC_MAGIC = void 0;
    exports2.isBinaryResult = isBinaryResult;
    exports2.isAsyncIterable = isAsyncIterable;
    exports2.binaryResult = binaryResult;
    exports2.encodeFrame = encodeFrame;
    var node_crypto_1 = require("crypto");
    var fs = __importStar(require("fs"));
    var node_net_1 = require("net");
    var path = __importStar(require("path"));
    exports2.IPC_MAGIC = 16707;
    exports2.IPC_VERSION = 1;
    exports2.IPC_HEADER_BYTES = 16;
    exports2.MAX_META_BYTES = 1024 * 1024;
    exports2.MAX_PAYLOAD_BYTES = 16 * 1024 * 1024;
    exports2.STREAM_WINDOW_BYTES = 256 * 1024;
    exports2.DEFAULT_CHUNK_BYTES = 64 * 1024;
    var MIN_STREAM_FRAME_COST = 4 * 1024;
    var MAX_CALLS = 8;
    var BUFFER_BUDGET = 48 * 1024 * 1024;
    var DEFAULT_REQUEST_TIMEOUT_MS = 12e4;
    var MAX_REQUEST_TIMEOUT_MS = 18e5;
    var WRITE_TIMEOUT_MS = 1e4;
    exports2.FrameType = {
      REQ: 1,
      RESP: 2,
      ERR: 3,
      STREAM_DATA: 4,
      STREAM_END: 5,
      EVENT: 6,
      PING: 7,
      PONG: 8,
      WINDOW_UPDATE: 9
    };
    var IpcError = class extends Error {
      constructor(code, message) {
        super(message);
        this.name = "IpcError";
        this.code = code;
      }
    };
    exports2.IpcError = IpcError;
    var EMPTY_BUFFER = Buffer.alloc(0);
    var TEXT_MERGE_FIELDS = ["text", "delta", "chunk", "content", "data"];
    function isValidFrameType(type) {
      return Number.isInteger(type) && type >= exports2.FrameType.REQ && type <= exports2.FrameType.WINDOW_UPDATE;
    }
    function toBuffer(data) {
      return Buffer.isBuffer(data) ? data : Buffer.from(data.buffer, data.byteOffset, data.byteLength);
    }
    function isPlainObject(value) {
      return value !== null && typeof value === "object" && !Array.isArray(value) && !(value instanceof Uint8Array);
    }
    function errorMessage(error) {
      return String((error === null || error === void 0 ? void 0 : error.message) || error);
    }
    function errorCode(error) {
      const code = error === null || error === void 0 ? void 0 : error.code;
      return typeof code === "string" && code ? code : "PLUGIN_ERROR";
    }
    function tokensEqual(a, b) {
      if (typeof a !== "string")
        return false;
      const bufA = Buffer.from(a, "utf8");
      const bufB = Buffer.from(b, "utf8");
      if (bufA.length !== bufB.length)
        return false;
      return (0, node_crypto_1.timingSafeEqual)(bufA, bufB);
    }
    function isBinaryResult(value) {
      if (value === null || typeof value !== "object")
        return false;
      const candidate = value;
      return candidate.payload instanceof Uint8Array;
    }
    function isAsyncIterable(value) {
      if (value === null || typeof value !== "object")
        return false;
      return typeof value[Symbol.asyncIterator] === "function";
    }
    function binaryResult(payload, meta) {
      return meta === void 0 ? { payload } : { meta, payload };
    }
    function encodeFrame(frame) {
      if (!isValidFrameType(frame.type)) {
        throw new IpcError("INVALID_FRAME_TYPE", "Invalid IPC frame type: " + String(frame.type));
      }
      if (!Number.isInteger(frame.streamId) || frame.streamId < 0 || frame.streamId > 4294967295) {
        throw new IpcError("INVALID_STREAM_ID", "Invalid IPC streamId: " + String(frame.streamId));
      }
      const metaBuf = frame.meta === void 0 ? EMPTY_BUFFER : Buffer.from(JSON.stringify(frame.meta), "utf8");
      if (metaBuf.length > exports2.MAX_META_BYTES) {
        throw new IpcError("META_TOO_LARGE", `Frame metadata exceeds ${exports2.MAX_META_BYTES} bytes`);
      }
      const payloadBuf = frame.payload == null ? EMPTY_BUFFER : toBuffer(frame.payload);
      if (payloadBuf.length > exports2.MAX_PAYLOAD_BYTES) {
        throw new IpcError("PAYLOAD_TOO_LARGE", `Frame payload exceeds ${exports2.MAX_PAYLOAD_BYTES} bytes`);
      }
      const out = Buffer.allocUnsafe(exports2.IPC_HEADER_BYTES + metaBuf.length + payloadBuf.length);
      out.writeUInt16BE(exports2.IPC_MAGIC, 0);
      out.writeUInt8(exports2.IPC_VERSION, 2);
      out.writeUInt8(frame.type, 3);
      out.writeUInt32BE(frame.streamId >>> 0, 4);
      out.writeUInt32BE(metaBuf.length >>> 0, 8);
      out.writeUInt32BE(payloadBuf.length >>> 0, 12);
      if (metaBuf.length > 0)
        metaBuf.copy(out, exports2.IPC_HEADER_BYTES);
      if (payloadBuf.length > 0)
        payloadBuf.copy(out, exports2.IPC_HEADER_BYTES + metaBuf.length);
      return out;
    }
    var frameMetadataSizes = /* @__PURE__ */ new WeakMap();
    var FrameDecoder = class {
      constructor(options) {
        var _a, _b;
        this.chunks = [];
        this.headOffset = 0;
        this.bufferedBytes = 0;
        this.header = null;
        this.maxMetaBytes = (_a = options === null || options === void 0 ? void 0 : options.maxMetaBytes) !== null && _a !== void 0 ? _a : exports2.MAX_META_BYTES;
        this.maxPayloadBytes = (_b = options === null || options === void 0 ? void 0 : options.maxPayloadBytes) !== null && _b !== void 0 ? _b : exports2.MAX_PAYLOAD_BYTES;
      }
      reset() {
        this.chunks = [];
        this.headOffset = 0;
        this.bufferedBytes = 0;
        this.header = null;
      }
      push(chunk) {
        const buf = toBuffer(chunk);
        if (buf.length > 0) {
          this.chunks.push(buf);
          this.bufferedBytes += buf.length;
        }
        const frames = [];
        while (true) {
          if (!this.header) {
            if (this.bufferedBytes < exports2.IPC_HEADER_BYTES)
              break;
            const hdr = this.consume(exports2.IPC_HEADER_BYTES);
            const magic = hdr.readUInt16BE(0);
            if (magic !== exports2.IPC_MAGIC) {
              this.reset();
              throw new IpcError("INVALID_MAGIC", `Invalid IPC magic: 0x${magic.toString(16)}`);
            }
            const version = hdr.readUInt8(2);
            if (version !== exports2.IPC_VERSION) {
              this.reset();
              throw new IpcError("UNSUPPORTED_VERSION", `Unsupported IPC version: ${version}`);
            }
            const type = hdr.readUInt8(3);
            if (!isValidFrameType(type)) {
              this.reset();
              throw new IpcError("INVALID_FRAME_TYPE", `Invalid IPC frame type: ${type}`);
            }
            const streamId = hdr.readUInt32BE(4);
            const metaLen = hdr.readUInt32BE(8);
            if (metaLen > this.maxMetaBytes) {
              this.reset();
              throw new IpcError("META_TOO_LARGE", `Frame metadata exceeds ${this.maxMetaBytes} bytes`);
            }
            const payloadLen = hdr.readUInt32BE(12);
            if (payloadLen > this.maxPayloadBytes) {
              this.reset();
              throw new IpcError("PAYLOAD_TOO_LARGE", `Frame payload exceeds ${this.maxPayloadBytes} bytes`);
            }
            this.header = { type, streamId, metaLen, payloadLen };
          }
          const needed = this.header.metaLen + this.header.payloadLen;
          if (this.bufferedBytes < needed)
            break;
          const metaBuf = this.header.metaLen > 0 ? this.consume(this.header.metaLen) : EMPTY_BUFFER;
          const payload = this.header.payloadLen > 0 ? this.consume(this.header.payloadLen) : EMPTY_BUFFER;
          let meta;
          if (metaBuf.length > 0) {
            try {
              const decoded = JSON.parse(metaBuf.toString("utf8"));
              if (!isPlainObject(decoded))
                throw new Error("Metadata must be a JSON object");
              meta = decoded;
            } catch (error) {
              this.reset();
              throw new IpcError("INVALID_META_JSON", "Invalid frame metadata JSON: " + errorMessage(error));
            }
          }
          const frame = {
            type: this.header.type,
            streamId: this.header.streamId,
            ...meta !== void 0 ? { meta } : {},
            payload
          };
          frameMetadataSizes.set(frame, metaBuf.length);
          frames.push(frame);
          this.header = null;
        }
        return frames;
      }
      consume(n) {
        if (n === 0)
          return EMPTY_BUFFER;
        const first = this.chunks[0];
        const avail = first.length - this.headOffset;
        if (avail >= n) {
          const slice = first.subarray(this.headOffset, this.headOffset + n);
          this.headOffset += n;
          this.bufferedBytes -= n;
          if (this.headOffset === first.length) {
            this.chunks.shift();
            this.headOffset = 0;
          }
          return slice;
        }
        const out = Buffer.allocUnsafe(n);
        let copied = 0;
        while (copied < n) {
          const head = this.chunks[0];
          const headAvail = head.length - this.headOffset;
          const toCopy = Math.min(n - copied, headAvail);
          head.copy(out, copied, this.headOffset, this.headOffset + toCopy);
          copied += toCopy;
          this.headOffset += toCopy;
          if (this.headOffset === head.length) {
            this.chunks.shift();
            this.headOffset = 0;
          }
        }
        this.bufferedBytes -= n;
        return out;
      }
    };
    exports2.FrameDecoder = FrameDecoder;
    var MAX_WRITE_BYTES = 4 * 1024 * 1024;
    var MAX_EVENT_WRITE_BYTES = 2 * 1024 * 1024;
    function frameCost(bytes) {
      return Math.max(MIN_STREAM_FRAME_COST, bytes);
    }
    function limitError() {
      return new IpcError("IPC_LIMIT", "IPC concurrency or buffer budget exceeded");
    }
    function terminalError(meta) {
      var _a;
      const result = isPlainObject(meta === null || meta === void 0 ? void 0 : meta.result) ? meta.result : void 0;
      const statuses = [meta === null || meta === void 0 ? void 0 : meta.status, result === null || result === void 0 ? void 0 : result.status, result === null || result === void 0 ? void 0 : result.type];
      if ((meta === null || meta === void 0 ? void 0 : meta.cancelled) === true || (meta === null || meta === void 0 ? void 0 : meta.cancel) === true || (result === null || result === void 0 ? void 0 : result.cancelled) === true || statuses.some((status) => status === "cancelled" || status === "canceled" || status === "aborted")) {
        return new IpcError("IPC_CANCELLED", "IPC stream cancelled");
      }
      const error = (_a = meta === null || meta === void 0 ? void 0 : meta.error) !== null && _a !== void 0 ? _a : result === null || result === void 0 ? void 0 : result.error;
      if (error != null || (meta === null || meta === void 0 ? void 0 : meta.ok) === false || (result === null || result === void 0 ? void 0 : result.ok) === false || statuses.some((status) => status === "failed" || status === "error")) {
        const detail = isPlainObject(error) ? error : result !== null && result !== void 0 ? result : meta;
        return new IpcError(typeof (detail === null || detail === void 0 ? void 0 : detail.code) === "string" ? detail.code : "IPC_STREAM_FAILED", typeof (detail === null || detail === void 0 ? void 0 : detail.message) === "string" ? detail.message : typeof error === "string" ? error : "IPC stream failed");
      }
    }
    var UploadBody = class {
      constructor(update) {
        this.update = update;
        this.queue = [];
        this.credit = exports2.STREAM_WINDOW_BYTES;
        this.ended = false;
        this.claimed = false;
        this.consumed = false;
      }
      push(frame) {
        var _a;
        if (this.ended || frame.meta !== void 0 || frame.payload.length === 0) {
          throw new IpcError("IPC_PROTOCOL_ERROR", "Invalid upload data frame");
        }
        const cost = frameCost(exports2.IPC_HEADER_BYTES + frame.payload.length);
        if (cost > this.credit)
          throw limitError();
        this.credit -= cost;
        this.queue.push({ payload: frame.payload, cost });
        (_a = this.wake) === null || _a === void 0 ? void 0 : _a.call(this);
      }
      finish(error) {
        var _a;
        this.ended = true;
        if (error) {
          this.error = error;
          this.queue = [];
        }
        (_a = this.wake) === null || _a === void 0 ? void 0 : _a.call(this);
      }
      async *[Symbol.asyncIterator]() {
        if (this.claimed)
          throw new IpcError("IPC_PROTOCOL_ERROR", "Upload body can only be consumed once");
        this.claimed = true;
        while (true) {
          if (this.error)
            throw this.error;
          const entry = this.queue.shift();
          if (entry) {
            yield entry.payload;
            this.credit += entry.cost;
            if (!this.ended)
              this.update(entry.cost);
          } else if (this.ended) {
            this.consumed = true;
            return;
          } else {
            await new Promise((resolve) => {
              this.wake = resolve;
            });
            this.wake = void 0;
          }
        }
      }
    };
    var SocketWriter = class {
      constructor(socket) {
        this.socket = socket;
        this.control = [];
        this.data = [];
        this.bytes = 0;
      }
      send(bytes, data, live) {
        return new Promise((resolve, reject) => this.enqueue({ bytes, resolve, reject, live }, data));
      }
      immediate(bytes, event = false) {
        if (event && this.bytes + bytes.length > MAX_EVENT_WRITE_BYTES)
          throw limitError();
        this.enqueue({ bytes }, false);
      }
      enqueue(packet, data) {
        var _a;
        if (this.closed || this.socket.destroyed)
          throw (_a = this.closed) !== null && _a !== void 0 ? _a : new IpcError("IPC_CLOSED", "IPC socket closed");
        if (this.control.length + this.data.length >= 64 || this.bytes + packet.bytes.length > MAX_WRITE_BYTES) {
          throw limitError();
        }
        this.bytes += packet.bytes.length;
        (data ? this.data : this.control).push(packet);
        this.pump();
      }
      pump() {
        var _a, _b, _c;
        var _d;
        if (this.closed || this.current)
          return;
        while (true) {
          const packet = (_d = this.control.shift()) !== null && _d !== void 0 ? _d : this.data.shift();
          if (!packet)
            return;
          if (packet.live && !packet.live()) {
            this.bytes -= packet.bytes.length;
            (_a = packet.reject) === null || _a === void 0 ? void 0 : _a.call(packet, new IpcError("IPC_CANCELLED", "IPC write cancelled"));
            continue;
          }
          this.current = packet;
          this.timer = setTimeout(() => this.socket.destroy(new IpcError("IPC_TIMEOUT", "IPC socket write timed out")), WRITE_TIMEOUT_MS);
          (_c = (_b = this.timer).unref) === null || _c === void 0 ? void 0 : _c.call(_b);
          this.socket.write(packet.bytes, (error) => {
            var _a2, _b2;
            if (this.current !== packet)
              return;
            clearTimeout(this.timer);
            this.current = void 0;
            this.bytes -= packet.bytes.length;
            if (error) {
              (_a2 = packet.reject) === null || _a2 === void 0 ? void 0 : _a2.call(packet, error);
              this.socket.destroy(error);
            } else {
              (_b2 = packet.resolve) === null || _b2 === void 0 ? void 0 : _b2.call(packet);
              this.pump();
            }
          });
          return;
        }
      }
      close(error) {
        var _a, _b, _c;
        this.closed = error;
        clearTimeout(this.timer);
        (_b = (_a = this.current) === null || _a === void 0 ? void 0 : _a.reject) === null || _b === void 0 ? void 0 : _b.call(_a, error);
        this.current = void 0;
        for (const packet of [...this.control.splice(0), ...this.data.splice(0)])
          (_c = packet.reject) === null || _c === void 0 ? void 0 : _c.call(packet, error);
        this.bytes = 0;
      }
    };
    var PluginIpcServer = class {
      constructor(options) {
        this.options = options;
        this.server = null;
        this.activeSocket = null;
        this.sockets = /* @__PURE__ */ new Map();
        this.closed = false;
        this.windowNegotiated = false;
        this.nextStreamId = 2147483649;
        this.bufferedBytes = 0;
        this.runningHandlers = 0;
        this.outbound = /* @__PURE__ */ new Map();
        this.inbound = /* @__PURE__ */ new Map();
        if (!options.socketPath)
          throw new IpcError("PARAM_MISSING", "socketPath is required");
        if (!options.token)
          throw new IpcError("PARAM_MISSING", "token is required");
        this.chunkBytes = Math.max(1, Math.min(exports2.DEFAULT_CHUNK_BYTES, Math.floor(options.chunkBytes || exports2.DEFAULT_CHUNK_BYTES)));
      }
      get isReady() {
        return this.activeSocket !== null && !this.activeSocket.destroyed;
      }
      get activeRequests() {
        return this.outbound.size + this.inbound.size;
      }
      async start() {
        if (this.server)
          return;
        this.closed = false;
        const { socketPath } = this.options;
        fs.mkdirSync(path.dirname(socketPath), { recursive: true });
        try {
          fs.unlinkSync(socketPath);
        } catch (error) {
          if (errorCode(error) !== "ENOENT")
            throw error;
        }
        const server = (0, node_net_1.createServer)((socket) => this.handleConnection(socket));
        this.server = server;
        await new Promise((resolve, reject) => {
          const onError = (error) => {
            server.off("listening", onListen);
            reject(error);
          };
          const onListen = () => {
            server.off("error", onError);
            try {
              fs.chmodSync(socketPath, 384);
              resolve();
            } catch (error) {
              reject(error);
            }
          };
          server.once("error", onError);
          server.once("listening", onListen);
          server.listen(socketPath);
        });
        server.on("error", (error) => {
          var _a, _b;
          return (_b = (_a = this.options).onError) === null || _b === void 0 ? void 0 : _b.call(_a, error);
        });
      }
      async close() {
        this.closed = true;
        if (this.activeSocket)
          this.disconnect(this.activeSocket, new IpcError("IPC_CLOSED", "IPC server closed"));
        for (const socket of this.sockets.keys())
          socket.destroy();
        const server = this.server;
        this.server = null;
        if (server)
          await new Promise((resolve) => server.close(() => resolve()));
      }
      async sendRequest(method, params, payload, timeoutMs = DEFAULT_REQUEST_TIMEOUT_MS) {
        const socket = this.activeSocket;
        if (!socket || socket.destroyed)
          throw new IpcError("IPC_NOT_READY", "IPC channel is not ready");
        const data = payload == null ? EMPTY_BUFFER : toBuffer(payload);
        if (data.length > exports2.MAX_PAYLOAD_BYTES)
          throw new IpcError("PAYLOAD_TOO_LARGE", "RPC payload exceeds 16 MiB");
        if (this.outbound.size >= MAX_CALLS)
          throw limitError();
        const id = this.nextStreamId;
        this.nextStreamId = id === 4294967295 ? 2147483649 : id + 1;
        const fragmented = data.length > this.chunkBytes;
        const request2 = encodeFrame({
          type: exports2.FrameType.REQ,
          streamId: id,
          meta: { method, params: params !== null && params !== void 0 ? params : {}, ...fragmented ? { streamed: true } : {} },
          payload: fragmented ? void 0 : data
        });
        const reserved = data.length + request2.length;
        this.reserve(reserved);
        const timeout = Math.max(1, Math.min(timeoutMs || DEFAULT_REQUEST_TIMEOUT_MS, MAX_REQUEST_TIMEOUT_MS));
        return new Promise((resolve, reject) => {
          var _a;
          const timer = setTimeout(() => this.failOutbound(socket, id, new IpcError("IPC_TIMEOUT", `IPC request ${method} timed out`), true), timeout);
          (_a = timer.unref) === null || _a === void 0 ? void 0 : _a.call(timer);
          const pending = {
            resolve,
            reject,
            timer,
            chunks: [],
            bytes: 0,
            reserved,
            sent: false
          };
          this.outbound.set(id, pending);
          const live = () => this.outbound.get(id) === pending;
          void (async () => {
            await this.writer(socket).send(request2, false, () => {
              if (!live())
                return false;
              pending.sent = true;
              return true;
            });
            if (!fragmented)
              return;
            for (let offset = 0; live() && offset < data.length; offset += this.chunkBytes) {
              await this.send(socket, {
                type: exports2.FrameType.STREAM_DATA,
                streamId: id,
                payload: data.subarray(offset, offset + this.chunkBytes)
              }, live);
            }
            if (live())
              await this.send(socket, { type: exports2.FrameType.STREAM_END, streamId: id }, live);
          })().catch((error) => this.failOutbound(socket, id, error, true));
        });
      }
      sendEvent(name, payloadJson = null, rawPayload) {
        const socket = this.activeSocket;
        if (!socket || socket.destroyed)
          return false;
        this.writer(socket).immediate(encodeFrame({
          type: exports2.FrameType.EVENT,
          streamId: 0,
          meta: { name, payload: payloadJson },
          payload: rawPayload
        }), true);
        return true;
      }
      handleConnection(socket) {
        var _a;
        if (this.closed || this.sockets.size >= 4) {
          socket.destroy();
          return;
        }
        const writer = new SocketWriter(socket);
        this.sockets.set(socket, writer);
        const decoder = new FrameDecoder();
        let authenticated = false;
        const handshake = setTimeout(() => socket.destroy(), WRITE_TIMEOUT_MS);
        (_a = handshake.unref) === null || _a === void 0 ? void 0 : _a.call(handshake);
        socket.on("data", (chunk) => {
          var _a2, _b, _c, _d;
          try {
            for (const frame of decoder.push(chunk)) {
              if (!authenticated) {
                if (frame.type !== exports2.FrameType.PING || frame.payload.length || !tokensEqual((_a2 = frame.meta) === null || _a2 === void 0 ? void 0 : _a2.token, this.options.token)) {
                  socket.destroy();
                  return;
                }
                clearTimeout(handshake);
                authenticated = true;
                const previous = this.activeSocket;
                if (previous) {
                  this.disconnect(previous, new IpcError("IPC_REPLACED", "IPC connection replaced"));
                  previous.destroy();
                }
                this.activeSocket = socket;
                this.windowNegotiated = ((_b = frame.meta) === null || _b === void 0 ? void 0 : _b.window) === exports2.STREAM_WINDOW_BYTES;
                this.control(socket, {
                  type: exports2.FrameType.PONG,
                  streamId: frame.streamId,
                  meta: this.windowNegotiated ? { ok: true, window: exports2.STREAM_WINDOW_BYTES } : { ok: true }
                });
                (_d = (_c = this.options).onReady) === null || _d === void 0 ? void 0 : _d.call(_c);
              } else if (this.activeSocket === socket && !socket.destroyed) {
                this.dispatch(socket, frame);
              }
            }
          } catch (error) {
            socket.destroy(error instanceof Error ? error : new Error(errorMessage(error)));
          }
        });
        socket.on("error", (error) => {
          var _a2, _b;
          return (_b = (_a2 = this.options).onError) === null || _b === void 0 ? void 0 : _b.call(_a2, error);
        });
        socket.on("close", () => {
          var _a2, _b;
          clearTimeout(handshake);
          const error = new IpcError("IPC_CLOSED", "IPC connection closed");
          writer.close(error);
          this.sockets.delete(socket);
          if (this.activeSocket === socket) {
            this.disconnect(socket, error);
            (_b = (_a2 = this.options).onClose) === null || _b === void 0 ? void 0 : _b.call(_a2);
          }
        });
      }
      disconnect(socket, error) {
        this.activeSocket = null;
        for (const id of this.inbound.keys())
          this.abortInbound(id, error);
        for (const id of this.outbound.keys())
          this.failOutbound(socket, id, error, false);
      }
      dispatch(socket, frame) {
        var _a, _b, _c;
        const { type, streamId: id, meta } = frame;
        if (type === exports2.FrameType.PING) {
          this.control(socket, { type: exports2.FrameType.PONG, streamId: id, meta });
        } else if (type === exports2.FrameType.EVENT) {
          const name = typeof (meta === null || meta === void 0 ? void 0 : meta.name) === "string" ? meta.name : typeof (meta === null || meta === void 0 ? void 0 : meta.method) === "string" ? meta.method : "";
          if (name && this.options.onEvent)
            this.options.onEvent(name, meta === null || meta === void 0 ? void 0 : meta.payload, frame.payload);
          else if (frame.payload.length)
            (_b = (_a = this.options).onError) === null || _b === void 0 ? void 0 : _b.call(_a, new IpcError("BINARY_UNSUPPORTED", `Unhandled binary event ${name}`));
        } else if (type === exports2.FrameType.REQ) {
          this.receiveRequest(socket, frame);
        } else if (this.outbound.has(id)) {
          this.receiveResult(socket, frame);
        } else {
          const call = this.inbound.get(id);
          if (!call || call.controller.signal.aborted)
            return;
          try {
            if (type === exports2.FrameType.ERR || type === exports2.FrameType.STREAM_END && ((meta === null || meta === void 0 ? void 0 : meta.cancelled) === true || (meta === null || meta === void 0 ? void 0 : meta.cancel) === true)) {
              this.abortInbound(id, new IpcError("IPC_CANCELLED", "IPC request cancelled"));
              this.control(socket, { type: exports2.FrameType.STREAM_END, streamId: id, meta: { cancelled: true } });
            } else if (type === exports2.FrameType.WINDOW_UPDATE) {
              const bytes = Number(meta === null || meta === void 0 ? void 0 : meta.bytes);
              if (!this.windowNegotiated || frame.payload.length || !Number.isInteger(bytes) || typeof (meta === null || meta === void 0 ? void 0 : meta.bytes) !== "number" || bytes <= 0 || bytes > exports2.STREAM_WINDOW_BYTES)
                throw limitError();
              if (call.responseStream && call.credit + bytes <= exports2.STREAM_WINDOW_BYTES) {
                call.credit += bytes;
                (_c = call.wakeCredit) === null || _c === void 0 ? void 0 : _c.call(call);
              }
            } else if (type === exports2.FrameType.STREAM_DATA || type === exports2.FrameType.STREAM_END) {
              this.receiveBody(socket, call, frame);
            }
          } catch (error) {
            this.abortInbound(id, error);
            this.replyError(socket, id, error);
          }
        }
      }
      receiveRequest(socket, frame) {
        var _a;
        var _b;
        const { streamId: id, meta, payload } = frame;
        try {
          if (!id || id > 2147483647 || this.inbound.has(id))
            throw new IpcError("IPC_PROTOCOL_ERROR", "Invalid or duplicate request ID");
          const method = typeof (meta === null || meta === void 0 ? void 0 : meta.method) === "string" ? meta.method : "";
          if (!method || !this.options.onRequest)
            throw new IpcError("METHOD_UNKNOWN", method || "Missing method");
          if (this.inbound.size >= MAX_CALLS || this.runningHandlers >= MAX_CALLS)
            throw limitError();
          const upload = (meta === null || meta === void 0 ? void 0 : meta.upload) === true;
          const fragmented = (meta === null || meta === void 0 ? void 0 : meta.streamed) === true;
          if (upload && (!this.windowNegotiated || fragmented || payload.length)) {
            throw new IpcError("BINARY_UNSUPPORTED", "Invalid or unsupported streaming upload");
          }
          const params = isPlainObject(meta === null || meta === void 0 ? void 0 : meta.args) ? meta.args : isPlainObject(meta === null || meta === void 0 ? void 0 : meta.params) ? meta.params : {};
          const reserved = ((_b = frameMetadataSizes.get(frame)) !== null && _b !== void 0 ? _b : 0) + payload.length;
          this.reserve(reserved);
          const requestedTimeout = typeof (meta === null || meta === void 0 ? void 0 : meta.timeoutMs) === "number" ? meta.timeoutMs : DEFAULT_REQUEST_TIMEOUT_MS;
          const timeout = Math.max(1, Math.min(requestedTimeout, MAX_REQUEST_TIMEOUT_MS));
          const timer = setTimeout(() => {
            this.abortInbound(id, new IpcError("IPC_TIMEOUT", "IPC handler timed out"));
            this.replyError(socket, id, new IpcError("IPC_TIMEOUT", "IPC handler timed out"));
          }, timeout);
          (_a = timer.unref) === null || _a === void 0 ? void 0 : _a.call(timer);
          const call = {
            method,
            params,
            controller: new AbortController(),
            timer,
            responseStream: true,
            running: false,
            reserved,
            fragmentBytes: payload.length,
            credit: exports2.STREAM_WINDOW_BYTES
          };
          this.inbound.set(id, call);
          if (upload) {
            call.upload = new UploadBody((bytes) => this.control(socket, { type: exports2.FrameType.WINDOW_UPDATE, streamId: id, meta: { bytes } }));
            this.runHandler(socket, id, call, EMPTY_BUFFER);
          } else if (fragmented) {
            call.fragments = payload.length ? [payload] : [];
          } else {
            this.runHandler(socket, id, call, payload);
          }
        } catch (error) {
          this.replyError(socket, id, error);
        }
      }
      receiveBody(socket, call, frame) {
        const final = frame.type === exports2.FrameType.STREAM_END;
        const error = final ? terminalError(frame.meta) : void 0;
        if (error)
          throw error;
        if (call.upload) {
          if (final) {
            if (frame.payload.length)
              throw new IpcError("IPC_PROTOCOL_ERROR", "Upload end must not contain bytes");
            call.upload.finish();
          } else
            call.upload.push(frame);
          return;
        }
        if (!call.fragments || !final && frame.meta !== void 0)
          throw new IpcError("IPC_PROTOCOL_ERROR", "Unexpected request body");
        const bytes = frame.payload.length;
        if (call.fragmentBytes + bytes > exports2.MAX_PAYLOAD_BYTES)
          throw new IpcError("PAYLOAD_TOO_LARGE", "RPC payload exceeds 16 MiB");
        if (bytes) {
          const cost = frameCost(bytes);
          this.reserve(cost);
          call.reserved += cost;
          call.fragmentBytes += bytes;
          call.fragments.push(frame.payload);
        }
        if (final) {
          const payload = Buffer.concat(call.fragments, call.fragmentBytes);
          call.fragments = void 0;
          this.runHandler(socket, frame.streamId, call, payload);
        }
      }
      runHandler(socket, id, call, payload) {
        call.running = true;
        this.runningHandlers++;
        const signal = call.controller.signal;
        const live = () => !signal.aborted && this.activeSocket === socket;
        void (async () => {
          var _a;
          try {
            const result = await this.options.onRequest(call.method, call.params, {
              method: call.method,
              streamId: id,
              signal,
              payload,
              ...call.upload ? { payloadStream: call.upload } : {}
            });
            if (!live())
              return;
            if (call.upload && !call.upload.consumed)
              throw new IpcError("UPLOAD_INCOMPLETE", "Handler returned before consuming the upload");
            if (isAsyncIterable(result)) {
              await this.sendIterable(socket, id, call, result, live);
            } else if (result instanceof Uint8Array || isBinaryResult(result)) {
              const binary = result instanceof Uint8Array ? { payload: result } : result;
              await this.sendBinary(socket, id, call, binary, live);
            } else {
              const normalized = result !== null && result !== void 0 ? result : null;
              const json = JSON.stringify(normalized);
              if (Buffer.byteLength(json) <= this.chunkBytes - 16) {
                await this.send(socket, { type: exports2.FrameType.RESP, streamId: id, meta: { result: normalized } }, live);
              } else {
                await this.sendBinary(socket, id, call, { meta: { encoding: "json" }, payload: Buffer.from(json) }, live);
              }
            }
          } catch (error) {
            if (live()) {
              (_a = call.upload) === null || _a === void 0 ? void 0 : _a.finish(error);
              this.replyError(socket, id, error);
            }
          } finally {
            this.runningHandlers--;
            this.finishInbound(id, call);
          }
        })();
      }
      async sendIterable(socket, id, call, iterable, live) {
        var _a;
        const iterator = iterable[Symbol.asyncIterator]();
        let done = false;
        try {
          while (live()) {
            const step2 = await raceWithAbort(iterator.next(), call.controller.signal);
            if (step2.aborted)
              return;
            if (step2.value.done) {
              done = true;
              const meta = step2.value.value === void 0 ? { ok: true } : { ok: true, result: step2.value.value };
              const bytes = encodeFrame({ type: exports2.FrameType.STREAM_END, streamId: id, meta });
              if (bytes.length > exports2.STREAM_WINDOW_BYTES)
                throw limitError();
              await this.send(socket, { type: exports2.FrameType.STREAM_END, streamId: id, meta }, live, call.responseStream ? call : void 0);
              return;
            }
            const chunk = step2.value.value;
            if (chunk instanceof Uint8Array)
              await this.sendData(socket, id, call, chunk, void 0, live);
            else if (isPlainObject(chunk) && Object.keys(chunk).length > 0 && Object.keys(chunk).every((k) => k === "meta" || k === "payload") && (chunk.payload == null || chunk.payload instanceof Uint8Array) && (chunk.meta === void 0 || isPlainObject(chunk.meta))) {
              await this.sendData(socket, id, call, chunk.payload, chunk.meta, live);
            } else if (chunk !== void 0) {
              await this.sendData(socket, id, call, void 0, isPlainObject(chunk) ? chunk : { value: chunk }, live);
            }
          }
        } finally {
          if (!done)
            await ((_a = iterator.return) === null || _a === void 0 ? void 0 : _a.call(iterator).catch(() => void 0));
        }
      }
      async sendBinary(socket, id, call, result, live) {
        const { payload, meta } = result;
        if (payload.length > exports2.MAX_PAYLOAD_BYTES)
          throw new IpcError("PAYLOAD_TOO_LARGE", "Use an AsyncIterable for bytes beyond 16 MiB");
        this.reserve(payload.length);
        try {
          if (payload.length <= this.chunkBytes) {
            const bytes = encodeFrame({ type: exports2.FrameType.RESP, streamId: id, meta, payload });
            if (call.responseStream && bytes.length > exports2.STREAM_WINDOW_BYTES)
              throw limitError();
            await this.writer(socket).send(bytes, false, live);
          } else {
            await this.send(socket, { type: exports2.FrameType.RESP, streamId: id, meta: { ...meta, streamed: true } }, live, call.responseStream && meta && Object.keys(meta).length ? call : void 0);
            await this.sendData(socket, id, call, payload, void 0, live);
            await this.send(socket, { type: exports2.FrameType.STREAM_END, streamId: id, meta: { ok: true } }, live);
          }
        } finally {
          this.bufferedBytes -= payload.length;
        }
      }
      async sendData(socket, id, call, bytes, meta, live) {
        const payload = bytes == null ? EMPTY_BUFFER : bytes;
        let offset = 0;
        do {
          const end = Math.min(offset + this.chunkBytes, payload.length);
          await this.send(socket, {
            type: exports2.FrameType.STREAM_DATA,
            streamId: id,
            meta: offset === 0 ? meta : void 0,
            payload: payload.subarray(offset, end)
          }, live, call.responseStream ? call : void 0);
          offset = end;
        } while (offset < payload.length && live());
      }
      receiveResult(socket, frame) {
        var _a, _b;
        const { streamId: id, type, meta, payload } = frame;
        const pending = this.outbound.get(id);
        try {
          if (type === exports2.FrameType.ERR) {
            const code = typeof (meta === null || meta === void 0 ? void 0 : meta.code) === "string" ? meta.code : "HOST_ERROR";
            throw new IpcError(["IPC_CLOSED", "IPC_NOT_READY"].includes(code) ? "IPC_REMOTE_ERROR" : code, typeof (meta === null || meta === void 0 ? void 0 : meta.message) === "string" ? meta.message : "IPC request failed");
          }
          if (type === exports2.FrameType.RESP && !pending.meta && (meta === null || meta === void 0 ? void 0 : meta.streamed) !== true) {
            this.completeOutbound(id, meta, payload);
            return;
          }
          if (type === exports2.FrameType.RESP && !pending.meta) {
            const { streamed: _, ...header } = meta;
            pending.meta = header;
          } else if (type === exports2.FrameType.STREAM_END) {
            const error = terminalError(meta);
            if (error)
              throw error;
            if (!pending.meta)
              throw new IpcError("STREAM_REQUIRED", "RPC received a byte stream instead of a finite response");
          } else if (type !== exports2.FrameType.STREAM_DATA || !pending.meta || meta !== void 0) {
            throw new IpcError("IPC_PROTOCOL_ERROR", "Unexpected RPC response frame");
          }
          if (pending.bytes + payload.length > exports2.MAX_PAYLOAD_BYTES)
            throw new IpcError("PAYLOAD_TOO_LARGE", "RPC response exceeds 16 MiB");
          const cost = ((_a = frameMetadataSizes.get(frame)) !== null && _a !== void 0 ? _a : 0) + (payload.length ? frameCost(payload.length) : 0);
          this.reserve(cost);
          pending.reserved += cost;
          pending.bytes += payload.length;
          if (payload.length)
            pending.chunks.push(payload);
          if (this.windowNegotiated && (type === exports2.FrameType.STREAM_DATA || type === exports2.FrameType.STREAM_END || type === exports2.FrameType.RESP && (meta === null || meta === void 0 ? void 0 : meta.streamed) === true)) {
            const cost2 = frameCost(exports2.IPC_HEADER_BYTES + ((_b = frameMetadataSizes.get(frame)) !== null && _b !== void 0 ? _b : 0) + payload.length);
            this.control(socket, { type: exports2.FrameType.WINDOW_UPDATE, streamId: id, meta: { bytes: cost2 } });
          }
          if (type === exports2.FrameType.STREAM_END)
            this.completeOutbound(id, { ...pending.meta, ...meta }, Buffer.concat(pending.chunks, pending.bytes));
        } catch (error) {
          this.failOutbound(socket, id, error, type !== exports2.FrameType.ERR && type !== exports2.FrameType.STREAM_END);
        }
      }
      completeOutbound(id, meta, payload) {
        var _a;
        let value;
        if ((meta === null || meta === void 0 ? void 0 : meta.encoding) === "json" && payload.length)
          value = JSON.parse(payload.toString("utf8"));
        else if (payload.length)
          value = { meta: meta !== null && meta !== void 0 ? meta : {}, payload };
        else if (meta && Object.prototype.hasOwnProperty.call(meta, "result"))
          value = meta.result;
        else
          value = meta !== null && meta !== void 0 ? meta : null;
        (_a = this.removeOutbound(id)) === null || _a === void 0 ? void 0 : _a.resolve(value);
      }
      removeOutbound(id) {
        const entry = this.outbound.get(id);
        if (!entry)
          return;
        this.outbound.delete(id);
        clearTimeout(entry.timer);
        this.bufferedBytes -= entry.reserved;
        return entry;
      }
      failOutbound(socket, id, error, cancel) {
        const entry = this.removeOutbound(id);
        if (!entry)
          return;
        entry.reject(error);
        if (cancel && entry.sent) {
          setImmediate(() => {
            if (this.activeSocket === socket && !socket.destroyed) {
              this.control(socket, { type: exports2.FrameType.STREAM_END, streamId: id, meta: { cancelled: true } });
            }
          });
        }
      }
      abortInbound(id, error) {
        var _a, _b;
        const call = this.inbound.get(id);
        if (!call)
          return;
        (_a = call.upload) === null || _a === void 0 ? void 0 : _a.finish(error);
        call.controller.abort();
        (_b = call.wakeCredit) === null || _b === void 0 ? void 0 : _b.call(call);
        this.finishInbound(id, call);
      }
      finishInbound(id, call) {
        if (this.inbound.get(id) !== call)
          return;
        this.inbound.delete(id);
        clearTimeout(call.timer);
        this.bufferedBytes -= call.reserved;
      }
      reserve(bytes) {
        if (this.bufferedBytes + bytes > BUFFER_BUDGET)
          throw limitError();
        this.bufferedBytes += bytes;
      }
      writer(socket) {
        const writer = this.sockets.get(socket);
        if (!writer)
          throw new IpcError("IPC_CLOSED", "IPC connection closed");
        return writer;
      }
      async send(socket, frame, live, credit) {
        const bytes = encodeFrame(frame);
        if (credit && this.windowNegotiated) {
          const cost = frameCost(bytes.length);
          if (cost > exports2.STREAM_WINDOW_BYTES)
            throw limitError();
          while (live() && credit.credit < cost) {
            await new Promise((resolve) => {
              credit.wakeCredit = resolve;
            });
            credit.wakeCredit = void 0;
          }
          if (!live())
            throw new IpcError("IPC_CANCELLED", "IPC stream cancelled");
          credit.credit -= cost;
        }
        await this.writer(socket).send(bytes, frame.type === exports2.FrameType.STREAM_DATA, live);
      }
      control(socket, frame) {
        if (socket.destroyed || this.activeSocket !== socket)
          return;
        try {
          this.writer(socket).immediate(encodeFrame(frame));
        } catch (error) {
          socket.destroy(error);
        }
      }
      replyError(socket, id, error) {
        this.control(socket, { type: exports2.FrameType.ERR, streamId: id, meta: {
          code: errorCode(error).slice(0, 128),
          message: errorMessage(error).slice(0, 2e3)
        } });
      }
    };
    exports2.PluginIpcServer = PluginIpcServer;
    function raceWithAbort(promise, signal) {
      if (signal.aborted) {
        return Promise.resolve({ aborted: true });
      }
      return new Promise((resolve, reject) => {
        const onAbort = () => {
          resolve({ aborted: true });
        };
        signal.addEventListener("abort", onAbort, { once: true });
        promise.then((value) => {
          signal.removeEventListener("abort", onAbort);
          resolve({ aborted: false, value });
        }, (error) => {
          signal.removeEventListener("abort", onAbort);
          if (signal.aborted)
            resolve({ aborted: true });
          else
            reject(error);
        });
      });
    }
    function defaultMergePayload(previous, incoming) {
      if (typeof previous === "string" && typeof incoming === "string") {
        return previous + incoming;
      }
      if (isPlainObject(previous) && isPlainObject(incoming)) {
        for (const field of TEXT_MERGE_FIELDS) {
          const prevVal = previous[field];
          const nextVal = incoming[field];
          if (typeof prevVal === "string" && typeof nextVal === "string") {
            return { ...previous, ...incoming, [field]: prevVal + nextVal };
          }
        }
        return { ...previous, ...incoming };
      }
      return incoming;
    }
    var CoalescedEventSender = class {
      constructor(options) {
        var _a, _b;
        this.buffer = /* @__PURE__ */ new Map();
        this.windowMs = (_a = options.windowMs) !== null && _a !== void 0 ? _a : 16;
        this.send = options.send;
        this.merge = (_b = options.merge) !== null && _b !== void 0 ? _b : ((prev, next) => defaultMergePayload(prev, next));
      }
      get pendingSize() {
        return this.buffer.size;
      }
      push(name, payload, keyOrOptions) {
        var _a, _b;
        const key = typeof keyOrOptions === "string" ? keyOrOptions : keyOrOptions === null || keyOrOptions === void 0 ? void 0 : keyOrOptions.key;
        const rawPayload = typeof keyOrOptions === "object" && keyOrOptions !== null ? keyOrOptions.rawPayload : void 0;
        if (!key || rawPayload !== void 0 || this.windowMs <= 0) {
          this.flush();
          this.send(name, payload, rawPayload);
          return;
        }
        const existing = this.buffer.get(key);
        if (existing) {
          if (existing.name !== name) {
            this.flush(key);
            this.buffer.set(key, { name, payload });
          } else {
            existing.payload = this.merge(existing.payload, payload, key);
          }
        } else {
          this.buffer.set(key, { name, payload });
        }
        if (!this.timer) {
          this.timer = setTimeout(() => {
            this.timer = void 0;
            this.flush();
          }, this.windowMs);
          (_b = (_a = this.timer).unref) === null || _b === void 0 ? void 0 : _b.call(_a);
        }
      }
      flush(key) {
        if (key !== void 0) {
          const entry = this.buffer.get(key);
          if (!entry)
            return;
          this.buffer.delete(key);
          if (this.buffer.size === 0 && this.timer) {
            clearTimeout(this.timer);
            this.timer = void 0;
          }
          this.send(entry.name, entry.payload);
          return;
        }
        if (this.timer) {
          clearTimeout(this.timer);
          this.timer = void 0;
        }
        if (this.buffer.size === 0)
          return;
        const entries = Array.from(this.buffer.values());
        this.buffer.clear();
        for (const entry of entries) {
          this.send(entry.name, entry.payload);
        }
      }
      dispose(flushRemaining = true) {
        if (flushRemaining) {
          this.flush();
        } else {
          if (this.timer) {
            clearTimeout(this.timer);
            this.timer = void 0;
          }
          this.buffer.clear();
        }
      }
    };
    exports2.CoalescedEventSender = CoalescedEventSender;
  }
});

// node_modules/@jieapi/plugin-sdk/dist/index.js
var require_dist = __commonJS({
  "node_modules/@jieapi/plugin-sdk/dist/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.sessions = exports2.workspaces = exports2.permissions = exports2.isBinaryResult = exports2.isAsyncIterable = exports2.encodeFrame = exports2.binaryResult = exports2.PluginIpcServer = exports2.MAX_PAYLOAD_BYTES = exports2.MAX_META_BYTES = exports2.IpcError = exports2.IPC_VERSION = exports2.IPC_MAGIC = exports2.IPC_HEADER_BYTES = exports2.FrameType = exports2.FrameDecoder = exports2.DEFAULT_CHUNK_BYTES = exports2.CoalescedEventSender = void 0;
    exports2.toolDelegate = toolDelegate;
    exports2.hostCall = hostCall8;
    exports2.emit = emit2;
    exports2.emitWorkflowEvent = emitWorkflowEvent;
    exports2.createEventCoalescer = createEventCoalescer;
    exports2.log = log;
    exports2.definePlugin = definePlugin2;
    var readline_1 = require("readline");
    var ipc_js_1 = require_ipc();
    var ipc_js_2 = require_ipc();
    Object.defineProperty(exports2, "CoalescedEventSender", { enumerable: true, get: function() {
      return ipc_js_2.CoalescedEventSender;
    } });
    Object.defineProperty(exports2, "DEFAULT_CHUNK_BYTES", { enumerable: true, get: function() {
      return ipc_js_2.DEFAULT_CHUNK_BYTES;
    } });
    Object.defineProperty(exports2, "FrameDecoder", { enumerable: true, get: function() {
      return ipc_js_2.FrameDecoder;
    } });
    Object.defineProperty(exports2, "FrameType", { enumerable: true, get: function() {
      return ipc_js_2.FrameType;
    } });
    Object.defineProperty(exports2, "IPC_HEADER_BYTES", { enumerable: true, get: function() {
      return ipc_js_2.IPC_HEADER_BYTES;
    } });
    Object.defineProperty(exports2, "IPC_MAGIC", { enumerable: true, get: function() {
      return ipc_js_2.IPC_MAGIC;
    } });
    Object.defineProperty(exports2, "IPC_VERSION", { enumerable: true, get: function() {
      return ipc_js_2.IPC_VERSION;
    } });
    Object.defineProperty(exports2, "IpcError", { enumerable: true, get: function() {
      return ipc_js_2.IpcError;
    } });
    Object.defineProperty(exports2, "MAX_META_BYTES", { enumerable: true, get: function() {
      return ipc_js_2.MAX_META_BYTES;
    } });
    Object.defineProperty(exports2, "MAX_PAYLOAD_BYTES", { enumerable: true, get: function() {
      return ipc_js_2.MAX_PAYLOAD_BYTES;
    } });
    Object.defineProperty(exports2, "PluginIpcServer", { enumerable: true, get: function() {
      return ipc_js_2.PluginIpcServer;
    } });
    Object.defineProperty(exports2, "binaryResult", { enumerable: true, get: function() {
      return ipc_js_2.binaryResult;
    } });
    Object.defineProperty(exports2, "encodeFrame", { enumerable: true, get: function() {
      return ipc_js_2.encodeFrame;
    } });
    Object.defineProperty(exports2, "isAsyncIterable", { enumerable: true, get: function() {
      return ipc_js_2.isAsyncIterable;
    } });
    Object.defineProperty(exports2, "isBinaryResult", { enumerable: true, get: function() {
      return ipc_js_2.isBinaryResult;
    } });
    exports2.permissions = {
      request: (options) => hostCall8("host.permissions.request", options),
      cancel: (requestId) => hostCall8("host.permissions.cancel", { requestId })
    };
    exports2.workspaces = {
      upsert: (backendId, workspaceList) => hostCall8("host.workspaces.upsert", { backendId, workspaces: workspaceList }),
      remove: (backendId, workspaceIds) => hostCall8("host.workspaces.remove", { backendId, workspaceIds }),
      set: (backendId, workspaceList) => hostCall8("host.workspaces.set", { backendId, workspaces: workspaceList })
    };
    exports2.sessions = {
      upsert: (sourceId, sessionList) => hostCall8("host.sessions.upsert", { sourceId, sessions: sessionList }),
      remove: (sourceId, sessionIds) => hostCall8("host.sessions.remove", { sourceId, sessionIds }),
      replaceAll: (sourceId, sessionList) => hostCall8("host.sessions.replaceAll", { sourceId, sessions: sessionList }),
      setLoading: (sourceId, loading) => hostCall8("host.sessions.setLoading", { sourceId, loading }),
      setError: (sourceId, error) => hostCall8("host.sessions.setError", error === void 0 ? { sourceId } : { sourceId, error }),
      setThinking: (sourceId, sessionId, visible, text) => hostCall8("host.sessions.setThinking", text === void 0 ? { sourceId, sessionId, visible } : { sourceId, sessionId, visible, text })
    };
    function toolDelegate(execute) {
      const executions = /* @__PURE__ */ new Map();
      const retired = /* @__PURE__ */ new Map();
      function retire(id) {
        retired.set(id, Date.now() + 31 * 6e4);
      }
      function release(id, execution) {
        executions.delete(id);
        retire(id);
        clearTimeout(execution.timer);
        execution.controller.abort();
        void execution.iterator.return(null).catch(() => void 0);
      }
      return async (args) => {
        var _a, _b;
        const { executionId, runId, callId, toolName, operation } = args;
        if (typeof executionId !== "string" || !executionId || typeof runId !== "string" || typeof callId !== "string" || typeof toolName !== "string") {
          throw new Error("Invalid tool delegation identity");
        }
        let execution = executions.get(executionId);
        if (operation === "start") {
          const now = Date.now();
          for (const [id, until] of retired) {
            if (until <= now)
              retired.delete(id);
          }
          if (execution || retired.has(executionId))
            throw new Error("Duplicate tool delegation");
          if (retired.size >= 4096)
            throw new Error("Too many recent tool delegations");
          if (executions.size >= 64)
            throw new Error("Too many tool delegations");
          if (!args.arguments || typeof args.arguments !== "object" || Array.isArray(args.arguments)) {
            throw new Error("Invalid tool delegation arguments");
          }
          const controller = new AbortController();
          execution = {
            controller,
            iterator: execute({
              executionId,
              runId,
              callId,
              toolName,
              arguments: args.arguments,
              signal: controller.signal
            }),
            reading: false,
            timer: setTimeout(() => {
              const current = executions.get(executionId);
              if (current)
                release(executionId, current);
            }, 31 * 6e4),
            runId,
            callId,
            toolName
          };
          execution.timer.unref();
          executions.set(executionId, execution);
        }
        if (!execution || execution.runId !== runId || execution.callId !== callId || execution.toolName !== toolName) {
          throw new Error("Unknown tool delegation");
        }
        if (operation === "cancel") {
          release(executionId, execution);
          return { executionId, type: "completed", data: null };
        }
        if (operation !== "start" && operation !== "next")
          throw new Error("Invalid delegation operation");
        if (execution.reading)
          throw new Error("Concurrent delegation read");
        execution.reading = true;
        let timer;
        try {
          (_a = execution.pending) !== null && _a !== void 0 ? _a : execution.pending = Promise.resolve().then(() => {
            if (execution.controller.signal.aborted)
              throw new Error("Tool delegation cancelled");
            return execution.iterator.next();
          });
          const result = await Promise.race([
            execution.pending,
            new Promise((resolve) => {
              timer = setTimeout(() => resolve(null), 25e3);
            })
          ]);
          if (execution.controller.signal.aborted)
            throw new Error("Tool delegation cancelled");
          if (result === null)
            return { executionId, type: "pending" };
          execution.pending = void 0;
          if (result.done) {
            executions.delete(executionId);
            retire(executionId);
            clearTimeout(execution.timer);
            return { executionId, type: "completed", data: (_b = result.value) !== null && _b !== void 0 ? _b : null };
          }
          if (typeof result.value !== "string" || result.value.length > 64 * 1024) {
            throw new Error("Invalid delegation progress");
          }
          return { executionId, type: "progress", chunk: result.value };
        } catch (error) {
          release(executionId, execution);
          return { executionId, type: "error", message: errorMessage(error) };
        } finally {
          if (timer)
            clearTimeout(timer);
          execution.reading = false;
        }
      };
    }
    var SUPPORTED_METHODS = /* @__PURE__ */ new Set([
      "tool.invoke",
      "hook.invoke",
      "ui.invoke",
      "backend.invoke",
      "workflow.invoke",
      "sessions.invoke"
    ]);
    var pending = /* @__PURE__ */ new Map();
    var hostSeq = 0;
    var started = false;
    var ipcServer = null;
    function send(message) {
      process.stdout.write(JSON.stringify(message) + "\n");
    }
    function errorMessage(error) {
      return String((error === null || error === void 0 ? void 0 : error.message) || error);
    }
    function errorCode(error) {
      const code = error === null || error === void 0 ? void 0 : error.code;
      return typeof code === "string" && code ? code : "PLUGIN_ERROR";
    }
    function hostCall8(method, ...args) {
      const params = args[0];
      if (ipcServer && ipcServer.isReady) {
        return ipcServer.sendRequest(method, params !== null && params !== void 0 ? params : {});
      }
      const id = "host-" + ++hostSeq;
      return new Promise((resolve, reject) => {
        pending.set(id, { resolve, reject });
        send({ jsonrpc: "2.0", id, method, params: params !== null && params !== void 0 ? params : {} });
      });
    }
    function emit2(name, payload = null, rawPayload) {
      if (ipcServer && ipcServer.isReady) {
        ipcServer.sendEvent(name, payload, rawPayload);
        return;
      }
      send({ jsonrpc: "2.0", method: "plugin.event", params: { name, payload } });
    }
    function emitWorkflowEvent(turnId, event) {
      emit2("workflow.event", { turnId, ...event });
    }
    function createEventCoalescer(options) {
      var _a;
      return new ipc_js_1.CoalescedEventSender({
        windowMs: options === null || options === void 0 ? void 0 : options.windowMs,
        merge: options === null || options === void 0 ? void 0 : options.merge,
        send: (_a = options === null || options === void 0 ? void 0 : options.send) !== null && _a !== void 0 ? _a : ((name, payload, rawPayload) => emit2(name, payload, rawPayload))
      });
    }
    function log(message) {
      process.stderr.write("[plugin] " + message + "\n");
    }
    function resolveHandlerInvocation(method, params, handlers2) {
      if (typeof params.handler === "string") {
        const handler = handlers2[params.handler];
        if (typeof handler !== "function") {
          const err2 = new Error(params.handler);
          err2.code = "HANDLER_NOT_FOUND";
          throw err2;
        }
        const args = params.args && typeof params.args === "object" && !Array.isArray(params.args) ? params.args : {};
        return { handler, args };
      }
      if (SUPPORTED_METHODS.has(method)) {
        const err2 = new Error("");
        err2.code = "HANDLER_NOT_FOUND";
        throw err2;
      }
      const direct = handlers2[method];
      if (typeof direct === "function") {
        return { handler: direct, args: params };
      }
      const err = new Error(method);
      err.code = "METHOD_UNKNOWN";
      throw err;
    }
    function handleRequest(id, method, params, handlers2) {
      let invocation;
      try {
        invocation = resolveHandlerInvocation(method, params, handlers2);
      } catch (error) {
        send({
          jsonrpc: "2.0",
          id,
          error: {
            code: errorCode(error),
            message: error instanceof Error ? error.message : errorMessage(error)
          }
        });
        return;
      }
      Promise.resolve().then(() => invocation.handler(invocation.args)).then(async (result) => {
        if (method === "workflow.invoke" && (0, ipc_js_1.isAsyncIterable)(result)) {
          const turnId = typeof invocation.args.turnId === "string" ? invocation.args.turnId : "";
          const iterator = result[Symbol.asyncIterator]();
          while (true) {
            const step2 = await iterator.next();
            if (step2.done) {
              send({
                jsonrpc: "2.0",
                id,
                result: step2.value === void 0 ? null : step2.value
              });
              return;
            }
            const item = step2.value;
            if (item !== null && typeof item === "object" && !Array.isArray(item)) {
              emitWorkflowEvent(turnId, item);
            }
          }
        }
        send({ jsonrpc: "2.0", id, result: result === void 0 ? null : result });
      }).catch((error) => send({
        jsonrpc: "2.0",
        id,
        error: { code: errorCode(error), message: errorMessage(error) }
      }));
    }
    function handleResponse(message) {
      const id = String(message.id);
      const waiter = pending.get(id);
      if (!waiter)
        return;
      pending.delete(id);
      if (message.error) {
        const error = new Error(message.error.message || "host error");
        error.code = message.error.code || "HOST_ERROR";
        waiter.reject(error);
      } else {
        waiter.resolve(message.result === void 0 ? null : message.result);
      }
    }
    function definePlugin2(definition) {
      if (started)
        throw new Error("definePlugin \u53EA\u80FD\u8C03\u7528\u4E00\u6B21");
      started = true;
      const handlers2 = definition.handlers;
      const socketPath = process.env.AICODE_IPC_SOCKET;
      const token = process.env.AICODE_IPC_TOKEN;
      if (socketPath && token) {
        const server = new ipc_js_1.PluginIpcServer({
          socketPath,
          token,
          onRequest: (method, params, context) => {
            const invocation = resolveHandlerInvocation(method, params, handlers2);
            return invocation.handler(invocation.args, context);
          },
          onError: (error) => log("IPC \u9519\u8BEF: " + errorMessage(error))
        });
        ipcServer = server;
        void server.start().then(() => {
          if (ipcServer !== server)
            return;
          send({ jsonrpc: "2.0", method: "ipc.ready", params: { socket: socketPath } });
        }).catch((error) => {
          if (ipcServer === server)
            ipcServer = null;
          log("IPC \u542F\u52A8\u5931\u8D25: " + errorMessage(error));
        });
      }
      const rl = (0, readline_1.createInterface)({ input: process.stdin });
      rl.on("line", (line) => {
        var _a;
        if (!line.trim())
          return;
        let message;
        try {
          message = JSON.parse(line);
        } catch {
          return;
        }
        if (message.method && message.id !== void 0) {
          handleRequest(message.id, message.method, (_a = message.params) !== null && _a !== void 0 ? _a : {}, handlers2);
        } else if (message.method) {
          return;
        } else if (message.id !== void 0) {
          handleResponse(message);
        }
      });
      rl.on("close", () => {
        if (ipcServer) {
          const server = ipcServer;
          ipcServer = null;
          void server.close().catch(() => void 0);
        }
      });
    }
  }
});

// src/lib/util.ts
function str(value, fallback = "") {
  if (typeof value === "string") return value;
  if (typeof value === "number") return String(value);
  return fallback;
}
function num(value, fallback = 0) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string") {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return fallback;
}
function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
function safeJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
function pick(source, pattern) {
  const match = pattern.exec(source);
  return (match == null ? void 0 : match[1]) ? match[1] : "";
}
function decodeHtmlEntities(text) {
  return text.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'");
}
function parseCookie(raw) {
  const out = {};
  for (const part of raw.split(";")) {
    const index = part.indexOf("=");
    if (index <= 0) continue;
    const key = part.slice(0, index).trim();
    const value = part.slice(index + 1).trim();
    if (!key) continue;
    out[key] = value;
  }
  return out;
}
function cookieHeader(raw) {
  const map = parseCookie(raw);
  return Object.entries(map).map(([key, value]) => `${key}=${value}`).join("; ");
}
function truncate(text, max) {
  if (text.length <= max) return text;
  return text.slice(0, Math.max(0, max - 1)) + "\u2026";
}
function clock(seconds) {
  const total = Math.max(0, Math.round(seconds));
  const h = Math.floor(total / 3600);
  const m = Math.floor(total % 3600 / 60);
  const s = total % 60;
  const pad = (value) => String(value).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}
function shortId(prefix = "x") {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}
var init_util = __esm({
  "src/lib/util.ts"() {
    "use strict";
  }
});

// src/lib/http.ts
function pushDiag(entry) {
  diagLog.push(entry);
  if (diagLog.length > DIAG_LIMIT) diagLog.splice(0, diagLog.length - DIAG_LIMIT);
}
function listDiag() {
  return diagLog.slice().reverse();
}
function clearDiag() {
  diagLog.length = 0;
}
function headerValue(headers, name) {
  const target = name.toLowerCase();
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() === target) return str(value);
  }
  return "";
}
function headerOf(headers, name) {
  return headerValue(headers, name);
}
function setCookies(headers) {
  const raw = headerValue(headers, "set-cookie");
  if (!raw) return [];
  return raw.split(/,(?=[^;,\s]+=)/).map((item) => item.trim()).filter(Boolean);
}
async function request(url, options = {}) {
  var _a, _b;
  const platform = options.platform;
  const profile = platform ? PROFILES[platform] : void 0;
  const headers = {
    "User-Agent": options.ua || (profile == null ? void 0 : profile.ua) || UA_DESKTOP,
    Accept: "application/json, text/plain, */*",
    "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
    ...options.headers || {}
  };
  if (profile) {
    headers.Referer = options.referer || profile.referer;
    headers.Origin = profile.origin;
  }
  if (options.cookie) headers.Cookie = options.cookie;
  if (options.body && !headers["Content-Type"]) {
    headers["Content-Type"] = options.contentType || "application/x-www-form-urlencoded; charset=UTF-8";
  }
  const retry = (_a = options.retry) != null ? _a : 1;
  let lastError;
  for (let attempt = 0; attempt <= retry; attempt += 1) {
    const started = Date.now();
    try {
      const result = await (0, import_plugin_sdk.hostCall)("host.http.request", {
        url,
        method: options.method || "GET",
        headers,
        body: options.body,
        timeout: Math.min(60, Math.max(5, (_b = options.timeout) != null ? _b : 20))
      });
      const ms = Date.now() - started;
      pushDiag({
        at: Date.now(),
        platform: platform || "-",
        method: options.method || "GET",
        url,
        status: result.status,
        ms,
        bytes: result.body ? result.body.length : 0
      });
      return {
        status: result.status,
        headers: result.headers || {},
        body: result.body || "",
        url
      };
    } catch (error) {
      lastError = error;
      pushDiag({
        at: Date.now(),
        platform: platform || "-",
        method: options.method || "GET",
        url,
        status: 0,
        ms: Date.now() - started,
        bytes: 0,
        error: error instanceof Error ? error.message : String(error)
      });
      if (attempt < retry) await new Promise((resolve) => setTimeout(resolve, 320 + attempt * 400));
    }
  }
  const message = lastError instanceof Error ? lastError.message : String(lastError);
  throw new FlowError("NETWORK", `\u8BF7\u6C42\u5931\u8D25\uFF1A${message}`, "\u68C0\u67E5\u7F51\u7EDC\u6216\u7A0D\u540E\u91CD\u8BD5\uFF1B\u4E5F\u53EF\u80FD\u662F\u63A5\u53E3\u5730\u5740\u5DF2\u53D8\u66F4\u3002");
}
async function requestJson(url, options = {}) {
  const result = await request(url, options);
  if (result.status < 200 || result.status >= 300) {
    throw new FlowError(
      "HTTP_STATUS",
      `\u63A5\u53E3\u8FD4\u56DE HTTP ${result.status}`,
      result.status === 412 ? "\u88AB\u98CE\u63A7\u62E6\u622A\uFF0C\u8BF7\u5148\u5728\u6D41\u5149\u91CC\u767B\u5F55\u5BF9\u5E94\u5E73\u53F0\u3002" : "\u63A5\u53E3\u6682\u65F6\u4E0D\u53EF\u7528\u3002",
      result.status
    );
  }
  const data = safeJson(result.body);
  if (data === null) {
    throw new FlowError("BAD_JSON", "\u63A5\u53E3\u8FD4\u56DE\u7684\u4E0D\u662F JSON", "\u901A\u5E38\u662F\u63A5\u53E3\u9700\u8981\u767B\u5F55\u6216\u5DF2\u6539\u7248\u3002", result.status);
  }
  return { data, status: result.status, headers: result.headers };
}
async function follow(url, options = {}, maxHops = 5) {
  let current = url;
  let last = null;
  for (let hop = 0; hop < maxHops; hop += 1) {
    const result = await request(current, { ...options, retry: 0 });
    last = result;
    if (result.status >= 300 && result.status < 400) {
      const location = headerOf(result.headers, "location");
      if (!location) break;
      current = new URL(location, current).toString();
      continue;
    }
    break;
  }
  if (!last) throw new FlowError("NETWORK", "\u65E0\u6CD5\u89E3\u6790\u94FE\u63A5");
  return { url: current, body: last.body, headers: last.headers };
}
var import_plugin_sdk, UA_DESKTOP, UA_ANDROID, UA_IPHONE, PROFILES, FlowError, diagLog, DIAG_LIMIT;
var init_http = __esm({
  "src/lib/http.ts"() {
    "use strict";
    import_plugin_sdk = __toESM(require_dist());
    init_util();
    UA_DESKTOP = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36";
    UA_ANDROID = "Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Mobile Safari/537.36";
    UA_IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1";
    PROFILES = {
      bilibili: { ua: UA_ANDROID, referer: "https://www.bilibili.com/", origin: "https://www.bilibili.com" },
      douyin: { ua: UA_IPHONE, referer: "https://www.douyin.com/", origin: "https://www.douyin.com" },
      kuaishou: { ua: UA_ANDROID, referer: "https://www.kuaishou.com/", origin: "https://www.kuaishou.com" }
    };
    FlowError = class extends Error {
      constructor(code, message, hint, status) {
        super(message);
        this.name = "FlowError";
        this.code = code;
        this.hint = hint;
        this.status = status;
      }
    };
    diagLog = [];
    DIAG_LIMIT = 60;
  }
});

// src/lib/defaults.ts
var DEFAULT_SETTINGS;
var init_defaults = __esm({
  "src/lib/defaults.ts"() {
    "use strict";
    DEFAULT_SETTINGS = {
      theme: "auto",
      accent: "flow",
      ambientGlow: true,
      coverBlur: true,
      radiusScale: 1,
      fontScale: 1,
      reduceMotion: false,
      compact: false,
      quality: "auto",
      muted: true,
      autoplay: true,
      loop: false,
      preloadNext: true,
      dataSaver: false,
      playbackRate: 1,
      autoNext: true,
      resumeMode: "always",
      keepAwake: true,
      gestureSwipe: true,
      gestureDoubleTapLike: true,
      gestureLongPressSpeed: true,
      gestureSideSeek: true,
      seekStep: 10,
      swipeThreshold: 56,
      showProgress: true,
      showStats: true,
      showClock: false,
      showIndex: true,
      captionLines: 3,
      captionSize: 14,
      autoHideChrome: true,
      chromeDelay: 4,
      railStyle: "pill",
      aiHud: true,
      aiPanelHeight: 0.42,
      aiPanelOpacity: 0.94,
      aiPanelBlur: true,
      aiPosition: "top",
      aiShowTodo: true,
      aiShowApprovals: true,
      aiShowReasoning: true,
      aiStreamSpeed: "normal",
      aiPollMs: 1800,
      aiAutoFocus: true,
      aiNotifyDone: false,
      aiDockCollapsed: false,
      diagEnabled: true,
      historyLimit: 200,
      commentPageSize: 20,
      commentSort: "hot",
      onboarded: false,
      lastPlatform: "bilibili",
      channelByPlatform: { bilibili: "popular", douyin: "hot", kuaishou: "hot" }
    };
  }
});

// src/lib/store.ts
function emptyStats() {
  return { watched: 0, seconds: 0, likes: 0, favs: 0, comments: 0, opened: 0 };
}
function defaultState() {
  return {
    version: 1,
    settings: { ...DEFAULT_SETTINGS },
    resume: null,
    history: [],
    stats: { bilibili: emptyStats(), douyin: emptyStats(), kuaishou: emptyStats() },
    notes: []
  };
}
function mergeSettings(input) {
  const source = input || {};
  const out = { ...DEFAULT_SETTINGS };
  for (const key of Object.keys(DEFAULT_SETTINGS)) {
    const value = source[key];
    if (value === void 0 || value === null) continue;
    const fallback = DEFAULT_SETTINGS[key];
    if (typeof fallback === "number") {
      const parsed = num(value, fallback);
      out[key] = parsed;
    } else if (typeof fallback === "boolean") {
      out[key] = value === true || value === "true";
    } else if (typeof fallback === "string") {
      out[key] = str(value, fallback);
    } else {
      out[key] = value;
    }
  }
  out.aiPanelHeight = clamp(out.aiPanelHeight, 0.18, 0.72);
  out.aiPanelOpacity = clamp(out.aiPanelOpacity, 0.3, 1);
  out.aiPollMs = clamp(out.aiPollMs, 1200, 8e3);
  out.chromeDelay = clamp(out.chromeDelay, 2, 15);
  out.seekStep = clamp(out.seekStep, 3, 30);
  out.captionLines = clamp(out.captionLines, 1, 6);
  out.captionSize = clamp(out.captionSize, 12, 20);
  out.historyLimit = clamp(out.historyLimit, 50, 500);
  out.commentPageSize = clamp(out.commentPageSize, 10, 40);
  out.fontScale = clamp(out.fontScale, 0.85, 1.25);
  out.radiusScale = clamp(out.radiusScale, 0.6, 1.4);
  out.playbackRate = clamp(out.playbackRate, 0.5, 2);
  if (!out.channelByPlatform || typeof out.channelByPlatform !== "object") {
    out.channelByPlatform = { ...DEFAULT_SETTINGS.channelByPlatform };
  }
  if (out.theme !== "dark" && out.theme !== "light" && out.theme !== "auto") out.theme = "auto";
  if (out.aiPosition !== "bottom") out.aiPosition = "top";
  return out;
}
async function loadState(force = false) {
  var _a, _b, _c;
  if (loaded && !force) return state;
  try {
    const result = await (0, import_plugin_sdk2.hostCall)("host.fs.read", { path: STATE_PATH });
    const parsed = safeJson(result.content);
    if (parsed && typeof parsed === "object") {
      state = {
        ...defaultState(),
        ...parsed,
        settings: mergeSettings(parsed.settings),
        // 浅合并会让缺失的平台键变成 undefined（旧存档/写入中断），
        // 页面直接读 stats.bilibili.watched 就会抛 TypeError，这里逐个兜底。
        stats: {
          bilibili: { ...emptyStats(), ...((_a = parsed.stats) == null ? void 0 : _a.bilibili) || {} },
          douyin: { ...emptyStats(), ...((_b = parsed.stats) == null ? void 0 : _b.douyin) || {} },
          kuaishou: { ...emptyStats(), ...((_c = parsed.stats) == null ? void 0 : _c.kuaishou) || {} }
        },
        history: Array.isArray(parsed.history) ? parsed.history : [],
        notes: Array.isArray(parsed.notes) ? parsed.notes : []
      };
    }
  } catch {
    state = defaultState();
  }
  loaded = true;
  return state;
}
function peekState() {
  return state;
}
function scheduleSave() {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveTimer = null;
    void flushState();
  }, 350);
}
async function flushState() {
  try {
    await (0, import_plugin_sdk2.hostCall)("host.fs.write", {
      path: STATE_PATH,
      content: JSON.stringify(state)
    });
  } catch {
  }
}
async function patchState(patch) {
  await loadState();
  if (patch.settings) state.settings = mergeSettings({ ...state.settings, ...patch.settings });
  if (patch.resume !== void 0) state.resume = patch.resume;
  if (patch.history) state.history = patch.history.slice(0, state.settings.historyLimit);
  if (patch.stats) state.stats = patch.stats;
  if (patch.notes) state.notes = patch.notes.slice(0, 300);
  scheduleSave();
  return state;
}
async function pushHistory(entry) {
  await loadState();
  const list = state.history.filter((item) => !(item.id === entry.id && item.platform === entry.platform));
  list.unshift(entry);
  state.history = list.slice(0, state.settings.historyLimit);
  scheduleSave();
}
async function bumpStat(platform, key, delta = 1) {
  await loadState();
  const stats = state.stats[platform] || emptyStats();
  stats[key] = Math.max(0, (stats[key] || 0) + delta);
  state.stats[platform] = stats;
  scheduleSave();
}
async function addNote(note) {
  await loadState();
  state.notes.unshift(note);
  state.notes = state.notes.slice(0, 300);
  scheduleSave();
}
async function getCookie(platform) {
  const cached = cookieCache.get(platform);
  if (cached !== void 0) return cached;
  try {
    const result = await (0, import_plugin_sdk2.hostCall)("host.secrets.get", { key: `cookie.${platform}` });
    const value = str(result == null ? void 0 : result.value);
    cookieCache.set(platform, value);
    return value;
  } catch {
    cookieCache.set(platform, "");
    return "";
  }
}
async function setCookie(platform, cookie) {
  const value = cookie.trim();
  cookieCache.set(platform, value);
  if (!value) {
    await (0, import_plugin_sdk2.hostCall)("host.secrets.delete", { key: `cookie.${platform}` }).catch(() => void 0);
    return;
  }
  await (0, import_plugin_sdk2.hostCall)("host.secrets.set", { key: `cookie.${platform}`, value });
}
async function clearCookie(platform) {
  cookieCache.delete(platform);
  await (0, import_plugin_sdk2.hostCall)("host.secrets.delete", { key: `cookie.${platform}` }).catch(() => void 0);
}
async function getDeviceId() {
  if (deviceCache == null ? void 0 : deviceCache.buvid) return deviceCache.buvid;
  try {
    const result = await (0, import_plugin_sdk2.hostCall)("host.fs.read", { path: "data://device.json" });
    const parsed = safeJson(result.content);
    if (parsed == null ? void 0 : parsed.buvid) {
      deviceCache = parsed;
      return parsed.buvid;
    }
  } catch {
  }
  let buvid = "";
  const hex = "0123456789ABCDEF";
  for (let index = 0; index < 32; index += 1) buvid += hex[Math.floor(Math.random() * 16)];
  buvid += "infoc";
  deviceCache = { buvid };
  await (0, import_plugin_sdk2.hostCall)("host.fs.write", {
    path: "data://device.json",
    content: JSON.stringify(deviceCache)
  }).catch(() => void 0);
  return buvid;
}
var import_plugin_sdk2, STATE_PATH, state, loaded, saveTimer, cookieCache, deviceCache;
var init_store = __esm({
  "src/lib/store.ts"() {
    "use strict";
    import_plugin_sdk2 = __toESM(require_dist());
    init_defaults();
    init_util();
    STATE_PATH = "data://state.json";
    state = defaultState();
    loaded = false;
    saveTimer = null;
    cookieCache = /* @__PURE__ */ new Map();
    deviceCache = null;
  }
});

// src/platforms/bilibili.ts
var bilibili_exports = {};
__export(bilibili_exports, {
  CHANNELS: () => CHANNELS,
  PROFILE: () => PROFILE,
  coin: () => coin,
  comments: () => comments,
  cookieOf: () => cookieOf,
  danmaku: () => danmaku,
  detailByAid: () => detailByAid,
  detailByBvid: () => detailByBvid,
  fav: () => fav,
  like: () => like,
  listFeed: () => listFeed,
  nav: () => nav,
  play: () => play,
  probe: () => probe,
  qrPoll: () => qrPoll,
  qrStart: () => qrStart,
  search: () => search,
  sendComment: () => sendComment
});
async function ensureBuvid(cookie) {
  if (/\bbuvid3=/.test(cookie)) return cookie;
  const buvid = await getDeviceId();
  return `${cookie ? `${cookie}; ` : ""}buvid3=${buvid}`;
}
function shapeOf(dimension) {
  const w = num(dimension == null ? void 0 : dimension.width);
  const h = num(dimension == null ? void 0 : dimension.height);
  if (!w || !h) return "landscape";
  const ratio = w / h;
  if (ratio < 0.8) return "portrait";
  if (ratio < 1.2) return "square";
  return "landscape";
}
function playable(video) {
  var _a;
  return !((_a = video.rights) == null ? void 0 : _a.pay);
}
function toItem(video, channel) {
  var _a, _b, _c;
  const bvid = str(video.bvid);
  const pic = str(video.pic).replace(/^http:/, "https:");
  const stat = video.stat || {};
  return {
    id: bvid || String(video.aid || ""),
    platform: "bilibili",
    cid: num(video.cid),
    oid: String(video.aid || ""),
    title: str(video.title) || "\u672A\u547D\u540D\u89C6\u9891",
    desc: truncate(str(video.desc), 220),
    author: str((_a = video.owner) == null ? void 0 : _a.name) || "\u672A\u77E5 UP \u4E3B",
    authorId: String(((_b = video.owner) == null ? void 0 : _b.mid) || ""),
    avatar: str((_c = video.owner) == null ? void 0 : _c.face).replace(/^http:/, "https:"),
    cover: pic,
    duration: num(video.duration),
    publishedAt: num(video.pubdate) * 1e3,
    stats: {
      view: num(stat.view),
      like: num(stat.like),
      comment: num(stat.reply),
      share: num(stat.share),
      coin: num(stat.coin),
      fav: num(stat.favorite)
    },
    tags: [str(video.tname)].filter(Boolean),
    pageUrl: bvid ? `https://www.bilibili.com/video/${bvid}` : "https://www.bilibili.com",
    shape: shapeOf(video.dimension),
    channel
  };
}
async function listFeed(channel, cursor, cookie) {
  var _a, _b, _c, _d;
  cookie = await ensureBuvid(cookie);
  const headers = {
    Accept: "application/json",
    Referer: "https://www.bilibili.com/v/popular/all"
  };
  if (channel === "ranking") {
    const { data: data2 } = await requestJson(
      `${API}/x/web-interface/ranking/v2?rid=0&type=all`,
      { platform: "bilibili", cookie, headers }
    );
    if (data2.code !== 0) throw new FlowError("BILI_API", data2.message || "\u6392\u884C\u699C\u63A5\u53E3\u5F02\u5E38");
    const list2 = ((_a = data2.data) == null ? void 0 : _a.list) || [];
    return {
      platform: "bilibili",
      channel,
      items: list2.filter(playable).map((video) => toItem(video, channel)),
      next: null,
      notes: [],
      fetchedAt: Date.now()
    };
  }
  if (channel === "weekly") {
    let list2 = [];
    try {
      const { data: data2 } = await requestJson(
        `${API}/x/web-interface/popular/series/one?number=1`,
        { platform: "bilibili", cookie, headers }
      );
      list2 = ((_b = data2.data) == null ? void 0 : _b.list) || [];
    } catch {
      list2 = [];
    }
    if (!list2.length) {
      throw new FlowError("BILI_WEEKLY", "\u300C\u6BCF\u5468\u5FC5\u770B\u300D\u9700\u8981\u767B\u5F55\u540E\u624D\u80FD\u53D6\u5230", "\u6362\u300C\u70ED\u95E8\u300D\u6216\u300C\u6392\u884C\u699C\u300D\u5373\u53EF\uFF0C\u6216\u5148\u626B\u7801\u767B\u5F55\u3002");
    }
    return {
      platform: "bilibili",
      channel,
      items: list2.filter(playable).map((video) => toItem(video, channel)),
      next: null,
      notes: [],
      fetchedAt: Date.now()
    };
  }
  const pn = cursor ? Math.max(1, parseInt(cursor, 10) || 1) : 1;
  const { data } = await requestJson(`${API}/x/web-interface/popular?ps=20&pn=${pn}`, { platform: "bilibili", cookie, headers });
  if (data.code !== 0) {
    throw new FlowError("BILI_API", data.message || "\u70ED\u95E8\u63A5\u53E3\u8FD4\u56DE\u5F02\u5E38", "\u7A0D\u540E\u91CD\u8BD5\uFF0C\u6216\u5207\u6362\u9891\u9053\u3002");
  }
  const list = ((_c = data.data) == null ? void 0 : _c.list) || [];
  return {
    platform: "bilibili",
    channel,
    items: list.filter(playable).map((video) => toItem(video, channel)),
    next: ((_d = data.data) == null ? void 0 : _d.no_more) ? null : String(pn + 1),
    notes: [],
    fetchedAt: Date.now()
  };
}
async function play(item, cookie, tier) {
  var _a, _b;
  cookie = await ensureBuvid(cookie);
  if (!item.id) throw new FlowError("BILI_NEED_DETAIL", "\u7F3A\u5C11\u89C6\u9891\u53F7\uFF0C\u65E0\u6CD5\u53D6\u64AD\u653E\u5730\u5740");
  if (!item.cid) {
    const detailed = await detailByBvid(item.id, cookie);
    item.cid = detailed.cid;
    item.oid = item.oid || detailed.oid;
    item.duration = item.duration || detailed.duration;
  }
  const guest = !cookie;
  const qn = guest ? 32 : tier === "low" ? 16 : tier === "high" ? 64 : 64;
  const { data } = await requestJson(
    `${API}/x/player/playurl?bvid=${encodeURIComponent(item.id)}&cid=${item.cid}&qn=${qn}&fnval=0&platform=html5&high_quality=1`,
    {
      platform: "bilibili",
      cookie,
      headers: { Referer: item.pageUrl, Accept: "application/json" }
    }
  );
  if (data.code !== 0) {
    throw new FlowError(
      "BILI_PLAY",
      data.message || "\u53D6\u64AD\u653E\u5730\u5740\u5931\u8D25",
      "\u53EF\u80FD\u662F\u89C6\u9891\u9700\u8981\u5927\u4F1A\u5458\u6216\u5DF2\u4E0B\u67B6\uFF1B\u8BD5\u8BD5\u4E0B\u4E00\u4E2A\u89C6\u9891\u3002"
    );
  }
  const durl = ((_a = data.data) == null ? void 0 : _a.durl) || [];
  if (!durl.length) {
    throw new FlowError("BILI_PLAY_EMPTY", "\u8BE5\u89C6\u9891\u6CA1\u6709\u53EF\u76F4\u94FE\u64AD\u653E\u7684\u5206\u7247", "\u8FD9\u7C7B\u89C6\u9891\u901A\u5E38\u9700\u8981 DASH\uFF0CWebView \u65E0\u6CD5\u64AD\u653E\u3002");
  }
  const quality = num((_b = data.data) == null ? void 0 : _b.quality);
  const label = quality >= 64 ? "\u9AD8\u6E05 720P" : quality >= 32 ? "\u6E05\u6670 480P" : "\u6D41\u7545 360P";
  const ordered = durl.slice().sort((a, b) => a.order - b.order).map((part) => part.url);
  const urls = [];
  for (const raw of ordered) {
    urls.push(raw);
    for (const host of FALLBACK_HOSTS) {
      const alt = swapHost(raw, host);
      if (alt && !urls.includes(alt)) urls.push(alt);
    }
  }
  return {
    url: urls[0],
    backups: urls.slice(1),
    quality,
    label,
    expiresAt: Date.now() + 25 * 60 * 1e3,
    guest
  };
}
function swapHost(url, host) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === host) return "";
    parsed.hostname = host;
    return parsed.toString();
  } catch {
    return "";
  }
}
async function comments(item, cursor, sort, pageSize, cookie) {
  var _a, _b, _c, _d, _e;
  cookie = await ensureBuvid(cookie);
  const oid = item.oid || "";
  if (!oid) throw new FlowError("BILI_NO_OID", "\u7F3A\u5C11\u8BC4\u8BBA\u533A ID");
  const pn = cursor ? Math.max(1, parseInt(cursor, 10) || 1) : 1;
  const { data } = await requestJson(
    `${API}/x/v2/reply?type=1&oid=${oid}&sort=${sort === "hot" ? 2 : 0}&ps=${pageSize}&pn=${pn}&nohot=0`,
    { platform: "bilibili", cookie, headers: { Referer: item.pageUrl } }
  );
  if (data.code !== 0) {
    if (data.code === -404) {
      return { items: [], next: null, total: 0, notes: ["\u8FD9\u4E2A\u89C6\u9891\u8FD8\u6CA1\u6709\u8BC4\u8BBA"] };
    }
    throw new FlowError("BILI_COMMENT", data.message || "\u8BC4\u8BBA\u63A5\u53E3\u5F02\u5E38", "\u53EF\u80FD\u88AB\u98CE\u63A7\uFF0C\u7A0D\u540E\u518D\u8BD5\u3002");
  }
  const replies = ((_a = data.data) == null ? void 0 : _a.replies) || [];
  const items = replies.map((reply) => {
    var _a2, _b2, _c2, _d2, _e2;
    return {
      id: String(reply.rpid),
      user: str((_a2 = reply.member) == null ? void 0 : _a2.uname) || "\u533F\u540D\u7528\u6237",
      avatar: str((_b2 = reply.member) == null ? void 0 : _b2.avatar).replace(/^http:/, "https:"),
      content: str((_c2 = reply.content) == null ? void 0 : _c2.message),
      likes: num(reply.like),
      replies: num(reply.rcount),
      time: num(reply.ctime) * 1e3,
      location: str((_d2 = reply.reply_control) == null ? void 0 : _d2.location),
      isUp: Boolean((_e2 = reply.up_action) == null ? void 0 : _e2.like)
    };
  });
  const total = num((_c = (_b = data.data) == null ? void 0 : _b.page) == null ? void 0 : _c.count) || num((_e = (_d = data.data) == null ? void 0 : _d.page) == null ? void 0 : _e.acount);
  return {
    items,
    next: items.length >= pageSize ? String(pn + 1) : null,
    total,
    notes: []
  };
}
async function fetchView(query, cookie) {
  var _a, _b;
  cookie = await ensureBuvid(cookie);
  const { data } = await requestJson(
    `${API}/x/web-interface/view?${query}`,
    { platform: "bilibili", cookie }
  );
  if (data.code !== 0 || !data.data) {
    throw new FlowError("BILI_VIEW", data.message || "\u53D6\u89C6\u9891\u4FE1\u606F\u5931\u8D25", "\u89C6\u9891\u53EF\u80FD\u5DF2\u5220\u9664\u6216\u9700\u8981\u767B\u5F55\u3002");
  }
  const view = data.data;
  const cid = num(view.cid) || num((_b = (_a = view.pages) == null ? void 0 : _a[0]) == null ? void 0 : _b.cid);
  return toItem({ ...view, cid }, "link");
}
async function detailByBvid(bvid, cookie) {
  return fetchView(`bvid=${encodeURIComponent(bvid)}`, cookie);
}
async function detailByAid(aid, cookie) {
  return fetchView(`aid=${encodeURIComponent(aid)}`, cookie);
}
async function nav(cookie) {
  if (!cookie) {
    return { platform: "bilibili", loggedIn: false, cookieKeys: 0 };
  }
  const keys = Object.keys(parseCookie(cookie)).length;
  try {
    const { data } = await requestJson(`${API}/x/web-interface/nav`, { platform: "bilibili", cookie });
    const info = data.data;
    return {
      platform: "bilibili",
      loggedIn: Boolean(info == null ? void 0 : info.isLogin),
      name: str(info == null ? void 0 : info.uname) || void 0,
      avatar: str(info == null ? void 0 : info.face).replace(/^http:/, "https:") || void 0,
      mid: (info == null ? void 0 : info.mid) ? String(info.mid) : void 0,
      cookieKeys: keys
    };
  } catch {
    return { platform: "bilibili", loggedIn: false, cookieKeys: keys, expiresHint: "Cookie \u53EF\u80FD\u5DF2\u5931\u6548" };
  }
}
function csrfOf(cookie) {
  const token = parseCookie(cookie).bili_jct;
  if (!token) {
    throw new FlowError("BILI_NO_CSRF", "Cookie \u91CC\u7F3A\u5C11 bili_jct\uFF0C\u65E0\u6CD5\u6267\u884C\u5199\u64CD\u4F5C", "\u91CD\u65B0\u626B\u7801\u767B\u5F55\u4E00\u6B21\u5373\u53EF\u8865\u9F50\u3002");
  }
  return token;
}
async function postAction(path, body, cookie, item) {
  const payload = new URLSearchParams();
  for (const [key, value] of Object.entries(body)) payload.set(key, String(value));
  const result = await request(`${API}${path}`, {
    platform: "bilibili",
    method: "POST",
    body: payload.toString(),
    cookie,
    headers: { Referer: item.pageUrl, "Content-Type": "application/x-www-form-urlencoded" }
  });
  const data = safeJson(result.body);
  if (!data) throw new FlowError("BILI_BAD_JSON", "\u63A5\u53E3\u8FD4\u56DE\u5F02\u5E38");
  if (data.code !== 0) {
    throw new FlowError("BILI_ACTION", data.message || `\u64CD\u4F5C\u5931\u8D25\uFF08${data.code}\uFF09`);
  }
  return data;
}
async function like(item, value, cookie) {
  await postAction("/x/web-interface/archive/like", { aid: item.oid || "", like: value ? 1 : 0, csrf: csrfOf(cookie) }, cookie, item);
}
async function coin(item, cookie) {
  await postAction(
    "/x/web-interface/coin/add",
    { aid: item.oid || "", multiply: 1, select_like: 1, csrf: csrfOf(cookie) },
    cookie,
    item
  );
}
async function fav(item, cookie) {
  var _a, _b;
  const status = await nav(cookie);
  if (!status.mid) throw new FlowError("BILI_NO_MID", "Cookie \u91CC\u7F3A\u5C11 DedeUserID");
  const folders = await requestJson(`${API}/x/v3/fav/folder/created/list-all?up_mid=${status.mid}`, { platform: "bilibili", cookie });
  const folder = (_b = (_a = folders.data.data) == null ? void 0 : _a.list) == null ? void 0 : _b[0];
  if (!folder) throw new FlowError("BILI_NO_FOLDER", "\u6CA1\u6709\u627E\u5230\u9ED8\u8BA4\u6536\u85CF\u5939", "\u8BF7\u5148\u5728 B \u7AD9\u91CC\u521B\u5EFA\u4E00\u4E2A\u6536\u85CF\u5939\u3002");
  await postAction(
    "/x/v3/fav/resource/deal",
    {
      rid: item.oid || "",
      type: 2,
      add_media_ids: folder.id,
      del_media_ids: "",
      csrf: csrfOf(cookie)
    },
    cookie,
    item
  );
}
async function sendComment(item, text, cookie) {
  await postAction(
    "/x/v2/reply/add",
    { oid: item.oid || "", type: 1, message: text, plat: 1, csrf: csrfOf(cookie) },
    cookie,
    item
  );
}
async function qrStart() {
  var _a;
  const { data } = await requestJson(`${PASSPORT}/x/passport-login/web/qrcode/generate`, {
    platform: "bilibili",
    headers: { Referer: "https://passport.bilibili.com/login" }
  });
  if (data.code !== 0 || !((_a = data.data) == null ? void 0 : _a.qrcode_key)) {
    throw new FlowError("BILI_QR", data.message || "\u4E8C\u7EF4\u7801\u751F\u6210\u5931\u8D25");
  }
  return { key: data.data.qrcode_key, url: str(data.data.url) };
}
async function qrPoll(key) {
  var _a, _b, _c, _d;
  const result = await request(
    `${PASSPORT}/x/passport-login/web/qrcode/poll?qrcode_key=${encodeURIComponent(key)}&source=main-fe-header`,
    { platform: "bilibili", headers: { Referer: "https://passport.bilibili.com/login" } }
  );
  const data = safeJson(result.body);
  if (!data) throw new FlowError("BILI_QR_POLL", "\u8F6E\u8BE2\u8FD4\u56DE\u5F02\u5E38");
  const inner = (_b = (_a = data.data) == null ? void 0 : _a.code) != null ? _b : data.code;
  if (inner === 86101) return { state: "waiting", message: "\u7B49\u5F85\u626B\u7801" };
  if (inner === 86090) return { state: "scanned", message: "\u5DF2\u626B\u7801\uFF0C\u8BF7\u5728\u624B\u673A\u4E0A\u786E\u8BA4" };
  if (inner === 86038) return { state: "expired", message: "\u4E8C\u7EF4\u7801\u5DF2\u8FC7\u671F" };
  if (inner !== 0) return { state: "waiting", message: ((_c = data.data) == null ? void 0 : _c.message) || data.message || "\u7B49\u5F85\u4E2D" };
  const jar = {};
  for (const line of setCookies(result.headers)) {
    const [pair] = line.split(";");
    const index = pair.indexOf("=");
    if (index > 0) jar[pair.slice(0, index).trim()] = pair.slice(index + 1).trim();
  }
  const callback = str((_d = data.data) == null ? void 0 : _d.url);
  if (callback) {
    const query = callback.split("?")[1] || "";
    for (const pair of query.split("&")) {
      const index = pair.indexOf("=");
      if (index > 0) {
        const key2 = pair.slice(0, index);
        const value = decodeURIComponent(pair.slice(index + 1));
        if (!jar[key2]) jar[key2] = value;
      }
    }
  }
  const cookie = Object.entries(jar).filter(([name]) => ["SESSDATA", "bili_jct", "DedeUserID", "DedeUserID__ckMd5", "sid", "buvid3"].includes(name)).map(([name, value]) => `${name}=${value}`).join("; ");
  if (!cookie) {
    return { state: "expired", message: "\u767B\u5F55\u6210\u529F\u4F46\u6CA1\u62FF\u5230 Cookie\uFF0C\u8BF7\u6539\u7528\u7C98\u8D34\u65B9\u5F0F" };
  }
  return { state: "confirmed", message: "\u767B\u5F55\u6210\u529F", cookie };
}
async function probe(cookie) {
  const status = await nav(cookie);
  if (status.loggedIn) return { ok: true, message: `\u5DF2\u767B\u5F55\uFF1A${status.name || "B \u7AD9\u7528\u6237"}` };
  return { ok: false, message: cookie ? "Cookie \u5DF2\u5931\u6548" : "\u672A\u767B\u5F55" };
}
function parseDanmakuXml(xml) {
  const items = [];
  const pattern = /<d p="([^"]*)"[^>]*>([\s\S]*?)<\/d>/g;
  let match;
  while (match = pattern.exec(xml)) {
    const attrs = match[1].split(",");
    const text = match[2].replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").trim();
    if (!text) continue;
    const t = Number(attrs[0]);
    const mode = Number(attrs[1]) || 1;
    const colorValue = Number(attrs[3]) || 16777215;
    if (!Number.isFinite(t)) continue;
    items.push({
      t,
      text,
      mode,
      color: `#${colorValue.toString(16).padStart(6, "0")}`
    });
    if (items.length >= 500) break;
  }
  return items;
}
async function danmaku(item) {
  if (!item.cid) return { items: [], note: "\u8FD9\u4E2A\u89C6\u9891\u6CA1\u6709 cid\uFF0C\u53D6\u4E0D\u5230\u5F39\u5E55" };
  const key = String(item.cid);
  const hit = danmakuCache.get(key);
  if (hit && Date.now() - hit.at < 5 * 60 * 1e3) return { items: hit.items, note: hit.note };
  const url = `https://comment.bilibili.com/${item.cid}.xml`;
  const command = `command -v curl >/dev/null 2>&1 || exit 9; curl -s --compressed --max-time 18 -o /tmp/sf_dm_${item.cid}.xml "${url}"; head -c 500000 /tmp/sf_dm_${item.cid}.xml 2>/dev/null`;
  try {
    const result = await (0, import_plugin_sdk3.hostCall)("host.bash", { command, timeout: 30 });
    if (result.exitCode === 9) {
      const note = "\u8BBE\u5907\u4E0A\u627E\u4E0D\u5230 curl\uFF0C\u5F39\u5E55\u6682\u4E0D\u53EF\u7528\uFF1B\u53EF\u5728\u7EC8\u7AEF\u6267\u884C\u300C\u73AF\u5883\u5B89\u88C5\u300D\u540E\u91CD\u8BD5\u3002";
      return { items: [], note };
    }
    const items = parseDanmakuXml(result.output || "");
    if (!items.length) {
      return { items: [], note: "\u8FD9\u4E2A\u89C6\u9891\u8FD8\u6CA1\u6709\u5F39\u5E55" };
    }
    danmakuCache.set(key, { at: Date.now(), items });
    return { items };
  } catch {
    return { items: [], note: "\u5F39\u5E55\u62C9\u53D6\u5931\u8D25\uFF0C\u53EF\u80FD\u662F\u7F51\u7EDC\u6216\u5BB9\u5668\u73AF\u5883\u95EE\u9898" };
  }
}
async function search(keyword, page, cookie) {
  var _a;
  cookie = await ensureBuvid(cookie);
  const { data } = await requestJson(
    `${API}/x/web-interface/search/type?search_type=video&keyword=${encodeURIComponent(
      keyword
    )}&page=${page}&page_size=20&order=totalrank`,
    { platform: "bilibili", cookie, headers: { Referer: "https://search.bilibili.com/" } }
  );
  if (data.code !== 0) {
    throw new FlowError("BILI_SEARCH", data.message || "\u641C\u7D22\u5931\u8D25", "\u641C\u7D22\u63A5\u53E3\u5076\u5C14\u9700\u8981\u767B\u5F55\uFF0C\u7A0D\u540E\u518D\u8BD5\u3002");
  }
  const list = ((_a = data.data) == null ? void 0 : _a.result) || [];
  const items = list.map((row) => {
    const durationText = str(row.duration);
    const parts = durationText.split(":").map((piece) => Number(piece) || 0);
    const seconds = parts.length === 2 ? parts[0] * 60 + parts[1] : parts.length === 3 ? parts[0] * 3600 + parts[1] * 60 + parts[2] : 0;
    const cover = str(row.pic).replace(/^\/\//, "https://").replace(/^http:/, "https:");
    return {
      id: str(row.bvid),
      platform: "bilibili",
      oid: String(row.aid || ""),
      title: str(row.title).replace(/<[^>]+>/g, ""),
      desc: str(row.description),
      author: str(row.author),
      cover,
      duration: seconds,
      publishedAt: num(row.pubdate) * 1e3,
      stats: {
        view: num(row.play),
        like: 0,
        comment: num(row.danmaku),
        share: 0,
        fav: num(row.favorites)
      },
      tags: str(row.tag) ? str(row.tag).split(",").slice(0, 3) : [],
      pageUrl: row.bvid ? `https://www.bilibili.com/video/${row.bvid}` : "https://www.bilibili.com",
      shape: "landscape",
      channel: "search"
    };
  }).filter((item) => item.id);
  return {
    platform: "bilibili",
    channel: "search",
    items,
    next: items.length >= 20 ? String(page + 1) : null,
    notes: [],
    fetchedAt: Date.now()
  };
}
var import_plugin_sdk3, API, PASSPORT, CHANNELS, FALLBACK_HOSTS, PROFILE, cookieOf, danmakuCache;
var init_bilibili = __esm({
  "src/platforms/bilibili.ts"() {
    "use strict";
    import_plugin_sdk3 = __toESM(require_dist());
    init_store();
    init_http();
    init_util();
    API = "https://api.bilibili.com";
    PASSPORT = "https://passport.bilibili.com";
    CHANNELS = [
      { id: "popular", name: "\u70ED\u95E8", hint: "\u5168\u7AD9\u7EFC\u5408\u70ED\u5EA6" },
      { id: "ranking", name: "\u6392\u884C\u699C", hint: "\u6BCF\u5C0F\u65F6\u66F4\u65B0" },
      { id: "weekly", name: "\u6BCF\u5468\u5FC5\u770B", hint: "\u7F16\u8F91\u7CBE\u9009" }
    ];
    FALLBACK_HOSTS = [
      "upos-sz-estgoss.bilivideo.com",
      "upos-sz-mirrorcos.bilivideo.com",
      "upos-sz-mirrorali.bilivideo.com"
    ];
    PROFILE = PROFILES.bilibili;
    cookieOf = cookieHeader;
    danmakuCache = /* @__PURE__ */ new Map();
  }
});

// src/lib/env.ts
function clearIpcEnv() {
  delete process.env.AICODE_IPC_SOCKET;
  delete process.env.AICODE_IPC_TOKEN;
}
clearIpcEnv();

// src/index.ts
var import_plugin_sdk8 = __toESM(require_dist());

// src/handlers/auth.ts
var import_plugin_sdk4 = __toESM(require_dist());
init_http();
init_store();
init_util();

// src/platforms/index.ts
init_http();
init_bilibili();

// src/platforms/douyin.ts
init_http();
init_util();
var SHARE_HOST = "https://www.iesdouyin.com";
function findVideoNode(input, depth = 0) {
  if (!input || depth > 8) return null;
  if (Array.isArray(input)) {
    for (const item of input) {
      const found = findVideoNode(item, depth + 1);
      if (found) return found;
    }
    return null;
  }
  if (typeof input !== "object") return null;
  const record = input;
  if (record.aweme_id && record.video) return record;
  if (record.awemeId && record.video) return record;
  for (const value of Object.values(record)) {
    const found = findVideoNode(value, depth + 1);
    if (found) return found;
  }
  return null;
}
function unwrapRouterData(html) {
  const router = pick(html, /window\._ROUTER_DATA\s*=\s*(\{[\s\S]*?\});?\s*<\/script>/);
  if (router) {
    const parsed = safeJson(router);
    if (parsed) return parsed;
  }
  const render = pick(html, /<script id="RENDER_DATA" type="application\/json">([\s\S]*?)<\/script>/);
  if (render) {
    const parsed = safeJson(decodeHtmlEntities(decodeURIComponent(render)));
    if (parsed) return parsed;
  }
  return null;
}
function firstUrl(list) {
  if (!list || !list.length) return "";
  const https = list.filter((item) => typeof item === "string" && item.startsWith("http"));
  return (https.find((item) => item.includes("play") && !item.includes("playwm")) || https[0] || "").replace(
    /^http:/,
    "https:"
  );
}
function toItem2(node) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k;
  const id = str(node.aweme_id);
  const video = node.video || {};
  const play5 = firstUrl((_a = video.play_addr) == null ? void 0 : _a.url_list);
  const cover = firstUrl((_b = video.origin_cover) == null ? void 0 : _b.url_list) || firstUrl((_c = video.cover) == null ? void 0 : _c.url_list);
  const width = num(video.width);
  const height = num(video.height);
  return {
    id,
    platform: "douyin",
    oid: id,
    title: truncate(str(node.desc).trim() || "\u6296\u97F3\u89C6\u9891", 120),
    desc: truncate(str(node.desc), 300),
    author: str((_d = node.author) == null ? void 0 : _d.nickname) || "\u6296\u97F3\u7528\u6237",
    authorId: str((_e = node.author) == null ? void 0 : _e.uid),
    avatar: firstUrl((_g = (_f = node.author) == null ? void 0 : _f.avatar_thumb) == null ? void 0 : _g.url_list),
    cover,
    duration: Math.round(num(video.duration) / 1e3),
    publishedAt: num(node.create_time) * 1e3,
    stats: {
      view: num((_h = node.statistics) == null ? void 0 : _h.play_count),
      like: num((_i = node.statistics) == null ? void 0 : _i.digg_count),
      comment: num((_j = node.statistics) == null ? void 0 : _j.comment_count),
      share: num((_k = node.statistics) == null ? void 0 : _k.share_count)
    },
    tags: (node.text_extra || []).map((tag) => str(tag.hashtag_name)).filter(Boolean).slice(0, 4),
    pageUrl: `https://www.douyin.com/video/${id}`,
    shape: width && height ? width / height < 0.8 ? "portrait" : "landscape" : "portrait",
    channel: "link",
    qualityHint: play5 ? void 0 : "\u672A\u89E3\u6790\u5230\u76F4\u94FE"
  };
}
function extractId(text) {
  const patterns = [/\/video\/(\d{6,})/, /modal_id=(\d{6,})/, /aweme_id=(\d{6,})/, /(\d{19})/];
  for (const pattern of patterns) {
    const match = pattern.exec(text);
    if (match == null ? void 0 : match[1]) return match[1];
  }
  return "";
}
async function resolveLink(url, cookie) {
  const jumped = await follow(url, { platform: "douyin", cookie });
  const finalUrl = jumped.url;
  const id = extractId(finalUrl) || extractId(url);
  if (!id) {
    throw new FlowError("DY_NO_ID", "\u6CA1\u80FD\u4ECE\u94FE\u63A5\u91CC\u8BC6\u522B\u51FA\u89C6\u9891 ID", "\u8BF7\u786E\u8BA4\u590D\u5236\u7684\u662F\u6296\u97F3 App \u7684\u300C\u5206\u4EAB \u2192 \u590D\u5236\u94FE\u63A5\u300D\u3002");
  }
  const pageUrl = `${SHARE_HOST}/share/video/${id}/`;
  const page = await request(pageUrl, { platform: "douyin", cookie, retry: 1 });
  if (page.status >= 400) {
    throw new FlowError("DY_SHARE", `\u5206\u4EAB\u9875\u8FD4\u56DE HTTP ${page.status}`, "\u94FE\u63A5\u53EF\u80FD\u5DF2\u5931\u6548\uFF0C\u6216\u8BE5\u89C6\u9891\u88AB\u8BBE\u4E3A\u79C1\u5BC6\u3002", page.status);
  }
  const data = unwrapRouterData(page.body);
  const node = findVideoNode(data);
  if (node) {
    const item = toItem2(node);
    if (!item.cover) {
      item.cover = pick(page.body, /<meta property="og:image" content="([^"]+)"/);
    }
    return item;
  }
  const play5 = pick(page.body, /"play_addr"\s*:\s*\{[^}]*"url_list"\s*:\s*\["([^"]+)"/) || pick(page.body, /<meta property="og:video" content="([^"]+)"/);
  if (!play5) {
    throw new FlowError(
      "DY_PARSE",
      "\u6296\u97F3\u5206\u4EAB\u9875\u7ED3\u6784\u53D8\u5316\uFF0C\u672A\u80FD\u89E3\u6790",
      "\u53EF\u4EE5\u6539\u7528\u300C\u7C98\u8D34\u5206\u4EAB\u6587\u6848\u300D\uFF0C\u6216\u5728\u6D4F\u89C8\u5668\u91CC\u6253\u5F00\u540E\u7528 AI \u7684 resolve_link \u5DE5\u5177\u518D\u8BD5\u3002"
    );
  }
  return {
    id,
    platform: "douyin",
    oid: id,
    title: decodeHtmlEntities(pick(page.body, /<meta property="og:title" content="([^"]+)"/) || "\u6296\u97F3\u89C6\u9891"),
    author: decodeHtmlEntities(pick(page.body, /"nickname"\s*:\s*"([^"]+)"/) || "\u6296\u97F3\u7528\u6237"),
    cover: pick(page.body, /<meta property="og:image" content="([^"]+)"/).replace(/^http:/, "https:"),
    duration: 0,
    stats: { view: 0, like: 0, comment: 0, share: 0 },
    pageUrl: `https://www.douyin.com/video/${id}`,
    shape: "portrait",
    channel: "link"
  };
}
async function listFeed2(channel, cursor, cookie) {
  var _a, _b;
  if (channel === "link") {
    return {
      platform: "douyin",
      channel,
      items: [],
      next: null,
      notes: ["\u6296\u97F3\u94FE\u63A5\u6A21\u5F0F\uFF1A\u5728\u6296\u97F3\u91CC\u70B9\u300C\u5206\u4EAB \u2192 \u590D\u5236\u94FE\u63A5\u300D\uFF0C\u56DE\u5230\u6D41\u5149\u7C98\u8D34\u5373\u53EF\u64AD\u653E\u3002"],
      fetchedAt: Date.now()
    };
  }
  if (channel === "hot") {
    try {
      const { data } = await requestJson(`${SHARE_HOST}/web/api/v2/hotsearch/billboard/aweme/?aid=6383&count=20`, {
        platform: "douyin",
        cookie
      });
      const list = data.aweme_list || ((_a = data.data) == null ? void 0 : _a.aweme_list) || ((_b = data.data) == null ? void 0 : _b.list) || [];
      if (list.length) {
        return {
          platform: "douyin",
          channel,
          items: list.map(toItem2).filter((item) => item.id),
          next: null,
          notes: ["\u70ED\u699C\u63A5\u53E3\u672A\u7B7E\u540D\uFF0C\u5185\u5BB9\u53EF\u80FD\u6EDE\u540E\uFF1B\u4E0B\u62C9\u53EF\u5237\u65B0\u3002"],
          fetchedAt: Date.now()
        };
      }
    } catch {
    }
    throw new FlowError(
      "DY_SIGNED",
      "\u6296\u97F3\u70ED\u699C\u9700\u8981\u7B7E\u540D\u53C2\u6570\uFF0C\u63D2\u4EF6\u65E0\u6CD5\u76F4\u8FDE",
      "\u6539\u300C\u94FE\u63A5\u300D\u9891\u9053\uFF0C\u6216\u5728\u6296\u97F3\u590D\u5236\u94FE\u63A5\u540E\u7C98\u8D34\u8FDB\u6765\uFF1B\u4E5F\u53EF\u4EE5\u626B\u7801\u767B\u5F55\u540E\u91CD\u8BD5\uFF08\u4ECD\u53D7\u7B7E\u540D\u9650\u5236\uFF09\u3002"
    );
  }
  throw new FlowError("DY_CHANNEL", `\u672A\u77E5\u9891\u9053 ${channel}`);
}
async function play2(item, cookie) {
  var _a, _b, _c, _d;
  if (!item.id) throw new FlowError("DY_NO_ID", "\u7F3A\u5C11\u89C6\u9891 ID");
  const detail = await resolveLink(`https://www.douyin.com/video/${item.id}`, cookie);
  const page = await request(`${SHARE_HOST}/share/video/${item.id}/`, { platform: "douyin", cookie });
  const data = unwrapRouterData(page.body);
  const node = findVideoNode(data);
  const url = firstUrl((_b = (_a = node == null ? void 0 : node.video) == null ? void 0 : _a.play_addr) == null ? void 0 : _b.url_list) || pick(page.body, /"play_addr"\s*:\s*\{[^}]*"url_list"\s*:\s*\["([^"]+)"/);
  if (!url) {
    throw new FlowError("DY_NO_PLAY", "\u6CA1\u6709\u53D6\u5230\u53EF\u64AD\u653E\u5730\u5740", "\u53EF\u80FD\u662F\u56FE\u6587\u4F5C\u54C1\u6216\u9700\u8981\u767B\u5F55\u3002");
  }
  return {
    url,
    quality: 480,
    label: "\u6296\u97F3\u6E90",
    expiresAt: Date.now() + 20 * 60 * 1e3,
    guest: !cookie,
    backups: (((_d = (_c = node == null ? void 0 : node.video) == null ? void 0 : _c.play_addr) == null ? void 0 : _d.url_list) || []).slice(1)
  };
}
async function comments2(item) {
  const note = [];
  return {
    items: note,
    next: null,
    total: 0,
    notes: ["\u6296\u97F3\u8BC4\u8BBA\u63A5\u53E3\u9700\u8981\u7B7E\u540D\uFF0C\u5F53\u524D\u4EC5\u652F\u6301\u5728 App \u5185\u67E5\u770B\uFF1BB \u7AD9\u89C6\u9891\u53EF\u5728\u6D41\u5149\u91CC\u76F4\u63A5\u770B\u8BC4\u8BBA\u3002"]
  };
}

// src/platforms/kuaishou.ts
init_http();
init_util();
function randomDid() {
  let out = "web_";
  for (let index = 0; index < 32; index += 1) {
    out += "0123456789abcdef"[Math.floor(Math.random() * 16)];
  }
  return out;
}
function withDid(cookie) {
  if (/\bdid=/.test(cookie)) return cookie;
  return `${cookie ? `${cookie}; ` : ""}did=${randomDid()}`;
}
function extractId2(text) {
  const patterns = [/\/photo\/([A-Za-z0-9_-]{6,})/, /photoId=([A-Za-z0-9_-]{6,})/, /\/short-video\/([A-Za-z0-9_-]{6,})/];
  for (const pattern of patterns) {
    const match = pattern.exec(text);
    if (match == null ? void 0 : match[1]) return match[1];
  }
  return "";
}
function findPhoto(input, depth = 0) {
  if (!input || depth > 9) return null;
  if (Array.isArray(input)) {
    for (const item of input) {
      const found = findPhoto(item, depth + 1);
      if (found) return found;
    }
    return null;
  }
  if (typeof input !== "object") return null;
  const record = input;
  if ((record.photoUrl || record.manifest) && (record.photoId || record.caption)) {
    return record;
  }
  for (const value of Object.values(record)) {
    const found = findPhoto(value, depth + 1);
    if (found) return found;
  }
  return null;
}
function parsePage(html, id) {
  const apollo = pick(html, /window\.__APOLLO_STATE__\s*=\s*(\{[\s\S]*?\});?\s*<\/script>/);
  if (apollo) {
    const node = findPhoto(safeJson(apollo));
    if (node) return node;
  }
  const initial = pick(html, /window\.__INITIAL_STATE__\s*=\s*(\{[\s\S]*?\});?\s*<\/script>/);
  if (initial) {
    const node = findPhoto(safeJson(initial));
    if (node) return node;
  }
  const photoUrl = pick(html, /"photoUrl"\s*:\s*"(https:[^"]+)"/) || pick(html, /<meta property="og:video" content="([^"]+)"/);
  if (!photoUrl) return null;
  return {
    photoId: id,
    caption: decodeHtmlEntities(pick(html, /"caption"\s*:\s*"([^"]*)"/) || pick(html, /<meta property="og:title" content="([^"]*)"/)),
    photoUrl: photoUrl.replace(/\\u002F/g, "/"),
    poster: pick(html, /"poster"\s*:\s*"(https:[^"]+)"/) || pick(html, /<meta property="og:image" content="([^"]+)"/),
    userName: decodeHtmlEntities(pick(html, /"userName"\s*:\s*"([^"]*)"/)),
    likeCount: num(pick(html, /"likeCount"\s*:\s*(\d+)/))
  };
}
function toItem3(photo, id) {
  const url = str(photo.photoUrl).replace(/\\u002F/g, "/").replace(/^http:/, "https:");
  return {
    id: str(photo.photoId) || id,
    platform: "kuaishou",
    oid: id,
    title: truncate(decodeHtmlEntities(str(photo.caption)) || "\u5FEB\u624B\u4F5C\u54C1", 120),
    desc: truncate(decodeHtmlEntities(str(photo.caption)), 300),
    author: str(photo.userName) || "\u5FEB\u624B\u7528\u6237",
    authorId: str(photo.userId),
    avatar: str(photo.headUrl).replace(/^http:/, "https:"),
    cover: str(photo.poster).replace(/^http:/, "https:"),
    duration: Math.round(num(photo.duration) / 1e3),
    publishedAt: num(photo.timestamp),
    stats: {
      view: num(photo.viewCount),
      like: num(photo.likeCount),
      comment: num(photo.commentCount),
      share: 0
    },
    pageUrl: url || `https://www.kuaishou.com/short-video/${id}`,
    shape: "portrait",
    channel: "link",
    qualityHint: url ? void 0 : "\u672A\u89E3\u6790\u5230\u76F4\u94FE"
  };
}
async function resolveLink2(url, cookie) {
  const jumped = await follow(url, { platform: "kuaishou", cookie: withDid(cookie) });
  const id = extractId2(jumped.url) || extractId2(url);
  if (!id) {
    throw new FlowError("KS_NO_ID", "\u6CA1\u80FD\u4ECE\u94FE\u63A5\u91CC\u8BC6\u522B\u51FA\u4F5C\u54C1 ID", "\u8BF7\u590D\u5236\u5FEB\u624B App \u7684\u300C\u5206\u4EAB \u2192 \u590D\u5236\u94FE\u63A5\u300D\u3002");
  }
  const pageUrl = `https://v.m.chenzhongtech.com/fw/photo/${id}`;
  const page = await request(pageUrl, { platform: "kuaishou", cookie: withDid(cookie) });
  const photo = parsePage(page.body, id);
  if (!photo) {
    throw new FlowError(
      "KS_PARSE",
      "\u5FEB\u624B\u4F5C\u54C1\u9875\u7ED3\u6784\u53D8\u5316\uFF0C\u672A\u80FD\u89E3\u6790",
      "\u53EF\u4EE5\u5728\u6D4F\u89C8\u5668\u6253\u5F00\u540E\u91CD\u8BD5\uFF1B\u5FEB\u624B\u63A5\u53E3\u5BF9\u672A\u767B\u5F55\u8BBF\u95EE\u9650\u5236\u8F83\u591A\u3002"
    );
  }
  return toItem3(photo, id);
}
async function listFeed3(channel) {
  if (channel === "link") {
    return {
      platform: "kuaishou",
      channel,
      items: [],
      next: null,
      notes: ["\u5FEB\u624B\u94FE\u63A5\u6A21\u5F0F\uFF1A\u590D\u5236\u4F5C\u54C1\u94FE\u63A5\u540E\u7C98\u8D34\u5230\u6D41\u5149\u5373\u53EF\u64AD\u653E\u3002"],
      fetchedAt: Date.now()
    };
  }
  throw new FlowError(
    "KS_SIGNED",
    "\u5FEB\u624B\u4FE1\u606F\u6D41\u9700\u8981 __NS_sig3 \u7B7E\u540D\uFF0C\u63D2\u4EF6\u65E0\u6CD5\u76F4\u8FDE",
    "\u5207\u5230\u300C\u94FE\u63A5\u300D\u9891\u9053\u7C98\u8D34\u4F5C\u54C1\u94FE\u63A5\uFF1B\u6216\u626B\u7801\u767B\u5F55\u540E\u4ECD\u8D70\u94FE\u63A5\u89E3\u6790\uFF08\u66F4\u7A33\u5B9A\uFF09\u3002"
  );
}
async function play3(item, cookie) {
  const id = item.oid || item.id;
  const pageUrl = `https://v.m.chenzhongtech.com/fw/photo/${id}`;
  const page = await request(pageUrl, { platform: "kuaishou", cookie: withDid(cookie) });
  const photo = parsePage(page.body, id);
  const url = str(photo == null ? void 0 : photo.photoUrl).replace(/\\u002F/g, "/");
  if (!url) throw new FlowError("KS_NO_PLAY", "\u6CA1\u6709\u53D6\u5230\u53EF\u64AD\u653E\u5730\u5740", "\u8BE5\u4F5C\u54C1\u53EF\u80FD\u9700\u8981\u767B\u5F55\u6216\u5DF2\u5220\u9664\u3002");
  return {
    url,
    quality: 540,
    label: "\u5FEB\u624B\u6E90",
    expiresAt: Date.now() + 20 * 60 * 1e3,
    guest: !cookie
  };
}
async function comments3() {
  return {
    items: [],
    next: null,
    total: 0,
    notes: ["\u5FEB\u624B\u8BC4\u8BBA\u63A5\u53E3\u9700\u8981\u7B7E\u540D\uFF0C\u6682\u4E0D\u652F\u6301\u5728\u63D2\u4EF6\u5185\u8BFB\u53D6\u3002"]
  };
}

// src/platforms/index.ts
var CHANNELS2 = {
  bilibili: [
    { id: "popular", name: "\u70ED\u95E8", hint: "\u5168\u7AD9\u7EFC\u5408\u70ED\u5EA6 \xB7 \u514D\u767B\u5F55", mode: "feed" },
    { id: "ranking", name: "\u6392\u884C\u699C", hint: "\u6BCF\u5C0F\u65F6\u66F4\u65B0 \xB7 \u514D\u767B\u5F55", mode: "feed" },
    { id: "weekly", name: "\u6BCF\u5468\u5FC5\u770B", hint: "\u9700\u8981\u767B\u5F55", mode: "feed" }
  ],
  douyin: [
    { id: "hot", name: "\u70ED\u699C", hint: "\u5C3D\u529B\u800C\u4E3A \xB7 \u53EF\u80FD\u88AB\u7B7E\u540D\u62E6\u622A", mode: "mixed" },
    { id: "link", name: "\u7C98\u8D34\u94FE\u63A5", hint: "\u590D\u5236\u5206\u4EAB\u94FE\u63A5\u5373\u53EF\u64AD\u653E", mode: "link" }
  ],
  kuaishou: [
    { id: "hot", name: "\u70ED\u699C", hint: "\u9700\u8981\u7B7E\u540D \xB7 \u591A\u6570\u60C5\u51B5\u4E0D\u53EF\u7528", mode: "mixed" },
    { id: "link", name: "\u7C98\u8D34\u94FE\u63A5", hint: "\u590D\u5236\u4F5C\u54C1\u94FE\u63A5\u5373\u53EF\u64AD\u653E", mode: "link" }
  ]
};
var PLATFORM_META = {
  bilibili: { name: "\u54D4\u54E9\u54D4\u54E9", short: "B \u7AD9", accent: "#FB7299", login: "\u626B\u7801" },
  douyin: { name: "\u6296\u97F3", short: "\u6296\u97F3", accent: "#25F4EE", login: "Cookie" },
  kuaishou: { name: "\u5FEB\u624B", short: "\u5FEB\u624B", accent: "#FF6A2B", login: "Cookie" }
};
function detectPlatform(url) {
  if (/bilibili\.com|b23\.tv/i.test(url)) return "bilibili";
  if (/douyin\.com|iesdouyin\.com/i.test(url)) return "douyin";
  if (/kuaishou\.com|chenzhongtech\.com|gifshow\.com/i.test(url)) return "kuaishou";
  return null;
}
async function listFeed4(platform, channel, cursor, cookie) {
  if (platform === "bilibili") return listFeed(channel, cursor, cookie);
  if (platform === "douyin") return listFeed2(channel, cursor, cookie);
  return listFeed3(channel);
}
async function play4(item, cookie, quality) {
  if (item.platform === "bilibili") return play(item, cookie, quality);
  if (item.platform === "douyin") return play2(item, cookie);
  return play3(item, cookie);
}
async function comments4(item, cursor, sort, pageSize, cookie) {
  if (item.platform === "bilibili") return comments(item, cursor, sort, pageSize, cookie);
  if (item.platform === "douyin") return comments2(item);
  return comments3();
}
async function authStatus(platform, cookie) {
  if (platform === "bilibili") return nav(cookie);
  const keys = cookie ? cookie.split(";").filter((part) => part.includes("=")).length : 0;
  return {
    platform,
    loggedIn: Boolean(cookie),
    cookieKeys: keys,
    name: cookie ? "\u5DF2\u914D\u7F6E Cookie" : void 0,
    expiresHint: cookie ? "Cookie \u6709\u6548\u6027\u7531\u5E73\u53F0\u4FA7\u51B3\u5B9A" : void 0
  };
}
async function resolveLink3(url, cookie) {
  const platform = detectPlatform(url);
  if (platform === "bilibili") {
    const match = /(BV[0-9A-Za-z]{10})/.exec(url);
    const av = /\/av(\d+)/i.exec(url);
    if (!match && !av) {
      throw new FlowError("BILI_LINK", "\u8FD9\u4E2A B \u7AD9\u94FE\u63A5\u91CC\u6CA1\u6709\u8BC6\u522B\u5230\u89C6\u9891\u53F7", "\u652F\u6301 BV \u53F7\u6216 av \u53F7\u94FE\u63A5\u3002");
    }
    if (match) return detailByBvid(match[1], cookie);
    return detailByAid(av[1], cookie);
  }
  if (platform === "douyin") return resolveLink(url, cookie);
  if (platform === "kuaishou") return resolveLink2(url, cookie);
  throw new FlowError("LINK_UNKNOWN", "\u4E0D\u8BA4\u8BC6\u8FD9\u4E2A\u94FE\u63A5", "\u76EE\u524D\u652F\u6301 B \u7AD9\u3001\u6296\u97F3\u3001\u5FEB\u624B\u7684\u5206\u4EAB\u94FE\u63A5\u3002");
}

// src/handlers/auth.ts
init_bilibili();
var PLATFORMS = ["bilibili", "douyin", "kuaishou"];
var cache = /* @__PURE__ */ new Map();
var TTL = 45e3;
async function statusOf(platform, force = false) {
  const hit = cache.get(platform);
  if (!force && hit && Date.now() - hit.at < TTL) return hit.status;
  const cookie = await getCookie(platform);
  const status = await authStatus(platform, cookie);
  cache.set(platform, { at: Date.now(), status });
  return status;
}
function normalizeCookie(raw) {
  let text = raw.trim();
  if (!text) return "";
  text = text.replace(/^cookie\s*:\s*/i, "");
  if (text.startsWith("{")) {
    try {
      const parsed = JSON.parse(text);
      return Object.entries(parsed).map(([key, value]) => `${key}=${value}`).join("; ");
    } catch {
      return text;
    }
  }
  return text.replace(/\s*\n\s*/g, "; ").replace(/;+/g, ";");
}
var authHandlers = {
  "auth.status": async (args) => {
    const platform = str(args.platform);
    if (platform && PLATFORMS.includes(platform)) {
      return { status: await statusOf(platform, args.force === true) };
    }
    const statuses = {};
    for (const item of PLATFORMS) statuses[item] = await statusOf(item);
    return { statuses };
  },
  "auth.probe": async (args) => {
    const platform = str(args.platform, "bilibili");
    const cookie = str(args.cookie) || await getCookie(platform);
    if (!cookie) throw new FlowError("NO_COOKIE", "\u8FD8\u6CA1\u6709\u586B Cookie");
    if (platform === "bilibili") {
      const result = await probe(cookie);
      return { ok: result.ok, message: result.message };
    }
    return { ok: true, message: "\u5DF2\u8BB0\u5F55 Cookie\uFF08\u8BE5\u5E73\u53F0\u6CA1\u6709\u514D\u8D39\u7684\u8D44\u6599\u63A5\u53E3\uFF0C\u5B9E\u9645\u4EE5\u64AD\u653E\u662F\u5426\u6210\u529F\u4E3A\u51C6\uFF09" };
  },
  "auth.cookie.set": async (args) => {
    const platform = str(args.platform);
    if (!PLATFORMS.includes(platform)) throw new FlowError("PARAM", "\u672A\u77E5\u5E73\u53F0");
    const cookie = normalizeCookie(str(args.cookie));
    if (!cookie) throw new FlowError("PARAM", "Cookie \u4E3A\u7A7A");
    if (cookie.length > 6e4) throw new FlowError("PARAM", "Cookie \u8FC7\u957F");
    if (platform === "bilibili") {
      const probe2 = await probe(cookie);
      if (!probe2.ok) {
        throw new FlowError("COOKIE_INVALID", probe2.message, "\u8BF7\u786E\u8BA4\u590D\u5236\u7684\u662F\u6D4F\u89C8\u5668\u91CC\u5DF2\u767B\u5F55\u72B6\u6001\u4E0B\u7684\u5B8C\u6574 Cookie\u3002");
      }
    }
    await setCookie(platform, cookie);
    cache.delete(platform);
    const status = await statusOf(platform, true);
    return { status, message: platform === "bilibili" ? `\u5DF2\u767B\u5F55\uFF1A${status.name || "B \u7AD9\u7528\u6237"}` : "Cookie \u5DF2\u4FDD\u5B58" };
  },
  "auth.cookie.clipboard": async (args) => {
    const platform = str(args.platform);
    const clip = await (0, import_plugin_sdk4.hostCall)("host.clipboard.read", {});
    const text = normalizeCookie(str(clip == null ? void 0 : clip.text));
    if (!text || !text.includes("=")) {
      throw new FlowError("CLIP_EMPTY", "\u526A\u8D34\u677F\u91CC\u6CA1\u6709\u53EF\u7528\u7684 Cookie", "\u5148\u5728\u6D4F\u89C8\u5668\u91CC\u590D\u5236 Cookie \u518D\u56DE\u6765\u3002");
    }
    return authHandlers["auth.cookie.set"]({ platform, cookie: text });
  },
  "auth.logout": async (args) => {
    const platform = str(args.platform);
    await clearCookie(platform);
    cache.delete(platform);
    return { ok: true, status: await statusOf(platform, true) };
  },
  "auth.qr.start": async () => {
    const session = await qrStart();
    return { ...session, expiresIn: 180 };
  },
  "auth.qr.poll": async (args) => {
    const key = str(args.key);
    if (!key) throw new FlowError("PARAM", "\u7F3A\u5C11\u4E8C\u7EF4\u7801 key");
    const result = await qrPoll(key);
    if (result.state === "confirmed" && result.cookie) {
      await setCookie("bilibili", result.cookie);
      cache.delete("bilibili");
      const status = await statusOf("bilibili", true);
      return { ...result, status, message: `\u767B\u5F55\u6210\u529F\uFF0C\u6B22\u8FCE ${truncate(status.name || "\u56DE\u6765", 20)}` };
    }
    return result;
  },
  "auth.openLoginPage": async (args) => {
    const platform = str(args.platform, "bilibili");
    const urls = {
      bilibili: "https://passport.bilibili.com/login",
      douyin: "https://www.douyin.com/",
      kuaishou: "https://www.kuaishou.com/"
    };
    await (0, import_plugin_sdk4.hostCall)("host.ui.openUrl", { url: urls[platform] || urls.bilibili });
    return { ok: true, url: urls[platform] || urls.bilibili };
  }
};

// src/handlers/feed.ts
var import_plugin_sdk5 = __toESM(require_dist());
init_http();
init_store();
init_util();
init_bilibili();
async function requireCookie(platform, action) {
  const cookie = await getCookie(platform);
  if (!cookie) {
    throw new FlowError(
      "NEED_LOGIN",
      `${PLATFORM_META[platform].short}${action}\u9700\u8981\u5148\u767B\u5F55`,
      platform === "bilibili" ? "\u53F3\u4E0A\u89D2\u5934\u50CF \u2192 \u626B\u7801\u767B\u5F55\uFF0C10 \u79D2\u641E\u5B9A\u3002" : "\u53F3\u4E0A\u89D2\u5934\u50CF \u2192 \u7C98\u8D34 Cookie\u3002"
    );
  }
  return cookie;
}
function shuffle(list) {
  const out = list.slice();
  for (let index = out.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [out[index], out[target]] = [out[target], out[index]];
  }
  return out;
}
function itemOf(args) {
  const item = args.item;
  if (!item || !item.id || !item.platform) {
    throw new FlowError("PARAM", "\u7F3A\u5C11\u89C6\u9891\u4FE1\u606F");
  }
  return item;
}
var feedHandlers = {
  "feed.channels": () => ({ channels: CHANNELS2, platforms: PLATFORM_META }),
  "feed.list": async (args) => {
    const platform = str(args.platform, "bilibili");
    const channel = str(args.channel, CHANNELS2[platform][0].id);
    const cursor = args.cursor ? str(args.cursor) : null;
    const cookie = await getCookie(platform);
    const page = await listFeed4(platform, channel, cursor, cookie);
    const guest = !cookie;
    const items = guest ? shuffle(page.items) : page.items;
    const notes = page.notes.slice();
    if (guest) {
      notes.unshift("\u6E38\u5BA2\u6A21\u5F0F\uFF1A\u968F\u673A\u987A\u5E8F + \u4F4E\u753B\u8D28\u3002\u767B\u5F55\u540E\u89E3\u9501\u9AD8\u6E05\u4E0E\u70B9\u8D5E\u6536\u85CF\u3002");
    }
    const state2 = await loadState();
    if (!cursor) state2.stats[platform].opened += 1;
    return {
      ...page,
      items: items.map((item) => ({ ...item, qualityHint: guest ? "\u6E38\u5BA2\u4F4E\u6E05" : void 0 })),
      notes,
      guest
    };
  },
  "feed.resolve": async (args) => {
    const url = str(args.url).trim();
    if (!url) throw new FlowError("PARAM", "\u8BF7\u5148\u7C98\u8D34\u94FE\u63A5");
    const detected = detectPlatform(url);
    const cookie = detected ? await getCookie(detected) : "";
    const item = await resolveLink3(url, cookie);
    await bumpStat(item.platform, "opened");
    return { item };
  },
  "feed.play": async (args) => {
    const item = itemOf(args);
    const quality = str(args.quality, "auto");
    const cookie = await getCookie(item.platform);
    const info = await play4(item, cookie, quality);
    const state2 = await loadState();
    state2.stats[item.platform].watched += 1;
    return { play: info, guest: !cookie };
  },
  "feed.search": async (args) => {
    const keyword = str(args.keyword).trim();
    if (!keyword) throw new FlowError("PARAM", "\u8BF7\u8F93\u5165\u8981\u641C\u7D22\u7684\u5173\u952E\u8BCD");
    const cookie = await getCookie("bilibili");
    const page = Math.max(1, num(args.page, 1));
    const result = await search(keyword, page, cookie);
    return { ...result, keyword };
  },
  "feed.danmaku": async (args) => {
    const item = itemOf(args);
    if (item.platform !== "bilibili") {
      return { items: [], note: "\u5F53\u524D\u53EA\u6709 B \u7AD9\u89C6\u9891\u6709\u5F39\u5E55\u63A5\u53E3" };
    }
    return danmaku(item);
  },
  "feed.comments": async (args) => {
    const item = itemOf(args);
    const cookie = await getCookie(item.platform);
    const cursor = args.cursor ? str(args.cursor) : null;
    const sort = str(args.sort, "hot") === "new" ? "new" : "hot";
    const pageSize = Math.min(40, Math.max(10, num(args.pageSize, 20)));
    const page = await comments4(item, cursor, sort, pageSize, cookie);
    return page;
  },
  "feed.action": async (args) => {
    const item = itemOf(args);
    const action = str(args.action);
    const cookie = await requireCookie(item.platform, "\u4E92\u52A8");
    if (item.platform !== "bilibili") {
      throw new FlowError("UNSUPPORTED", `${PLATFORM_META[item.platform].short}\u6682\u4E0D\u652F\u6301\u63D2\u4EF6\u5185\u4E92\u52A8`, "\u53EF\u4EE5\u5728\u300C\u66F4\u591A\u300D\u91CC\u6253\u5F00\u539F\u9875\u9762\u3002");
    }
    if (action === "like") {
      await like(item, args.value !== false, cookie);
      await bumpStat("bilibili", "likes");
      return { ok: true, message: args.value === false ? "\u5DF2\u53D6\u6D88\u70B9\u8D5E" : "\u5DF2\u70B9\u8D5E" };
    }
    if (action === "coin") {
      await coin(item, cookie);
      return { ok: true, message: "\u6295\u5E01\u6210\u529F" };
    }
    if (action === "fav") {
      await fav(item, cookie);
      await bumpStat("bilibili", "favs");
      return { ok: true, message: "\u5DF2\u6536\u85CF\u5230\u9ED8\u8BA4\u6536\u85CF\u5939" };
    }
    throw new FlowError("UNSUPPORTED", `\u672A\u77E5\u64CD\u4F5C ${action}`);
  },
  "feed.comment.add": async (args) => {
    const item = itemOf(args);
    const text = str(args.text).trim();
    if (!text) throw new FlowError("PARAM", "\u8BC4\u8BBA\u4E0D\u80FD\u4E3A\u7A7A");
    if (text.length > 900) throw new FlowError("PARAM", "\u8BC4\u8BBA\u592A\u957F\u4E86");
    const cookie = await requireCookie(item.platform, "\u53D1\u8BC4\u8BBA");
    if (item.platform !== "bilibili") {
      throw new FlowError("UNSUPPORTED", "\u5F53\u524D\u53EA\u652F\u6301\u5728 B \u7AD9\u89C6\u9891\u4E0B\u53D1\u8BC4\u8BBA");
    }
    await sendComment(item, text, cookie);
    await bumpStat("bilibili", "comments");
    return { ok: true, message: "\u8BC4\u8BBA\u5DF2\u53D1\u9001" };
  },
  "feed.share": async (args) => {
    const item = itemOf(args);
    const text = `${item.title}
${item.author}
${item.pageUrl}`;
    await (0, import_plugin_sdk5.hostCall)("host.share.text", { text, title: item.title }).catch(() => void 0);
    await (0, import_plugin_sdk5.hostCall)("host.clipboard.write", { text }).catch(() => void 0);
    return { ok: true, text };
  },
  "feed.progress": async (args) => {
    const item = itemOf(args);
    const position = num(args.position);
    const state2 = await loadState();
    const existed = state2.resume && state2.resume.item.id === item.id && state2.resume.platform === item.platform;
    const resume = {
      platform: item.platform,
      channel: str(args.channel, "popular"),
      item,
      index: Math.max(0, num(args.index)),
      position: Math.max(0, position),
      at: Date.now()
    };
    await patchState({ resume });
    if (position > 3) {
      await pushHistory({
        id: item.id,
        platform: item.platform,
        title: item.title,
        cover: item.cover,
        author: item.author,
        at: Date.now(),
        position,
        duration: item.duration
      });
    }
    return { ok: true, existed: Boolean(existed) };
  },
  "feed.note.add": async (args) => {
    const text = str(args.text).trim();
    if (!text) throw new FlowError("PARAM", "\u7B14\u8BB0\u5185\u5BB9\u4E3A\u7A7A");
    const state2 = peekState();
    const resume = state2.resume;
    if (!resume) throw new FlowError("NO_VIDEO", "\u5F53\u524D\u6CA1\u6709\u6B63\u5728\u64AD\u653E\u7684\u89C6\u9891");
    await addNote({
      id: shortId("note"),
      platform: resume.platform,
      videoId: resume.item.id,
      title: truncate(resume.item.title, 80),
      text: truncate(text, 500),
      at: Date.now(),
      position: resume.position
    });
    return { ok: true };
  }
};

// src/handlers/overlay.ts
var import_plugin_sdk6 = __toESM(require_dist());
init_http();

// src/lib/overlay.ts
init_store();
var queue = null;
var playCache = /* @__PURE__ */ new Map();
function syncQueue(input) {
  queue = {
    platform: input.platform,
    channel: input.channel,
    items: Array.isArray(input.items) ? input.items.slice(0, 60) : [],
    index: Math.max(0, Math.min(input.index || 0, (input.items || []).length - 1))
  };
}
function peekQueue() {
  return queue;
}
async function playOfItem(item) {
  const key = `${item.platform}:${item.id}`;
  const hit = playCache.get(key);
  if (hit && Date.now() - hit.at < 20 * 60 * 1e3) return hit.info;
  const cookie = await getCookie(item.platform);
  const info = await play4(item, cookie, "auto");
  playCache.set(key, { at: Date.now(), info });
  return info;
}
async function snapshot() {
  if (!queue || !queue.items.length) {
    return { item: null, play: null, index: 0, total: 0, error: "\u4E3B\u9875\u9762\u8FD8\u6CA1\u6709\u64AD\u653E\u961F\u5217" };
  }
  const item = queue.items[queue.index];
  try {
    const play5 = await playOfItem(item);
    return { item, play: play5, index: queue.index, total: queue.items.length };
  } catch (error) {
    return {
      item,
      play: null,
      index: queue.index,
      total: queue.items.length,
      error: error instanceof Error ? error.message : "\u53D6\u64AD\u653E\u5730\u5740\u5931\u8D25"
    };
  }
}
async function step(delta) {
  if (!queue || !queue.items.length) return snapshot();
  const next = queue.index + delta;
  queue.index = (next + queue.items.length) % queue.items.length;
  const item = queue.items[queue.index];
  await patchState({
    resume: {
      platform: item.platform,
      channel: queue.channel,
      item,
      index: queue.index,
      position: 0,
      at: Date.now()
    }
  });
  return snapshot();
}
async function jumpToIndex(index) {
  if (!queue || !queue.items.length) return snapshot();
  queue.index = Math.max(0, Math.min(index, queue.items.length - 1));
  return snapshot();
}
function dropPlayCache() {
  playCache.clear();
}

// src/handlers/overlay.ts
init_util();
var overlayHandlers = {
  /** 主页面同步播放队列，供浮层换片。 */
  "feed.queue.sync": (args) => {
    const items = Array.isArray(args.items) ? args.items : [];
    syncQueue({
      platform: str(args.platform, "bilibili"),
      channel: str(args.channel, "popular"),
      items,
      index: num(args.index)
    });
    return { ok: true, total: items.length };
  },
  "overlay.state": () => snapshot(),
  "overlay.open": async (args) => {
    try {
      const info = await (0, import_plugin_sdk6.hostCall)("host.overlay.create", {
        surface: "mini",
        width: num(args.width, 216),
        height: num(args.height, 168),
        visibilityPolicy: "always"
      });
      return { ok: true, overlay: info };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      throw new FlowError(
        "OVERLAY_FAILED",
        "\u60AC\u6D6E\u7A97\u6CA1\u6709\u6253\u5F00",
        /PERMISSION|AUTHOR/i.test(message) ? "\u9700\u8981\u6388\u4E88\u300C\u663E\u793A\u5728\u5176\u4ED6\u5E94\u7528\u4E0A\u5C42\u300D\u6743\u9650\uFF0C\u5E76\u5141\u8BB8\u63D2\u4EF6\u4F7F\u7528\u6D6E\u5C42\u3002" : message
      );
    }
  },
  "overlay.close": async (args) => {
    const overlayId = str(args.overlayId);
    if (!overlayId) throw new FlowError("PARAM", "\u7F3A\u5C11 overlayId");
    await (0, import_plugin_sdk6.hostCall)("host.overlay.close", { overlayId });
    return { ok: true };
  },
  /**
   * 浮层 → 进程。
   *
   * 浮层页没有 plugin.invoke，所有请求都通过 overlay.postMessage 发到这里。
   * 处理完必须用 host.overlay.postMessage 把状态推回浮层，
   * 否则浮层拿不到任何数据，会一直停在「取流中」。
   */
  "overlay.message": async (args) => {
    const payload = args.payload || {};
    const overlayId = str(args.overlayId);
    const type = str(payload.type, "state.request");
    const action = str(payload.action, "refresh");
    let result = await snapshot();
    if (type === "state.request") {
    } else if (type === "action") {
      if (action === "next") result = await step(1);
      else if (action === "prev") result = await step(-1);
      else if (action === "refresh") {
        dropPlayCache();
        result = await snapshot();
      } else if (action === "jump") {
        result = await jumpToIndex(num(payload.index));
      } else if (action === "close") {
        if (overlayId) await (0, import_plugin_sdk6.hostCall)("host.overlay.close", { overlayId }).catch(() => void 0);
        return { ok: true, closed: true };
      }
    }
    const state2 = {
      item: result.item,
      play: result.play,
      index: result.index,
      total: result.total,
      error: result.error || null
    };
    await (0, import_plugin_sdk6.hostCall)("host.overlay.postMessage", {
      surface: "mini",
      payload: { type: "state", state: state2 }
    }).catch(() => void 0);
    if (result.item) (0, import_plugin_sdk6.emit)("overlay:item", state2);
    return { ok: true, ...result };
  },
  /** 浮层按钮直接取结果（不依赖事件总线）。 */
  "overlay.result": async (args) => {
    const action = str(args.action, "refresh");
    let result = await snapshot();
    if (action === "next") result = await step(1);
    else if (action === "prev") result = await step(-1);
    else if (action === "refresh") {
      dropPlayCache();
      result = await snapshot();
    }
    return result;
  },
  "overlay.queue": () => {
    const queue2 = peekQueue();
    return queue2 ? { total: queue2.items.length, index: queue2.index, platform: queue2.platform } : { total: 0 };
  }
};

// src/handlers/state.ts
init_http();
init_defaults();
init_store();
init_util();
var stateHandlers = {
  "state.load": async () => {
    const state2 = await loadState(true);
    const statuses = {
      bilibili: await statusOf("bilibili").catch(() => null),
      douyin: await statusOf("douyin").catch(() => null),
      kuaishou: await statusOf("kuaishou").catch(() => null)
    };
    return { state: state2, statuses, defaults: DEFAULT_SETTINGS };
  },
  "state.patch": async (args) => {
    const settings = args.settings || void 0;
    const state2 = await patchState({ settings });
    return { ok: true, state: state2 };
  },
  "state.resume": async (args) => {
    const resume = args.resume;
    await patchState({ resume });
    return { ok: true };
  },
  "state.history.clear": async () => {
    await patchState({ history: [], resume: null });
    await flushState();
    return { ok: true };
  },
  "state.stats.reset": async () => {
    const empty = {
      watched: 0,
      seconds: 0,
      likes: 0,
      favs: 0,
      comments: 0,
      opened: 0
    };
    await patchState({
      stats: { bilibili: { ...empty }, douyin: { ...empty }, kuaishou: { ...empty } }
    });
    await flushState();
    return { ok: true };
  },
  "state.tick": async (args) => {
    const state2 = await loadState();
    const platform = str(args.platform, "bilibili");
    const seconds = Math.max(0, num(args.seconds));
    if (platform in state2.stats) {
      state2.stats[platform].seconds += seconds;
    }
    return { ok: true };
  },
  "diag.list": () => ({ entries: listDiag() }),
  "diag.clear": () => {
    clearDiag();
    return { ok: true };
  },
  "app.info": () => ({ now: Date.now() })
};

// src/handlers/tools.ts
var import_plugin_sdk7 = __toESM(require_dist());
init_http();
init_store();
init_util();
function sanitize(name) {
  return name.replace(/[/\\:*?"<>|\n\r\t]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60) || "video";
}
function shellQuote(value) {
  return `'${value.replace(/'/g, `'\\''`)}'`;
}
async function runBash(command, timeout = 120) {
  const result = await (0, import_plugin_sdk7.hostCall)("host.bash", { command, timeout });
  return { output: str(result.output), exitCode: result.exitCode };
}
async function resolveTarget(args) {
  const url = str(args.url).trim();
  if (url) {
    const platform2 = detectPlatform(url);
    const cookie2 = platform2 ? await getCookie(platform2) : "";
    return resolveLink3(url, cookie2);
  }
  const platform = str(args.platform);
  const id = str(args.id).trim();
  if (!platform || !id) {
    throw new FlowError("PARAM", "\u9700\u8981\u63D0\u4F9B url\uFF0C\u6216\u8005 platform + id");
  }
  if (platform === "bilibili") {
    const { detailByBvid: detailByBvid2, detailByAid: detailByAid2 } = await Promise.resolve().then(() => (init_bilibili(), bilibili_exports));
    const cookie2 = await getCookie("bilibili");
    if (/^BV/i.test(id)) return detailByBvid2(id, cookie2);
    if (/^av\d+$/i.test(id)) return detailByAid2(id.replace(/^av/i, ""), cookie2);
    return detailByBvid2(id, cookie2);
  }
  const cookie = await getCookie(platform);
  return resolveLink3(
    platform === "douyin" ? `https://www.douyin.com/video/${id}` : `https://www.kuaishou.com/short-video/${id}`,
    cookie
  );
}
var toolHandlers = {
  "tools.resolveLink": async (args) => {
    const item = await resolveTarget(args);
    const cookie = await getCookie(item.platform);
    let playUrl = "";
    let quality = "";
    try {
      const play5 = await play4(item, cookie, "high");
      playUrl = play5.url;
      quality = play5.label;
    } catch {
      playUrl = "";
    }
    return {
      id: item.id,
      platform: item.platform,
      title: item.title,
      author: item.author,
      duration: clock(item.duration),
      cover: item.cover,
      pageUrl: item.pageUrl,
      playUrl,
      quality,
      stats: item.stats,
      hint: playUrl ? "playUrl \u662F\u5E26\u65F6\u6548\u7684\u76F4\u94FE\uFF0C\u53EF\u76F4\u63A5\u4EA4\u7ED9\u64AD\u653E\u5668\uFF0C\u4F46\u4E0D\u8981\u957F\u671F\u7F13\u5B58\u3002" : "\u8FD9\u4E2A\u4F5C\u54C1\u6CA1\u6709\u53D6\u5230\u76F4\u94FE\uFF0C\u53EF\u80FD\u9700\u8981\u767B\u5F55\u6216\u5DF2\u88AB\u9650\u5236\u3002"
    };
  },
  "tools.saveVideo": async (args) => {
    var _a;
    const item = await resolveTarget(args);
    const cookie = await getCookie(item.platform);
    const play5 = await play4(item, cookie, "high");
    const fileName = `${sanitize(item.title)}.mp4`;
    const target = `Downloads/shortflow/${fileName.replace(/'/g, "")}`;
    const command = `mkdir -p Downloads/shortflow && (curl -sSL --max-time 600 -o ${shellQuote(target)} ${shellQuote(play5.url)} || wget -q -T 600 -O ${shellQuote(target)} ${shellQuote(play5.url)}) && ls -l ${shellQuote(target)}`;
    const result = await runBash(command, 300);
    if (result.exitCode !== 0) {
      throw new FlowError(
        "DOWNLOAD_FAILED",
        "\u4E0B\u8F7D\u5931\u8D25",
        truncate(result.output || "\u5BB9\u5668\u91CC\u53EF\u80FD\u7F3A\u5C11 curl / wget\uFF0C\u53EF\u5728\u7EC8\u7AEF\u91CC\u624B\u52A8\u4E0B\u8F7D\u3002", 300)
      );
    }
    await bumpStat(item.platform, "watched");
    const sizeText = ((_a = /(\d[\d,]*)\s+\d{1,2}:\d{2}/.exec(result.output)) == null ? void 0 : _a[1]) || "";
    return {
      ok: true,
      path: target,
      bytes: num(sizeText.replace(/,/g, "")),
      title: item.title,
      author: item.author,
      quality: play5.label,
      note: result.output.trim().split("\n").slice(-1)[0]
    };
  },
  "tools.watchStats": () => {
    const state2 = peekState();
    const platformLine = Object.keys(state2.stats).map((platform) => {
      const item = state2.stats[platform];
      return `${platform}: \u770B\u8FC7 ${item.watched} \u4E2A / \u7D2F\u8BA1 ${Math.round(item.seconds / 60)} \u5206\u949F / \u8D5E ${item.likes} / \u85CF ${item.favs}`;
    }).join("\n");
    const recent = state2.history.slice(0, 10).map((item, index) => `${index + 1}. [${item.platform}] ${item.title} \u2014 ${item.author}\uFF08\u770B\u5230 ${clock(item.position)}\uFF09`).join("\n");
    return {
      summary: `${platformLine}

\u6700\u8FD1\u89C2\u770B\uFF1A
${recent || "\uFF08\u6682\u65E0\u8BB0\u5F55\uFF09"}`,
      resume: state2.resume ? {
        platform: state2.resume.platform,
        title: state2.resume.item.title,
        author: state2.resume.item.author,
        position: clock(state2.resume.position)
      } : null,
      history: state2.history.slice(0, 20).map((item) => ({
        id: item.id,
        platform: item.platform,
        title: item.title,
        author: item.author,
        at: item.at,
        position: clock(item.position)
      })),
      notes: state2.notes.slice(0, 20)
    };
  },
  "tools.noteAdd": (args) => {
    const text = str(args.text).trim();
    if (!text) throw new FlowError("PARAM", "\u7B14\u8BB0\u5185\u5BB9\u4E3A\u7A7A");
    const state2 = peekState();
    if (!state2.resume) {
      throw new FlowError("NO_VIDEO", "\u6D41\u5149\u91CC\u8FD8\u6CA1\u6709\u6B63\u5728\u64AD\u653E\u7684\u89C6\u9891", "\u5148\u6253\u5F00\u6D41\u5149\u64AD\u4E00\u4E2A\u89C6\u9891\uFF0C\u518D\u8BB0\u7B14\u8BB0\u3002");
    }
    const note = {
      id: shortId("note"),
      platform: state2.resume.platform,
      videoId: state2.resume.item.id,
      title: truncate(state2.resume.item.title, 80),
      text: truncate(text, 500),
      at: Date.now(),
      position: state2.resume.position
    };
    void addNote(note);
    return { ok: true, note, video: state2.resume.item.title };
  }
};

// src/handlers/index.ts
var handlers = {
  ...feedHandlers,
  ...authHandlers,
  ...stateHandlers,
  ...overlayHandlers,
  ...toolHandlers
};

// src/index.ts
(0, import_plugin_sdk8.definePlugin)({ handlers });
