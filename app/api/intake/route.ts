import {z} from 'zod'
import {lines} from '../../../lib/engine'
import {allowed,db,prompt,read} from '../../../lib/server'
export async function POST(req:Request){
 const fail=(status:number)=>Response.json({error:'Use manual entry'},{status})
 try{
 const text=z.string().trim().min(1).max(2000).parse((await read(req)).text)
 if(!db||!process.env.GROQ_API_KEY)return fail(503)
 if(!await allowed(req,'ai'))return fail(429)
 // Reserve $0.05 per attempt, including failures. Never retry or refund.
 const permit=await db`insert into tl_limits(bucket,period,n) values ('budget',date_trunc('day',now(),'UTC'),1) on conflict(bucket,period) do update set n=tl_limits.n+1 where tl_limits.n<100 returning n`
 if(!permit.length)return fail(429)
 const res=await fetch('https://api.groq.com/openai/v1/chat/completions',{method:'POST',headers:{Authorization:'Bearer '+process.env.GROQ_API_KEY,'Content-Type':'application/json'},signal:AbortSignal.timeout(10000),body:JSON.stringify({model:'openai/gpt-oss-20b',messages:[{role:'system',content:prompt},{role:'user',content:text}],response_format:{type:'json_object'},max_completion_tokens:1500,temperature:0})})
 if(!res.ok)return fail(502)
 return Response.json(lines.parse(JSON.parse((await res.json()).choices[0].message.content).rows))
 }catch{return fail(400)}
}
