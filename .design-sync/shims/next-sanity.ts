// design-sync shim for next-sanity: the blocks only need PortableText at runtime;
// the real package pulls in Next.js server modules.
export {PortableText} from '@portabletext/react'
export type {PortableTextBlock, PortableTextComponents} from '@portabletext/react'
export const defineQuery = <T extends string>(q: T) => q
export const createDataAttribute = () => Object.assign(() => '', {toString: () => '', scope: () => ''})
export const stegaClean = <T,>(v: T) => v
