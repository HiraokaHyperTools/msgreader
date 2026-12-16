import type * as msgReaderModule from '../lib/index.js';

export * from '../lib/index.js';

type MsgReaderConstructor = typeof msgReaderModule.default extends { default: infer D }
  ? D
  : typeof msgReaderModule.default;

type MsgReader = InstanceType<MsgReaderConstructor>;
declare const MsgReader: MsgReaderConstructor;

export default MsgReader;
