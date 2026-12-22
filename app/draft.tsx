'use client'
import {useEffect, useState} from 'react'

const key = 'tokenledger:draft:v1'
const sample = 'Our support bot handles 40,000 chats a month. Each chat uses about 800 input tokens and 150 output tokens. The first 400 tokens are always the same. We also tag 200,000 tickets overnight.'
export default function Draft(){
  const [value, setValue] = useState('')
  const [status, setStatus] = useState('')
  useEffect(()=>{
    try {
      const saved = localStorage.getItem(key)
      if(saved) { setValue(saved); setStatus('Draft restored') }
    } catch { setStatus('Storage unavailable') }
  },[])
  function update(text:string){
    setValue(text)
    try {
      if(text) localStorage.setItem(key,text)
      else localStorage.removeItem(key)
      setStatus(text ? 'Saved on this device' : 'Draft cleared')
    } catch {setStatus('Storage unavailable. Changes will be lost on reload.')}
  }
  return <section id="draft">
    <div className="flex justify-between items-center gap-3 flex-wrap">
      <label htmlFor="usage">Describe your workload</label>
      {!value && <button onClick={()=>update(sample)}>Try an example ↗</button>}
    </div>
    <textarea id="usage" rows={4} maxLength={2000} value={value} onChange={e=>update(e.target.value)}
      placeholder="Which models do you use? How many requests do you send each month?" aria-describedby="privacy"/>
    <div className="flex items-center justify-between flex-wrap gap-3">
      <small id="privacy">Stored in this browser only. Leave out API keys and personal data.</small>
      <div className="flex gap-4 items-center"><small role="status">{status}</small>
      {value && <button onClick={()=>update('')}>Clear draft</button>}</div>
    </div>
  </section>
}
