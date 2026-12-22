import {notFound} from 'next/navigation'
import {decode,summary} from '../../../lib/engine'
import Results from '../../results'
type Props={params:Promise<{data:string}>}
function parse(key:string){try{return decode(key)}catch{notFound()}}
export async function generateMetadata({params}:Props){
 const {data}=await params
 const title='TokenLedger · $'+summary(parse(data)).saved.toFixed(2)+' monthly savings'
 return {title,metadataBase:new URL(process.env.RENDER_EXTERNAL_URL||process.env.APP_URL||'http://localhost:3000'),openGraph:{title},twitter:{card:'summary_large_image' as const,title}}
}
export default async function Report({params}:Props){
 return <main><header><a href="/">← TokenLedger · Create your own estimate</a></header><Results data={parse((await params).data)}/></main>
}
