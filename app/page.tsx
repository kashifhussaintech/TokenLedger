import Draft from './draft'

function Layers(){
  return <svg className="art" viewBox="0 0 440 310" aria-hidden="true">
    <defs>
      <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1" fill="#709c82" opacity=".5"/>
      </pattern>
      <linearGradient id="mint"><stop stopColor="#72d6a6"/><stop offset="1" stopColor="#155b46"/></linearGradient>
    </defs>
    <rect width="440" height="310" fill="url(#dots)"/>
    <path d="M14 217L314 67M125 286L425 136M34 121L348 278M104 45L413 199" stroke="#74a891" strokeDasharray="4 6"/>
    {['#28765c','#49ad83','#92e3b1','#daff80'].map((fill,i)=>
      <g key={fill} transform={`translate(220 ${221-i*47})`} stroke="#103e30" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M-132 0v13L0 79l132-66V0" fill="url(#mint)"/>
        <path d="M0 66v13l132-66V0" fill="#062f25" opacity=".47"/>
        <path d="M-132 0L0-66 132 0 0 66Z" fill={fill}/>
        <path d="M-128 0L0 64 128 0" stroke="#ebffcb" opacity=".8" fill="none"/>
      </g>)}
    <path d="M175 81l35-18 18 9-35 18zm29 14 47-24 18 9-47 24zm-14-30 24-12 10 5-24 12z" fill="#144333"/>
  </svg>
}
export default function Home(){
  return <main>
    <header className="flex justify-between items-center">
      <div className="brand flex items-center gap-2">
        <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
          <path fill="currentColor" d="M1 9 16 1l15 8-15 8zm0 7 4-2 11 6 11-6 4 2-15 8zm0 7 4-2 11 6 11-6 4 2-15 8z"/>
        </svg>TokenLedger
      </div>
      <a href="#method">How it works ↓</a>
    </header>
    <div className="hero">
      <div><p className="tag">METERLINE &nbsp; / &nbsp; COST OPTIMIZER</p>
      <h1>Where does your<br/>LLM spend <em>go?</em></h1>
      <p className="intro">Start with the tasks your models handle, how often they run and how long each response is.</p></div>
      <Layers/>
    </div>
    <Draft/>
    <section id="method">
      <h2>How it works</h2>
      <p>Compare eligible models and routing first, then apply caching or batch to separate traffic. Then compare a commitment against the remaining eligible spend.</p>
      <div className="steps">{[
        ['Describe usage','Include your model, monthly requests and typical input and output lengths.'],
        ['Review assumptions','Separate tasks that need immediate answers from jobs that can wait overnight.'],
        ['Compare costs','Look for cheaper models, reusable prompts and batch discounts that fit each task.']
      ].map(([title,detail],i)=><article key={title}><span>0{i+1}</span><h3>{title}</h3><p>{detail}</p></article>)}</div>
    </section>
  </main>
}
