import assert from 'assert';
import fs from 'fs';
import { createRequire } from 'module';
import MsgReader, {
  RecurFrequency,
  PatternType,
  CalendarType,
  EndType,
  OverrideFlags,
} from '@kenjiuno/msgreader';

const require = createRequire(import.meta.url);

describe('ESM and CJS package exports', function () {
  it('exports MsgReader directly as default in ESM', function () {
    assert.strictEqual(typeof MsgReader, 'function');
    const msgFileBuffer = fs.readFileSync('test/test1.msg');
    const testMsg = new MsgReader(msgFileBuffer);
    const testMsgInfo = testMsg.getFileData();
    assert.strictEqual(testMsgInfo.subject, 'title');
  });

  it('exports named enums in ESM matching CJS exports', function () {
    const cjs = require('@kenjiuno/msgreader');
    assert.strictEqual(RecurFrequency, cjs.RecurFrequency);
    assert.strictEqual(PatternType, cjs.PatternType);
    assert.strictEqual(CalendarType, cjs.CalendarType);
    assert.strictEqual(EndType, cjs.EndType);
    assert.strictEqual(OverrideFlags, cjs.OverrideFlags);
    assert.strictEqual(RecurFrequency.Daily, 0x200A);
  });

  it('avoids double-default and dual-package hazard across ESM and CJS', async function () {
    const dynamicMod = await import('@kenjiuno/msgreader');
    const cjs = require('@kenjiuno/msgreader');
    assert.strictEqual(dynamicMod.default, MsgReader);
    assert.strictEqual(cjs.default, MsgReader);
    const msgFileBuffer = fs.readFileSync('test/test1.msg');
    assert.ok(new cjs.default(msgFileBuffer) instanceof MsgReader);
  });

  it('preserves CJS subpath imports and package.json export', function () {
    assert.strictEqual(require('@kenjiuno/msgreader/lib/MsgReader').default, MsgReader);
    assert.strictEqual(require('@kenjiuno/msgreader/lib/MsgReader.js').default, MsgReader);
    assert.strictEqual(typeof require('@kenjiuno/msgreader/lib/Reader').Reader, 'function');
    assert.strictEqual(require('@kenjiuno/msgreader/package.json').name, '@kenjiuno/msgreader');
  });
});
