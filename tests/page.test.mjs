import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const page = readFileSync('.next/server/app/index.html', 'utf8')
test('built home page labels the workload field', () => {
  assert.match(page, /<label[^>]*for="usage"/)
  assert.match(page, /<textarea[^>]*id="usage"/)
})
test('preview explains scope and input limit', () => {
  assert.match(page, /Compare eligible models/)
  assert.match(page, /maxlength="2000"/i)
})
