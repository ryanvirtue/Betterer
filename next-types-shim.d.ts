// Shim for next/types.js which is missing from Next 16's type declarations
declare module "next/types.js" {
  export type ResolvingMetadata = Promise<any>;
  export type ResolvingViewport = Promise<any>;
}
