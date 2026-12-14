import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
test('blocks unbudgeted calls before sending',()=>{
 const input=JSON.stringify({jsonrpc:'2.0',id:12,method:'tools/call',params:{name:'call',arguments:{}}})+'\n';
 const reply=JSON.parse(execFileSync(process.execPath,['bridge.js'],{input,env:{}}));
 assert.equal(reply.error.code,-32602);
});
