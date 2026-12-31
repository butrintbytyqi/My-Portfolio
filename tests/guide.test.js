import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { allLines } from '../src/data/guide.js';

const voice = JSON.parse(readFileSync(new URL('../src/data/guideVoice.json', import.meta.url)));
const folder = new URL('../public/guide/', import.meta.url);

test('every caption is the text that was recorded', () => {
  for (const { id, text } of allLines) {
    assert.equal(voice[id]?.text, text, `Record "${id}" again with scripts/guide-voice.py`);
    assert.ok(existsSync(new URL(voice[id].file, folder)), `${voice[id].file} is missing`);
  }
  assert.equal(readdirSync(folder).length, allLines.length);
});

test('every word has a time, in order and within the recording', () => {
  for (const { id, text } of allLines) {
    const { words, seconds } = voice[id];
    assert.equal(words.length, text.split(' ').length, id);
    words.forEach((start, i) => assert.ok(start >= (words[i - 1] ?? 0) && start <= seconds, `${id}, word ${i + 1}`));
  }
});
