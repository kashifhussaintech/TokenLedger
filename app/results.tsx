import {summary,tasks,models,type Line} from '../lib/engine'
const usd=(n:number)=>n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:Math.abs(n)<1?5:2})
export default function Results({data}:{data:Line[]}){
 const r=summary(data)
 return <section id="results">
 <p className="tag">TOKENLEDGER / MONTHLY ESTIMATE</p><h2>{r.saved<0?'Quality upgrade required':r.saved<50?'Limited savings at this volume':'Your savings report'}</h2>
 <div className="numbers">{['Current','Optimised','Monthly savings','Annual savings'].map((s,i)=><div key={s}>{s}<strong>{usd([r.current,r.total,r.saved,r.annual][i])}</strong></div>)}</div>
 {r.saved<0&&<p>Your model falls below the selected quality requirement. Negative savings mean a higher cost.</p>}
 {r.changes.map((v,i)=><div key={i} className="bar"><b>{['Model change','Easy routing','Cache','Batch'][i]}</b><div><div style={{width:Math.abs(v)/Math.max(...r.changes.map(Math.abs),.00001)*100+'%'}}/></div>{usd(v)}</div>)}
 <p>Meterline alternative · {usd(r.commit)}/mo at a fictional 20% off current list. Extra savings vs optimised plan {usd(Math.max(0,r.total-r.commit))}. Separate offer, never stacked. Assumes current quality is acceptable.</p>
 {r.rows.map((row,i)=><article key={i}><h3>{i+1}. {tasks[data[i].task]} · {data[i].requests.toLocaleString('en-US')} requests</h3>
 <p>{models[data[i].model].name} ({usd(row.current)}) → <b>{row.m.name} ({usd(row.total)})</b></p>
 <p>{usd(row.saved)} saved per month. {row.routing?`Send the easy ${data[i].easy}% to ${row.small.name} and keep complex calls on the original model.`:`This is the lowest estimated eligible plan for your token mix${row.changes[2]?' with repeated prefix reuse':''}${row.changes[3]?' with delayed processing':''}.`}</p>
 <details><summary>Compare three options at list price</summary>{row.options.map(m=><p key={m.id}>{m.name} · {usd(m.cost)} · Tier {m.tier} · {m.tier==='3'?'Highest quality target, premium cost':m.tier==='2'?'Balanced, validate difficult tasks':'Economy, test edge cases'}</p>)}</details></article>)}
 <small>USD, text only, short context, December 22 pricing. Tiers are judgments. Evaluate quality before switching. Cache scenario assumes 90% hits on eligible prefixes of 4,096+ tokens. Batch uses separate traffic. DeepSeek uses peak pricing.</small>
 </section>
}
