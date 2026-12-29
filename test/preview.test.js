import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';

const config = JSON.parse(readFileSync(new URL('../server.json', import.meta.url)));
const stub = `
globalThis.fetch = async (url, opts) => {
  const msg = JSON.parse(opts.body);
  return {ok:true, json:async()=>({id:msg.id,result:{url,method:opts.method,
    tool:msg.params.name,auth:Boolean(opts.headers.Authorization)}})};
};
`;
function tool(name,args={},key='mock-only'){
  const input=JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/call',params:{name,arguments:args}})+'\n';
  return JSON.parse(execFileSync(process.execPath, ['--import','data:text/javascript,'+encodeURIComponent(stub),'bridge.js'],
    {input,env:{ONEFEED_API_KEY:key}}));
}
test('discovery uses the registered endpoint and drops credentials',()=>{
  for(const name of ['find','describe']){
    assert.deepEqual(tool(name).result,{url:config.remotes[0].url,method:'POST',tool:name,auth:false});
  }
});
test('refuse paid calls without credentials or a positive ceiling',()=>{
  for(const max_price of ['0','-1','NaN','0.0000001'])assert.equal(tool('call',{max_price}).error.code,-32602);
  assert.equal(tool('call',{max_price:'0.01'},'').error.code,-32602);
});
