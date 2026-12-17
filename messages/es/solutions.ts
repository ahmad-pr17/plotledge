import type { Messages } from '@/i18n/messages'

const solutions: Messages['solutions'] = {
  heading: 'Soluciones',
  homeTitle: 'Hecho para la forma en que trabajan los negocios de lotes',
  homeLead: 'Elige la tarea que necesitas y mira cómo la resuelve Plot Ledge.',
  breadcrumbHome: 'Inicio',
  breadcrumbFeatures: 'Funciones',
  demo: 'Agendar una demostración gratis',
  whatsapp: 'Chatear por WhatsApp',
  trialNote: 'Prueba gratis de 15 días. Planes desde Rs 10,000 al mes.',
  faqHeading: 'Preguntas frecuentes',
  relatedHeading: 'Relacionado',
  allFeatures: 'Todas las funciones',
  cta: { title: 'Velo con tus propios lotes.', text: 'Agenda una demostración gratis y armamos contigo un proyecto, una venta y un plan de cuotas.' },
  pages: {
    'plot-management-software': {
      title: 'Software de gestión de lotes para Pakistán',
      description: 'Software para corredores de lotes en Pakistán: proyectos, lotes, ventas, cuotas y recibos en un solo sistema. Prueba gratis de 15 días. Desde Rs 10,000 al mes.',
      h1: 'Software de gestión de lotes para corredores inmobiliarios en Pakistán',
      lead: 'Plot Ledge reúne cada proyecto, lote, comprador y pago en un solo lugar, para que dejes de armar la verdad con hojas de Excel, libretas y chats de WhatsApp.',
      sections: [
        { heading: 'Sabe qué está libre, apartado y vendido', body: 'Crea proyectos, manzanas y lotes con sus medidas, categorías y precios. Un plano en vivo muestra el estado de cada lote, y los conteos se actualizan al guardar las ventas. El número de lote es único dentro de su proyecto y manzana, así que nunca se vende dos veces el mismo lote por error.' },
        { heading: 'Un solo registro por cada venta', body: 'Una venta une al comprador, al vendedor y al lote con el precio, la comisión y la utilidad. Guarda tus planes de pago habituales como plantillas y aplícalos con un clic.' },
        { heading: 'Cada pago queda registrado', body: 'Cada pago recibe un recibo numerado con el comprobante del banco adjunto, y el libro del cliente muestra lo que ha pagado un comprador en cualquier momento.' },
      ],
      faqs: [
        { q: '¿Qué es un software de gestión de lotes?', a: 'Es un sistema que registra en un solo lugar tu inventario (proyectos, manzanas y lotes), tus ventas y tus cobros. Plot Ledge suma planes de cuotas, recibos, libro del cliente y reportes pensados para cómo trabajan los negocios de lotes en Pakistán.' },
        { q: '¿Cuánto cuesta Plot Ledge?', a: 'Los planes empiezan en Rs 10,000 al mes con Silver. Gold cuesta Rs 40,000 al mes, y Enterprise es una cotización a la medida. Todos los planes inician con una prueba gratis de 15 días.' },
        { q: '¿Puedo pasar mis datos actuales de Excel?', a: 'Sí. Los clientes y los lotes se pueden importar desde Excel o CSV, con una vista previa antes de guardar nada. Los pagos se capturan en el sistema para que se asienten bien en el libro. La importación masiva está en el plan Gold y superiores.' },
        { q: '¿Funciona en el celular?', a: 'Sí. Plot Ledge se instala en el celular desde un enlace, como una aplicación, sin pasar por una tienda de apps.' },
      ],
    },
    'housing-society-management-software': {
      title: 'Software para administrar fraccionamientos',
      description: 'Administra proyectos, manzanas, lotes, cartas de asignación, cuotas e inversionistas en un solo sistema hecho para desarrolladores de Pakistán. Prueba gratis de 15 días.',
      h1: 'Software para administrar fraccionamientos y desarrolladores',
      lead: 'Lleva un proyecto de vivienda desde el primer lote capturado hasta la última cuota: inventario, cartas de asignación, cobranza y participación de inversionistas, con registro de quién hizo qué.',
      sections: [
        { heading: 'Un inventario que coincide con el terreno', body: 'Proyectos, manzanas y lotes, con categorías de esquina, frente a parque y comercial, y un precio para cada uno. Los departamentos tienen pisos y unidades, y una venta puede incluir un piso, varios o todos.' },
        { heading: 'Cartas de asignación y contratos', body: 'Cartas de asignación numeradas con texto que puedes editar, contratos de compraventa, y cartas de estado de cuenta y de liberación, con el formato de los formularios de negocio de verdad.' },
        { heading: 'Cobranza y participación de inversionistas', body: 'Los planes de cuotas se cubren en orden, los recibos van numerados y los pagos de inventario se pueden repartir entre inversionistas para que el saldo de cada quien quede claro.' },
        { heading: 'Equipos, sucursales y control', body: 'Da a cada persona el acceso que su trabajo necesita, opera más de una sucursal y conserva un registro de auditoría de las acciones delicadas.' },
      ],
      faqs: [
        { q: '¿Puedo administrar varios proyectos y manzanas?', a: 'Sí. Puedes agregar tantos proyectos como permita tu plan (5 en Silver, 25 en Gold, ilimitados en Enterprise), cada uno con sus manzanas y lotes.' },
        { q: '¿Emite cartas de asignación?', a: 'Sí. Las cartas de asignación van numeradas, el texto es editable, y una cesión anula la carta del titular anterior para que el nuevo titular reciba una nueva.' },
        { q: '¿Los inversionistas pueden ver su participación?', a: 'Tú registras a los inversionistas, repartes entre ellos los pagos de inventario y ves el saldo de cada uno. Esto está en el plan Gold y superiores.' },
        { q: '¿Los clientes pueden consultar su propia cuenta?', a: 'Sí. Un portal del cliente permite a los compradores iniciar sesión con su número de identificación y ver sus ventas, pagos y libro.' },
      ],
    },
    'installment-management-software': {
      title: 'Software para administrar cuotas',
      description: 'Cobra las cuotas de tus lotes sin huecos: los pagos cubren el plan en orden, los recibos van numerados y los recordatorios de atraso salen por WhatsApp. Pruébalo gratis 15 días.',
      h1: 'Software de cuotas para ventas de inmuebles',
      lead: 'Las ventas de lotes viven de las cuotas. Plot Ledge mantiene correcto el calendario, registra cada pago contra él y te muestra quién va atrasado.',
      sections: [
        { heading: 'Un calendario que siempre cuadra', body: 'Los pagos cubren el plan desde la primera cuota sin pagar, sin huecos. Si un comprador paga más de una cuota, el excedente pasa a las siguientes cuotas pendientes. El enganche se lleva aparte de las cuotas.' },
        { heading: 'Recibos y comprobantes de cada pago', body: 'Cada pago recibe un recibo numerado que puede mostrar el monto con letra y el saldo corriente. Los comprobantes del banco y las imágenes de cheques quedan adjuntos al pago.' },
        { heading: 'Da seguimiento a lo vencido', body: 'Un solo reporte enlista cada cuota vencida, con un recordatorio de WhatsApp ya redactado y un correo de recordatorio listo para enviar.' },
      ],
      faqs: [
        { q: '¿Cómo maneja Plot Ledge a un comprador que paga de más?', a: 'El excedente pasa a las siguientes cuotas pendientes, en orden, para que el calendario se mantenga consistente.' },
        { q: '¿Envía recordatorios por sí solo?', a: 'Plot Ledge abre WhatsApp con el mensaje de recordatorio ya escrito, y puede enviar un correo de recordatorio. El mensaje de WhatsApp lo envías tú. No envía mensajes de WhatsApp de forma automática.' },
        { q: '¿Puedo imprimir un estado de cuenta para un comprador?', a: 'Sí. El libro del cliente se imprime en PDF con los pagos listados por número de cuota.' },
        { q: '¿Y si un pago se capturó mal?', a: 'Un pago nunca se borra en silencio. Anularlo lo revierte exactamente y deja un registro en la bitácora de auditoría.' },
      ],
    },
    'real-estate-crm-pakistan': {
      title: 'CRM inmobiliario para Pakistán',
      description: 'Un CRM inmobiliario para agencias de Pakistán: prospectos de Facebook e Instagram, consultas de WhatsApp, recordatorios de seguimiento y paso a venta. Plan Gold, prueba de 15 días.',
      h1: 'Un CRM inmobiliario para agencias de bienes raíces de Pakistán',
      lead: 'Atiende cada consulta, da seguimiento a tiempo y convierte un prospecto en cliente y en venta dentro del mismo sistema que guarda tus lotes y pagos.',
      sections: [
        { heading: 'Los prospectos de tus anuncios llegan solos', body: 'Conecta tu página de Facebook y los prospectos de tus anuncios de Facebook e Instagram llegan a Plot Ledge y se asignan a tu equipo. Ve prospectos, clientes, ventas e ingresos por campaña, con gasto en anuncios, costo por prospecto y retorno de la inversión publicitaria.' },
        { heading: 'Consultas desde WhatsApp, Messenger e Instagram', body: 'Quienes escriben a tu número conectado de WhatsApp Business o a tu página se vuelven prospectos, con sus mensajes guardados en el prospecto.' },
        { heading: 'Seguimientos que no se olvidan', body: 'Fija el siguiente seguimiento de un prospecto, y un contador rojo con lo pendiente para hoy y lo atrasado aparece en el menú de Prospectos. Convierte un prospecto en cliente en un solo paso, y los duplicados se detectan por número de teléfono.' },
      ],
      faqs: [
        { q: '¿Qué plan incluye el módulo de prospectos?', a: 'Los prospectos, los anuncios de clientes potenciales de Meta y la captura de WhatsApp están en el plan Gold y superiores.' },
        { q: '¿Responde a los prospectos automáticamente?', a: 'Todavía no. Plot Ledge captura los prospectos y mensajes entrantes. No envía respuestas, plantillas ni recibos.' },
        { q: '¿Puedo importar una lista de prospectos que ya tengo?', a: 'Sí. Importa un archivo CSV o de Excel, con asignación automática a tu equipo y detección de duplicados por número de teléfono.' },
        { q: '¿Modifica mis anuncios de Facebook?', a: 'No. El gasto en anuncios es de solo lectura. Plot Ledge lee las cifras y no edita tus campañas.' },
      ],
    },
    'property-dealer-accounting-software': {
      title: 'Contabilidad para corredores inmobiliarios',
      description: 'Libros de clientes, cuentas entre corredores, saldos de inversionistas, comisiones y reportes para negocios de lotes. Exporta a Excel o PDF con un clic. Prueba gratis de 15 días.',
      h1: 'Software de contabilidad para corredores y desarrolladores inmobiliarios',
      lead: 'Sabe cuánto debe cada comprador, cuánto se le debe a cada corredor e inversionista y cuánto ganó tu negocio, sin reconstruirlo con libretas a fin de mes.',
      sections: [
        { heading: 'Libros de clientes en los que puedes confiar', body: 'Cada pago que ha hecho un cliente, del más reciente al más antiguo, con búsqueda y listo para imprimir. Las ediciones y eliminaciones quedan en el registro de auditoría.' },
        { heading: 'Corredores, inversionistas y comisiones', body: 'Lleva la posición corriente entre corredores con vouchers y comprobantes, reparte pagos entre inversionistas y captura la comisión como un total por venta. Cada vendedor tiene una cartera con sus ganancias.' },
        { heading: 'Reportes, exportaciones y libros', body: 'Reportes en PDF y Excel, exportación de tus propios datos en todos los planes, respaldos en Gold y superiores, y un libro mayor de partida doble con préstamos e inversiones en Enterprise.' },
      ],
      faqs: [
        { q: '¿Puedo exportar mis datos?', a: 'Sí. Clientes, ventas, pagos, lotes, prospectos, inversionistas y el libro se pueden exportar a Excel o CSV en todos los planes.' },
        { q: '¿Hay un libro mayor de partida doble?', a: 'Sí, en el plan Enterprise, junto con préstamos e inversiones y registros de comprobantes.' },
        { q: '¿Cómo se maneja la comisión del corredor?', a: 'La comisión es un total único capturado por venta y se paga con los primeros pagos. No hay un porcentaje fijo incluido.' },
        { q: '¿Mi contador puede tener su propio acceso?', a: 'Sí. Los contadores tienen su propio rol, y puedes otorgar o quitar permisos individuales.' },
      ],
    },
    'plot-file-transfer-and-allotment-software': {
      title: 'Cesión de lotes y cartas de asignación',
      description: 'Gestiona cesiones de lotes, cancelaciones, reembolsos y cartas de asignación con documentos numerados y un historial completo. Hecho para corredores de Pakistán.',
      h1: 'Cesiones, cancelaciones y cartas de asignación de lotes, con registro',
      lead: 'Las ventas cambian después de firmarse. Plot Ledge maneja como se debe las cesiones, cancelaciones y reembolsos, numera cada documento y conserva el historial.',
      sections: [
        { heading: 'Cede un expediente a un nuevo titular', body: 'Una cesión reasigna la misma venta al nuevo cliente, así que sus pagos y su saldo se quedan en ella. La carta de asignación del titular anterior se anula y el nuevo titular recibe una nueva.' },
        { heading: 'Cancela y reembolsa con un motivo', body: 'Cancela una venta con un motivo obligatorio y una deducción que se decide caso por caso, y emite un voucher de reembolso numerado. Una venta cancelada se puede reactivar.' },
        { heading: 'Un historial que nadie reescribe en silencio', body: 'Cada cancelación, reembolso, cesión y reactivación se anota en el historial de la venta y en el registro de auditoría, con quién lo hizo y cuándo.' },
      ],
      faqs: [
        { q: '¿Qué pasa con los pagos cuando se cede un expediente?', a: 'La venta se reasigna, así que los pagos y el saldo se quedan en ella.' },
        { q: '¿Las cartas de asignación van numeradas?', a: 'Sí. Las cartas de asignación, los recibos y los vouchers de reembolso tienen cada uno su propia numeración, sin huecos.' },
        { q: '¿Quién puede cancelar o reembolsar una venta?', a: 'Por defecto, los administradores y los contadores, y puedes otorgar o quitar el permiso a personas en particular.' },
        { q: '¿Qué plan incluye esto?', a: 'Cancelar, ceder y ajustar están en el plan Gold y superiores.' },
      ],
    },
  },
}

export default solutions
