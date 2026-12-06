import test from 'node:test';
import assert from 'node:assert/strict';
import { parseKeys, compareEnv } from '../src/cli.js';
test('parses comments, exports, and duplicate keys', () => { assert.deepEqual([...parseKeys('# hi\nexport TOKEN=hidden\nTOKEN=x\nPORT=')].sort(), ['PORT','TOKEN']); });
test('reports only key names and sorts results', () => { assert.deepEqual(compareEnv('B=secret\nA=x', 'B=do-not-print\nC=y'), { missing:['A'], extra:['C'] }); });
test('handles CRLF files', () => { assert.deepEqual([...parseKeys('A=x\r\nB=y')].sort(), ['A','B']); });
