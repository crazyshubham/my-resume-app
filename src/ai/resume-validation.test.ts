import {test} from 'node:test';
import assert from 'node:assert/strict';
import {validResume} from './resume-validation';

test('accepts text and rejects empty, malformed and unsupported uploads', () => {
  assert.ok(validResume('data:text/plain;base64,U1FM'));
  for (const uri of ['data:text/plain;base64,', 'data:text/plain;base64,!!!!',
    'data:application/zip;base64,U1FM', 'https://example.org/resume.pdf']) {
    assert.equal(validResume(uri), false);
  }
});

test('checks the decoded size at the 5 MiB boundary', () => {
  const file = (n: number) => 'data:application/pdf;base64,' + Buffer.alloc(n).toString('base64');
  assert.ok(validResume(file(5242880)));
  assert.equal(validResume(file(5242881)), false);
});
