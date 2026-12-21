/**
 * Guerrero de fondo (marca de agua) al 50 % de opacidad.
 * Queda fijo detrás del contenido; la página que lo usa debe tener la clase "isolate".
 */
export function WarriorBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <img
        src={`${import.meta.env.BASE_URL}logo-edg.webp`}
        alt=""
        className="absolute bottom-0 left-1/2 h-[78vh] max-w-none -translate-x-1/2 select-none object-contain opacity-50 lg:left-auto lg:right-[-2%] lg:h-[92vh] lg:translate-x-0"
      />
    </div>
  )
}
