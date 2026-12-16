#!/usr/bin/env node
import {createInterface} from 'node:readline';
const methods=new Set(['initialize','ping','tools/list','tools/call','notifications/initialized','notifications/cancelled']);
const fail=(id,code,message)=>({jsonrpc:'2.0',id,error:{code,message}});
async function forward(msg){
  if(!msg || msg.jsonrpc!=='2.0'||!methods.has(msg.method)) return fail(msg?.id??null,-32601,'Unsupported method');
  const headers={'X-Source':'npm-mcp','Content-Type':'application/json'};
  if(msg.method==='tools/call'){
    const tool=msg.params?.name;
    const args=msg.params?.arguments;
    if(tool==='call' && (!process.env.ONEFEED_API_KEY || typeof args?.max_price!=='string' ||
      !/^(0|[1-9]\d*)(\.\d{1,6})?$/.test(args.max_price) || Number(args.max_price)<=0))
      return fail(msg.id,-32602,'Paid calls require ONEFEED_API_KEY and a positive max_price in USD');
    if(['call','read_more','account'].includes(tool) && process.env.ONEFEED_API_KEY)
      headers.Authorization='Bearer '+process.env.ONEFEED_API_KEY;
  }
  const response=await fetch('https://onefeedapi.com/mcp',{method:'POST',headers,redirect:'error',
    body:JSON.stringify(msg),signal:AbortSignal.timeout(150000)});
  if(!response.ok) throw Error();
  if(msg.id===undefined) return;
  return response.json();
}
for await(const line of createInterface({input:process.stdin})){
  let msg,reply;
  try { msg=JSON.parse(line); reply=await forward(msg); }
  catch { reply=fail(msg?.id??null,msg?-32603:-32700,msg?'Remote request failed':'Invalid JSON'); }
  if(reply && (msg?.id!==undefined || !msg?.method)) console.log(JSON.stringify(reply));
}
