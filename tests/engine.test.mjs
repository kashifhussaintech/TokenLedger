import {test} from 'node:test'
import assert from 'node:assert/strict'
import {sample,estimate,summary,lines,encode,decode} from '../lib/engine.ts'
const calc=opts=>estimate({...sample,...opts})
test('list price',()=>assert.equal(calc({}).current,496))
test('frontier routing disabled',()=>assert.equal(calc({quality:3,easy:100}).routing,0))
test('batch halves eligible list',()=>assert.equal(calc({batch:100,quality:3}).total,calc({quality:3}).total/2))
test('prefix too short',()=>assert.equal(calc({prefix:100}).changes[2],0))
test('cache on large prefix',()=>assert.ok(calc({input:10000,prefix:100,quality:3}).changes[2]>0))
test('no double count on replacement, cache and batch',()=>{
 const x=calc({input:10000,prefix:50,batch:100,quality:3})
 assert.equal(x.changes[2],0)
 assert.ok(Math.abs(x.current-x.changes.reduce((a,b)=>a+b)-x.total)<1e-7)
})
test('commit uses eligible plan',()=>assert.ok(Math.abs(summary([sample]).commit-14.82*.8)<1e-8))
test('multi-line annualization',()=>assert.equal(summary([sample,sample]).annual,calc({}).saved*24))
test('routing can beat replacement',()=>assert.ok(calc({model:15,easy:90}).routing>0))
test('invalid LLM volume',()=>assert.throws(()=>lines.parse([{...sample,requests:-1}])))
test('LLM invented price disallowed',()=>assert.throws(()=>lines.parse([{...sample,price:3}])))
test('reject invalid share',()=>assert.throws(()=>decode('xxx')))
test('share round trip',()=>assert.deepEqual(decode(encode([sample])),[sample]))
