import {ImageResponse} from 'next/og'
import {decode,summary} from '../../../lib/engine'
export default async function Image({params}:{params:Promise<{data:string}>}){
 try{const value=summary(decode((await params).data)).saved
 return new ImageResponse(<div style={{display:'flex',flexDirection:'column',padding:96,background:'#103e30',color:'white',width:'100%',height:'100%',fontSize:56}}>TokenLedger · Estimated monthly savings<div style={{display:'flex',color:'#daff80',fontSize:90,marginTop:84}}>{'$'+value.toFixed(2)}</div></div>,{width:1200,height:630})}catch{return new Response(null,{status:400})}
}
