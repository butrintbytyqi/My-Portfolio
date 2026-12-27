import { afterEach, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import handler from '../netlify/functions/contact.js';
import { profile } from '../src/data/profile.js';

const valid = { name: 'Ada', email: 'ada@example.com', message: 'Hello there', company: '' };
const realFetch = globalThis.fetch;
let calls;

function resendReplies(status, body = {}) {
  globalThis.fetch = async (url, options) => {
    calls.push({ url, headers: options.headers, body: JSON.parse(options.body) });
    return Response.json(body, { status });
  };
}

function post(body, headers = { 'Content-Type': 'application/json' }) {
  return handler(new Request('https://site.test/api/contact', {
    method: 'POST',
    headers,
    body: typeof body === 'string' ? body : JSON.stringify(body),
  }));
}

beforeEach(() => {
  calls = [];
  process.env.RESEND_API_KEY = 'test-key';
  delete process.env.CONTACT_FROM;
  console.error = () => {};
  resendReplies(200, { id: 'abc' });
});

afterEach(() => {
  globalThis.fetch = realFetch;
});

test('sends the message to the site owner, with replies going to the visitor', async () => {
  const res = await post(valid);
  assert.equal(res.status, 200);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, 'https://api.resend.com/emails');
  assert.equal(calls[0].headers.Authorization, 'Bearer test-key');
  assert.deepEqual(calls[0].body.to, [profile.email]);
  assert.equal(calls[0].body.reply_to, 'ada@example.com');
  assert.match(calls[0].body.from, /onboarding@resend\.dev/);
  assert.match(calls[0].body.text, /Hello there/);
});

test('uses CONTACT_FROM when it is set', async () => {
  process.env.CONTACT_FROM = 'Portfolio <contact@example.com>';
  await post(valid);
  assert.equal(calls[0].body.from, 'Portfolio <contact@example.com>');
});

test('keeps line breaks out of the subject', async () => {
  await post({ ...valid, name: 'Ada\r\nBcc: x@example.com' });
  assert.doesNotMatch(calls[0].body.subject, /[\r\n]/);
});

test('rejects invalid input without sending', async () => {
  const bad = [
    { ...valid, name: ' ' },
    { ...valid, email: 'nope' },
    { ...valid, email: ['ada@example.com'] },
    { ...valid, message: '' },
    { ...valid, message: 'x'.repeat(5001) },
    'not json',
    'null',
  ];
  for (const body of bad) assert.equal((await post(body)).status, 400);
  assert.equal((await post(valid, { 'Content-Type': 'text/plain' })).status, 415);
  assert.equal(calls.length, 0);
});

test('silently drops messages that fill the hidden field', async () => {
  assert.equal((await post({ ...valid, company: 'Bot Inc' })).status, 200);
  assert.equal(calls.length, 0);
});

test('reports a failure when the key is missing', async () => {
  delete process.env.RESEND_API_KEY;
  assert.equal((await post(valid)).status, 500);
  assert.equal(calls.length, 0);
});

test('reports a failure when Resend refuses or cannot be reached', async () => {
  resendReplies(403, { message: 'secret detail' });
  const res = await post(valid);
  assert.equal(res.status, 502);
  assert.doesNotMatch(await res.text(), /secret detail/);

  globalThis.fetch = async () => { throw new Error('offline'); };
  assert.equal((await post(valid)).status, 502);
});
