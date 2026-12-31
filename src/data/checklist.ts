/**
 * LISTADO OFICIAL – "Cosas que debo llevar en MI MALETA"
 * Escuela de Guerreros 2027 · Castillo del Rey Honduras
 *
 * Fuente: infografía oficial (public/infografia-mi-maleta.jpg).
 * Los IDs son permanentes: si cambias un texto, NO cambies su id,
 * así no se pierde el progreso guardado de los participantes.
 */
import type { Category, Role } from '../types'

export const CATEGORIES: Category[] = [
  {
    id: 'ropa',
    title: 'Ropa',
    icon: 'shirt',
    tone: 'royal',
    items: [
      { id: 'ropa-deportiva', label: 'Ropa deportiva' },
      { id: 'ropa-busos', label: 'Busos' },
      { id: 'ropa-camisetas-largas', label: 'Camisetas largas' },
      { id: 'ropa-tenis', label: 'Tenis (2 pares mínimo) para física y para misiones' },
      { id: 'ropa-formal', label: 'Ropa formal (para graduación)' },
      { id: 'ropa-camisas-cdr', label: 'Camisas de CDR (parabólica)' },
      { id: 'ropa-gorra', label: 'Gorra' },
      { id: 'ropa-sueter', label: 'Suéter - gorro para frío' },
      { id: 'ropa-faldas', label: 'Mujeres deben llevar faldas (tiempo de misiones)' },
      { id: 'ropa-moteada', label: 'Una prenda moteada', note: 'Pantalón, camisa, chumpa, etc.' },
    ],
  },
  {
    id: 'parabolica',
    title: 'Camisas Parabólica',
    titleByRole: { alumno: 'Parabólica Alumnos', lider: 'Parabólica Líderes' },
    posterByRole: { alumno: 'calendario-parabolica-alumnos.jpg', lider: 'calendario-parabolica-lideres.jpg' },
    icon: 'calendar',
    tone: 'sky',
    subtitle: 'Marca cada camisa cuando la guardes. Abajo ves qué camisa se usa cada día.',
    items: [
      { id: 'par-conquistadores', label: 'Camisa "Conquistadores"', note: 'Lunes 4', image: 'camisas/conquistadores.jpg', roles: ['lider'] },
      { id: 'par-promocion-xxiv', label: 'Camisa "Promoción XXIV"', note: 'Martes 5', image: 'camisas/promocion-xxiv.jpg', roles: ['lider'] },
      { id: 'par-go-morada', label: 'Camisa "Jesús les dijo GO"', note: 'Miércoles 6', image: 'camisas/jesus-go-morada.jpg' },
      { id: 'par-go-verde', label: 'Camisa "Jesús les dijo GO · S.O.S."', note: 'Jueves 7', image: 'camisas/jesus-go-verde.jpg' },
      { id: 'par-edg-2027', label: 'Camisa EDG 2027', note: 'Viernes 8 y martes 12', image: 'camisas/edg-2027.jpg' },
      { id: 'par-codigo-mm', label: 'Camisa "Código MM"', note: 'Sábado 9', image: 'camisas/codigo-mm.jpg' },
      { id: 'par-con-pasion', label: 'Camisa "Con Pasión"', note: 'Domingo 10', image: 'camisas/con-pasion.jpg' },
      { id: 'par-amarilla', label: 'Camisa con logo circular', note: 'Lunes 11', image: 'camisas/amarilla.jpg' },
    ],
    schedules: {
      alumno: [
        { day: 'Lunes', date: 4, text: 'Llegada a campa', subText: 'Camisa de Castillo' },
        { day: 'Martes', date: 5, itemId: 'par-codigo-mm' },
        { day: 'Miércoles', date: 6, itemId: 'par-go-morada' },
        { day: 'Jueves', date: 7, itemId: 'par-go-verde' },
        { day: 'Viernes', date: 8, itemId: 'par-edg-2027' },
        { day: 'Sábado', date: 9, itemId: 'par-codigo-mm' },
        { day: 'Domingo', date: 10, itemId: 'par-con-pasion' },
        { day: 'Lunes', date: 11, itemId: 'par-amarilla' },
        { day: 'Martes', date: 12, itemId: 'par-edg-2027', extraItemId: 'ropa-formal', extraText: 'Ropa formal · Graduación' },
        { day: 'Miércoles', date: 13, text: 'Regreso a casa' },
      ],
      lider: [
        { day: 'Lunes', date: 4, itemId: 'par-conquistadores' },
        { day: 'Martes', date: 5, itemId: 'par-promocion-xxiv' },
        { day: 'Miércoles', date: 6, itemId: 'par-go-morada' },
        { day: 'Jueves', date: 7, itemId: 'par-go-verde' },
        { day: 'Viernes', date: 8, itemId: 'par-edg-2027' },
        { day: 'Sábado', date: 9, itemId: 'par-codigo-mm' },
        { day: 'Domingo', date: 10, itemId: 'par-con-pasion' },
        { day: 'Lunes', date: 11, itemId: 'par-amarilla' },
        { day: 'Martes', date: 12, itemId: 'par-edg-2027', extraItemId: 'ropa-formal', extraText: 'Ropa formal · Graduación' },
        { day: 'Miércoles', date: 13, text: 'Regreso a casa' },
      ],
    },
  },
  {
    id: 'higiene',
    title: 'Higiene personal',
    icon: 'shower',
    tone: 'navy',
    items: [
      { id: 'hig-jabon', label: 'Jabón de baño - shampoo' },
      { id: 'hig-pasta', label: 'Pasta dental' },
      { id: 'hig-cepillo', label: 'Cepillo de dientes' },
      { id: 'hig-desodorante', label: 'Desodorante' },
      { id: 'hig-bloqueador', label: 'Bloqueador' },
      { id: 'hig-repelente', label: 'Repelente para mosquitos' },
      { id: 'hig-toalla', label: 'Toalla' },
      { id: 'hig-sandalias', label: 'Sandalias de baño' },
    ],
  },
  {
    id: 'papeles',
    title: 'Papeles',
    icon: 'papers',
    tone: 'royal',
    items: [
      { id: 'pap-aut-padres', label: 'Autorización de padre o madre' },
      { id: 'pap-aut-pastoral', label: 'Autorización pastoral' },
      { id: 'pap-identidad', label: 'Identidad o partida de nacimiento' },
      { id: 'pap-deposito', label: 'Depósito de pre-inscripción o inscripción' },
      { id: 'pap-complemento', label: 'Complemento del pago de EDG' },
    ],
  },
  {
    id: 'no-olvidar',
    title: 'Esto no se te puede olvidar',
    icon: 'alert',
    tone: 'sky',
    highlight: true,
    items: [
      { id: 'no-bote-agua', label: 'Bote para agua' },
      { id: 'no-sleeping', label: 'Sleeping bag / bolsa de dormir', tag: 'OBLIGATORIO' },
      { id: 'no-ropa-cama', label: 'Ropa de cama', tag: 'OBLIGATORIO', note: 'Se hará supervisión' },
      { id: 'no-mochila', label: 'Mochila (para tiempo de misiones)' },
      { id: 'no-maletin', label: 'Maletín' },
      { id: 'no-medicamento', label: 'Si usa algún medicamento prescrito, llevarlo' },
    ],
  },
  {
    id: 'logistica',
    title: 'Logística',
    icon: 'drama',
    tone: 'navy',
    optional: true,
    subtitle: 'Es opcional · Si tienes logística llévala porque te servirá en misiones',
    items: [
      { id: 'log-pintura', label: 'Pintura de payaso' },
      { id: 'log-titeres', label: 'Títeres' },
      { id: 'log-tunica', label: 'Túnica de Jesús' },
      { id: 'log-sermon', label: 'Sermón ilustrado' },
      { id: 'log-traje', label: 'Traje de payaso' },
    ],
  },
  {
    id: 'talleres',
    title: 'Material para talleres',
    icon: 'workshop',
    tone: 'royal',
    items: [
      { id: 'tal-tape', label: 'Tape' },
      { id: 'tal-tijeras', label: 'Tijeras' },
      { id: 'tal-colores', label: 'Colores / marcadores' },
      { id: 'tal-lapices', label: 'Lápices de colores - tinta' },
      { id: 'tal-papel', label: 'Papel construcción y hojas blancas' },
      { id: 'tal-biblia', label: 'Biblia y libreta' },
      { id: 'tal-bufanda', label: 'Bufanda' },
      { id: 'tal-recipiente', label: 'Un recipiente transparente o plato plástico' },
      { id: 'tal-marcadores-fina', label: 'Marcadores punta fina', note: 'Que no sean Sharpie: de los normales que usan los niños en la escuela' },
      { id: 'tal-vasos', label: '2 vasos transparentes (pueden ser plásticos)' },
      { id: 'tal-servilletas', label: 'Un paquetito de servilletas' },
    ],
  },
]

export const DEFAULT_ROLE: Role = 'alumno'
export const ROLE_LABEL: Record<Role, string> = { alumno: 'Alumno', lider: 'Líder' }

const forRole = (role: Role) => (i: { roles?: Role[] }) => !i.roles || i.roles.includes(role)

/** Categorías con solo los artículos que le tocan a ese rol. */
export function categoriesFor(role: Role): Category[] {
  return CATEGORIES.map((c) => ({ ...c, items: c.items.filter(forRole(role)) }))
}

/** Todos los artículos (de cualquier rol), con datos de su categoría. */
export const ALL_ITEMS = CATEGORIES.flatMap((c) =>
  c.items.map((i) => ({ ...i, categoryId: c.id, categoryTitle: c.title, optional: !!c.optional })),
)
export const VALID_IDS = new Set(ALL_ITEMS.map((i) => i.id))

/** Artículos de un rol (incluye los opcionales). */
export function itemsFor(role: Role) {
  return ALL_ITEMS.filter(forRole(role))
}

/** Artículos que cuentan para el 100 % de ese rol (Logística es opcional). */
export function requiredFor(role: Role) {
  return itemsFor(role).filter((i) => !i.optional)
}

export const EVENT = {
  name: 'Escuela de Guerreros 2027',
  short: 'EDG 2027',
  org: 'Castillo del Rey Honduras',
  verse: 'Llamados por amor a los escogidos para Salvación eterna.',
  /**
   * Inicio del evento (hora de Honduras, UTC-06:00).
   * Formato 24 h: 18:00 = 6:00 p. m.
   */
  startsAt: '2027-01-04T18:00:00-06:00',
  /** Tienda en línea de camisas (el QR de public/qr-tienda.png lleva al mismo enlace) */
  shopUrl: 'https://castillodelreyhonduras2.odoo.com/shop',
}
