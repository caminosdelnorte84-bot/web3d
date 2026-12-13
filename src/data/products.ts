import { Product } from '../types.ts';
import macetaBulbasaurImg from '../assets/images/maceta_bulbasaur_3d_1797171674495.jpg';
import macetaGrootImg from '../assets/images/maceta_groot_3d_1797171677309.jpg';
import mateVaderImg from '../assets/images/mate_vader_3d_1797171675741.jpg';

export const PRODUCTS: Product[] = [
  // --- Novedades Recientes (Grid of 6) ---
  {
    id: 'gato-rison',
    name: 'Figura Gato Risón',
    category: 'Alicia / Fantasía',
    categorySlug: 'figuras',
    price: 40000,
    badge: 'NUEVO',
    badgeColor: 'primary',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVK2pOVtw6zvbUZYKytKkmCLeHkhzjoNX7e_3DWLhYlsBxdzd9uyLObIJ-15B7m_fYU6nbzdly2ilnW03pTe7UTUnHN8GFkFAYV0SFYB2adCItswO2iPRj23wnjOifJtPkNgOD25pFOWF9ekLHynjJtHAvNFWb08U7O1P-5oHm-nTQjxOK9ZsnMJx-IAmhMQ6Wc7eByWdhZufl85l4oNWuG_hoNQj6GoUEC5RyC5jdYjKi-5HOuO0pDA',
    altText: 'Cheshire cat 3d printed articulated figure pink and purple stripes smiling broad teeth sitting on a dark showroom display',
    description: 'Figura articulada impresa en alta definición con tonos fucsia y violeta perlados. Mandíbula con sonrisa icónica y cola articulada segmento por segmento.',
    specs: {
      height: '18 cm',
      material: 'Resina fotosensible + PLA Premium',
      finish: 'Pintado artesanal aerógrafo y laca poliuretánica',
      printTech: 'FDM 0.12mm layer height + SLA 8K'
    },
    freeShipping: true,
    installments: '3 cuotas sin interés de $13.333,33',
    isNew: true
  },
  {
    id: 'jarra-un-poco-de-ruido',
    name: 'Jarra Un poco de ruido',
    category: 'Jarras Térmicas',
    categorySlug: 'tazas',
    price: 35700,
    badge: '1 LITRO',
    badgeColor: 'secondary',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsU1XX4g1KycX9-gBgqIuEctSW3RtYe9I3ClXfUOWtQ0rj0dcZweaqVCBLDtqBzC_Phpp5WhI9lJd-bJwqunllGb8mSoNMrrxpl3FkPX_zwg9iZclp3N6teJ2_LfUjozrwiHSEY1weYgswQgL2l64FAB-xtoykCKOTbMndynLDVRsf7vOF6BbShs50ct2fUfbEJxgv3DwZaaWDGUBDifB-6nomC4_4zx_nP7J8sP2-LXXaZIigt-el7g',
    altText: 'Custom 3d printed thermal beer mug yellow body with Un poco de ruido typography logo bold design studio lighting',
    description: 'Chop térmico de 1 litro con interior polimérico desmontable apto para consumo alimenticio (BPA Free). Conserva bebidas frías por más de 4 horas.',
    specs: {
      height: '22 cm (1 Litro)',
      material: 'Polímero térmico alimentario desmontable + exterior PLA Max',
      finish: 'Amarillo industrial texturado de alta densidad',
      printTech: 'FDM Infill 60% alta resistencia térmica'
    },
    freeShipping: true,
    installments: '3 cuotas sin interés de $11.900,00',
    isNew: true
  },
  {
    id: 'soporte-deadpool',
    name: 'Soporte Deadpool',
    category: 'Soporte Joystick',
    categorySlug: 'soportes-y-stands',
    price: 22000,
    badge: 'GAMING',
    badgeColor: 'dark',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQ5sZcfueeeoMAppb69KxpI4ILzC2qmqjkAlN5OQh_0x2jNAr5ciweUuIcbf0yYz3Luh8pOvff8cglMpAyHhU46m7pu1cI9FXCBNqNzau3rwSe8-U8bxju4HlLlJK3F5oXrP2FZNWBKHtVuCejXRIjBUSiJ4jKWPQF4K92cCawZs2H2pk61SFr38Lf0G38uUQbdpGuq5-72B4TxRWg3YbVbThL-uXxA2EbE_OpmqyMIVYsZEaL-q1l9w',
    altText: 'Deadpool red and black miniature stand holding game controller and mobile smartphone on modern dark table',
    description: 'Stand temático de Deadpool diseñado con base anti-vuelco ponderada. Compatible con joysticks de PS5 DualSense, Xbox Series X/S, Switch Pro Controller y smartphones.',
    specs: {
      height: '21 cm',
      material: 'PLA+ alta densidad con centro de masa bajo',
      finish: 'Rojo carmesí y negro satinado con relieve táctil',
      printTech: 'FDM Multi-material'
    },
    freeShipping: true,
    installments: '3 cuotas sin interés de $7.333,33',
    isNew: false
  },
  {
    id: 'soporte-stitch',
    name: 'Soporte Stitch',
    category: 'Soporte Celular',
    categorySlug: 'soportes-y-stands',
    price: 27000,
    badge: 'POPULAR',
    badgeColor: 'dark',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4jPgO4qgO3jrfMiU3C1BHrtgVbI0Xt_7wULU3REf_AE-Y858pM9plpHJa6O6EL_gr-EtSYccDhKWhMItf3aDm6uKypPPpO99aQWD6tLjaGueN4ojE2jw9_FwzWlo88Gf715SIQS6r0xqfh8B4LHWRf0_YsTeXQ0fhZA22hIMEUylm5GlqirS3T9_xzeb6t4HGFTOXDcleH5g15HgLZRS93RQoZs-ybL4bjGDAoFi_GCrTppXkyrBDnQ',
    altText: 'Blue Stitch alien cute 3d printed stand holding PlayStation 5 DualSense controller vibrant turquoise and blue finish',
    description: 'Soporte para celular y mando gamer del tierno Experimento 626 Stitch. Sus brazos sostienen de forma segura cualquier celular o joystick en posición vertical u horizontal.',
    specs: {
      height: '19 cm',
      material: 'PLA Silk Azul Eléctrico y Celeste Suave',
      finish: 'Detalles en orejas y ojos pintados con acrílico y sellado UV',
      printTech: 'FDM 0.16mm precision'
    },
    freeShipping: true,
    installments: '3 cuotas sin interés de $9.000,00',
    isNew: false
  },
  {
    id: 'figura-chimuelo',
    name: 'Figura Chimuelo',
    category: 'Figuras Animadas',
    categorySlug: 'figuras',
    price: 10500,
    originalPrice: 14000,
    badge: 'OFERTA',
    badgeColor: 'primary',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDWM1yDgKUKMHeGQpFviUS1FSeh-GDC6qISa9ug0kr5IxDVJyWR3ob_Ff6AC9GRS_hZfTjxKuH090UFted6TZ9CqBP-mSKMDRrulqWofBqGwRQQbMrhAgrv8XLAU5IpIIG4VsTcxOuLC-wN84mMtCuqX8iYLJUxTquvPrFv-xDiTorNGachF3yYm6NQyb8aC-j31j3gJVQGs1TA3wns-zWwWeB0eiSBuW3NvLkT8-IjWua1x6t0vMVjxg',
    altText: 'Toothless How to Train Your Dragon 3d printed matte black figure green eyes sitting playfully on display',
    description: 'Figura de colección de Chimuelo (Toothless) de Cómo Entrenar a tu Dragón en pose sentada. Acabado negro mate profundo con ojos verdes de resina cristalina.',
    specs: {
      height: '12 cm',
      material: 'Resina Tough + filamento matte black',
      finish: 'Negro mate con ojos vidriados de resina epoxi',
      printTech: 'SLA Resina 8K'
    },
    freeShipping: true,
    installments: '3 cuotas sin interés de $3.500,00',
    isNew: false
  },
  {
    id: 'figura-dummy-13',
    name: 'Figura Dummy 13',
    category: 'Articulados 20cm',
    categorySlug: 'figuras',
    price: 15000,
    badge: '11 COLORES',
    badgeColor: 'tertiary',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvMsCM-yat7wrrLgF51lkBrcgZSqt-YuIJomNZgY2dVUFJM9HbaTqNcDMg8GNgT-p09sQGuRdZ9iW7vaomfdvKsK0NgEY_oo-xwgC4lPixmxRFu5Ej6RynZZfP82DE5NUuCaPV8qUJhasfxcAXwRub8Eg6CO9jom6EaOEVojr_peETr_YcLvj1L30PweOP6fVxIfm2jdaxsDwZy0L3tqXzrSk_aKin30fw1MUuCk6VYWw4FYxU3ox4HQ',
    altText: 'Dummy 13 fully articulated 3d printed posable action mannequin 20cm dual tone red and black joints standing dynamically',
    description: 'Maniquí de acción Dummy 13 con más de 25 puntos de articulación milimétricos. Ideal para dibujantes, coleccionistas o posing fotográfico. Incluye manos intercambiables y armas.',
    specs: {
      height: '20 cm',
      material: 'PETG estructural + armazón de alta fricción',
      finish: 'Bicolor intercambiable (Rojo/Negro, Blanco/Azul, etc.)',
      printTech: 'FDM 0.10mm tolerancias ultra ajustadas'
    },
    colors: ['Rojo/Negro', 'Cian/Gris', 'Blanco/Dorado', 'Negro Mate', 'Verde Neón'],
    freeShipping: true,
    installments: '3 cuotas sin interés de $5.000,00',
    isNew: true
  },

  // --- Destacados & Piezas de Museo (Grandes Escalas) ---
  {
    id: 'goku-ss1-130m',
    name: 'Figura Goku SS1 de 1.30mts',
    category: 'Dragon Ball Z • Gran Escala',
    categorySlug: 'figuras',
    price: 590000,
    badge: '1.30 MTS DE ALTO',
    badgeColor: 'primary',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALBDLUZHhdwqYksM491LBsGinYdBGMIU1hbh0ANbyxCWf4RQo8461RZk0FR8ywFXetp_fxRhXgwr-0NYzz5GsuuCrdU1izBaev_KNDZ6HeIzUC1DyWBb9RCRKe0lmnj0dE8Fm3295DDY5STeTL0DCWMSCW4Amb7baGaRzjqvZo9Aubg2aalvy05Bcjo80q2Xernm9hZw2M9fv7XHbe0ojpz9gCB-dCFP6XdhoImtDZoTlKcnlyuY2r-A',
    altText: 'Life size massive 1.30m Super Saiyan Goku statue standing in 3d print workshop with full yellow hair and muscular orange gi details',
    description: 'Estatua colosal construida en polímero de alta resistencia, con detalles pintados a mano e interior reforzado con núcleo estructural de aluminio. Acabado de museo para showrooms y salones gamer.',
    specs: {
      height: '130 cm (1.30 Metros)',
      material: 'PLA Industrial + Resina de alta resolución en rostro y manos',
      finish: 'Pintura bicapa con sombreado anime cel-shading y laca mate protectora',
      printTech: 'Granja FDM + SLA (Más de 400 horas de impresión artesanal)',
      includes: 'Base de anclaje pesado anti-sismo y certificado de serie limitada'
    },
    freeShipping: true,
    installments: '3 pagos fijos de $196.666,67',
    isMuseum: true
  },
  {
    id: 'gohan-ss2-130m',
    name: 'Figura Gohan SS2 de 1.30mts',
    category: 'Dragon Ball Z • Gran Escala',
    categorySlug: 'figuras',
    price: 650000,
    badge: '1.30 MTS DE ALTO',
    badgeColor: 'secondary',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeQTVesge-2Fy_BEj14MGdcheVeIiOvF0wZ8p0IGeNrVc9laTaknoIAxpWhLGw-4vWMnUIvo8yMTDuWpMLTqUaAiwTbFJ2XAvEcAxvYCIuS9zedIFQZpe5o2qHM2K2fO2ZVh8C4MbyrfbsBqTPV8zNtXPcAD4D-QBeYXkpwep3pXy6d_GyGm8Qi3mi7XthXYhg7-_z1nx6tB0kx2jbV2duz8ESjjnZwUO-i2HJx5xAJmGb3irERfrS7g',
    altText: 'Gohan Super Saiyan 2 purple outfit Cell games battle posture 1.30 meter life sized statue 3d printed hyper detail',
    description: 'Icónica pose de la batalla contra Cell con relámpagos de aura esculpidos en resina translúcida y acabado mate sedoso en su traje violeta con roturas de combate realistas.',
    specs: {
      height: '130 cm (1.30 Metros)',
      material: 'Núcleo compuesto reforzado + Resina traslúcida en relámpagos',
      finish: 'Pintura técnica con sombreado dinámico y texturizado de tela',
      printTech: 'Híbrido FDM volumétrico y SLA detallada'
    },
    freeShipping: true,
    installments: '3 pagos fijos de $216.666,67',
    isMuseum: true
  },
  {
    id: 'mew-vs-mewtwo-65cm',
    name: 'Figura Diorama Mew vs Mewtwo',
    category: 'Pokémon Diorama • Pieza Central',
    categorySlug: 'figuras',
    price: 400000,
    badge: 'DIORAMA 65CM',
    badgeColor: 'tertiary',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAukIBMQti0-Cet76swGH2pdNbtxy9P8sNu1BUPmoGkIbsaBBkFCA2ZOrta0x2bceTSgxl8mEyWbxzi_Bczj2Kl3BRivEVlUFmJWlEXD8xEOp6ffNe3cUXsgT-U67Xr_4ZYvwqG1LotMea2--k2fOAJPSmSXooidy0swjgqWQZU0zJr4h4LsRysLdIs1oZPffYQrIxl6nJYaAgRV1hu-oFkft2UwyEuAT4y3Zr6DevFe6XjO-JRnYPBbw',
    altText: 'Dynamic 3d printed diorama of Mew floating around Mewtwo psychic battle blast swirling energy base 65cm height high resolution',
    description: 'Composición dinámica con base de energía psíquica en filamento traslúcido y pintura acrílica profesional. Mewtwo levitando cargando una Shadow Ball mientras Mew danza a su alrededor.',
    specs: {
      height: '65 cm',
      material: 'Resina 8K + Filamento PETG traslúcido reactivo a luz UV',
      finish: 'Pintura aerográfica con efectos de luz ambiental (OSL)',
      printTech: 'SLA Resina de grado coleccionista'
    },
    freeShipping: true,
    installments: '3 pagos fijos de $133.333,33',
    isMuseum: true
  },

  // --- Desk Pieces (Secondary Row) ---
  {
    id: 'hollow-knight',
    name: 'Figura Hollow Knight',
    category: 'Indie Game',
    categorySlug: 'figuras',
    price: 30000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiEQ6ijKlHekx8Mvar2qQKoICNv-aF6_xzarzCJaDYzQNVoV4pcf21g96pn7Z_Ss020kpcCgHhKvcO7MfwVP3EAsXQDoth-Nu6zXZaRRlL5EDxaD7JZpsDcMrCHH2FYFH6CpJ4WpP_0lG1YHdWZE5IQGD8uBuf9JnCl-ocinFuSZf9KGAAihYQN-wB6-8bLKgIqOg1OdaILxpq3Qz_PDjQ899WFv_grdRnx5LOPzAju5c4EXztMSvVZg',
    altText: 'Hollow Knight clean white mask with nail sword detailed 3d resin print miniature standing on stone pedestal',
    description: 'El Caballero de Hallownest con su aguijón desenfundado sobre un pedestal de piedra ruinosa tallada en 3D. Máscara pulida a mano con acabado hueso mate.',
    specs: {
      height: '17 cm con base',
      material: 'Resina UV rígida',
      finish: 'Blanco hueso satinado y capa gris con desgaste artesanal',
      printTech: 'SLA 8K'
    },
    freeShipping: true,
    installments: '3 cuotas sin interés de $10.000,00'
  },
  {
    id: 'charizard-fuego',
    name: 'Figura Charizard Fuego',
    category: 'Pokémon',
    categorySlug: 'figuras',
    price: 75000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIAJy0GKgZOmsbx5lY3xFULSrbOO3EajHYqJRiIKIOIQwCfuM7D-0bTdgJb1pPOtaFoD3NJluMAs6Csknx0W1BUejdCOToAvLNykHStBdwlCFNg4QzgJd2cRqfHgmBJAKGeTxzZeA_1Tiu_ggJtPtHdIPX8OoK6SnU4f3fytIzBXd2BCEqi9wGjmzqXSS7gdhGncncgV55kAwQFHKipQ3xz157pwTFrgmiimugzvi_bLczRx3CqVTlDA',
    altText: 'Charizard dragon with breath of flame curling base vivid orange red 3d printed collectible statue',
    description: 'Estatua imponente de Charizard exhalando un torbellino de llamas incandescentes esculpidas con material traslúcido. Acabado de textura escamosa realista.',
    specs: {
      height: '28 cm',
      material: 'Resina resistente y PLA translúcido naranja/amarillo',
      finish: 'Sombreado térmico artesanal y barniz cerámico',
      printTech: 'Híbrido SLA + FDM'
    },
    freeShipping: true,
    installments: '3 cuotas sin interés de $25.000,00'
  },
  {
    id: 'guante-thanos-1-1',
    name: 'Guante Thanos Tamaño Real',
    category: 'Marvel 1:1',
    categorySlug: 'figuras',
    price: 185000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHdn9EQClbbWz4TxnEWf6UY_BaDxjtlA9hYrTK1D_MoamzefhCEvMqTKbHcj1C7jSrvwu2IxL14Rhcb6LyUmEG-40k2_qRIJ0B73k1aAwekqns0I98r-b6mf3_6r-iS8oW7HZTPjCNzi1L8B0-ctBqHPiD4_PAeDas3ZC-6w88vDMHAcWsaFxCsH9bz5fChNchQLLtqdXh8H85Mn652xe7wCAwKsmttLYo6aO7V0L2U6Jq8EGgsMiPYw',
    altText: 'Thanos Infinity Gauntlet life size 1 to 1 scale metallic gold printed with all 6 infinity stones on museum stand',
    description: 'Réplica escala 1:1 del Guantelete del Infinito con las 6 gemas esculpidas en resina cristalina de colores y acabado metalizado oro envejecido con base de exposición.',
    specs: {
      height: '48 cm (Escala 1:1)',
      material: 'PLA Silk Oro Metálico + Resina traslúcida coloreada',
      finish: 'Weathering de óxido y batalla aplicado a mano',
      printTech: 'FDM 0.12mm ultra-definición'
    },
    freeShipping: true,
    installments: '3 cuotas sin interés de $61.666,67'
  },
  {
    id: 'alastor-demon',
    name: 'Figura Alastor Demon',
    category: 'Hazbin Hotel',
    categorySlug: 'figuras',
    price: 55000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB1HzN2YdjfNkBtd2t1eq7zzV9RUtOcOTrJhAGuZY3m_dZqGHMdjc0AMH5CBMl_6qWe75hTu1KeJkhPY7hbO8vdKywdKjZJWbLyOZmd5t1SYDhNzim9wolkmY1p9gzH-N3dK27cAzggVpvR0R5QYDzawwJZqWhbSOiGfs885_Q2ww7j7zqab4qwXm0wADjKN7wX2uGgjqZO-tWtIjTwjOk2ldln8I6l5ythbU4eZuKsUJufoCHtSCMKEg',
    altText: 'Alastor the Radio Demon Hazbin Hotel red deer demon standing micro detailed 3d figurine with microphone cane',
    description: 'Figura de colección de Alastor el Demonio de la Radio con su bastón micrófono vintage, monóculo característico y sonrisa siniestra en tonos carmesí y negro.',
    specs: {
      height: '24 cm',
      material: 'Resina 8K de alta resistencia mecánica',
      finish: 'Pintura mate con toques de brillo en ojos y monóculo',
      printTech: 'SLA Resina 8K'
    },
    freeShipping: true,
    installments: '3 cuotas sin interés de $18.333,33'
  },

  // --- Mates 3D Térmicos ---
  {
    id: 'mate-luffy-gear5',
    name: 'Mate 3D Luffy Gear 5',
    category: 'Mates Térmicos',
    categorySlug: 'mates-3d',
    price: 19500,
    badge: 'MÁS VENDIDO',
    badgeColor: 'primary',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRsL-FGESuxgUpFTNBi16rdtCAdd1xc4tCQZ398yyKizHUqiBnuzLJU4014M8adtAx3eVpi2rAPhOscHQaMiPbK7Qt87eXRYNQziD_oskNB6KHUafSepRWuBWS-vygalEsQBvSv6d6OyYTpcbs-J7Hzg3JYCkn1VwO-ayD6uRGThO7pJXv7edQe8ate3BNnU4syU6iZYIHHUvyXlnta01wbw706An5qQe42MfhlizMvgrs0X9Jf25fPg',
    altText: 'Mate 3D polimérico Luffy anime con interior higiénico',
    description: 'Mate térmico polimérico de Luffy Gear 5 con vaso interior desmontable de polipropileno atóxico de fácil extracción y limpieza. Incluye bombilla con resorte.',
    specs: {
      height: '11 cm',
      material: 'Polímero térmico alimentario desmontable + exterior PLA',
      finish: 'Blanco perla y detalles sombreados a mano',
      printTech: 'FDM multicapa con sellado hermético'
    },
    freeShipping: true,
    installments: '3 cuotas sin interés de $6.500,00'
  },
  {
    id: 'mate-darth-vader',
    name: 'Mate 3D Casco Darth Vader',
    category: 'Mates Star Wars',
    categorySlug: 'mates-3d',
    price: 18500,
    badge: 'CLÁSICO',
    badgeColor: 'dark',
    image: mateVaderImg,
    altText: 'Mate Darth Vader Star Wars casco 3d negro mate con bombilla de acero inoxidable',
    description: 'Mate del casco de Darth Vader con interior desmontable para yerba mate y bombilla incluida. Diseño ergonómico con agarre cómodo y base anti-deslizante.',
    specs: {
      height: '10.5 cm',
      material: 'Interior higiénico BPA Free + exterior PLA Negro Brillante',
      finish: 'Negro espacial satinado',
      printTech: 'FDM 0.16mm'
    },
    freeShipping: false,
    installments: '3 cuotas sin interés de $6.166,67'
  },

  // --- Macetas 3D ---
  {
    id: 'maceta-bulbasaur-geo',
    name: 'Maceta Geométrica Bulbasaur',
    category: 'Macetas Pokémon',
    categorySlug: 'macetas',
    price: 14500,
    badge: 'NUEVO',
    badgeColor: 'tertiary',
    image: macetaBulbasaurImg,
    altText: 'Maceta geométrica Bulbasaur impresa en 3D color turquesa mate con suculenta',
    description: 'Maceta poligonal low-poly de Bulbasaur con drenaje inferior integrado para suculentas y cactus de escritorio. Acabado turquesa sedoso resistente a la humedad.',
    specs: {
      height: '13 cm (Boca 7.5 cm)',
      material: 'PLA+ resistente al agua con sellado interior',
      finish: 'Turquesa mate con ojos pintados a mano',
      printTech: 'FDM 0.16mm con drenaje integrado'
    },
    colors: ['Turquesa Clásico', 'Verde Menta', 'Blanco Mármol'],
    freeShipping: false,
    installments: '3 cuotas sin interés de $4.833,33',
    isNew: true
  },
  {
    id: 'maceta-baby-groot',
    name: 'Maceta Baby Groot Madera',
    category: 'Macetas Marvel',
    categorySlug: 'macetas',
    price: 17500,
    badge: 'WOOD PLA',
    badgeColor: 'dark',
    image: macetaGrootImg,
    altText: 'Maceta Baby Groot impresa en filamento madera 3D con helecho verde',
    description: 'Maceta esculpida de Baby Groot pensador impresa con filamento compuesto con fibras de madera natural. Tacto orgánico y orificio de drenaje.',
    specs: {
      height: '16 cm',
      material: 'PLA Wood-Fill (Compuesto madera real)',
      finish: 'Sombreado rústico de corteza natural',
      printTech: 'FDM Texturado 0.16mm'
    },
    freeShipping: false,
    installments: '3 cuotas sin interés de $5.833,33',
    isNew: true
  },

  // --- Lámparas & Iluminación LED ---
  {
    id: 'lampara-bellsprout-pokemon',
    name: 'Lámpara Bellsprout Pokémon',
    category: 'Iluminación LED',
    categorySlug: 'lamparas',
    price: 38000,
    badge: 'USB LED',
    badgeColor: 'tertiary',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCarzf480MgHuBxknXeoIZ2MvzgDINXgRQhfBPcwhLG17_EM2YHT2zxb-kEj5XwfkG67ET8sutrjZbTlMdHkW8LseHWM91sCluQ21IidNfbVbfq42FLia8SKc_CUPi143Ioxy7a5673qnOf10jhnyQV1tJyvf8okam2qpC6nL4bn5kvXdZheWHvZq0vpoFIASjD82MzkBdDw_2mfc1N7jPozrP8x1-k_7b_tPGpVfzMrf9PNLyzMXKLzg',
    altText: 'Lámpara Bellsprout Pokémon de escritorio luz cálida flexible',
    description: 'Lámpara de noche Bellsprout articulable con foco LED cálido incorporado, cable USB con interruptor y maceta de apoyo ponderada.',
    specs: {
      height: '26 cm (articulable)',
      material: 'PLA Amarillo cálido y verde bosque + LED 5V',
      finish: 'Mate suave con ojos pintados a mano',
      printTech: 'FDM + ensamble eléctrico seguro'
    },
    freeShipping: true,
    installments: '3 cuotas sin interés de $12.666,67'
  },

  // --- Siluetas de Pared ---
  {
    id: 'silueta-batman-arkham',
    name: 'Silueta Pared Batman Arkham',
    category: 'Siluetas de Pared',
    categorySlug: 'siluetas-de-pared',
    price: 16000,
    badge: 'FÁCIL COLOCACIÓN',
    badgeColor: 'dark',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCVXRzEScKz6rONIxoV0HhlI0GKwNKOzm3Hs9pwkUXtu35CRJegZdhMh56_0DAEGZHa84eQ5VEIWHXWoXpgdCgMSBHvRIPontzW92EVEBQ78OldBYTSHqyItAZMS0VORsY6PzXhzOKRN4fmXjwz4oO6BkWsigmdPDVbrDoB1klagII7Q78qYMPhBlUCE1YJ1MPjJkzJIb3dEZWm7cgZR0ponvhk85s4U6wKbMhtZPwD1A7xYcwhEp7kQ',
    altText: 'Silueta geométrica de pared Batman decorativa 3d',
    description: 'Cuadro geométrico calado para pared con cinta bifaz 3M de montaje rápido incluida. No requiere agujerear la pared.',
    specs: {
      height: '35 cm x 28 cm',
      material: 'PLA Negro Mate 4mm de espesor',
      finish: 'Bordes pulidos y relieve geométrico',
      printTech: 'FDM Ultra-flat bed'
    },
    freeShipping: false,
    installments: '3 cuotas sin interés de $5.333,33'
  }
];

export const CATEGORIES = [
  { id: 'todos', name: 'Todos', slug: 'inicio' },
  { id: 'mates-3d', name: 'Mates 3D', slug: 'mates-3d' },
  { id: 'figuras', name: 'Figuras', slug: 'figuras', hasSubmenu: true },
  { id: 'figuras-gran-escala', name: 'Gran Escala', slug: 'figuras-gran-escala' },
  { id: 'soportes-y-stands', name: 'Soportes', slug: 'soportes-y-stands' },
  { id: 'tazas', name: 'Jarras & Tazas', slug: 'tazas' },
  { id: 'macetas', name: 'Macetas 3D', slug: 'macetas' },
  { id: 'lamparas', name: 'Lámparas LED', slug: 'lamparas' },
  { id: 'siluetas-de-pared', name: 'Siluetas', slug: 'siluetas-de-pared' },
];
