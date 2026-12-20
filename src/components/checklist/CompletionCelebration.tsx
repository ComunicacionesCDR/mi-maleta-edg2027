import { useMemo } from 'react'
import { Trophy } from 'lucide-react'
import { Modal } from '../ui/Modal'
import { Button } from '../ui/Button'
import { EVENT } from '../../data/checklist'

const COLORS = ['#F28A20', '#4381C9', '#243D8C', '#FFFFFF', '#30475F']

export function CompletionCelebration({ open, onClose, name }: { open: boolean; onClose: () => void; name: string }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.8,
        duration: 2.2 + Math.random() * 2,
        color: COLORS[i % COLORS.length],
        rotate: Math.random() * 360,
      })),
    [open],
  )
  return (
    <>
      {open && (
        <div className="pointer-events-none fixed inset-0 z-[55] overflow-hidden" aria-hidden>
          {pieces.map((p, i) => (
            <span
              key={i}
              className="confetti-piece"
              style={{ left: `${p.left}%`, background: p.color, animationDelay: `${p.delay}s`, animationDuration: `${p.duration}s`, rotate: `${p.rotate}deg` }}
            />
          ))}
        </div>
      )}
      <Modal open={open} onClose={onClose} hideClose className="bg-royal text-white">
        <div className="flex flex-col items-center py-2 text-center">
          <div className="grid size-20 animate-pop place-items-center rounded-3xl bg-orange shadow-xl shadow-orange/40">
            <Trophy className="size-10" />
          </div>
          <h2 className="mt-5 font-wide text-3xl leading-none text-orange">¡Maleta lista!</h2>
          <p className="mt-3 text-lg font-extrabold">¡Excelente trabajo, guerrero!</p>
          <p className="mt-1 text-sm text-white/80">
            {name}, ya tienes todo preparado para {EVENT.name}.
          </p>
          <Button size="lg" full className="mt-6" onClick={onClose}>
            ¡Vamos!
          </Button>
        </div>
      </Modal>
    </>
  )
}
