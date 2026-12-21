import { ExternalLink, QrCode, ShoppingBag } from 'lucide-react'
import { EVENT } from '../../data/checklist'

/** Invitación a comprar las camisas que falten en la tienda en línea. */
export function ShirtShopPromo() {
  return (
    <div className="mt-4 overflow-hidden rounded-2xl bg-white text-navy shadow-lg">
      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-widest text-orange">
            <ShoppingBag className="size-4" /> Tienda Castillo del Rey
          </p>
          <h4 className="mt-1.5 font-wide text-lg leading-tight text-royal">¿No tienes alguna de estas camisas?</h4>
          <p className="mt-1.5 text-sm leading-relaxed text-navy/75">
            Si te interesa obtenerla, pídela y <strong className="text-navy">recíbela en Campamento del Rey</strong>, en nuestra Escuela de Guerreros 2027.
          </p>
          <a
            href={EVENT.shopUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-orange px-5 text-sm font-extrabold uppercase tracking-wide text-white shadow-lg shadow-orange/30 transition hover:bg-orange-600 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange/40 sm:w-auto"
          >
            Obtén la tuya <ExternalLink className="size-4" />
          </a>
        </div>
        <div className="flex items-center gap-3 border-t border-navy/10 pt-4 sm:flex-col sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
          <img
            src={`${import.meta.env.BASE_URL}qr-tienda.png`}
            alt="Código QR de la tienda en línea de Castillo del Rey Honduras"
            className="size-28 shrink-0 rounded-xl ring-1 ring-navy/10 sm:size-32"
          />
          <p className="flex items-start gap-1.5 text-xs font-bold leading-snug text-navy/70 sm:max-w-32 sm:text-center">
            <QrCode className="mt-0.5 size-4 shrink-0 text-royal sm:hidden" />
            O escanea el código con la cámara de tu celular
          </p>
        </div>
      </div>
    </div>
  )
}
