import {models,checked,source,sources} from './lib/engine.ts'
import {writeFileSync} from 'node:fs'
let text = '# Text rates in USD per million tokens\n\nShort text requests only. DeepSeek lists two direct models. Both use peak rates. Figures exclude free allowances, tools, taxes, storage and provider contracts.\n\n'
text+='Cache writes use the 30 minute OpenAI or five minute Anthropic column. For implicit caching the scenario charges list input on misses. Read rates only apply to eligible cached tokens. The prefix size and 90% hit rate are assumptions. Validate reuse, storage and TTL before forecasting.\n\n'
text+='Batch prices below use provider tables or half the listed rate per the linked batch documentation. They assume the job is eligible and can tolerate asynchronous completion. A 24-hour window is not a guarantee. Unconfirmed discounts are excluded. Meterline is fictional. The 20% commitment comes from the assignment, page 3.\n'
for (const m of models){
 const link=source(m.id)
 const cite=' — '+link+' — checked '+checked+'\n'
 text+='\n## '+m.name+'\n\n- Input $'+m.input+' / output $'+m.output+' per 1M tokens'+cite
 if(m.read)text+='- Prompt caching '+(m.write?'write $'+m.write+' / ':'')+'read $'+m.read+' per 1M tokens'+cite
 const batchLink=m.name.startsWith('Groq')?sources['Groq Batch']:m.name.startsWith('Mistral')?sources['Mistral Batch']:null
 if(m.batch)text+='- Batch input $'+m.input/2+' / output $'+m.output/2+' per 1M tokens'+(batchLink?' — '+batchLink:'')+cite
}
writeFileSync('PRICING_SOURCES.md',text)
