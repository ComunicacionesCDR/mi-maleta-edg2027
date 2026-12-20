import { useState } from 'react'
import { Check, Copy, KeyRound } from 'lucide-react'
import { useToast } from '../../context/ToastContext'

export function AccessCodeCard({ code, compact }: { code: string; compact?: boolean }) {
  const toast = useToast()
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      toast.success('Código copiado')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.info(`Tu código es ${code}`)
    }
  }
  return (
    <div className={`flex items-center gap-3 rounded-2xl bg-white ring-1 ring-navy/10 ${compact ? 'p-2.5' : 'p-4'}`}>
      <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-orange-100 text-orange">
        <KeyRound className="size-5" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-extrabold uppercase tracking-widest text-navy/50">Tu código personal</p>
        <p className="font-mono text-lg font-bold tracking-wider text-royal">{code}</p>
      </div>
      <button onClick={copy} className="grid size-10 place-items-center rounded-xl bg-sky-100 text-royal transition hover:bg-royal hover:text-white" aria-label="Copiar código">
        {copied ? <Check className="size-5" /> : <Copy className="size-5" />}
      </button>
    </div>
  )
}
