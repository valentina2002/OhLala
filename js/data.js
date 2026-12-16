/* OH LALA Boutique — store configuration, catalog and translations.
   Products and prices are VISUAL EXAMPLES from the approved prototype — replace with the real inventory. */
window.OL_CONFIG = {
  // WhatsApp number in international format, digits only (e.g. "17025551234" for +1 702 555 1234).
  // While empty, the order page shows the message ready to copy instead of opening WhatsApp.
  whatsapp: '',
  currency: 'USD'
};

window.OL_SIZES = ['XS', 'S', 'M', 'L', 'XL'];

window.OL_COLORS = {
  black: '#171412', beige: '#CDB592', silver: '#BEBFC1', denim: '#8C9DB3', white: '#F4F0E8'
};

/* Category chips in the shop. "everyday", "statement" are style edits reachable from Shop by Style. */
window.OL_CATEGORIES = ['new', 'clothing', 'tops', 'bottoms', 'sets', 'jackets', 'nightout', 'accessories', 'best'];

const I = (id) => `img/lb/${id}.jpg`;
window.OL_PRODUCTS = [
  { id: 'pearl-trench', img: I('pearl-trench'), price: 89, isNew: true, best: true, rank: 1, cats: ['jackets', 'everyday'], color: 'beige',
    stock: { XS: 2, S: 4, M: 5, L: 3, XL: 1 },
    name: { en: 'Pearl Trench Jacket', es: 'Trench con perlas' },
    desc: { en: 'A belted camel trench finished with pearl details and contrast black cuffs. Polished by day, unforgettable by night.', es: 'Trench camel con cinturón, detalles de perlas y puños negros en contraste. Pulido de día, inolvidable de noche.' },
    fabric: { en: 'Structured woven fabric with pearl embellishment. Dry clean only.', es: 'Tejido estructurado con aplicaciones de perlas. Solo limpieza en seco.' } },
  { id: 'metallic-top', img: I('metallic-top'), price: 59, isNew: true, best: true, rank: 2, cats: ['tops', 'nightout', 'statement'], color: 'silver',
    stock: { XS: 3, S: 5, M: 4, L: 2, XL: 0 },
    name: { en: 'Metallic Draped Top', es: 'Top metalizado drapeado' },
    desc: { en: 'Liquid silver halter with a cowl neckline and chain detail. Your Vegas night starts here.', es: 'Top halter plateado efecto líquido con escote drapeado y detalle de cadena. Tu noche en Las Vegas empieza aquí.' },
    fabric: { en: 'Metallic finish. Hand wash cold, do not iron.', es: 'Acabado metalizado. Lavar a mano en frío, no planchar.' } },
  { id: 'sequin-shorts', img: I('sequin-shorts'), price: 69, isNew: true, best: false, rank: 3, cats: ['bottoms', 'nightout'], color: 'black',
    stock: { XS: 2, S: 3, M: 4, L: 3, XL: 1 },
    name: { en: 'Sequin Shorts', es: 'Short de lentejuelas' },
    desc: { en: 'High-waisted black sequin shorts. Pair with sheer tights and a fitted turtleneck.', es: 'Short negro de lentejuelas de tiro alto. Combínalo con medias transparentes y un cuello alto ajustado.' },
    fabric: { en: 'Sequin embellishment on lined base. Hand wash cold.', es: 'Lentejuelas sobre base forrada. Lavar a mano en frío.' } },
  { id: 'rhinestone-denim', img: I('rhinestone-denim'), price: 99, isNew: true, best: true, rank: 4, cats: ['bottoms', 'statement'], color: 'denim',
    stock: { XS: 1, S: 4, M: 4, L: 3, XL: 2 },
    name: { en: 'Rhinestone Denim', es: 'Jean con strass' },
    desc: { en: 'Wide-leg denim scattered with rhinestones. Casual made glamorous.', es: 'Jean de pierna ancha con strass. Lo casual, convertido en glamour.' },
    fabric: { en: 'Cotton denim with rhinestone embellishment. Wash inside out, cold.', es: 'Denim de algodón con strass. Lavar del revés en frío.' } },
  { id: 'leather-mini-skirt', img: I('leather-mini-skirt'), price: 99, isNew: true, best: false, rank: 5, cats: ['bottoms', 'nightout'], color: 'black',
    stock: { XS: 2, S: 3, M: 3, L: 2, XL: 0 },
    name: { en: 'Leather Mini Skirt', es: 'Minifalda de cuero' },
    desc: { en: 'Black leather-look mini with cargo pockets and a belted waist.', es: 'Minifalda negra efecto cuero con bolsillos cargo y cinturón.' },
    fabric: { en: 'Faux leather. Wipe clean.', es: 'Cuero sintético. Limpiar con paño húmedo.' } },
  { id: 'corset-top', img: I('corset-top'), price: 49, isNew: false, best: true, rank: 6, cats: ['tops', 'everyday'], color: 'white',
    stock: { XS: 3, S: 5, M: 5, L: 3, XL: 2 },
    name: { en: 'Corset Top', es: 'Top corsé' },
    desc: { en: 'Strapless white corset top with structured seams. Dress it up or down.', es: 'Top corsé blanco strapless con costuras estructuradas. Para el día o la noche.' },
    fabric: { en: 'Structured cotton blend with boning. Hand wash cold.', es: 'Mezcla de algodón estructurada con varillas. Lavar a mano en frío.' } },
  { id: 'sequin-mini-skirt', img: I('sequin-mini-skirt'), price: 69, isNew: false, best: true, rank: 7, cats: ['bottoms', 'nightout', 'statement'], color: 'silver',
    stock: { XS: 2, S: 4, M: 3, L: 0, XL: 1 },
    name: { en: 'Sequin Mini Skirt', es: 'Minifalda de lentejuelas' },
    desc: { en: 'Silver paillette mini that catches every light. Wear it with a leather jacket.', es: 'Minifalda de paillettes plateadas que atrapa cada luz. Llévala con chaqueta de cuero.' },
    fabric: { en: 'Paillette embellishment on lined base. Dry clean only.', es: 'Paillettes sobre base forrada. Solo limpieza en seco.' } },
  { id: 'fitted-turtleneck', img: I('fitted-turtleneck'), price: 49, isNew: false, best: true, rank: 8, cats: ['tops', 'everyday'], color: 'black',
    stock: { XS: 4, S: 6, M: 6, L: 4, XL: 3 },
    name: { en: 'Fitted Turtleneck', es: 'Cuello alto ajustado' },
    desc: { en: 'Second-skin black turtleneck — the base of every OH LALA look.', es: 'Cuello alto negro como una segunda piel: la base de todo look OH LALA.' },
    fabric: { en: 'Soft stretch knit. Machine wash cold, gentle cycle.', es: 'Punto elástico suave. Lavar a máquina en frío, ciclo delicado.' } }
];

window.OL_T = {
  en: {
    announce: 'Classic Elegance', announce2: 'Vegas Attitude',
    'nav.new': 'New Arrivals', 'nav.clothing': 'Clothing', 'nav.sets': 'Matching Sets', 'nav.tops': 'Tops', 'nav.bottoms': 'Bottoms',
    'nav.jackets': 'Jackets', 'nav.nightout': 'Night Out', 'nav.accessories': 'Accessories', 'nav.story': 'Our Story',
    'cat.all': 'All', 'cat.new': 'New Arrivals', 'cat.clothing': 'Clothing', 'cat.tops': 'Tops', 'cat.bottoms': 'Bottoms', 'cat.sets': 'Matching Sets',
    'cat.jackets': 'Jackets', 'cat.nightout': 'Night Out', 'cat.accessories': 'Accessories', 'cat.best': 'Best Sellers',
    'cat.everyday': 'Everyday Chic', 'cat.statement': 'Statement Pieces',
    'color.black': 'Black', 'color.beige': 'Camel', 'color.silver': 'Silver', 'color.denim': 'Denim', 'color.white': 'White',
    'hero.eyebrow': 'New Collection', 'hero.title': 'Dress Bold.<br><em>Shine Bright.</em>',
    'hero.sub': 'Discover your next statement piece.', 'hero.cta': 'Shop New Arrivals',
    'perk.1': 'Las Vegas Boutique', 'perk.1s': 'Exclusive, curated pieces', 'perk.2': 'Order via WhatsApp', 'perk.2s': 'Personal attention',
    'perk.3': 'U.S. Shipping', 'perk.3s': 'Prices in USD', 'perk.4': 'New Arrivals', 'perk.4s': 'Fresh statement pieces',
    'new.title': 'New Arrivals', 'style.title': 'Shop by Style', 'view.all': 'View all',
    'style.a': 'Everyday<br>Chic', 'style.b': 'Night<br>Out', 'style.c': 'Statement<br>Pieces', 'cta.shop': 'Shop now',
    'woman.kicker': 'The', 'woman.title': 'Woman', 'woman.lead': 'Confident. Bold. Unforgettable.',
    'woman.text': 'Fashion for the woman who owns her style.', 'woman.cta': 'Shop the look',
    'best.title': 'Best Sellers', 'ig.title': '#OhLalaWoman', 'ig.sub': 'Tag us to be featured. Follow @ohlalaboutique',
    'nl.title': 'Stay in Style', 'nl.text': 'Subscribe to our newsletter and be the first to discover new arrivals, style ideas and more.',
    'nl.label': 'Email address', 'nl.ph': 'Your email', 'nl.ok': 'Welcome to OH LALA. Check your inbox soon.', 'nl.bad': 'Please enter a valid email.',
    'ft.tag': 'Classic Elegance. Vegas Attitude.', 'ft.shop': 'Shop', 'ft.tb': 'Tops & Bottoms', 'ft.about': 'About', 'ft.campaigns': 'Campaigns',
    'ft.contact': 'Contact', 'ft.faq': 'FAQs', 'ft.care': 'Customer Care', 'ft.ship': 'Shipping & Delivery', 'ft.returns': 'Returns & Exchanges',
    'ft.size': 'Size Guide', 'ft.terms': 'Terms & Conditions', 'ft.privacy': 'Privacy Policy', 'ft.follow': 'Follow Us',
    'ft.usd': 'Prices in USD · Las Vegas, Nevada',
    'card.quick': 'Quick add', 'card.new': 'New', 'card.soldout': 'Sold out',
    'pm.size': 'Size', 'pm.add': 'Add to bag', 'pm.view': 'View full details',
    'pm.pick': 'Select a size', 'pm.in': 'In stock', 'pm.left': 'Only {n} left in this size',
    'bag.title': 'Your Bag', 'bag.empty': 'Your bag is empty.', 'bag.subtotal': 'Subtotal', 'bag.note': 'Orders are confirmed by our team via WhatsApp.',
    'bag.checkout': 'Order via WhatsApp', 'bag.remove': 'Remove', 'bag.size': 'Size', 'bag.shop': 'Start shopping', 'bag.max': 'No more units available in this size',
    'toast.added': 'Added to your bag', 'toast.fav': 'Saved to your wishlist', 'search.ph': 'Search jackets, sequins, denim…',

    'shop.title': 'The Collection', 'shop.filters': 'Filters', 'shop.category': 'Category', 'shop.size': 'Size', 'shop.color': 'Color',
    'shop.price': 'Price', 'shop.avail': 'Availability', 'shop.inStock': 'In stock only', 'shop.sort': 'Sort by',
    'sort.featured': 'Featured', 'sort.new': 'Newest', 'sort.low': 'Price: low to high', 'sort.high': 'Price: high to low',
    'shop.results': '{n} pieces', 'shop.result1': '1 piece', 'shop.clear': 'Clear all', 'shop.apply': 'Show results',
    'shop.empty': 'No pieces match these filters yet.', 'shop.emptyAcc': 'This edit is coming soon.',
    'shop.any': 'Any price', 'shop.under': 'Under ${n}', 'shop.over': '${n} and up', 'shop.fav': 'Your Wishlist', 'shop.search': 'Results for “{q}”',
    'shop.home': 'Home',

    'pd.color': 'Color', 'pd.qty': 'Quantity', 'pd.details': 'Description', 'pd.fabric': 'Fabric & care',
    'pd.shipping': 'Shipping & returns', 'pd.shipText': 'We ship within the United States. Shipping options, rates, exchanges and returns are confirmed by our team when you place your order via WhatsApp.',
    'pd.order': 'How to order', 'pd.orderText': 'Add your pieces to the bag and send your order via WhatsApp. Our team will confirm availability, shipping and payment with you personally.',
    'pd.related': 'You may also love', 'pd.soldout': 'Sold out in this size', 'pd.notfound': 'We couldn’t find this piece.', 'pd.wish': 'Add to wishlist',
    'sg.title': 'Size Guide', 'sg.size': 'Size', 'sg.us': 'US', 'sg.bust': 'Bust', 'sg.waist': 'Waist', 'sg.hip': 'Hip',
    'sg.note': 'Measurements in inches. Reference guide — pending confirmation of the boutique’s exact measurements.',

    'co.title': 'Complete your order', 'co.lead': 'Review your bag and send us your order via WhatsApp. Our team will confirm availability, shipping and payment with you.',
    'co.details': 'Your details', 'co.name': 'Full name', 'co.email': 'Email (optional)', 'co.city': 'City', 'co.state': 'State',
    'co.notes': 'Notes for our team (optional)', 'co.notesPh': 'Preferred delivery date, gift wrapping, questions…',
    'co.summary': 'Order summary', 'co.subtotal': 'Subtotal', 'co.shipping': 'Shipping', 'co.toConfirm': 'Confirmed via WhatsApp',
    'co.total': 'Estimated total', 'co.send': 'Send order via WhatsApp', 'co.back': 'Continue shopping', 'co.req': 'Please complete this field.',
    'co.empty': 'Your bag is empty.', 'co.secure': 'Your order is confirmed personally by our team. No payment is taken on this site.',
    'co.pending': 'WhatsApp number pending', 'co.pendingText': 'The boutique’s WhatsApp number hasn’t been set yet. This is the message your client would send:',
    'co.copy': 'Copy message', 'co.copied': 'Message copied',
    'co.sent': 'Thank you!', 'co.sentText': 'WhatsApp opened with your order. Send the message and our team will reply to confirm.', 'co.clear': 'Empty my bag',
    'wa.hello': 'Hello OH LALA Boutique! I would like to place this order:', 'wa.size': 'Size', 'wa.qty': 'Qty', 'wa.subtotal': 'Subtotal',
    'wa.name': 'Name', 'wa.location': 'Location', 'wa.email': 'Email', 'wa.notes': 'Notes', 'wa.thanks': 'Thank you!'
  },
  es: {
    announce: 'Elegancia clásica', announce2: 'Actitud Vegas',
    'nav.new': 'Novedades', 'nav.clothing': 'Ropa', 'nav.sets': 'Conjuntos', 'nav.tops': 'Tops', 'nav.bottoms': 'Pantalones y faldas',
    'nav.jackets': 'Chaquetas', 'nav.nightout': 'Noche', 'nav.accessories': 'Accesorios', 'nav.story': 'Nuestra historia',
    'cat.all': 'Todo', 'cat.new': 'Novedades', 'cat.clothing': 'Ropa', 'cat.tops': 'Tops', 'cat.bottoms': 'Pantalones y faldas', 'cat.sets': 'Conjuntos',
    'cat.jackets': 'Chaquetas', 'cat.nightout': 'Noche', 'cat.accessories': 'Accesorios', 'cat.best': 'Más vendidos',
    'cat.everyday': 'Chic diario', 'cat.statement': 'Prendas protagonistas',
    'color.black': 'Negro', 'color.beige': 'Camel', 'color.silver': 'Plateado', 'color.denim': 'Denim', 'color.white': 'Blanco',
    'hero.eyebrow': 'Nueva colección', 'hero.title': 'Vístete con audacia.<br><em>Brilla.</em>',
    'hero.sub': 'Descubre tu próxima prenda protagonista.', 'hero.cta': 'Ver novedades',
    'perk.1': 'Boutique en Las Vegas', 'perk.1s': 'Piezas exclusivas y seleccionadas', 'perk.2': 'Pide por WhatsApp', 'perk.2s': 'Atención personalizada',
    'perk.3': 'Envíos en EE. UU.', 'perk.3s': 'Precios en USD', 'perk.4': 'Novedades', 'perk.4s': 'Nuevas prendas protagonistas',
    'new.title': 'Novedades', 'style.title': 'Compra por estilo', 'view.all': 'Ver todo',
    'style.a': 'Chic<br>diario', 'style.b': 'Noche<br>de salida', 'style.c': 'Prendas<br>protagonistas', 'cta.shop': 'Comprar',
    'woman.kicker': 'La mujer', 'woman.title': '', 'woman.lead': 'Segura. Audaz. Inolvidable.',
    'woman.text': 'Moda para la mujer que es dueña de su estilo.', 'woman.cta': 'Comprar el look',
    'best.title': 'Más vendidos', 'ig.title': '#OhLalaWoman', 'ig.sub': 'Etiquétanos para aparecer aquí. Síguenos en @ohlalaboutique',
    'nl.title': 'Con estilo', 'nl.text': 'Suscríbete a nuestro newsletter y sé la primera en descubrir novedades, ideas de estilo y más.',
    'nl.label': 'Correo electrónico', 'nl.ph': 'Tu correo', 'nl.ok': 'Bienvenida a OH LALA. Pronto recibirás noticias.', 'nl.bad': 'Escribe un correo válido.',
    'ft.tag': 'Elegancia clásica. Actitud Vegas.', 'ft.shop': 'Tienda', 'ft.tb': 'Tops y pantalones', 'ft.about': 'Nosotras', 'ft.campaigns': 'Campañas',
    'ft.contact': 'Contacto', 'ft.faq': 'Preguntas frecuentes', 'ft.care': 'Atención al cliente', 'ft.ship': 'Envíos', 'ft.returns': 'Cambios y devoluciones',
    'ft.size': 'Guía de tallas', 'ft.terms': 'Términos y condiciones', 'ft.privacy': 'Política de privacidad', 'ft.follow': 'Síguenos',
    'ft.usd': 'Precios en USD · Las Vegas, Nevada',
    'card.quick': 'Añadir rápido', 'card.new': 'Nuevo', 'card.soldout': 'Agotado',
    'pm.size': 'Talla', 'pm.add': 'Añadir a la bolsa', 'pm.view': 'Ver todos los detalles',
    'pm.pick': 'Elige una talla', 'pm.in': 'Disponible', 'pm.left': 'Solo quedan {n} en esta talla',
    'bag.title': 'Tu bolsa', 'bag.empty': 'Tu bolsa está vacía.', 'bag.subtotal': 'Subtotal', 'bag.note': 'Nuestro equipo confirma los pedidos por WhatsApp.',
    'bag.checkout': 'Pedir por WhatsApp', 'bag.remove': 'Eliminar', 'bag.size': 'Talla', 'bag.shop': 'Empezar a comprar', 'bag.max': 'No hay más unidades en esta talla',
    'toast.added': 'Añadido a tu bolsa', 'toast.fav': 'Guardado en tu lista de deseos', 'search.ph': 'Busca chaquetas, lentejuelas, denim…',

    'shop.title': 'La colección', 'shop.filters': 'Filtros', 'shop.category': 'Categoría', 'shop.size': 'Talla', 'shop.color': 'Color',
    'shop.price': 'Precio', 'shop.avail': 'Disponibilidad', 'shop.inStock': 'Solo disponibles', 'shop.sort': 'Ordenar por',
    'sort.featured': 'Destacados', 'sort.new': 'Más recientes', 'sort.low': 'Precio: menor a mayor', 'sort.high': 'Precio: mayor a menor',
    'shop.results': '{n} prendas', 'shop.result1': '1 prenda', 'shop.clear': 'Borrar todo', 'shop.apply': 'Ver resultados',
    'shop.empty': 'Todavía no hay prendas con estos filtros.', 'shop.emptyAcc': 'Muy pronto, esta selección.',
    'shop.any': 'Cualquier precio', 'shop.under': 'Menos de ${n}', 'shop.over': 'Desde ${n}', 'shop.fav': 'Tu lista de deseos', 'shop.search': 'Resultados para “{q}”',
    'shop.home': 'Inicio',

    'pd.color': 'Color', 'pd.qty': 'Cantidad', 'pd.details': 'Descripción', 'pd.fabric': 'Tejido y cuidado',
    'pd.shipping': 'Envíos y devoluciones', 'pd.shipText': 'Enviamos dentro de Estados Unidos. Las opciones y tarifas de envío, cambios y devoluciones las confirma nuestro equipo cuando haces tu pedido por WhatsApp.',
    'pd.order': 'Cómo comprar', 'pd.orderText': 'Añade tus prendas a la bolsa y envía tu pedido por WhatsApp. Nuestro equipo te confirmará disponibilidad, envío y pago de forma personal.',
    'pd.related': 'También te puede encantar', 'pd.soldout': 'Agotado en esta talla', 'pd.notfound': 'No encontramos esta prenda.', 'pd.wish': 'Añadir a favoritos',
    'sg.title': 'Guía de tallas', 'sg.size': 'Talla', 'sg.us': 'US', 'sg.bust': 'Busto', 'sg.waist': 'Cintura', 'sg.hip': 'Cadera',
    'sg.note': 'Medidas en pulgadas. Guía de referencia, pendiente de confirmar con las medidas exactas de la boutique.',

    'co.title': 'Finaliza tu pedido', 'co.lead': 'Revisa tu bolsa y envíanos tu pedido por WhatsApp. Nuestro equipo te confirmará disponibilidad, envío y pago.',
    'co.details': 'Tus datos', 'co.name': 'Nombre completo', 'co.email': 'Correo (opcional)', 'co.city': 'Ciudad', 'co.state': 'Estado',
    'co.notes': 'Notas para nuestro equipo (opcional)', 'co.notesPh': 'Fecha de entrega deseada, envoltorio de regalo, preguntas…',
    'co.summary': 'Resumen del pedido', 'co.subtotal': 'Subtotal', 'co.shipping': 'Envío', 'co.toConfirm': 'Se confirma por WhatsApp',
    'co.total': 'Total estimado', 'co.send': 'Enviar pedido por WhatsApp', 'co.back': 'Seguir comprando', 'co.req': 'Completa este campo.',
    'co.empty': 'Tu bolsa está vacía.', 'co.secure': 'Nuestro equipo confirma tu pedido de forma personal. En este sitio no se realiza ningún cobro.',
    'co.pending': 'WhatsApp pendiente', 'co.pendingText': 'Todavía no se ha configurado el número de WhatsApp de la boutique. Este es el mensaje que enviaría la clienta:',
    'co.copy': 'Copiar mensaje', 'co.copied': 'Mensaje copiado',
    'co.sent': '¡Gracias!', 'co.sentText': 'WhatsApp se abrió con tu pedido. Envía el mensaje y nuestro equipo te responderá para confirmarlo.', 'co.clear': 'Vaciar mi bolsa',
    'wa.hello': '¡Hola OH LALA Boutique! Me gustaría hacer este pedido:', 'wa.size': 'Talla', 'wa.qty': 'Cant.', 'wa.subtotal': 'Subtotal',
    'wa.name': 'Nombre', 'wa.location': 'Ubicación', 'wa.email': 'Correo', 'wa.notes': 'Notas', 'wa.thanks': '¡Gracias!'
  }
};
