import * as msgReaderModule from '../lib/index.js';

const cjs =
  msgReaderModule.default && typeof msgReaderModule.default !== 'function'
    ? msgReaderModule.default
    : msgReaderModule;

export const RecurFrequency = cjs.RecurFrequency;
export const PatternType = cjs.PatternType;
export const CalendarType = cjs.CalendarType;
export const EndType = cjs.EndType;
export const OverrideFlags = cjs.OverrideFlags;

export default cjs.default;
