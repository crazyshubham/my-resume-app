import {test} from 'node:test';
import assert from 'node:assert/strict';

test('synthetic resume goes through Genkit with a stubbed Gemini response', async t => {
  process.env.GEMINI_API_KEY = 'offline-test-only';
  process.env.GEMINI_MODEL = 'gemini-3.5-flash-lite';
  let requested = false;
  t.mock.method(globalThis, 'fetch', async (url: string | URL | Request) => {
    assert.match(String(url), /gemini-3\.5-flash-lite:generateContent/);
    requested = true;
    return Response.json({candidates: [{content: {role:'model', parts:[
      {text: JSON.stringify({skills: ['SQL', ' SQL ', 'Python']})}
    ]},finishReason:'STOP'}]});
  });
  const {extractSkills} = await import('./skill-extraction');
  const result = await extractSkills({resumeFileAsDataUri:'data:text/plain;base64,U1FM'});
  assert.ok(requested);
  assert.deepEqual(result.skills, ['SQL','Python']);
});
