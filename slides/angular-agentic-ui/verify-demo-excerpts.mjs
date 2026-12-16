import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { a2uiExcerpts } from './content/a2ui-excerpts.mjs'

const demoPath = process.argv[2]
assert.ok(demoPath, 'Pass the path to the angular-a2ui-demo checkout.')
const require = createRequire(resolve(demoPath, 'package.json'))
const { createScanner, ScriptTarget, SyntaxKind } = require('typescript')

function tokens(source) {
  const scanner = createScanner(ScriptTarget.Latest, true, undefined, source)
  const result = []
  for (let kind = scanner.scan(); kind !== SyntaxKind.EndOfFileToken; kind = scanner.scan()) {
    result.push({ kind, text: kind === SyntaxKind.StringLiteral ? scanner.getTokenValue() : scanner.getTokenText() })
  }
  return result.filter((token, index) => {
    if (token.kind !== SyntaxKind.CommaToken) return true
    const next = result[index + 1]
    return next && ![SyntaxKind.CloseBraceToken, SyntaxKind.CloseBracketToken, SyntaxKind.CloseParenToken].includes(next.kind)
  }).map(({ kind, text }) => JSON.stringify([kind, text])).join(' ')
}

const whitespace = source => source.replace(/\s+/g, ' ').trim()
const excerpts = /<!-- demo-source: ([\w./-]+) -->\s*```(ts|html|json)[^\n]*\n([\s\S]*?)\n```/g
const highlightedExcerpts = /<!-- demo-source: ([\w./-]+) -->\s*<pre[^>]*><code>([\s\S]*?)<\/code><\/pre>/g

async function verifyExcerpt(path, language, excerpt, part) {
  const source = await readFile(resolve(demoPath, path), 'utf8')
  if (language === 'json') {
    const config = JSON.parse(source)
    for (const [key, value] of Object.entries(JSON.parse(excerpt))) {
      assert.deepEqual(config[key], value, `Session ${part} config excerpt differs from ${path}`)
    }
    return
  }
  const normalize = language === 'html' ? whitespace : tokens
  const fragments = language === 'ts' ? excerpt.split(/^\s*\/\/ …\s*$/m) : [excerpt]
  let cursor = 0
  const code = normalize(source)
  for (const fragment of fragments) {
    const expected = normalize(fragment)
    const offset = code.indexOf(expected, cursor)
    assert.ok(offset >= 0, `Session ${part} excerpt differs from ${path}\n${fragment}`)
    cursor = offset + expected.length
  }
}

for (const part of [2, 3, 4]) {
  const slides = await readFile(new URL(`session-${part}.md`, import.meta.url), 'utf8')
  const matches = [...slides.matchAll(excerpts)]
  assert.equal(matches.filter(([, , language]) => language !== 'json').length, [...slides.matchAll(/^```(?:ts|html)\b/gm)].length, `Session ${part} has a code excerpt without a source`)
  for (const [, path, language, excerpt] of matches) {
    await verifyExcerpt(path, language, excerpt, part)
  }
  const highlighted = [...slides.matchAll(highlightedExcerpts)]
  for (const [, path, excerpt] of highlighted) {
    const code = excerpt.replace(/<\/?mark>/g, '').replaceAll('&gt;', '>')
    await verifyExcerpt(path, 'ts', code, part)
  }
  const componentExcerpts = part === 4 ? Object.values(a2uiExcerpts) : []
  for (const { file, language = 'ts', code } of componentExcerpts) {
    await verifyExcerpt(file, language, code, part)
  }
  console.log(`Session ${part}: ${matches.length + highlighted.length + componentExcerpts.length} code excerpts match the demo`)
}
