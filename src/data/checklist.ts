/**
 * LISTADO OFICIAL – "Cosas que debo llevar en MI MALETA"
 * Escuela de Guerreros 2027 · Castillo del Rey Honduras
 *
 * Fuente: infografía oficial (public/infografia-mi-maleta.jpg).
 * Los IDs son permanentes: si cambias un texto, NO cambies su id,
 * así no se pierde el progreso guardado de los participantes.
 */
import type { Category } from '../types'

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
    ],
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
      { id: 'no-mochila', label: 'Mochila y/o maletín (para tiempo de misiones)' },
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
    ],
  },
]

export const ALL_ITEMS = CATEGORIES.flatMap((c) =>
  c.items.map((i) => ({ ...i, categoryId: c.id, categoryTitle: c.title, optional: !!c.optional })),
)

/** Artículos que cuentan para el 100 % (Logística es opcional). */
export const REQUIRED_ITEMS = ALL_ITEMS.filter((i) => !i.optional)
export const REQUIRED_IDS = new Set(REQUIRED_ITEMS.map((i) => i.id))
export const VALID_IDS = new Set(ALL_ITEMS.map((i) => i.id))
export const TOTAL_REQUIRED = REQUIRED_ITEMS.length

export const EVENT = {
  name: 'Escuela de Guerreros 2027',
  short: 'EDG 2027',
  org: 'Castillo del Rey Honduras',
  verse: 'Llamados por amor a los escogidos para Salvación eterna.',
  /**
   * Inicio del evento (hora de Honduras, UTC-06:00).
   * Cambia la hora si el evento empieza más tarde, por ejemplo T08:00:00.
   */
  startsAt: '2027-01-04T00:00:00-06:00',
}
