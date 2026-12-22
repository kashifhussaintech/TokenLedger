import {z} from 'zod'
export const tasks=['Chat','Classification / extraction','Summarisation','Code generation','RAG / Q&A','Agentic / multi-step']
export const quality=['Cheapest that works','Good enough','Must stay frontier']
type Rate=[string,number,number,string,number?,number?,boolean?]
const rates:Rate[]=[
 ['OpenAI · GPT-6.3 Astra',8,40,'333333',.4,10,true],
 ['OpenAI · GPT-6.2 Sol',2,10,'323222',.1,2.5,true],
 ['OpenAI · GPT-6.1 Terra',1,5,'222222',.05,1.25,true],
 ['OpenAI · GPT-6 Luna',.1,.5,'121110',.01,.125,true],
 ['Anthropic · Claude Fable 5.2',8,40,'333333',.2,10,true],
 ['Anthropic · Claude Sonnet 5.6',2,10,'222322',.1,2.5,true],
 ['Anthropic · Claude Haiku 5.5',.1,.5,'121110',.01,.125,true],
 ['Google · Gemini Carbon',4,20,'333333',.2,undefined,true],
 ['Google · Gemini Neon',3,15,'222222',.15,undefined,true],
 ['Google · Gemini Hydrogen',1.5,7.5,'122111',.075,undefined,true],
 ['Mistral · Large 4',.7,2.1,'222222',.07],
 ['Mistral · Small 4',.15,.6,'122111'],
 ['Mistral · Ministral 3B',.1,.1,'111000'],
 ['DeepSeek · V4 Pro (peak)',1.32,3.96,'222322',.044],
 ['DeepSeek · Flash (peak)',.3,1.2,'122111',.006],
 ['Groq · GPT OSS 120B',.33,.71,'222222'],
 ['Groq · Qwen3.8 27B (preview)',.8,4,'122211'],
 ['Groq · GPT OSS 20B',.17,.36,'121111']
]
export const models=rates.map(([name,input,output,tiers,read,write,batch],id)=>({id,name,input,output,tiers,read,write,batch}))
const int=(max:number,min=0)=>z.number().int().min(min).max(max)
export const schema=z.object({model:int(models.length-1),requests:int(1e9,1),input:int(32000,1),output:int(8000),task:int(5),quality:int(3,1),prefix:int(100),batch:int(100),easy:int(100)}).strict()
export const lines=z.array(schema).min(1).max(8)
export type Line=z.infer<typeof schema>
export const sample:Line={model:0,requests:40000,input:800,output:150,task:0,quality:2,prefix:50,batch:0,easy:0}
export function estimate(raw:Line){
 const l=schema.parse(raw)
 const price=(m:typeof models[number])=>(m.input*l.input+m.output*l.output)*l.requests/1e6
 const current=price(models[l.model])
 const eligible=models.filter(m=>Number(m.tiers[l.task])>=l.quality)
 const options=eligible.map(m=>({...m,cost:price(m),tier:m.tiers[l.task]})).sort((a,b)=>a.cost-b.cost)
 const small=models.filter(m=>Number(m.tiers[l.task])>=1).sort((a,b)=>price(a)-price(b))[0]
 function plan(m:typeof models[number],route:boolean){
  const base=price(m)
  const routing=route&&l.quality!==3?Math.max(0,base-price(small))*l.easy/100:0
  const share=routing?1-l.easy/100:1
  // Assume one cold write per ten requests. Do not stack cache and batch.
  const hit=m.read===undefined?0:Math.max(0,m.input-(.9*m.read+.1*(m.write??m.input)))
  const cache=l.requests>=10&&l.input*l.prefix/100>=4096?hit*l.input*l.prefix/100*l.requests/1e6*share:0
  const delayed=m.batch&&base*.5>cache?l.batch/100:0
  const batch=base*.5*share*delayed
  const caching=cache*(1-delayed)
  const total=base-routing-batch-caching
  return {m,total,changes:[current-base,routing,caching,batch],routing}
 }
 const candidates=eligible.map(m=>plan(m,false))
 if(eligible.some(m=>m.id===l.model))candidates.push(plan(models[l.model],true))
 const best=candidates.sort((a,b)=>a.total-b.total)[0]
 const saved=current-best.total
 return {...best,saved,current,options:options.slice(0,3),small}
}
export function summary(data:Line[]){
 const rows=lines.parse(data).map(estimate)
 const current=rows.reduce((a,r)=>a+r.current,0)
 const total=rows.reduce((a,r)=>a+r.total,0)
 return {rows,current,total,saved:current-total,annual:(current-total)*12,commit:current*.8,changes:rows[0].changes.map((_,i)=>rows.reduce((a,r)=>a+r.changes[i],0))}
}
export function encode(data:Line[]){return btoa(JSON.stringify(lines.parse(data).map(l=>Object.values(l)))).replaceAll('=','').replaceAll('/','_').replaceAll('+','-')}
export function decode(data:string){
 if(data.length>1400)throw Error()
 const rows:unknown=JSON.parse(atob(data.replaceAll('_','/').replaceAll('-','+')))
 return lines.parse(z.array(z.array(z.number()).length(9)).max(8).parse(rows).map(row=>Object.fromEntries(Object.keys(schema.shape).map((key,i)=>[key,row[i]]))))
}
