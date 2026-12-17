import { TextEncoder, TextDecoder } from 'util'
import { ReadableStream } from 'stream/web'
import { MessagePort } from 'worker_threads'

// Assigns global variables needed for the miniflare
Object.assign(globalThis, {
  TextEncoder,
  TextDecoder,
  ReadableStream,
  MessagePort,
})
