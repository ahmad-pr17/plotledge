import type { Messages } from '@/i18n/messages'

const whyTabs: Messages['whyTabs'] = {
  tabsLabel: 'Elija una función',
  tabs: { ledger: 'Libro del cliente', leads: 'Tablero de prospectos', plots: 'Mapa de lotes', investors: 'Inversionistas', reports: 'Reportes' },
  sample: 'Datos de ejemplo',
  leads: {
    beforeHeading: 'Prospectos en cinco bandejas',
    chips: ['Correos de formularios de Facebook', 'Chats de WhatsApp', 'Libreta, página 12'],
    quote: '“¿Quién le devolvió la llamada?” Nadie lo sabe.',
    afterHeading: 'Un solo tablero de prospectos',
    columns: ['Nuevo', 'Contactado', 'Visita agendada', 'Convertido'],
    cards: [
      { col: 0, name: 'Bilal Ahmed', source: 'Anuncio de Facebook', kind: 'facebook', owner: 'Sara' },
      { col: 0, name: 'Tariq Hussain', source: 'Anuncio de Instagram', kind: 'instagram', owner: 'Sara' },
      { col: 1, name: 'Hira Malik', source: 'WhatsApp', kind: 'whatsapp', owner: 'Usman' },
      { col: 1, name: 'Sana Iqbal', source: 'Anuncio de Facebook', kind: 'facebook', owner: 'Usman', lifted: true },
      { col: 2, name: 'Imran Shah', source: 'WhatsApp', kind: 'whatsapp', owner: 'Sara' },
      { col: 3, name: 'Ayesha Khan', source: 'Anuncio de Facebook', kind: 'facebook', owner: 'Usman' },
    ],
    note: 'Cada prospecto tiene responsable, origen y próximo seguimiento.',
  },
  plots: {
    beforeHeading: 'El estado de los lotes en una hoja y en la pared',
    chips: ['plots_v3.xlsx', 'wall map photo.jpg'],
    quote: '“¿El lote 112 sigue libre?” “Pregúntale a Usman.”',
    afterHeading: 'Mapa de lotes en vivo',
    block: 'Bloque A · 40 lotes',
    legend: { sold: 'Vendido', booked: 'Apartado', open: 'Disponible' },
    note: 'Libre, apartado y vendido, actualizado en cuanto se guarda una operación.',
  },
  investors: {
    beforeHeading: 'El reparto de utilidades en una calculadora',
    chips: ['calculator tape.jpg', 'Chat grupal de socios'],
    quote: '“¿Quién puso cuánto?” “Déjame revisar mi libreta.”',
    afterHeading: 'Inversionistas y reparto de utilidades',
    profit: 'Utilidad por repartir',
    profitValue: 'Rs 12,00,000',
    names: ['Inversionista A', 'Inversionista B', 'Inversionista C', 'Inversionista D'],
    note: 'La parte y el pago de cada inversionista, siempre al día.',
  },
  reports: {
    beforeHeading: 'Reportes armados a mano cada mes',
    chips: ['month_end_v9.xlsx', 'pivot copy (2).xlsx'],
    quote: 'El contador pregunta. Usted pierde el fin de semana.',
    afterHeading: 'Reportes con un clic',
    title: 'Cobranza por mes',
    exports: ['PDF', 'Excel', 'Imprimir'],
    note: 'Imprima o exporte cuando un socio, un inversionista o el contador lo pida.',
  },
}
export default whyTabs
