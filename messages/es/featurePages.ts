import type { Messages } from '@/i18n/messages'

const featurePages: Messages['featurePages'] = {
  eyebrow: 'Funciones',
  indexTitle: 'Todas las funciones de Plot Ledge',
  indexLead: 'Todo lo que necesita un negocio de lotes, desde el primer registro del inventario hasta el último recibo. Elige una función para ver qué hace.',
  indexMetaTitle: 'Todas las funciones',
  breadcrumbHome: 'Inicio',
  breadcrumbFeatures: 'Funciones',
  breadcrumbLabel: 'Ruta de navegación',
  tiers: { gold: 'Plan Gold y superiores', enterprise: 'Plan Enterprise' } as Record<string, string>,
  sectionPoints: 'Qué puedes hacer',
  sectionSteps: 'Cómo funciona',
  sectionNote: 'Conviene saber',
  sectionInApp: 'En la aplicación',
  sectionMore: 'Más en {group}',
  sectionAll: 'Explora otras funciones',
  allFeatures: 'Todas las funciones',
  cta: { title: 'Velo con tus propios lotes.', text: 'Agenda una demostración gratis y armamos contigo un proyecto, una venta y un plan de cuotas.', demo: 'Agendar una demostración gratis', whatsapp: 'Chatear por WhatsApp' },
  pages: {
    'projects-blocks-plots': {
      headline: 'Todos tus proyectos, manzanas y lotes en un solo inventario.',
      summary: 'Crea proyectos, manzanas y lotes con sus medidas, categorías y precios. Los departamentos también tienen pisos y unidades.',
      points: [
        { title: 'Proyectos, manzanas y lotes', text: 'Agrupa los lotes por proyecto y manzana. El número de lote es único dentro de su proyecto y manzana, así que no hay registros duplicados.' },
        { title: 'Categorías de lote', text: 'Marca los lotes como estándar, esquina, frente a parque o comercial, cada uno con su propio precio.' },
        { title: 'Departamentos con pisos', text: 'Agrega pisos y unidades con un precio por piso. Una venta puede incluir un piso, varios o todos.' },
      ],
      steps: [
        { title: 'Crea el proyecto', text: 'Agrega el proyecto y divídelo en manzanas.' },
        { title: 'Agrega los lotes', text: 'Captura números, medidas, categorías y precios, o impórtalos desde una hoja.' },
        { title: 'Deja que las ventas actualicen el estado', text: 'Los lotes pasan a apartados o vendidos al guardar las ventas, así tus cuentas siempre cuadran.' },
      ],
    },
    'plan-map': {
      headline: 'Mira de un vistazo qué está libre, apartado o vendido.',
      summary: 'Un plano interactivo en vivo de cada proyecto, con colores por estado, para que nadie tenga que preguntar qué lotes quedan.',
      points: [
        { title: 'Colores de estado en vivo', text: 'Los lotes disponibles, apartados y vendidos tienen colores distintos y se actualizan cuando cambian las ventas.' },
        { title: 'Números en el orden en que se leen', text: 'Los números de lote se ordenan de forma natural: el lote 2 va antes que el 10.' },
        { title: 'Solicitudes de inventario', text: 'Los miembros del equipo pueden pedir un lote dentro del sistema en lugar de apartarlo por chat.' },
      ],
      steps: [
        { title: 'Abre un proyecto', text: 'Elige el proyecto o la manzana que quieres ver.' },
        { title: 'Lee los colores', text: 'Los lotes libres, apartados y vendidos aparecen en un solo plano.' },
        { title: 'Revisa antes de prometer', text: 'Mira el plano antes de decirle a un comprador que un lote está disponible.' },
      ],
    },
    'bulk-import': {
      headline: 'Pasa tus clientes y lotes desde Excel o CSV.',
      summary: 'Lleva tus hojas actuales a Plot Ledge en lugar de volver a capturarlas.',
      points: [
        { title: 'Clientes y lotes', text: 'Importa ambos desde archivos de Excel o CSV, con las plantillas incluidas.' },
        { title: 'Vista previa antes de guardar', text: 'Revisa primero lo que se va a importar. La importación es todo o nada, salvo que elijas omitir las filas no válidas.' },
        { title: 'Se detectan los duplicados', text: 'La detección de duplicados evita que el mismo cliente o lote se agregue dos veces.' },
      ],
      steps: [
        { title: 'Descarga la plantilla', text: 'Llena tus clientes o lotes en las mismas columnas.' },
        { title: 'Sube y revisa', text: 'Revisa la vista previa y corrige las filas marcadas.' },
        { title: 'Confirma la importación', text: 'Todo se carga en un solo paso, y la importación queda registrada en el registro de auditoría.' },
      ],
      note: 'Los pagos no se importan. Hay que capturarlos para que se asienten en el libro con su comisión. Disponible en el plan Gold y superiores.',
    },
    'deals-customers': {
      headline: 'Comprador, lote, precio y utilidad en un solo registro.',
      summary: 'Cada venta es una operación que une al cliente, al vendedor y al lote o lotes, con el precio y la utilidad.',
      points: [
        { title: 'Clientes con sus datos', text: 'Guarda CNIC, teléfono, dirección, estado y origen de cada cliente.' },
        { title: 'Un registro por venta', text: 'Una venta reúne al comprador, al vendedor, el lote o lotes, el precio de venta y el estado de la venta.' },
        { title: 'Comisión y cargos', text: 'Captura la comisión del corredor como un total por venta. Cargos como permiso de planeación o topografía se registran aparte del precio del lote.' },
      ],
      steps: [
        { title: 'Agrega al cliente', text: 'Crea al cliente una sola vez y reutilízalo en cada venta.' },
        { title: 'Crea la venta', text: 'Elige el lote o lotes, el vendedor, el precio y el plan de pagos.' },
        { title: 'Comparte el perfil de la venta', text: 'Imprime o envía un perfil de la venta en PDF.' },
      ],
    },
    'payment-plan-templates': {
      headline: 'Guarda un plan de pagos una vez. Úsalo en cualquier venta.',
      summary: 'Crea como plantillas los planes que ofreces y aplica uno a una venta con un clic, en lugar de capturar cada cuota.',
      points: [
        { title: 'Plantillas para tus planes de siempre', text: 'Guarda un plan una vez y aplícalo a cualquier venta.' },
        { title: 'Planes de pago mixtos', text: 'Combina un enganche, cuotas y otros pagos en un solo plan.' },
        { title: 'Un resumen en vivo', text: 'Mira los totales y el calendario mientras armas el plan, antes de guardarlo.' },
      ],
      steps: [
        { title: 'Arma el plan', text: 'Define el enganche, el número de cuotas y sus montos.' },
        { title: 'Guárdalo como plantilla', text: 'Ponle un nombre que tu equipo reconozca.' },
        { title: 'Aplícalo a una venta', text: 'Elige la plantilla al crear la venta y ajústala si hace falta.' },
      ],
    },
    'deal-changes': {
      headline: 'Cancela, transfiere o ajusta una venta, con registro de todo.',
      summary: 'Las ventas reales cambian. Plot Ledge maneja bien las cancelaciones, los reembolsos y las transferencias, y conserva el historial.',
      points: [
        { title: 'Cancelaciones y reembolsos', text: 'Cancela una venta con un motivo obligatorio y una deducción definida caso por caso, y emite un comprobante de reembolso numerado.' },
        { title: 'Transferencias', text: 'Transfiere un expediente a un cliente nuevo. Se reasigna la misma venta, así que sus pagos y su saldo se quedan con ella.' },
        { title: 'Un historial en cada venta', text: 'Cada cancelación, reembolso, transferencia y reactivación queda en el historial de la venta y en el registro de auditoría.' },
      ],
      steps: [
        { title: 'Abre la venta', text: 'Elige cancelar, reembolsar, transferir o reactivar.' },
        { title: 'Captura los datos', text: 'Indica el motivo y cualquier deducción. En una transferencia se nombra al nuevo titular.' },
        { title: 'Imprime los documentos', text: 'Los comprobantes de reembolso y la nueva carta de asignación se numeran solos.' },
      ],
      note: 'Una transferencia anula la carta de asignación del titular anterior, así que el nuevo titular recibe una nueva. Disponible en el plan Gold y superiores.',
    },
    'salesperson-wallet': {
      headline: 'Comisiones y desempeño del equipo, sin libreta.',
      summary: 'Cada vendedor tiene una cartera con sus ganancias, y tú ves cómo va todo el equipo.',
      points: [
        { title: 'Una cartera por vendedor', text: 'La comisión se paga con los primeros pagos de una venta y aparece en la cartera del vendedor.' },
        { title: 'Solo sus propias ventas', text: 'Un vendedor ve solo sus ventas y su cartera, no toda la empresa.' },
        { title: 'Desempeño del equipo', text: 'Compara a los vendedores y revisa el historial de movimientos de todas las ventas.' },
      ],
      steps: [
        { title: 'Asigna la venta', text: 'Elige al vendedor al crearla.' },
        { title: 'Captura la comisión', text: 'Escribe una comisión total para la venta. No hay un porcentaje fijo.' },
        { title: 'Sigue la cartera', text: 'Mira cómo crecen las ganancias conforme entran los pagos.' },
      ],
      note: 'Disponible en el plan Gold y superiores.',
    },
    'installment-plans': {
      headline: 'Los pagos llenan el plan en orden, sin huecos.',
      summary: 'Planes de cuotas que se mantienen ordenados solos: cada pago cae donde debe y el calendario siempre es correcto.',
      points: [
        { title: 'Se llena en orden', text: 'Los pagos llenan el plan desde la primera cuota sin pagar, sin dejar huecos.' },
        { title: 'El excedente se traslada', text: 'Si un comprador paga más que una cuota, el sobrante pasa a las siguientes cuotas pendientes.' },
        { title: 'El enganche va aparte', text: 'El enganche se registra por separado de las cuotas.' },
      ],
      steps: [
        { title: 'Elige o arma el plan', text: 'Usa una plantilla guardada o define el plan en la venta.' },
        { title: 'Registra cada pago', text: 'Captura el pago cuando llegue. El plan se actualiza solo.' },
        { title: 'Mira qué toca pagar', text: 'Las cuotas pagadas, pendientes y vencidas se marcan con claridad.' },
      ],
    },
    'receipts-slips': {
      headline: 'Un recibo por cada pago, con el comprobante adjunto.',
      summary: 'Cada pago recibe un recibo único, y la boleta del banco o la imagen del cheque se queda con él.',
      points: [
        { title: 'Recibos numerados', text: 'Los números de recibo van en orden y sin huecos, y un recibo puede mostrar el monto en letra y el saldo corriente.' },
        { title: 'Boletas y cheques adjuntos', text: 'Adjunta la boleta del banco o la imagen del cheque al pago que le corresponde, con los datos del comprobante y del instrumento.' },
        { title: 'Pagos divididos entre lotes', text: 'Divide un pago entre varios lotes cuando un comprador tiene más de uno.' },
      ],
      steps: [
        { title: 'Registra el pago', text: 'Captura el monto, el lote o lotes y los datos del instrumento.' },
        { title: 'Adjunta la boleta', text: 'Sube la boleta o la imagen del cheque.' },
        { title: 'Entrega el recibo', text: 'Imprime o comparte un recibo numerado en PDF.' },
      ],
      note: 'Un pago nunca se borra en silencio. Anularlo lo revierte exactamente y deja un registro.',
    },
    'client-ledger': {
      headline: 'Toda la historia de un cliente, en un libro donde se puede buscar.',
      summary: 'Cada pago que ha hecho un cliente, del más reciente al más antiguo, listo para imprimir cuando pregunte “¿cuánto he pagado?”.',
      points: [
        { title: 'Busca y encuentra', text: 'Busca en el libro por cliente y ve primero los pagos más recientes.' },
        { title: 'Recibos de pago global', text: 'Recibe un pago global de un cliente y distribúyelo entre sus lotes.' },
        { title: 'Un PDF cuando lo pidan', text: 'Imprime el libro en PDF, con los pagos listados por número de cuota.' },
      ],
      steps: [
        { title: 'Encuentra al cliente', text: 'Busca por nombre o por expediente.' },
        { title: 'Lee el libro', text: 'Mira cada pago, su recibo y cuánto falta.' },
        { title: 'Imprímelo o compártelo', text: 'Entrega un PDF limpio en lugar de buscar entre chats.' },
      ],
      note: 'Las ediciones y eliminaciones quedan en el registro de auditoría, así que puedes confiar en el libro.',
    },
    'overdue-reminders': {
      headline: 'Cobra las cuotas vencidas sin buscar números.',
      summary: 'Un reporte de vencidos muestra quién va atrasado, con un recordatorio listo para enviar.',
      points: [
        { title: 'Una sola lista de vencidos', text: 'Ve todas las cuotas vencidas en un solo reporte.' },
        { title: 'Recordatorio de WhatsApp listo', text: 'Abre WhatsApp con el mensaje de recordatorio ya escrito.' },
        { title: 'Correo de recordatorio', text: 'Envía un correo de recordatorio desde la misma pantalla.' },
      ],
      steps: [
        { title: 'Abre el reporte de vencidos', text: 'Mira quién va atrasado y por cuánto.' },
        { title: 'Envía el recordatorio', text: 'Toca para abrir el mensaje de WhatsApp o enviar el correo.' },
        { title: 'Registra el pago', text: 'Cuando el comprador paga, la cuota se salda y sale de la lista.' },
      ],
      note: 'Los recordatorios se abren en WhatsApp para que tú los envíes. Plot Ledge no envía mensajes de WhatsApp por sí solo.',
    },
    'investors-profit-split': {
      headline: 'La parte de cada inversionista, siempre al día.',
      summary: 'Registra quién puso dinero, divide los pagos del inventario entre los inversionistas y mira el saldo de cada uno.',
      points: [
        { title: 'Inversionistas registrados', text: 'Guarda a cada inversionista y lo que ha aportado.' },
        { title: 'Pagos divididos entre inversionistas', text: 'Divide un pago del inventario entre inversionistas, para que las partes nunca se calculen con calculadora.' },
        { title: 'Saldos en cualquier momento', text: 'Mira el saldo de cada inversionista cuando un socio lo pida.' },
      ],
      steps: [
        { title: 'Agrega a los inversionistas', text: 'Registra a cada inversionista y su aportación.' },
        { title: 'Divide los pagos', text: 'Reparte los pagos del inventario entre ellos.' },
        { title: 'Comparte los saldos', text: 'Muestra a cada inversionista cómo va.' },
      ],
      note: 'Disponible en el plan Gold y superiores.',
    },
    'dealer-mutuals': {
      headline: 'Quién le debe a quién entre corredores, con comprobantes.',
      summary: 'Cuando los corredores comparten expedientes y dinero, las cuentas mutuas se enredan rápido. Mantenlas claras, con comprobantes y pruebas.',
      points: [
        { title: 'Quién le debe a quién', text: 'Lleva la posición al día entre corredores, para que nadie dependa de la memoria.' },
        { title: 'Comprobantes y pruebas', text: 'Adjunta comprobantes y pruebas para cuadrar los proyectos.' },
        { title: 'PDF de resumen', text: 'Imprime un resumen de la parte de cada corredor y un resumen total por corredor.' },
      ],
      steps: [
        { title: 'Registra el intercambio', text: 'Captura lo que se movió entre corredores.' },
        { title: 'Adjunta la prueba', text: 'Agrega el comprobante o la prueba al saldo.' },
        { title: 'Imprime el resumen', text: 'Entrega un PDF a la hora de liquidar.' },
      ],
      note: 'Disponible en el plan Gold y superiores.',
    },
    'reports-exports': {
      headline: 'Imprime o exporta cuando lo pida un socio, un inversionista o el contador.',
      summary: 'Reportes y exportaciones listos con un clic, en PDF y Excel.',
      points: [
        { title: 'PDF y Excel', text: 'PDF del libro, PDF de comprobantes y exportaciones a Excel.' },
        { title: 'Exporta tus propios datos', text: 'Exporta clientes, ventas, pagos, lotes, prospectos, inversionistas y el libro a Excel o CSV, en todos los planes.' },
        { title: 'Respaldos', text: 'Descarga un respaldo completo de tus datos en Excel o JSON en Gold y superiores.' },
      ],
      steps: [
        { title: 'Elige el reporte', text: 'Escoge el libro, un comprobante o una exportación de datos.' },
        { title: 'Descarga o imprime', text: 'Obtén un PDF o una hoja de cálculo.' },
        { title: 'Envíalo', text: 'Compártelo con quien lo pidió.' },
      ],
      note: 'Enterprise agrega reportes consolidados entre sucursales.',
    },
    'general-ledger': {
      headline: 'Préstamos, inversiones y un libro mayor de partida doble.',
      summary: 'Para negocios más grandes que necesitan una contabilidad real junto a sus ventas de lotes.',
      points: [
        { title: 'Libro de partida doble', text: 'Un libro mayor que registra los dos lados de cada asiento.' },
        { title: 'Préstamos e inversiones', text: 'Lleva el control de los préstamos recibidos u otorgados y de las inversiones hechas.' },
        { title: 'Registros de boletas', text: 'Guarda los registros de boletas e impórtalos desde Excel.' },
      ],
      steps: [
        { title: 'Registra el asiento', text: 'Asienta el préstamo, la inversión o el pago.' },
        { title: 'Concilia las boletas', text: 'Importa los registros de boletas desde Excel y vincúlalos.' },
        { title: 'Revisa los libros', text: 'Consulta el libro cuando tu contador lo necesite.' },
      ],
      note: 'Disponible en el plan Enterprise.',
    },
    'meta-lead-ads': {
      headline: 'Los prospectos de Facebook e Instagram llegan solos.',
      summary: 'Conecta tu página de Facebook y los prospectos de tus anuncios llegan a Plot Ledge y se asignan a tu equipo.',
      points: [
        { title: 'Los prospectos llegan automáticamente', text: 'Los prospectos de los anuncios de clientes potenciales de Facebook e Instagram se agregan y se asignan a tu equipo sin copiar una hoja.' },
        { title: 'Mira qué entrega cada campaña', text: 'Prospectos, contactos, clientes, ventas e ingresos por origen y por campaña, en cualquier rango de fechas.' },
        { title: 'Costo por prospecto y por cliente', text: 'Mira el gasto en anuncios por campaña con el costo por prospecto, el costo por cliente y el retorno de la inversión publicitaria.' },
      ],
      steps: [
        { title: 'Conecta tu página', text: 'Inicia sesión con Facebook y elige la página y la cuenta publicitaria.' },
        { title: 'Los prospectos fluyen', text: 'Los prospectos nuevos llegan y se asignan. También se pueden importar los de los últimos 90 días.' },
        { title: 'Síguelos hasta la venta', text: 'Contacta, convierte en cliente y abre la venta desde el mismo prospecto.' },
      ],
      note: 'El gasto en anuncios es de solo lectura. Plot Ledge no cambia tus anuncios. Disponible en el plan Gold y superiores.',
    },
    'whatsapp-capture': {
      headline: 'Los mensajes a tu número de WhatsApp se vuelven prospectos.',
      summary: 'Quienes escriben a tu número de WhatsApp Business conectado se agregan como prospectos, con sus mensajes guardados en el prospecto.',
      points: [
        { title: 'Los mensajes se vuelven prospectos', text: 'Un remitente nuevo se agrega automáticamente como prospecto.' },
        { title: 'La conversación queda adjunta', text: 'Sus mensajes se guardan en el prospecto, dentro de su historial.' },
        { title: 'También Messenger e Instagram', text: 'Los mensajes directos enviados a tu página conectada también se vuelven prospectos.' },
      ],
      steps: [
        { title: 'Conecta tu número', text: 'Vincula tu número de WhatsApp Business.' },
        { title: 'La gente te escribe', text: 'Cada remitente nuevo aparece como prospecto.' },
        { title: 'Asigna y da seguimiento', text: 'Pasa el prospecto a un vendedor y fija el siguiente seguimiento.' },
      ],
      note: 'Plot Ledge captura los mensajes entrantes. Todavía no envía respuestas, plantillas ni recibos. Disponible en el plan Gold y superiores.',
    },
    'follow-up-reminders': {
      headline: 'Nunca pierdas un prospecto por una llamada olvidada.',
      summary: 'Cada prospecto puede tener una fecha de seguimiento, y el sistema cuenta lo que toca atender.',
      points: [
        { title: 'Fechas de seguimiento', text: 'Fija el siguiente seguimiento en un prospecto y conserva el historial de cada cambio de estado.' },
        { title: 'Un contador que te encuentra', text: 'Un número rojo con los seguimientos de hoy y los atrasados aparece en el menú de Prospectos. Cada vendedor ve los suyos.' },
        { title: 'De prospecto a cliente', text: 'Convierte un prospecto en cliente en un solo paso. Los duplicados se detectan por número de teléfono y se pueden fusionar.' },
      ],
      steps: [
        { title: 'Registra la llamada', text: 'Anota lo que pasó y fija la fecha del siguiente seguimiento.' },
        { title: 'Mira el contador', text: 'El menú de Prospectos muestra lo que toca atender.' },
        { title: 'Convierte', text: 'Cuando el prospecto esté listo, conviértelo en cliente y abre la venta.' },
      ],
      note: 'Cada prospecto también tiene un enlace para chatear por WhatsApp con un clic. Los recordatorios se muestran en la aplicación. Las alertas por correo o notificación al responsable todavía no están hechas. Disponible en el plan Gold y superiores.',
    },
    'agreements-letters': {
      headline: 'Contratos de venta y cartas, listos para imprimir.',
      summary: 'Los documentos que necesita la venta de un lote, con el formato de los formularios de negocio de verdad.',
      points: [
        { title: 'Contrato de venta', text: 'Una carta de oferta y las condiciones de venta para cada operación.' },
        { title: 'Estados de cuenta y avisos', text: 'Cartas de estado de cuenta, recordatorio, incumplimiento y liberación.' },
        { title: 'Cartas de asignación', text: 'Cartas de asignación numeradas con texto que puedes editar, y una nota al pie para los recibos.' },
      ],
      steps: [
        { title: 'Elige el documento', text: 'Escoge el contrato o la carta de la venta.' },
        { title: 'Revisa los datos', text: 'Tus datos bancarios y el texto vienen de tu configuración.' },
        { title: 'Imprime o envía', text: 'Obtén un PDF limpio con formularios y tablas con líneas.' },
      ],
      note: 'Los documentos incluyen una regla de no recibir efectivo y tus datos bancarios.',
    },
    'customer-portal': {
      headline: 'Deja que los compradores consulten sus propias ventas y pagos.',
      summary: 'Un portal donde tus clientes ven cómo van, para que dejen de llamar a preguntar.',
      points: [
        { title: 'Inicio de sesión sencillo', text: 'Los clientes entran con su número de identificación. Se ignoran los guiones, los espacios y las mayúsculas.' },
        { title: 'Sus propias ventas', text: 'Solo ven sus propias ventas.' },
        { title: 'Pagos y libro', text: 'Ven sus pagos y su libro.' },
      ],
      steps: [
        { title: 'Comparte el enlace del portal', text: 'Dale a tus clientes tu dirección.' },
        { title: 'Inician sesión', text: 'Usan su número de identificación.' },
        { title: 'Ven lo más reciente', text: 'Cada pago que registras les aparece al instante.' },
      ],
    },
    'roles-branches': {
      headline: 'El acceso correcto para el dueño, el contador y el vendedor.',
      summary: 'Da a cada persona el acceso que su trabajo necesita, sucursal por sucursal.',
      points: [
        { title: 'Roles que encajan en una inmobiliaria', text: 'Administrador, contador y vendedor, con un rol de portal para los clientes. Los vendedores ven solo sus propias ventas.' },
        { title: 'Permisos por persona', text: 'Un conjunto de 32 permisos con valores predeterminados para cada rol, que puedes dar o quitar a una sola persona.' },
        { title: 'Sucursales', text: 'Maneja más de una sucursal, con asignación y acceso que siguen a la sucursal.' },
      ],
      steps: [
        { title: 'Agrega a tu equipo', text: 'Invita al personal y a los vendedores.' },
        { title: 'Define qué pueden hacer', text: 'Usa los valores predeterminados del rol y luego ajusta por persona.' },
        { title: 'Separa por sucursal', text: 'Agrega sucursales si tienes más de una oficina.' },
      ],
      note: 'Solo un administrador puede crear o cambiar a otro administrador. Los límites de sucursales dependen de tu plan.',
    },
    'white-label-domain': {
      headline: 'Tu nombre, tus colores, tu dominio.',
      summary: 'Presenta Plot Ledge a tus clientes como tu propio sistema.',
      points: [
        { title: 'Tu marca', text: 'El nombre de tu empresa, tus colores y tu logotipo.' },
        { title: 'Tu dominio', text: 'Usa un dominio propio con HTTPS y una página de inicio de sesión con tu marca.' },
        { title: 'Tu moneda', text: 'Define tu propio símbolo de moneda, y cada persona ve las fechas en su zona horaria.' },
      ],
      steps: [
        { title: 'Envíanos tu marca', text: 'Aplicamos tu nombre, tus colores y tu logotipo.' },
        { title: 'Apunta tu dominio', text: 'Te ayudamos a conectar tu dominio.' },
        { title: 'Comparte tu dirección', text: 'El personal y los clientes inician sesión en tu propia dirección.' },
      ],
      note: 'El equipo de Plot Ledge configura la marca. Un dominio propio es un complemento de Rs 5,000 al mes.',
    },
    'phone-app': {
      headline: 'Instálala en tu teléfono desde un enlace.',
      summary: 'Plot Ledge se instala en el teléfono como una aplicación, sin tienda de aplicaciones.',
      points: [
        { title: 'Se instala desde un enlace', text: 'Abre la página de instalación, escanea el código QR y toca Instalar. En iPhone, agrégala a la pantalla de inicio desde Safari.' },
        { title: 'Abre rápido', text: 'La estructura de la aplicación se guarda en el teléfono, así que abre rápido incluso con poca señal.' },
        { title: 'Se actualiza sola', text: 'Aparece un aviso cuando hay una versión nueva lista.' },
      ],
      steps: [
        { title: 'Escanea el código', text: 'Escanea el código QR con la cámara de tu teléfono.' },
        { title: 'Toca Instalar', text: 'Agrégala a tu pantalla de inicio.' },
        { title: 'Inicia sesión', text: 'Usa la misma cuenta que en tu computadora.' },
      ],
      note: 'Sin conexión solo abre la aplicación. Tus datos necesitan conexión.',
    },
    'audit-log': {
      headline: 'Las acciones delicadas quedan registradas: quién, qué y cuándo.',
      summary: 'Cuando cambia algo importante, puedes ver quién lo hizo y cuándo.',
      points: [
        { title: 'Cambios en ventas y pagos', text: 'Cancelaciones, reembolsos, transferencias y eliminaciones de ventas, pagos anulados y cartas de asignación emitidas.' },
        { title: 'Accesos y configuración', text: 'Cambios de roles y permisos, de configuración y de sucursales.' },
        { title: 'Datos que entran y salen', text: 'Exportaciones, importaciones y respaldos.' },
      ],
      steps: [
        { title: 'Trabaja como siempre', text: 'No hay que hacer nada extra. Las acciones delicadas se registran solas.' },
        { title: 'Abre el registro de auditoría', text: 'Un administrador puede leerlo en cualquier momento.' },
        { title: 'Encuentra quién hizo qué', text: 'Cada entrada muestra a la persona, la acción y la hora.' },
      ],
    },
  },
}
export default featurePages
