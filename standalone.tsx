import {createRoot} from 'react-dom/client'
import Home from './app/page'
import Results from './app/results'
import {decode} from './lib/engine'
const root=createRoot(document.getElementById('preview')!)
function render(){
 try{
 if(location.hash.startsWith('#report=')){
 const data=decode(location.hash.slice(8))
 root.render(<main><header><a href="#">← TokenLedger</a></header><Results data={data}/></main>)
 scrollTo(0,0)
 }else root.render(<Home/>)
 }catch{root.render(<a href="#">Invalid report. Open calculator</a>)}
}
render()
window.onhashchange=render
