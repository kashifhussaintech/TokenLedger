import './style.css'
import type {ReactNode} from 'react'

export const metadata = {
  title: 'TokenLedger | LLM cost optimizer',
  description: 'Draft your LLM workload and learn what affects your API bill.'
}
export default function Layout({children}: {children: ReactNode}) {
  return <html lang="en"><body>{children}</body></html>
}
