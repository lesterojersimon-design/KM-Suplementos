/* Catálogo base de KM Suplementos.
   El panel guarda los cambios encima de estos datos; este archivo es el punto de partida. */

const AJUSTES_BASE = {
  whatsapp: '50249921881',
  instagram: 'km_suplementos.gt',
  envio: 35,
  parque: 'Parque central de Chimaltenango',
  envioParque: 0
};

const OBJETIVOS_BASE = [
  { id: 'musculo', nombre: 'Ganar músculo', texto: 'Proteína, creatina y ganadores de peso', img: 'img/g-musculo.webp', color: '#ff7a1a' },
  { id: 'definir', nombre: 'Definir', texto: 'Proteína isolate, carnitina y termogénicos', img: 'img/g-definir.webp', color: '#3fb4dc' },
  { id: 'rendimiento', nombre: 'Rendimiento', texto: 'Pre entrenos, aminoácidos e hidratación', img: 'img/g-rendimiento.webp', color: '#e0243c' },
  { id: 'bienestar', nombre: 'Bienestar diario', texto: 'Vitaminas, omega 3, colágeno y descanso', img: 'img/g-bienestar.webp', color: '#b9c96a' }
];

/* Cada categoría trae la ficha general: para qué sirve, beneficios, cómo se toma y cuidados. */
const CATEGORIAS_BASE = [
  { id: 'whey', nombre: 'Proteína whey', obj: ['musculo'], claves: 'proteina whey suero masa muscular batido',
    para: 'Aporta proteína completa de suero de leche para llegar a tu requerimiento diario y reparar el músculo después de entrenar.',
    beneficios: ['Ayuda a construir y mantener masa muscular', 'Apoya la recuperación después de entrenar', 'Práctica cuando no alcanzas la proteína con comida'],
    uso: 'Mezcla una medida con agua o leche después de entrenar o entre comidas.', cuidado: 'Contiene derivados de leche.' },
  { id: 'isolate', nombre: 'Proteína isolate', obj: ['musculo', 'definir'], claves: 'proteina iso isolate aislada hidrolizada definicion baja en grasa lactosa',
    para: 'Proteína aislada o hidrolizada, más filtrada: más proteína por medida con menos grasa, azúcar y lactosa.',
    beneficios: ['Mucha proteína con pocas calorías', 'Se digiere y absorbe rápido', 'Buena opción en etapa de definición'],
    uso: 'Una medida con agua fría después de entrenar.', cuidado: 'Contiene derivados de leche.' },
  { id: 'gainer', nombre: 'Ganador de peso', obj: ['musculo'], claves: 'gainer ganador peso masa mass subir volumen calorias proteina',
    para: 'Combina proteína y carbohidratos para sumar calorías cuando te cuesta subir de peso.',
    beneficios: ['Suma calorías sin comer de más', 'Aporta proteína para el músculo', 'Repone energía después de entrenar'],
    uso: 'Divide la porción en una o dos tomas al día, según tu requerimiento.', cuidado: 'Alto en carbohidratos: consulta antes si vives con diabetes.' },
  { id: 'caseina', nombre: 'Caseína y proteína sostenida', obj: ['musculo'], claves: 'proteina caseina casein noche lenta sostenida',
    para: 'Proteína de digestión lenta que libera aminoácidos durante varias horas.',
    beneficios: ['Alimenta al músculo por más tiempo', 'Ideal antes de dormir', 'Da más saciedad que una whey'],
    uso: 'Una medida antes de dormir o entre comidas largas.', cuidado: 'Contiene derivados de leche.' },
  { id: 'vegana', nombre: 'Proteína vegetal', obj: ['musculo', 'bienestar'], claves: 'proteina vegana vegetal soya chicharo sin lactosa veg',
    para: 'Proteína de origen vegetal para quienes no consumen o no toleran la leche.',
    beneficios: ['Proteína sin lácteos', 'Apoya el mantenimiento muscular', 'Apta para dieta vegetariana'],
    uso: 'Una medida con agua o bebida vegetal.', cuidado: 'Revisa los alérgenos en la etiqueta.' },
  { id: 'creatina', nombre: 'Creatina', obj: ['musculo', 'rendimiento'], claves: 'creatina creatine monohidratada hcl fuerza potencia volumen',
    para: 'Aumenta la energía disponible en esfuerzos cortos e intensos, como pesas y sprints. Es de los suplementos más estudiados.',
    beneficios: ['Más fuerza y potencia', 'Más repeticiones por serie', 'Apoya el aumento de masa muscular'],
    uso: 'De 3 a 5 g al día, todos los días, con bastante agua. La hora no es determinante.', cuidado: 'Si tienes problemas renales, consulta a tu médico.' },
  { id: 'pre', nombre: 'Pre entreno', obj: ['rendimiento'], claves: 'pre entreno preentreno preworkout energia cafeina enfoque pump bombeo',
    para: 'Se toma antes de entrenar para llegar con más energía, enfoque y bombeo.',
    beneficios: ['Más energía y concentración', 'Mejor bombeo muscular', 'Entrenos más intensos'],
    uso: 'Media medida las primeras veces para probar tolerancia, 20 a 30 minutos antes de entrenar.', cuidado: 'Contiene estimulantes. No lo combines con otras fuentes de cafeína ni lo tomes cerca de dormir. No recomendado para menores, embarazo o problemas del corazón.' },
  { id: 'amino', nombre: 'Aminoácidos', obj: ['rendimiento', 'definir'], claves: 'aminoacidos bcaa eaa amino recuperacion glutamina taurina',
    para: 'Aportan aminoácidos para sostener el entreno y apoyar la recuperación.',
    beneficios: ['Apoyan la recuperación muscular', 'Ayudan a sostener entrenos largos', 'Hacen más fácil hidratarse'],
    uso: 'Una medida durante o después de entrenar.', cuidado: 'No sustituyen la proteína de tus comidas.' },
  { id: 'bombeo', nombre: 'Óxido nítrico', obj: ['rendimiento'], claves: 'arginina citrulina oxido nitrico bombeo pump resistencia beta alanina',
    para: 'Aminoácidos que apoyan el flujo de sangre al músculo durante el esfuerzo.',
    beneficios: ['Apoya el bombeo muscular', 'Ayuda a retrasar la fatiga', 'Sin estimulantes'],
    uso: 'Según etiqueta, de 30 a 45 minutos antes de entrenar.', cuidado: 'Consulta antes si tomas medicamentos para la presión.' },
  { id: 'definicion', nombre: 'Quemadores y carnitina', obj: ['definir'], claves: 'quemador grasa termogenico carnitina lipo definicion bajar peso',
    para: 'Complemento para etapas de definición. Funciona junto con alimentación y entreno, no en lugar de ellos.',
    beneficios: ['Apoya el uso de grasa como energía', 'Acompaña tu cardio', 'Complementa un plan de definición'],
    uso: 'Según etiqueta, por la mañana o antes de entrenar.', cuidado: 'Varios contienen cafeína u otros estimulantes. No recomendado para menores, embarazo, presión alta o problemas del corazón.' },
  { id: 'hidratacion', nombre: 'Hidratación', obj: ['rendimiento', 'bienestar'], claves: 'electrolitos hidratacion sales minerales suero calor correr',
    para: 'Repone los minerales que pierdes al sudar para mantenerte hidratado.',
    beneficios: ['Repone electrolitos', 'Útil en calor y entrenos largos', 'Fácil de llevar'],
    uso: 'Disuelve en agua y toma durante o después del ejercicio.', cuidado: 'Contiene sodio: consulta si llevas una dieta baja en sal.' },
  { id: 'energia', nombre: 'Geles y snacks', obj: ['rendimiento'], claves: 'gel energia carbohidratos correr ciclismo galleta snack resistencia',
    para: 'Carbohidratos rápidos para mantener la energía en carreras, ciclismo y entrenos largos.',
    beneficios: ['Energía rápida', 'Cabe en el bolsillo', 'Ideal para resistencia'],
    uso: 'Una porción antes o durante el esfuerzo, con agua.', cuidado: 'Alto en azúcares.' },
  { id: 'snacks', nombre: 'Cremas y cereales', obj: ['musculo', 'rendimiento'], claves: 'snack crema mani almendra arroz cereal avena postre comida',
    para: 'Comida práctica con proteína o carbohidratos para acompañar tu dieta sin aburrirte.',
    beneficios: ['Fácil de preparar', 'Sabores de postre', 'Ayuda a llegar a tus calorías'],
    uso: 'Una porción sola, en pan, avena o batido.', cuidado: 'Revisa los alérgenos en la etiqueta.' },
  { id: 'bebidas', nombre: 'Bebidas', obj: ['rendimiento'], claves: 'bebida energizante lata lista tomar rtd energy drink',
    para: 'Lista para tomar, sin preparar nada.',
    beneficios: ['Lista para llevar', 'Se disfruta fría', 'Varios sabores'],
    uso: 'Tómala fría antes o después de entrenar, según el producto.', cuidado: 'Si es energizante, contiene cafeína: consume con responsabilidad.' },
  { id: 'hormonal', nombre: 'Apoyo hormonal', obj: ['musculo', 'bienestar'], claves: 'testosterona hombre vigor hormona crecimiento booster',
    para: 'Fórmulas para hombres adultos que buscan apoyar su vitalidad y rendimiento.',
    beneficios: ['Pensado para hombres adultos', 'Complementa entreno y descanso', 'No es una hormona'],
    uso: 'Según etiqueta.', cuidado: 'Solo para mayores de 18 años. Consulta a tu médico si tomas medicamentos o tienes alguna condición.' },
  { id: 'vitaminas', nombre: 'Vitaminas y salud', obj: ['bienestar'], claves: 'vitaminas multivitaminico omega omega3 pescado colageno articulaciones piel ashwagandha estres descanso resveratrol antioxidante salud',
    para: 'Complementa tu alimentación diaria y cuida lo que sostiene tu entreno.',
    beneficios: ['Completa lo que falta en tu dieta', 'Fácil de tomar todos los días', 'Apoya tu bienestar general'],
    uso: 'Según etiqueta, de preferencia con comida.', cuidado: 'Consulta antes si estás embarazada o tomas medicamentos.' }
];

/* f: forma del envase, c: color de etiqueta. o: opciones [nombre, precio, precio anterior, imagen].
   p sin valor = "Precio por WhatsApp". top = más vendido. */
const P = (id, n, m, cat, p, d, x = {}) => ({ id, nombre: n, marca: m, cat, precio: p, desc: d, ...x });
const PRODUCTOS_BASE = [
  /* ---- Lo que KM ya entrega (fotos propias) ---- */
  P('dragon-creatina', 'Creatine Monohydrate', 'Dragon Pharma', 'creatina', null, 'Creatina monohidratada sin sabor de Dragon Pharma en frasco de 300 g. Se mezcla con agua, jugo o tu proteína.', { tam: '300 g', o: [['Sin sabor']], img: 'img/p-dragon-creatina.webp', top: 1 }),
  P('venom-inferno', 'Venom Inferno', 'Dragon Pharma', 'pre', null, 'Pre entreno de estimulante muy alto. Es de los más fuertes del catálogo: no es para empezar.', { tam: '20 servicios', o: [['Sandillada', , , 'img/p-v-sandillada.webp'], ['Mangonada', , , 'img/p-v-mangonada.webp'], ['Pepino limón chamoy', , , 'img/p-v-pepino.webp'], ['Tamarindo chamoy', , , 'img/p-v-tamarindo.webp']], img: 'img/p-v-sandillada.webp', top: 1 }),
  P('iso100-5', 'ISO100 Hydrolyzed 5 lb', 'Dymatize', 'isolate', null, 'Isolate hidrolizado con 25 g de proteína, 5.5 g de BCAA y 2.6 g de leucina por medida.', { tam: '5 lb', o: [['Gourmet Chocolate', , , 'img/p-iso-choc.webp'], ['Cocoa Pebbles', , , 'img/p-iso-cocoa.webp'], ['Birthday Cake', , , 'img/p-iso-birthday.webp'], ['Gourmet Vanilla']], img: 'img/p-iso-cocoa.webp', top: 1 }),
  P('meta-creatine', 'Creatine +', 'Meta Nutrition', 'creatina', null, 'Creatina monohidratada micronizada, 5 g por servicio y 100 servicios por bolsa.', { tam: '500 g', o: [['Sin sabor']], img: 'img/p-meta-creatina.webp', top: 1 }),
  P('meta-colageno', 'Colágeno Hidrolizado', 'Meta Nutrition', 'vitaminas', null, 'Colágeno hidrolizado de alta pureza, 10 g por servicio y 50 servicios.', { tam: '500 g', beneficios: ['Complementa el cuidado de piel, cabello y uñas', 'Apoya articulaciones y tendones', 'Se disuelve fácil en cualquier bebida'], img: 'img/p-meta-colageno.webp', top: 1 }),
  P('on-gold-5', 'Gold Standard 100% Whey 5 lb', 'Optimum Nutrition', 'whey', 1219.95, 'La whey clásica de Optimum: 24 g de proteína y más de 5 g de BCAA por medida.', { tam: '5 lb', o: [['Double Rich Chocolate'], ['Vanilla Ice Cream']], img: 'img/p-on-gold.webp', top: 1 }),
  P('aminox', 'Amino X Endurance & Recovery', 'BSN', 'amino', 321.26, 'BCAA sin estimulantes para tomar durante el entreno.', { tam: '30 servicios', antes: 377.95, o: [['Fruit Punch'], ['Grape']], img: 'img/p-aminox.webp', top: 1 }),
  P('lipo6', 'Lipo-6 Black Ultra Concentrate', 'Nutrex', 'definicion', null, 'Termogénico concentrado en cápsulas líquidas. Lleva estimulantes, así que empieza con la dosis mínima de la etiqueta.', { tam: '60 cápsulas', img: 'img/p-lipo6.webp', top: 1 }),
  P('psychotic', 'Psychotic', 'Insane Labz', 'pre', null, 'Pre entreno de alta intensidad, 35 servicios. Para quienes ya toleran bien los estimulantes.', { tam: '35 servicios', o: [['Cotton Candy'], ['Cherry Limeade']], img: 'img/p-psychotic.webp' }),
  P('mr-veinz', 'Mr. Veinz Extreme Pump', 'Dragon Pharma', 'bombeo', null, 'Pre entreno sin estimulantes enfocado en bombeo. Puedes tomarlo de tarde o de noche.', { claves: 'pre entreno', tam: '380 g, 40/20 servicios', o: [['Jacked Grapes']], img: 'img/p-veinz.webp' }),
  P('isophorm', 'Iso Phorm', 'Dragon Pharma', 'isolate', null, 'Isolate de suero hidrolizado de Dragon Pharma, de absorción rápida.', { tam: 'Consultar', o: [['Consultar sabores']], img: 'img/p-isophorm.webp' }),
  P('nitrotech', 'Nitro-Tech 100% Whey Gold', 'MuscleTech', 'whey', null, 'Whey con 24 g de proteína y 5.3 g de BCAA por medida, sin gluten.', { tam: '5 lb', o: [['Cookies & Cream'], ['Double Rich Chocolate']], img: 'img/p-nitrotech.webp' }),
  P('celltech', 'Cell-Tech Creatine', 'MuscleTech', 'creatina', null, 'Creatina con carbohidratos y aminoácidos para después de entrenar.', { tam: '3 lb', o: [['Fruit Punch']], img: 'img/p-celltech.webp' }),
  P('celltech-hcl', 'Cell-Tech Creatine HCl+', 'MuscleTech', 'creatina', null, 'Mezcla de creatina HCl (750 mg) y monohidratada (750 mg) por servicio.', { tam: '120 servicios', o: [['Fruit Punch Extreme']], img: 'img/p-celltech-hcl.webp' }),
  P('mutant-whey', 'Mutant Whey 5 lb', 'Mutant', 'whey', null, 'Whey gourmet en bolsa resellable de 5 lb.', { tam: '5 lb', o: [['Triple Chocolate']], img: 'img/p-mutant-whey.webp' }),
  P('metforce', 'Iso Zero Protein', 'Metforce', 'isolate', null, 'Isolate con 25 g de proteína y 4 g de creatina por servicio. Bolsa grande de 138 servicios.', { tam: '5 kg', o: [['Capuccino'], ['Chocolate']], img: 'img/p-metforce.webp' }),
  P('meta-veg', 'Meta Veg', 'Meta Nutrition', 'vegana', null, 'Proteína aislada de soya, 25 g por servicio.', { tam: '5 lb', o: [['Chocolate Anniversary Cake']], cuidado: 'Contiene soya.', img: 'img/p-meta-veg.webp' }),
  P('bum', 'Thavage Pre-Workout', 'CBUM', 'pre', null, 'El pre entreno de la línea CBUM, con foco en energía y bombeo.', { tam: 'Consultar', o: [['Dragon Fruit']], img: 'img/p-bum.webp' }),
  P('omega3', 'Omega 3 Fish Oil 1,000 mg', 'Windmill', 'vitaminas', null, 'Aceite de pescado con EPA y DHA en cápsulas blandas.', { tam: '90 cápsulas', beneficios: ['Aporta EPA y DHA', 'Apoya la salud del corazón', 'Complementa si comes poco pescado'], cuidado: 'Contiene pescado. Consulta antes si tomas anticoagulantes.', img: 'img/p-omega.webp' }),
  P('multi', 'Platinum Multivitamin', 'MuscleTech', 'vitaminas', null, 'Multivitamínico para personas activas, con vitaminas, minerales y aminoácidos.', { tam: '90 tabletas', img: 'img/p-multi.webp' }),
  P('goli', 'Ashwagandha Gummies', 'Goli', 'vitaminas', null, 'Gomitas de ashwagandha, una planta usada para acompañar el manejo del estrés.', { tam: '60 gomitas', beneficios: ['Acompaña el manejo del estrés', 'Apoya el descanso', 'En gomita, sin cápsulas'], cuidado: 'No recomendada en embarazo. Consulta antes si tomas medicamentos o tienes problemas de tiroides o hígado.', img: 'img/p-goli.webp' }),
  P('resveratrol', 'Resveratrol+ Premium', 'NutriVein', 'vitaminas', null, 'Resveratrol en cápsulas vegetales, 1,450 mg por servicio.', { tam: '120 cápsulas', beneficios: ['Fuente de antioxidantes', 'Cápsulas vegetales', '60 servicios por frasco'], cuidado: 'Consulta antes si tomas anticoagulantes.', img: 'img/p-resveratrol.webp' }),

  /* ---- Catálogo de rendimiento deportivo (precios de referencia de gnc.com.gt, 21/12/2026) ---- */
  P('nutrex-creatina', 'Creatine Monohydrate 300 g', 'Nutrex', 'creatina', 274.95, 'Creatina monohidratada pura, sin sabor.', { tam: '60 servicios', f: 'frasco', c: '#c8102e' }),
  P('amp-hcl', 'AMP Creatine HCl 189', 'GNC', 'creatina', 474.26, 'Creatina HCl en tableta: no hay que mezclar nada.', { antes: 557.95, o: [['120 tabletas', 474.26, 557.95], ['240 tabletas', 833.95]], tam: '120 o 240 tabletas', f: 'bote', c: '#b3131b' }),
  P('amp-gold-2', 'AMP Gold 100% Whey Advanced 2 lb', 'GNC', 'whey', 579.95, '24 g de proteína por medida, mezcla de aislada, concentrada e hidrolizada.', { tam: '2 lb', o: [['Double Rich Chocolate'], ['Vanilla Ice Cream']], f: 'tambo', c: '#b98a2f' }),
  P('creakong', 'Creakong Advanced', 'Mutant', 'creatina', 294.95, 'Creatina sin sabor, 75 servicios por frasco.', { tam: '75 servicios', f: 'frasco', c: '#e3b505' }),
  P('on-gold-2', 'Gold Standard 100% Whey 2 lb', 'Optimum Nutrition', 'whey', 659.95, '24 g de proteína y más de 5 g de BCAA por medida, en presentación para probar.', { tam: '2 lb', o: [['Vanilla Ice Cream'], ['Double Rich Chocolate']], f: 'tambo', c: '#a51c2b' }),
  P('marce-2', 'Hydrolyzed Whey Protein 2 lb', 'Marce Fitness', 'isolate', 499.95, 'Whey hidrolizada, de digestión ligera.', { tam: '2 lb', o: [['Vainilla'], ['Chocolate'], ['Sin sabor']], f: 'bolsa', c: '#d58fa0' }),
  P('lean-shake', 'Total Lean Shake 25', 'GNC', 'whey', 518.95, 'Batido con proteína, fibra, vitaminas y minerales, pensado como comida ligera.', { tam: '16 servicios', obj: ['definir', 'bienestar'], o: [['Vanilla']], f: 'tambo', c: '#4e7fb8' }),
  P('noxplode', 'N.O.-Xplode Legendary', 'BSN', 'pre', 560.95, 'Pre entreno clásico para energía, fuerza y concentración.', { tam: '30 servicios', o: [['Watermelon'], ['Fruit Punch'], ['Grape']], f: 'frasco', c: '#d11f2a' }),
  P('amino-2222', 'Superior Amino 2222', 'Optimum Nutrition', 'amino', 304.95, 'Aminoácidos esenciales, no esenciales y BCAA en tableta.', { tam: '160 o 320 tabletas', o: [['160 tabletas', 304.95], ['320 tabletas', 379.91, 446.95]], f: 'bote', c: '#b01f2e' }),
  P('c4-ripped', 'C4 Ripped', 'Cellucor', 'pre', 297.56, 'Pre entreno con cafeína y carnitina para etapa de definición.', { obj: ['rendimiento', 'definir'], antes: 371.95, tam: '30 servicios', o: [['Tropical Punch', 297.56, 371.95], ['Icy Blue Razz', 371.95]], f: 'frasco', c: '#f0b400' }),
  P('marce-creatina', 'Creatina Micronizada', 'Marce Fitness', 'creatina', 240.95, 'Monohidratada micronizada, se disuelve fácil.', { tam: '150 g', f: 'bolsa', c: '#d58fa0' }),
  P('nuun', 'Nuun Sport', 'Nuun', 'hidratacion', 76.95, 'Tabletas efervescentes con electrolitos y sabor suave.', { tam: '10 tabletas', o: [['Tri-Berry'], ['Fruit Punch'], ['Strawberry Lemonade']], f: 'tubo', c: '#2f9ad6' }),
  P('marce-1', 'Hydrolyzed Whey Protein 1 lb', 'Marce Fitness', 'isolate', 339.95, 'La misma whey hidrolizada en bolsa pequeña.', { tam: '1 lb', o: [['Vainilla'], ['Chocolate'], ['Sin sabor']], f: 'bolsa', c: '#d58fa0' }),
  P('arginina', 'L-Arginine 1000 mg', 'GNC', 'bombeo', 311.06, '1,000 mg de arginina por comprimido.', { antes: 365.95, tam: '90 comprimidos', f: 'bote', c: '#7a1f2b' }),
  P('glutamine-drive', 'Glutamine Drive 300 g', 'Nutrex', 'amino', 239.95, 'Glutamina en polvo, 60 servicios. Apoya la recuperación en semanas pesadas.', { tam: '60 servicios', f: 'frasco', c: '#c8102e' }),
  P('mutant-mass-15', 'Mutant Mass 15 lb', 'Mutant', 'gainer', 909.95, 'Ganador de peso en saco grande para etapa de volumen.', { tam: '15 lb', o: [['Triple Chocolate']], f: 'bolsa', c: '#e3b505' }),
  P('arg-cit', 'Arginine & Citrulline', 'GNC', 'bombeo', 442.95, 'Arginina y citrulina juntas en cápsula.', { tam: '120 cápsulas', f: 'bote', c: '#7a1f2b' }),
  P('br-carnitina', 'L-Carnitine 90 g', 'Beyond Raw', 'definicion', 297.95, 'Carnitina en polvo para tomar antes de entrenar.', { tam: '30 servicios', f: 'frasco', c: '#6d7278', cuidado: 'Consulta antes si tomas medicamentos.' }),
  P('on-gold-10', 'Gold Standard 100% Whey 10 lb', 'Optimum Nutrition', 'whey', 1999.95, 'La presentación más grande de Gold Standard, para varios meses.', { tam: '10 lb', o: [['Vanilla Ice Cream'], ['Double Rich Chocolate']], f: 'bolsa', c: '#a51c2b' }),
  P('orgain', 'Organic Protein Power', 'Orgain', 'vegana', 299.95, 'Proteína vegetal orgánica sabor vainilla.', { tam: '1.02 o 2.03 lb', o: [['1.02 lb', 299.95], ['2.03 lb', 449.95]], f: 'tambo', c: '#7fa650' }),
  P('amp-sustained-ct', 'AMP Sustained Protein Blend', 'GNC', 'caseina', 569.95, '25 g de proteína, 5 g de BCAA y 130 calorías por servicio.', { tam: '2.04 lb', o: [['Cinnamon Toast']], f: 'tambo', c: '#b3131b' }),
  P('carnivor-mass-5', 'Carnivor Mass 5.8 lb', 'MuscleMeds', 'gainer', 674.95, 'Ganador con proteína aislada de res, sin lactosa.', { tam: '5.83 lb', o: [['Chocolate Fudge']], f: 'tambo', c: '#9c1c1c' }),
  P('true-mass', 'True Mass', 'BSN', 'gainer', 756.95, 'Ganador de peso cremoso para sumar calorías y proteína.', { tam: '5.75 lb', o: [['Chocolate, 5.75 lb', 756.95], ['Vainilla, 5.82 lb', 889.95]], f: 'tambo', c: '#d11f2a' }),
  P('lit', 'LIT Pre-Workout', 'Beyond Raw', 'pre', 509.95, 'Pre entreno alto en cafeína para enfoque e intensidad.', { tam: '30 servicios', o: [['Gummy Worm'], ['Fruit Punch']], f: 'frasco', c: '#5f656b' }),
  P('c4-energy', 'C4 Performance Energy 16 oz', 'C4', 'bebidas', 24.95, 'Energizante en lata con cafeína.', { tam: '16 oz', o: [['Strawberry Watermelon Ice'], ['Orange Slice'], ['Frozen Bombsicle']], f: 'lata', c: '#f0b400' }),
  P('amp-sustained-fc', 'AMP Sustained Protein Blend Fruity', 'GNC', 'caseina', 461.95, '25 g de proteína y 5 g de BCAA, sabor cereal de frutas.', { tam: 'Consultar', o: [['Fruity Crisps']], f: 'tambo', c: '#b3131b' }),
  P('carnivor-iso', 'Carnivor Protein Isolate', 'MuscleMeds', 'isolate', 819.95, 'Proteína aislada de res, para quienes evitan la leche.', { tam: '3.9 lb', o: [['Vanilla Caramel']], cuidado: 'Proteína de origen bovino.', f: 'tambo', c: '#9c1c1c' }),
  P('carnitina-liq', 'Triple Strength L-Carnitine', 'GNC', 'definicion', 515.95, 'Carnitina líquida de 3,000 mg con vitamina B6.', { tam: '30 servicios', o: [['Fruit Punch']], f: 'liquido', c: '#4e7fb8', cuidado: 'Consulta antes si tomas medicamentos.' }),
  P('raze', 'Raze Energy', 'Repp Sports', 'bebidas', 24.95, 'Energizante en lata con cafeína.', { tam: 'Lata', o: [['South Beach'], ['Grape Bubblegum'], ['Watermelon Frost'], ['Sour Gummy']], f: 'lata', c: '#e04f9b' }),
  P('mutant-iso', 'Mutant Whey Isolate 5 lb', 'Mutant', 'isolate', 1519.95, 'Isolate de suero en presentación grande.', { tam: '5 lb', o: [['Triple Chocolate']], f: 'tambo', c: '#e3b505' }),
  P('carnivor-mass-10', 'Carnivor Mass 10.7 lb', 'MuscleMeds', 'gainer', 1074.95, 'Ganador con proteína hidrolizada de res, sin lactosa, tamaño grande.', { tam: '10.7 lb', o: [['Chocolate Fudge']], f: 'bolsa', c: '#9c1c1c' }),
  P('amino-energy', 'Amino Energy + Electrolytes', 'Optimum Nutrition', 'amino', 418.95, 'Aminoácidos con electrolitos y algo de cafeína.', { tam: '30 servicios', o: [['Pineapple']], cuidado: 'Contiene cafeína.', f: 'frasco', c: '#a51c2b' }),
  P('creakong-cx8', 'Creakong CX8 + Aminoácidos', 'Mutant', 'creatina', 297.46, '4 g de creatina de tres tipos y 4 g de aminoácidos por porción.', { antes: 349.95, tam: '249 g', o: [['Sin sabor']], f: 'frasco', c: '#e3b505' }),
  P('dextro-zero', 'Zero Calories', 'Dextro Energy', 'hidratacion', 98.95, 'Tabletas efervescentes con cinco electrolitos.', { tam: 'Tubo', o: [['Berry'], ['Orange']], f: 'tubo', c: '#1f4fa3' }),
  P('gu-roctane', 'Roctane Energy Gel', 'GU Energy', 'energia', 24.95, 'Gel de carbohidratos para esfuerzos largos.', { tam: '32 g', o: [['Vanilla Orange'], ['Cherry Lime']], f: 'gel', c: '#e8792b' }),
  P('amp-bcaa', 'AMP Gold BCAA Advanced', 'GNC', 'amino', 483.95, 'BCAA en polvo para entrenos intensos.', { tam: '11.9 oz', o: [['Blue Raspberry']], f: 'frasco', c: '#b98a2f' }),
  P('hyde', 'Hyde Xtreme', 'ProSupps', 'pre', 375.95, 'Pre entreno fuerte, para usuarios con experiencia.', { tam: '30 servicios', o: [['Green Apple']], f: 'frasco', c: '#59a52c' }),
  P('tirosina', 'L-Tyrosine 1000 mg', 'GNC', 'amino', 346.95, 'Tirosina en comprimidos vegetarianos.', { tam: '60 comprimidos', f: 'bote', c: '#7a1f2b', cuidado: 'Consulta antes si tomas medicamentos para la tiroides o antidepresivos.' }),
  P('aminox-eaas', 'Amino X EAAs', 'BSN', 'amino', 376.95, 'Aminoácidos esenciales completos en polvo.', { tam: '375 g', o: [['Watermelon Smash']], f: 'frasco', c: '#d11f2a' }),
  P('beta-alanina', 'Beta-Alanine 98 g', 'Beyond Raw', 'bombeo', 252.95, 'Beta alanina para aguantar series largas. Puede dar un cosquilleo pasajero en la piel.', { tam: '98.1 g', f: 'frasco', c: '#6d7278' }),
  P('iso100-145', 'ISO100 Hydrolyzed 1.45 lb', 'Dymatize', 'isolate', 599.95, 'La ISO100 en frasco pequeño, 20 servicios.', { tam: '1.45 lb', o: [['Fudge Brownie']], f: 'tambo', c: '#1f4c86' }),
  P('glutamina-gnc', 'L-Glutamine 1000 mg', 'GNC', 'amino', 317.95, 'Glutamina en tableta.', { tam: '100 tabletas', f: 'bote', c: '#7a1f2b' }),
  P('c4-smart', 'C4 Smart Energy 12 oz', 'C4', 'bebidas', 21.95, 'Energizante en lata de 12 oz con cafeína.', { tam: '12 oz', o: [['Peach Mango'], ['Black Cherry']], f: 'lata', c: '#3fb4a8' }),
  P('amp-gold-5', 'AMP Gold 100% Whey Advanced 5 lb', 'GNC', 'whey', 989.95, '24 g de proteína por medida en tamaño familiar.', { tam: '5 lb', o: [['Vanilla Ice Cream'], ['Double Rich Chocolate']], f: 'tambo', c: '#b98a2f' }),
  P('carnivor-rtd', 'Carnivor RTD 500 ml', 'MuscleMeds', 'bebidas', 58.95, 'Batido de proteína de res listo para tomar.', { obj: ['musculo'], tam: '500 ml', o: [['Chocolate']], beneficios: ['Proteína sin preparar', 'Sin leche', 'Listo después de entrenar'], cuidado: 'Proteína de origen bovino.', f: 'liquido', c: '#9c1c1c' }),
  P('gu-waffle-berry', 'Stroopwafel Wild Berries', 'GU Energy', 'energia', 19.95, 'Galleta con carbohidratos, sin gluten.', { tam: '30 g', f: 'barra', c: '#7a3f8c' }),
  P('citrulina', 'L-Citrulline 91.5 g', 'Beyond Raw', 'bombeo', 404.95, 'Citrulina en polvo para apoyar el bombeo.', { tam: '30 servicios', f: 'frasco', c: '#6d7278' }),
  P('nugenix', 'Total-T Ultimate', 'Nugenix', 'hormonal', 820.21, 'Fórmula para hombres que buscan apoyar su testosterona de forma natural.', { antes: 964.95, tam: '120 tabletas', f: 'bote', c: '#1c1f24' }),
  P('saltstick', 'FastChews Hydration', 'SaltStick', 'hidratacion', 40.95, 'Electrolitos masticables para carrera y calor.', { tam: 'Sobre', o: [['Tart Orange'], ['Watermelon'], ['Green Apple'], ['Mixed Berry'], ['Lemon Lime']], f: 'gel', c: '#2f9ad6' }),
  P('taurina', 'Taurine 500 mg', 'GNC', 'amino', 224.95, 'Taurina en cápsulas vegetarianas.', { tam: '50 cápsulas', f: 'bote', c: '#7a1f2b' }),
  P('on-caseina', 'Gold Standard Casein', 'Optimum Nutrition', 'caseina', 669.95, 'Caseína para la noche, digestión lenta.', { tam: '1.87 lb', o: [['Creamy Vanilla'], ['Chocolate Supreme']], f: 'tambo', c: '#23407a' }),
  P('carnitina-500', 'L-Carnitine 500 mg', 'GNC', 'definicion', 571.95, 'Carnitina en tableta, sin estimulantes.', { tam: '60 tabletas', f: 'bote', c: '#7a1f2b', cuidado: 'Consulta antes si tomas medicamentos.' }),
  P('alpha-t', 'Alpha-T Magnum', 'Nutrex', 'hormonal', 409.95, 'Cápsulas de apoyo para hombres activos.', { tam: '60 cápsulas', f: 'bote', c: '#c8102e' }),
  P('dextro-iso', 'Iso Drink', 'Dextro Energy', 'hidratacion', 147.95, 'Bebida isotónica en polvo con carbohidratos y electrolitos.', { tam: '440 g', o: [['Citrus Fresh'], ['Orange Fresh']], f: 'frasco', c: '#1f4fa3' }),
  P('dextro-gel', 'Liquid Gel', 'Dextro Energy', 'energia', 31.95, 'Gel líquido de carbohidratos, fácil de pasar.', { tam: 'Sobre', o: [['Orange']], f: 'gel', c: '#e8792b' }),
  P('precision-amino', 'Precision Amino', 'Beyond Raw', 'amino', 312.98, 'Aminoácidos en polvo, 25 servicios.', { antes: 625.95, tam: '25 servicios', o: [['Peach Mango Tea', 312.98, 625.95], ['Gummy Worm', 312.98, 625.95], ['Crisp Apple', 625.95]], f: 'frasco', c: '#5f656b' }),
  P('gu-waffle-caramel', 'Stroopwafel Salty’s Caramel', 'GU Energy', 'energia', 19.95, 'Galleta de caramelo salado para antes de entrenar.', { tam: '32 g', f: 'barra', c: '#b8742f' }),
  P('sis-hydro', 'GO Hydro', 'SiS', 'hidratacion', 96.95, 'Tabletas efervescentes con electrolitos.', { tam: '20 tabletas', o: [['Strawberry Lime']], f: 'tubo', c: '#e0243c' }),
  P('dextro-gel-caf', 'Liquid Gel con cafeína', 'Dextro Energy', 'energia', 31.95, 'Gel líquido con carbohidratos y cafeína.', { tam: 'Sobre', o: [['Lemon']], cuidado: 'Contiene cafeína. Alto en azúcares.', f: 'gel', c: '#e3c505' }),
  P('marce-sachet', 'Hydrolyzed Whey en sobres', 'Marce Fitness', 'isolate', 299.95, 'Diez sobres individuales para llevar.', { tam: '10 sobres', o: [['Vanilla']], f: 'caja', c: '#d58fa0' }),
  P('burn-mf', 'Burn MF', 'Beyond Raw', 'definicion', 463.95, 'Termogénico en polvo con estimulantes.', { tam: '30 servicios', o: [['Gummy Worm'], ['Orange Mango']], f: 'frasco', c: '#5f656b' }),
  P('iso100-134', 'ISO100 Hydrolyzed 1.34 lb', 'Dymatize', 'isolate', 599.95, 'La ISO100 en frasco pequeño, sabor fresa.', { tam: '1.34 lb', o: [['Strawberry']], f: 'tambo', c: '#1f4c86' }),
  P('fitaid', 'FitAid Recovery 12 oz', 'FitAid', 'bebidas', 26.95, 'Bebida con vitaminas para después de entrenar.', { tam: '12 oz', o: [['Citrus Medley']], f: 'lata', c: '#7fa650' }),
  P('essential-amino', 'Essential Amino Complete + Energy', 'GNC', 'amino', 420.95, 'Aminoácidos esenciales con energía extra.', { tam: '450 g', o: [['Raspberry Iced Tea']], cuidado: 'Contiene estimulantes.', f: 'frasco', c: '#b3131b' }),
  P('mutant-mass-5', 'Mutant Mass 5 lb', 'Mutant', 'gainer', 319.95, 'Ganador de peso en presentación para probar.', { tam: '5 lb', o: [['Triple Chocolate']], f: 'bolsa', c: '#e3b505' }),
  P('bulk-1340', 'Pro Performance Bulk 1340', 'GNC', 'gainer', 573.95, 'Ganador alto en calorías para etapa de volumen.', { tam: '7.14 lb', o: [['Double Chocolate', 573.95], ['Vanilla Ice Cream', 649.95]], f: 'bolsa', c: '#b3131b' }),
  P('marce-vegana', 'Proteína Vegana', 'Marce Fitness', 'vegana', 499.95, 'Proteína vegetal en bolsa de 2 lb.', { tam: '2 lb', f: 'bolsa', c: '#8fae6b' }),
  P('marce-vegana-choco', 'Proteína Vegana Chocolate', 'Marce Fitness', 'vegana', 499.95, 'Proteína vegetal sabor chocolate.', { tam: '2 lb', o: [['Chocolate']], f: 'bolsa', c: '#6e4a33' }),
  P('ps-amino', 'PS Amino 23', 'ProSupps', 'amino', 360.95, 'Aminoácidos líquidos sabor berry.', { tam: '32 oz', o: [['Berry']], f: 'liquido', c: '#59a52c' }),
  P('beta-fuel', 'Beta Fuel Gel', 'SiS', 'energia', 32.95, 'Gel con doble fuente de carbohidratos para carrera y ciclismo.', { tam: '60 ml', o: [['Neutral'], ['Strawberry Lime'], ['Orange']], f: 'gel', c: '#1c1f24' }),
  P('sis-hydro-caf', 'GO Hydro + Cafeína', 'SiS', 'hidratacion', 96.95, 'Electrolitos con cafeína en tableta efervescente.', { tam: '20 tabletas', o: [['Cola']], cuidado: 'Contiene cafeína y sodio.', f: 'tubo', c: '#7b2a1d' }),
  P('hidroxon-mix', 'Mix de Electrolitos', 'Hidroxón', 'hidratacion', 61.95, 'Sobres de electrolitos en sabores surtidos.', { tam: '12 o 30 sobres', o: [['12 sobres', 61.95], ['30 sobres', 143.95]], f: 'caja', c: '#2f6fd0' }),
  P('gnc-creatina', 'Creatine Monohydrate 5 g', 'GNC', 'creatina', 349.95, '5 g de creatina monohidratada por servicio.', { tam: '50 o 100 servicios', o: [['50 servicios', 349.95], ['100 servicios', 499.95]], f: 'frasco', c: '#b3131b' }),
  P('gnc-whey', 'Pro Performance 100% Whey', 'GNC', 'whey', 240.95, 'Whey en presentación de 12 servicios.', { tam: '12 servicios', o: [['Vanilla Cream']], f: 'bolsa', c: '#b3131b' }),
  P('syntha6', 'Syntha-6 5 lb', 'BSN', 'whey', 1119.95, 'Mezcla de proteínas con textura de batido.', { tam: '5 lb', o: [['Vanilla']], f: 'tambo', c: '#d11f2a' }),
  P('hidroxon-500', 'Bebida con Electrolitos 500 ml', 'Hidroxón', 'hidratacion', 14.95, 'Bebida rehidratante lista para tomar, 100 kcal por porción.', { tam: '500 ml', o: [['Mora azul'], ['Uva'], ['Naranja'], ['Fresa']], uso: 'Tómala fría durante o después del ejercicio.', f: 'liquido', c: '#2f6fd0' }),
  P('gf9', 'GF-9', 'Novex Biotech', 'hormonal', 1024.95, 'Mezcla de aminoácidos en cápsula para adultos.', { tam: '120 cápsulas', f: 'bote', c: '#23407a' }),
  P('amp-hydration', 'AMP Amplified Hydration', 'GNC', 'hidratacion', 277.46, 'Polvo hidratante en sobres individuales.', { antes: 369.95, tam: '20 sobres', o: [['Acai Blueberry'], ['Lemon Lime']], f: 'caja', c: '#b3131b' }),
  P('go-electrolyte', 'GO Electrolyte 1.6 kg', 'SiS', 'hidratacion', 507.95, 'Carbohidratos y electrolitos en polvo para sesiones largas.', { tam: '1.6 kg', o: [['Limón y lima']], f: 'tambo', c: '#e0243c' }),
  P('isopure', 'Zero Carb 1 lb', 'Isopure', 'isolate', 399.95, 'Isolate sin carbohidratos, sabor vainilla cremosa.', { tam: '1 lb', o: [['Creamy Vanilla']], f: 'tambo', c: '#2c6db3' }),
  P('goli-creatina', 'Creatina en gomitas', 'Goli', 'creatina', 235.95, 'Creatina monohidratada en gomita. Revisa en la etiqueta cuántas necesitas por porción.', { tam: '60 gomitas', f: 'bote', c: '#2a8fd0', uso: 'Según etiqueta, todos los días.' }),
  P('hidratomic', 'Hidratomic 30 sobres', 'Hidratomic', 'hidratacion', 189.95, 'Mezcla de electrolitos en sobres.', { tam: '30 sobres', o: [['Mixed Berries']], f: 'caja', c: '#6a4bc4' })
];

/* ---- Fotos recortadas de lo que KM tiene en existencia ---- */
const FOTOS_KM = {
  'dragon-creatina': ['x-dcreatina2', '#2a9fd6'], 'venom-inferno': ['x-sandillada', '#c2184a', { Sandillada: 'x-sandillada', Mangonada: 'x-mangonada', 'Pepino limón chamoy': 'x-pepino', 'Tamarindo chamoy': 'x-tamarindo' }],
  'iso100-5': ['x-isococoa', '#1c5fb0', { 'Birthday Cake': 'x-isobirthday', 'Cocoa Pebbles': 'x-isococoa' }], 'meta-creatine': ['x-mcreatina', '#1e9ccb'], 'meta-colageno': ['x-mcolageno', '#d9a400'], 'on-gold-5': ['x-ongold', '#b8232f'], aminox: ['x-aminox', '#d3122a'],
  lipo6: ['x-lipo6', '#c4122a'], psychotic: ['x-psychotic', '#b01818'], 'mr-veinz': ['x-veinz', '#7a2be0'], isophorm: ['x-isophorm', '#c98a4b'], nitrotech: ['x-nitro', '#c4202c'], celltech: ['x-celltech', '#1d62c9'], 'celltech-hcl': ['x-cellhcl', '#1d62c9'],
  'mutant-whey': ['x-mutant', '#c9a300'], metforce: ['x-metiso', '#1583b8'], 'meta-veg': ['x-mveg', '#e08a1a'], bum: ['x-bum', '#e0218a'], omega3: ['x-omega', '#b98a2f'], multi: ['x-multi', '#7d858e'], goli: ['x-goli', '#1c86d8'], resveratrol: ['x-resver', '#6a2fb0'], 'metforce-whey': ['x-metwhey', '#d8261c']
};
PRODUCTOS_BASE.splice(16, 0, P('metforce-whey', '100% Whey Protein', 'Metforce', 'whey', null, 'Whey con 28 g de proteína y 4 g de creatina por servicio. Bolsa grande de 147 servicios.', { tam: '5 kg', o: [['Froot Loops']] }));
const SABORES_KM = { 'iso100-5': ['Cocoa Pebbles', 'Birthday Cake', 'Cookies & Cream', 'Gourmet Chocolate', 'Gourmet Vanilla'], nitrotech: ['Cookies & Cream', 'French Vanilla Cream', 'Strawberry Shortcake', 'Double Rich Chocolate'], psychotic: ['Blue Raspberry', 'Gummy Candy', 'Cotton Candy', 'Cherry Limeade'] };
PRODUCTOS_BASE.forEach(p => {
  const f = FOTOS_KM[p.id], s = SABORES_KM[p.id]; delete p.img; if (s) p.o = s.map(n => [n]);
  if (f) { p.img = `img/${f[0]}.webp`; p.c = f[1]; (p.o || []).forEach(o => { o[3] = f[2]?.[o[0]] ? `img/${f[2][o[0]]}.webp` : null; }); }
});

/* ---- Catálogo ampliado (21/12/2026) ----
   Precios en quetzales tomados de tiendas de Guatemala. Los que llevan est:1 no se encontraron
   en el país y son un cálculo: el panel los marca como "precio por confirmar". */
{
  const u = f => `img/x-r-${f}.webp`, op = (...L) => L.map(([n, f, p]) => [n, p ?? null, null, f ? u(f) : null]);
  const N = (id, n, m, cat, p, d, f, c, x = {}) => PRODUCTOS_BASE.push(P(id, n, m, cat, p, d, { ...x, img: u(f), c }));
  const S = (id, x) => Object.assign(PRODUCTOS_BASE.find(p => p.id === id), x);
  const ESTIM = 'Lleva estimulantes. Empieza con media medida, no lo mezcles con otras fuentes de cafeína y no lo tomes de tarde. No recomendado para menores, embarazo, presión alta o problemas del corazón.';

  /* Precios de lo que ya estaba */
  for (const [id, p, e] of [['dragon-creatina', 235], ['venom-inferno', 289], ['iso100-5', 1275], ['meta-creatine', 350], ['meta-colageno', 305], ['lipo6', 375], ['psychotic', 335], ['mr-veinz', 315], ['nitrotech', 725], ['celltech', 450, 1], ['celltech-hcl', 375], ['mutant-whey', 650], ['metforce', 750, 1], ['metforce-whey', 700, 1], ['meta-veg', 450, 1], ['bum', 525], ['multi', 250], ['resveratrol', 325, 1], ['goli', 205], ['on-gold-5', 1050], ['creakong', 294.95], ['on-gold-2', 449], ['on-gold-10', 1660]]) S(id, { precio: p, est: e });
  S('aminox', { precio: 249, antes: null, img: u('aminox30'), o: op(['Fruit Punch'], ['Grape'], ['Watermelon']) });
  S('iso100-5', { o: op(['Cocoa Pebbles'], ['Birthday Cake'], ['Fruity Pebbles', 'isofruity'], ['Gourmet Chocolate', 'isogourmet'], ['Cookies & Cream'], ['Gourmet Vanilla']) });
  { const o = PRODUCTOS_BASE.find(p => p.id === 'iso100-5').o; o[0][3] = 'img/x-isococoa.webp'; o[1][3] = 'img/x-isobirthday.webp'; }
  S('mr-veinz', { o: op(['Jacked Grapes'], ['Pepino limón', 'veinzpep'], ['Strawberry Kiwi']) });
  S('psychotic', { o: op(['Blue Raspberry'], ['Gummy Candy'], ['Cotton Candy'], ['Cherry Limeade'], ['Fruit Punch'], ['Blueberry Lemonade (Summer Series)', 'psyblue']) });
  S('isophorm', { precio: 550, tam: '2 lb o 5 lb', o: op(['2 lb', null, 550], ['2 lb, Blueberry Ice Cream', 'isoblue', 550], ['5 lb', null, 1025]) });
  S('omega3', { precio: 225, est: 1, tam: '90 o 180 cápsulas', o: op(['90 cápsulas', null, 225], ['180 cápsulas', 'omegaw', 325]) });
  S('nutrex-creatina', { nombre: 'Creatine Monohydrate', precio: 245, tam: '60, 80 o 200 servicios', img: u('nutrex60'), c: '#8f98a3', o: op(['60 servicios (300 g)', 'nutrex60', 245], ['80 servicios (400 g)', 'nutrex80', 265], ['200 servicios (1 kg)', 'nutrex200', 329]) });
  S('creakong', { img: u('creakong'), c: '#c4202c' });
  S('on-gold-2', { img: u('onwhey2'), c: '#b8232f' });
  S('on-gold-10', { img: u('onwhey10'), c: '#b8232f', o: op(['Double Rich Chocolate'], ['Vanilla Ice Cream']) });
  S('carnivor-iso', { img: u('carnivor'), c: '#c4202c', tam: 'Consultar', o: op(['Chocolate'], ['Vanilla Caramel']) });
  S('on-caseina', { img: u('oncasein'), c: '#2b4fb8' });

  /* Proteínas y ganadores */
  N('isotope', 'Isotope 100% Whey Isolate', 'Redcon1', 'isolate', 950, 'Isolate de suero con 25 g de proteína por medida, 71 servicios.', 'isotope', '#6b4a36', { est: 1, tam: '5 lb', o: op(['Chocolate']) });
  N('isofit', 'IsoFit Whey Isolate 5 lb', 'Nutrex', 'isolate', 880, 'Isolate con sabor de postre, 70 servicios por bote.', 'isofit', '#6b4632', { tam: '5 lb', o: op(['Chocolate Shake'], ['Cookies & Cream'], ['Strawberry Cream'], ['Vanilla Ice Cream']) });
  N('itholate', 'BUM Itholate Protein', 'Raw Nutrition', 'isolate', 550, 'Isolate de la línea CBUM, con 25 g de proteína por servicio.', 'itholate', '#d9824a', { tam: '2 lb o 5 lb', o: op(['2 lb', null, 550], ['5 lb', null, 785]) });
  N('wheyphorm', 'WheyPhorm 2 lb', 'Dragon Pharma', 'whey', 550, 'Whey de sabor cremoso en bote de 2 lb.', 'wheycap', '#b8783c', { tam: '2 lb', o: op(['Cappuccino', 'wheycap'], ['Vainilla', 'wheyvan'], ['Horchata']) });
  N('king-whey', 'King Whey Sport', 'Ronnie Coleman', 'whey', 650, 'Whey con 23 g de proteína por medida, 51 servicios.', 'kingwhey', '#2a4fc4', { tam: '4 a 5 lb', o: op(['Chocolate Milk']) });
  N('super-mass', 'Super Mass Gainer 12 lb', 'Dymatize', 'gainer', 689, 'Ganador de peso en bolsa de 12 lb, con 52 g de proteína y muchas calorías por porción.', 'supermass12', '#c4202c', { tam: '12 lb', o: op(['Gourmet Vanilla'], ['Chocolate']) });

  /* Creatinas */
  N('dragon-crea-200', 'Creatine Monohydrate 1 kg', 'Dragon Pharma', 'creatina', 540, 'La misma creatina de Dragon Pharma en tamaño de 200 servicios.', 'dcrea200', '#8f98a3', { tam: '1 kg', o: op(['Sin sabor']) });
  N('dragon-crea-sabor', 'Creatine Monohydrate con sabor', 'Dragon Pharma', 'creatina', 239, 'Creatina monohidratada con sabor, 45 servicios.', 'dcrea45', '#4f8f3a', { tam: '45 servicios', o: op(['Consultar sabor']) });
  N('gat-creatina', 'Creatine Essentials 300 g', 'GAT Sport', 'creatina', 235, 'Creatina micronizada, 5 g por servicio y 60 servicios.', 'gatcrea', '#1f56a8', { tam: '300 g', o: op(['Sin sabor']) });
  N('on-creatina', 'Micronized Creatine Powder', 'Optimum Nutrition', 'creatina', 390, 'Creatina micronizada de Optimum, 60 servicios.', 'oncrea', '#3c9a3a', { tam: '300 g', o: op(['Sin sabor']) });
  N('platinum-creatina', 'Platinum 100% Creatine', 'MuscleTech', 'creatina', 395, 'Creatina micronizada, 5 g por servicio.', 'platinum2', '#7d858e', { tam: '400 g, 80 servicios', o: op(['Sin sabor']) });
  N('rc-creatina', 'Creatine XS', 'Ronnie Coleman', 'creatina', 305, 'Creatina micronizada sin sabor.', 'rccrea', '#2a4fc4', { tam: '120 servicios', o: op(['Sin sabor']) });

  /* Pre entrenos */
  N('ryse', 'Loaded Pre', 'RYSE', 'pre', 435, 'Pre entreno para enfoque y bombeo, con sabores de dulces conocidos. 30 servicios.', 'ryse4', '#1f8fe0', { tam: '30 servicios', o: op(['Tropical Punch', 'ryse4'], ['Grape', 'ryse2'], ['Mango Chile', 'ryse3'], ['Orange Cream', 'ryse5'], ['Blueberry Lemonade', 'ryse6'], ['Freedom Rocks', 'ryse1']), cuidado: ESTIM });
  N('venom', 'Venom Essentials', 'Dragon Pharma', 'pre', 265, 'El Venom de siempre: energía y enfoque en 30 servicios.', 'venom', '#e0701a', { tam: '30 servicios', o: op(['Mango'], ['Strawberry Kiwi']), cuidado: ESTIM });
  N('yeah-buddy', 'Yeah Buddy', 'Ronnie Coleman', 'pre', 375, 'El pre entreno de Ronnie Coleman: 420 mg de cafeína por medida. Solo para quien ya tolera estimulantes.', 'yeah', '#2a5fe0', { est: 1, tam: '270 g, 30 servicios', o: op(['Mango Pineapple']), cuidado: ESTIM });
  N('c4-original', 'C4 Original 60 servicios', 'Cellucor', 'pre', 475, 'El C4 clásico en tamaño grande. De los más suaves para empezar.', 'c4', '#e0b800', { est: 1, tam: '60 servicios', o: op(['Fruit Punch']), cuidado: ESTIM });
  N('psychotic-gold', 'Psychotic Gold', 'Insane Labz', 'pre', 259, 'La versión Gold de Psychotic, con estimulantes fuertes. No es para principiantes.', 'psygold', '#b38a2a', { tam: '35 servicios', o: op(['Fruit Punch']), cuidado: ESTIM });
  N('psychotic-60', 'Psychotic 60 servicios', 'Insane Labz', 'pre', 670, 'Psychotic en tamaño grande, para dos meses de entreno.', 'psyuva', '#7a2be0', { tam: '60 servicios', o: op(['Grape']), cuidado: ESTIM });
  N('total-war', 'Total War', 'Redcon1', 'pre', 360, 'Pre entreno alto en cafeína para días pesados, 30 servicios.', 'totalwar', '#3a55b8', { tam: '30 servicios', cuidado: ESTIM });
  N('secret-stuff', 'Christopher’s Secret Stuff', 'Raw Nutrition', 'pre', 335, 'Edición especial de Raw Nutrition, 40 medidas o 20 servicios completos.', 'secret', '#c4202c', { est: 1, tam: '40/20 servicios', cuidado: ESTIM });
  N('smelling-salts', 'Wake the Dead, sales de olor', 'Insane Labz', 'pre', 250, 'Sales de amoníaco que algunos levantadores huelen antes de un intento máximo.', 'sales', '#1f7fd1', { tam: '1 frasco', para: 'Se huelen un instante antes de un levantamiento máximo para sentirte más alerta. No son un suplemento y no se ingieren.', claves: 'sales smelling salts amoniaco levantamiento', beneficios: ['Se usan justo antes de un levantamiento pesado', 'Frasco pequeño para la mochila', 'Rinden muchos usos'], uso: 'Abre el frasco a unos 15 cm de la nariz y huele una sola vez, muy breve. No se come ni se toma.', cuidado: 'Irrita nariz, ojos y pulmones. No la uses si tienes asma, presión alta o un golpe en la cabeza. Mantén lejos de niños.' });
  N('mutant-cafeina', 'Caffeine 240 tabletas', 'Mutant', 'pre', 275, 'Cafeína en tableta para quien no quiere un pre entreno en polvo.', 'cafeina', '#e0a800', { tam: '240 tabletas', para: 'Cafeína medida por tableta, para sentirte más despierto antes de entrenar.', claves: 'cafeina pastillas', beneficios: ['Ayuda a sentirte más despierto', 'Sin azúcar ni sabor', 'Fácil de medir por tableta'], uso: 'Una tableta con agua antes de entrenar. No pases de la dosis de la etiqueta.', cuidado: 'La cafeína concentrada es peligrosa en exceso. No la juntes con pre entreno, energizantes ni termogénicos. No para menores, embarazo, presión alta o problemas del corazón.' });

  /* Bombeo */
  N('citrulina-allmax', 'Citrulline Malate 2:1', 'Allmax Essentials', 'bombeo', 350, 'Citrulina malato en polvo para el bombeo, sin estimulantes.', 'citru', '#1f3fc4', { est: 1, tam: '300 g' });
  N('pure-arginine', 'Pure Arginine', 'Finaflex', 'bombeo', 259, 'Arginina en polvo sin sabor, 70 servicios.', 'arginine', '#7a2b8c', { tam: '70 servicios' });

  /* Aminoácidos */
  N('aminox-70', 'Amino X 70 servicios', 'BSN', 'amino', 449, 'El mismo Amino X en bote grande, sin cafeína.', 'aminox70', '#d3122a', { tam: '1 kg, 70 servicios', o: op(['Blue Raz'], ['Watermelon'], ['Fruit Punch']) });
  N('rule1-bcaa', 'BCAA 30 servicios', 'Rule One', 'amino', 275, 'BCAA en proporción 2:1:1, 5 g por servicio.', 'ruleone', '#8c1a24', { est: 1, tam: '30 servicios' });
  N('rc-bcaa', 'BCAA XS', 'Ronnie Coleman', 'amino', 275, 'BCAA en polvo para tomar durante el entreno.', 'rcbcaa', '#2a4fc4', { est: 1, tam: '30 servicios', o: op(['Cotton Candy']) });
  N('dragon-glutamina', 'Glutamine Fermented', 'Dragon Pharma', 'amino', 350, 'Glutamina fermentada en polvo, 60 servicios.', 'glutamina', '#4f9a4a', { tam: '300 g, 60 servicios', o: op(['Sin sabor']) });
  N('on-amino-energy', 'Essential Amino Energy', 'Optimum Nutrition', 'amino', 450, 'Aminoácidos con cafeína natural para una energía moderada, 30 servicios.', 'aminoen', '#2f6fd0', { tam: '30 servicios', o: op(['Blueberry Lemonade']), cuidado: 'Contiene cafeína.' });

  /* Quemadores y carnitina */
  N('carnigen', 'Carnigen Plus Caffeine', 'Evogen', 'definicion', 245, 'Carnitina en polvo con cafeína, 50 servicios.', 'carnigen', '#1f56e0', { tam: '50 servicios', o: op(['Mango Lemonade']) });
  N('bpi-cla', 'CLA + Carnitine Shredded', 'BPI Sports', 'definicion', 244, 'CLA y carnitina en polvo, sin estimulantes.', 'bpicla', '#1fa3d9', { tam: '50 servicios', o: op(['Fruit Punch'], ['Rainbow Ice']), cuidado: 'Sin estimulantes. Consulta antes si tomas medicamentos.' });
  N('nutrex-carnitina', 'L-Carnitine 3000 líquida', 'Nutrex', 'definicion', 269, 'Carnitina líquida sin estimulantes, 31 servicios.', 'carni3000', '#c4202c', { tam: '31 servicios', o: op(['Berry Blast'], ['Orange Mango']), cuidado: 'Sin estimulantes. Consulta antes si tomas medicamentos.' });
  N('rc-carnitina', 'L-Carnitine XS 4000', 'Ronnie Coleman', 'definicion', 500, 'Carnitina líquida de 4,000 mg por servicio.', 'rccherry', '#8c1a3a', { tam: '16 oz, 31 servicios', o: op(['Cherry Rush', 'rccherry'], ['Berry Blast', 'rcberry']), cuidado: 'Consulta antes si tomas medicamentos.' });

  /* Apoyo hormonal */
  const HO = 'Solo para hombres adultos. Consulta a tu médico antes si tomas medicamentos o tienes alguna condición. Si compites con control antidopaje, revisa la etiqueta.';
  N('testrol', 'Testrol Gold ES', 'GAT Sport', 'hormonal', 350, 'Fórmula para hombres que buscan apoyar su testosterona de forma natural.', 'testrol', '#c9962f', { tam: '60 tabletas', cuidado: HO });
  N('vitamin-t', 'Vitamin T', 'MuscleMeds', 'hormonal', 375, 'Multivitamínico para hombre con ingredientes de apoyo hormonal.', 'vitamint', '#c4202c', { est: 1, tam: '90 tabletas', cuidado: HO });
  N('gat-multi', 'Men’s Multi + Test', 'GAT Sport', 'hormonal', 385, 'Multivitamínico para hombre con apoyo a la testosterona.', 'gatmulti', '#1f56a8', { tam: '150 tabletas', cuidado: HO });
  N('hydra', 'Hydra', 'Dragon Pharma', 'hormonal', 650, 'Fórmula de Dragon Pharma para etapas de volumen y fuerza.', 'hydra', '#8c1a24', { tam: 'Consultar', cuidado: HO });
  N('alpha-turk', 'Alpha Turk', 'Alpha Supps', 'hormonal', 350, 'Turkesterona en cápsulas, un extracto vegetal que se usa en etapas de volumen.', 'alphaturk', '#3a3ac4', { est: 1, tam: '90 cápsulas', cuidado: HO });
  N('evolog', 'Evolog', 'Evogen', 'hormonal', 375, 'Fórmula para aprovechar mejor los carbohidratos en etapa de volumen.', 'evolog', '#1f8fe0', { est: 1, tam: '60 cápsulas', beneficios: ['Se toma con comidas altas en carbohidratos', 'Sin estimulantes', 'Complementa etapas de volumen'], cuidado: 'Puede bajar el azúcar en la sangre. No la uses si vives con diabetes o tomas medicamentos para la glucosa sin hablar antes con tu médico.' });
  N('black-maca', 'Black Maca', 'Force Factor', 'hormonal', 250, 'Maca negra en cápsulas para energía y vitalidad.', 'maca', '#c4202c', { est: 1, tam: '90 cápsulas', cuidado: HO });

  /* Vitaminas y descanso */
  N('animal-pak', 'Animal Pak 30 sobres', 'Animal', 'vitaminas', 450, 'Paquetes diarios con vitaminas, minerales y aminoácidos para quien entrena fuerte.', 'animalpak', '#c9a81f', { est: 1, tam: '30 sobres' });
  N('animal-omega', 'Advanced Omega', 'Animal', 'vitaminas', 425, 'Omega 3 y otros ácidos grasos en sobres diarios.', 'animalomega', '#3f7fc4', { est: 1, tam: '30 sobres', claves: 'omega 3', beneficios: ['Aporta omega 3', 'Un sobre al día', 'Complementa si comes poco pescado'], cuidado: 'Contiene pescado. Consulta antes si tomas anticoagulantes.' });
  N('opti-men', 'Opti-Men', 'Optimum Nutrition', 'vitaminas', 380, 'Multivitamínico para hombre activo.', 'optimen', '#d9c41f', { tam: '150 tabletas' });
  N('opti-women', 'Opti-Women', 'Optimum Nutrition', 'vitaminas', 325, 'Multivitamínico para mujer activa.', 'optiwomen', '#d98aa8', { tam: '120 cápsulas' });
  const OM = { claves: 'omega 3 aceite pescado', beneficios: ['Aporta EPA y DHA', 'Apoya la salud del corazón', 'Complementa si comes poco pescado'], cuidado: 'Contiene pescado. Consulta antes si tomas anticoagulantes.' };
  N('gat-omega', 'Omega-3 Essentials', 'GAT Sport', 'vitaminas', 249, 'Aceite de pescado purificado con sabor limón.', 'gatomega', '#1f56a8', { ...OM, tam: '90 cápsulas' });
  N('now-omega', 'Omega-3 1,000 mg', 'NOW Foods', 'vitaminas', 245, 'Aceite de pescado con 180 mg de EPA y 120 mg de DHA.', 'nowomega', '#e0701a', { ...OM, tam: '100 cápsulas' });
  N('allmax-omega', 'Omega 3', 'Allmax Essentials', 'vitaminas', 325, 'Aceite de pescado sin regusto, en bote grande.', 'omegaall', '#1f3fc4', { ...OM, est: 1, tam: '180 cápsulas' });
  N('cal-mag-zinc', 'Cal-Mag-Zinc', 'Windmill', 'vitaminas', 275, 'Calcio, magnesio y zinc en una sola tableta.', 'calmag', '#b98a2f', { tam: '100 tabletas', beneficios: ['Apoya huesos y dientes', 'Aporta magnesio para el músculo', '50 servicios por frasco'], cuidado: 'Consulta antes si tienes problemas renales o tomas medicamentos.' });
  N('citrato-magnesio', 'Citrato de Magnesio', 'Essentials', 'vitaminas', 229, 'Magnesio en cápsulas, 200 mg por cápsula.', 'magnesio', '#1f6fb8', { est: 1, tam: '60 cápsulas', beneficios: ['Apoya la función muscular', 'Complementa el descanso', 'Fácil de tomar'], cuidado: 'Puede soltar el estómago. Consulta antes si tienes problemas renales.' });
  const ZM = { claves: 'zinc magnesio b6 descanso sueño', beneficios: ['Apoya el descanso y la recuperación', 'Aporta zinc y magnesio', '180 cápsulas por bote'], uso: 'Según etiqueta, antes de dormir y con el estómago vacío.', cuidado: 'Consulta antes si tomas antibióticos u otros medicamentos.' };
  N('zma-nutricost', 'ZMA 180 cápsulas', 'Nutricost', 'vitaminas', 350, 'Zinc, magnesio y vitamina B6 para antes de dormir.', 'zmanutri', '#4a6fb8', { ...ZM, est: 1, tam: '180 cápsulas' });
  N('zma-primaforce', 'ZMA 180 cápsulas', 'PrimaForce', 'vitaminas', 350, 'Zinc, magnesio y vitamina B6 para quien entrena fuerte.', 'zmaprima', '#e0c41f', { ...ZM, est: 1, tam: '180 cápsulas' });
  N('goli-sleep', 'Extra Strength Sleep', 'Goli', 'vitaminas', 199.95, 'Gomitas con melatonina para ayudarte a conciliar el sueño.', 'golisleep', '#6a2bb8', { tam: 'Gomitas', claves: 'melatonina dormir sueño', beneficios: ['Ayuda a conciliar el sueño', 'En gomita, sin cápsulas', 'Útil con horarios cambiados'], uso: 'Según etiqueta, 30 minutos antes de dormir.', cuidado: 'Da sueño: no manejes después de tomarla. No para menores, embarazo o lactancia sin consultar.' });

  /* Snacks */
  const SN = { tam: '454 g', claves: 'crema mani almendra mantequilla snack peanut butter', beneficios: ['Con proteína de suero añadida', 'Rinde en pan, avena o batido', 'Doce sabores para variar'], uso: 'Una o dos cucharadas solas, en pan, avena o batido.', cuidado: 'Contiene maní, nueces y leche. No apto si tienes alergia a alguno.' };
  N('fit-butters', 'Fit Butters', 'Fit Butters', 'snacks', 270, 'Crema de maní o de almendra con proteína, en sabores de postre.', 'fb10', '#1fb8a8', { ...SN, o: op(['Fruity Pebbles', 'fb10'], ['Birthday Cake', 'fb2'], ['Jet-Puffed Cereal Bar', 'fb1'], ['Maple Brown Sugar', 'fb3'], ['Vanilla Coconut', 'fb4'], ['Scotcheroo', 'fb5'], ['Classic Wisconsin Custard', 'fb6'], ['Cinnamon Sugar Cookie', 'fb7'], ['White Chocolate Pretzel', 'fb8'], ['Golden Cream Cookie', 'fb9'], ['Frosted Animal Cookie', 'fb11'], ['Gingerbread', 'fb12']) });
  N('rice-cereal', 'Creamy Rice Cereal', 'Dragon Pharma', 'snacks', 300, 'Crema de arroz con sabor, 25 g de carbohidratos por servicio. Fácil de digerir antes de entrenar.', 'riceberry', '#d94a8c', { tam: '25 servicios', claves: 'crema de arroz carbohidratos cereal', o: op(['Strawberries n’ Cream', 'riceberry'], ['Apple Pie', 'riceapple'], ['Chocolate Brownie', 'ricebrownie']), beneficios: ['Carbohidratos de fácil digestión', 'Se prepara en un minuto', 'Combina bien con proteína'], uso: 'Mezcla una porción con agua caliente o fría, antes o después de entrenar.', cuidado: 'Alto en carbohidratos: consulta antes si vives con diabetes.' });
}
