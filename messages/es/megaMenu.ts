import type { Messages } from '@/i18n/messages'

const megaMenu: Messages['megaMenu'] = {
  ariaLabel: 'Todas las funciones',
  goldTag: 'Gold',
  browseAll: 'Ver todas las funciones',
  groups: [
    { title: 'Inventario', items: [
      { title: 'Proyectos, bloques y lotes', desc: 'Pisos, unidades y categorías de lotes' },
      { title: 'Plano en vivo', desc: 'Vea qué está libre, apartado o vendido' },
      { title: 'Importación masiva', desc: 'Lotes y clientes desde Excel o CSV' },
    ] },
    { title: 'Ventas', items: [
      { title: 'Operaciones y clientes', desc: 'Comprador, lote, precio y utilidad en un solo registro' },
      { title: 'Plantillas de plan de pagos', desc: 'Guarde un plan una vez y úselo en cualquier operación' },
      { title: 'Cancelar, transferir, ajustar', desc: 'Cambios en operaciones con historial de auditoría' },
      { title: 'Cartera del vendedor', desc: 'Comisiones y desempeño del equipo' },
    ] },
    { title: 'Cobranza', items: [
      { title: 'Planes de mensualidades', desc: 'Los pagos cubren el plan en orden' },
      { title: 'Recibos y comprobantes', desc: 'Folios de recibo únicos, comprobantes adjuntos' },
      { title: 'Libro del cliente', desc: 'Con búsqueda, lo más reciente primero, listo en PDF' },
      { title: 'Recordatorios de vencidas', desc: 'Seguimiento por WhatsApp y correo' },
    ] },
    { title: 'Finanzas', items: [
      { title: 'Inversionistas y reparto de utilidades', desc: 'La parte de cada inversionista, siempre al día' },
      { title: 'Cuentas mutuas entre agentes', desc: 'Quién le debe a quién, con comprobantes' },
      { title: 'Reportes y exportaciones', desc: 'PDF, Excel e impresión' },
      { title: 'Libro mayor', desc: 'Préstamos y partida doble' },
    ] },
    { title: 'Prospectos', gold: true, items: [
      { title: 'Anuncios de Facebook e Instagram', desc: 'Los prospectos llegan y se asignan' },
      { title: 'Captura de WhatsApp', desc: 'Los mensajes se vuelven prospectos' },
      { title: 'Recordatorios de seguimiento', desc: 'Pendientes y vencidos, contados por usted' },
    ] },
    { title: 'Documentos y portal', items: [
      { title: 'Contratos y cartas', desc: 'Cartas de venta, de recordatorio y de liberación' },
      { title: 'Portal del cliente', desc: 'Los compradores ven sus operaciones y pagos' },
    ] },
    { title: 'Plataforma', items: [
      { title: 'Roles y sucursales', desc: 'Propietario, contador, agente, por sucursal' },
      { title: 'Marca propia y dominio', desc: 'Su nombre, sus colores y su dominio' },
      { title: 'App móvil', desc: 'Se instala desde un enlace, funciona sin conexión' },
      { title: 'Bitácora de auditoría', desc: 'Se registran las acciones sensibles' },
    ] },
  ],
  promo: { title: 'Vea sus propios lotes en Plot Ledge.', text: 'Una demo de 20 minutos con sus planes y mensualidades.', cta: 'Agendar una demo gratuita' },
}
export default megaMenu
