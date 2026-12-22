import {z} from 'zod'
import {encode,lines,summary} from '../../../lib/engine'
import {allowed,db,read} from '../../../lib/server'
export async function POST(req:Request){
 const fail=(status:number)=>Response.json({ok:false},{status})
 try{
 const field=z.string().max(120).default('')
 const {email,company,role,spend,data}=z.object({email:z.email().max(120),company:field,role:field,spend:field,data:lines}).parse(await read(req))
 const base=process.env.RENDER_EXTERNAL_URL||process.env.APP_URL
 if(!db||!base||!process.env.RESEND_API_KEY||!process.env.FROM_EMAIL)return fail(503)
 if(!await allowed(req,'lead'))return fail(429)
 const report=base+'/report/'+encode(data),saved=summary(data).saved
 await db`insert into tl_leads(email,company,role,spend,report,interest) values (${email},${company},${role},${spend},${report},${saved>1000?'call':saved<50?'alert':'report'})`
 const res=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.FROM_EMAIL,to:[email],subject:'Your TokenLedger estimate',text:'Your public report is available at '+report}),signal:AbortSignal.timeout(8000)}).catch(()=>null)
 return res?.ok?Response.json({ok:true}):fail(502)
 }catch{return fail(400)}
}
