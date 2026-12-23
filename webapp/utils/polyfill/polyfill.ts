import { Buffer } from 'buffer/'

// the browser has no Buffer: use the buffer package one
global.Buffer ??= Buffer as unknown as BufferConstructor
