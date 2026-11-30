import { Language } from '../types';

export interface BlogPost {
  id: string;
  category: Record<Language, string>;
  readTime: Record<Language, string>;
  date: string;
  image: string;
  title: Record<Language, string>;
  excerpt: Record<Language, string>;
  content: Record<Language, string[]>;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'curado-calabaza',
    category: {
      ca: 'Manteniment',
      es: 'Mantenimiento',
      pt: 'Cuidados',
      en: 'Craft Care',
      fr: 'Entretien',
    },
    readTime: {
      ca: '4 min lectura',
      es: '4 min lectura',
      pt: '4 min leitura',
      en: '4 min read',
      fr: '4 min lecture',
    },
    date: '14 Nov 2026',
    image: '/src/assets/images/mate_camionero_cuero_1793815552760.jpg',
    title: {
      ca: 'Com curar un mate de carabassa natural sense esquerdar-lo',
      es: 'Cómo curar un mate de calabaza natural sin que se agriete',
      pt: 'Como curtir sua cuia de porongo natural sem rachar',
      en: 'How to Cure a Natural Gourd Mate Without Cracking It',
      fr: 'Comment curer un maté en calebasse sans le fissurer',
    },
    excerpt: {
      ca: 'El ritual del curat segella els porus vegetals i elimina l’amargor inicial abans del primer ús.',
      es: 'El ritual del curado sella los poros vegetales y elimina el amargor inicial antes del primer uso.',
      pt: 'O ritual de curtimento sela os poros da madeira e garante um sabor equilibrado por anos.',
      en: 'Curing seals the natural plant pores and mellows the inner wall before your very first steep.',
      fr: 'Le curage scelle les pores végétaux et adoucit les parois avant votre première infusion.',
    },
    content: {
      ca: [
        'Quan estrenes un mate de carabassa natural (Lagenaria siceraria), les parets interiors conserven encara membrana vegetal porosa. Si s’omple directament amb aigua bullent, el xoc tèrmic o la humitat desigual poden esquerdar-lo.',
        'Omple tres quartes parts del recipient amb yerba ja usada i humida, afegeix aigua tèbia a 75°C-80°C (mai bullent) i deixa-ho reposar 24 hores senceres en un lloc ventilat.',
        'L’endemà, buida’l i raspa suaument el teixit tou intern amb una cullereta de metall sense danyar la paret gruixuda. Repeteix aquest cicle dues vegades i asseca el mate sempre cap per amunt, mai cap per avall.'
      ],
      es: [
        'Cuando estrenas un mate de calabaza natural (Lagenaria siceraria), sus paredes aún conservan membrana vegetal porosa. Si viertes agua hirviendo directamente, el choque térmico puede agrietarlo.',
        'Llena tres cuartas partes con yerba usada húmeda, agrega agua tibia a 75°C-80°C (nunca hirviendo) y déjalo reposar 24 horas en un sitio aireado.',
        'Al día siguiente, retira la yerba y raspa suavemente la membrana blanda con una cuchara. Repite el proceso una vez más y deja secar el mate siempre boca arriba.'
      ],
      pt: [
        'Ao estrear uma cuia ou mate de porongo natural, as paredes internas ainda possuem fibra porosa. Evite água fervente no primeiro contato para não provocar rachaduras.',
        'Encha 3/4 com erva-mate já usada e úmida, complete com água morna a 75°C-80°C e deixe descansar por 24 horas.',
        'Retire a erva, raspe delicadamente o excesso interno com uma colher e deixe secar em local arejado com a boca voltada para cima.'
      ],
      en: [
        'When breaking in a natural calabash gourd mate, the inner walls still retain soft botanical membrane. Never pour boiling water into a fresh un-cured gourd.',
        'Fill three-quarters with damp, already-steeped yerba and add warm water around 75°C-80°C. Let it sit undisturbed for 24 hours.',
        'Scoop out the yerba and gently scrape away loose inner membrane with a spoon. Repeat once more and always let the mate air-dry upright.'
      ],
      fr: [
        'Lors de la première utilisation d’une calebasse naturelle, les parois conservent une fine membrane végétale. Évitez l’eau bouillante pour prévenir toute fissure.',
        'Remplissez aux trois quarts avec de la yerba usagée humide et de l’eau tiède à 75°C-80°C pendant 24 heures.',
        'Grattez doucement l’intérieur avec une cuillère, répétez une fois et laissez toujours sécher ouverture vers le haut.'
      ],
    },
  },
  {
    id: 'comparativa-yerbas',
    category: {
      ca: 'Cultura Matera',
      es: 'Cultura Matera',
      pt: 'Erva-Mate',
      en: 'Yerba Terroirs',
      fr: 'Terroirs',
    },
    readTime: {
      ca: '5 min lectura',
      es: '5 min lectura',
      pt: '5 min leitura',
      en: '5 min read',
      fr: '5 min lecture',
    },
    date: '10 Nov 2026',
    image: '/src/assets/images/yerba_mate_artesanal_1793815553714.jpg',
    title: {
      ca: 'PU1 Uruguaiana, Chimarrão Brasuca o Barbacuá: quina triar?',
      es: 'PU1 Uruguaya, Chimarrão Brasileño o Barbacuá: ¿cuál elegir?',
      pt: 'PU1 Uruguaia, Chimarrão Gaúcho ou Barbacuá: qual escolher?',
      en: 'Uruguayan PU1, Brazilian Chimarrão, or Barbacuá: Which Fits You?',
      fr: 'PU1 Uruguayenne, Chimarrão Brésilien ou Barbacuá : que choisir ?',
    },
    excerpt: {
      ca: 'Guia ràpida per distingir la molta, l’assecat i el perfil de sabor de cada país matero.',
      es: 'Guía rápida para distinguir la molienda, el secado y el perfil de sabor de cada país.',
      pt: 'Guia prático sobre moagem, secagem e perfil sensorial de cada tradição sul-americana.',
      en: 'A practical comparison of leaf cut, curing method, and flavor strength across four countries.',
      fr: 'Comparatif clair des moutures, méthodes de séchage et saveurs selon chaque pays.',
    },
    content: {
      ca: [
        'No tota la yerba mate sap igual: la diferència rau en el temps d’estacionament, la proporció de fulla i pal, i el mètode d’assecat.',
        'La yerba uruguaiana PU1 té una molta fina sense pal (100% fulla i pols equilibrada), ideal per a termos llargs i escuma densa. El chimarrão brasiler es mol en fresc i manté un color verd intens i notes herbes dolces.',
        'Per la seva banda, el secat Barbacuá argentí i paraguaià s’exposa 24 hores a foc lent de fustes nobles, oferint notes torrades perfectes tant per a mate calent com per a tereré gelat.'
      ],
      es: [
        'No toda la yerba mate sabe igual: el secreto está en el estacionamiento, la proporción entre hoja y palo, y el sistema de secado.',
        'La yerba uruguaya PU1 presenta molienda fina sin palo, logrando mates espumosos y muy rendidores. El chimarrão brasileño se muele fresco manteniendo un verde esmeralda vibrante y sabor dulce vegetal.',
        'En cambio, el método Barbacuá argentino y paraguayo pasa 24 horas bajo humo suave de leña, entregando un perfil ahumado inolvidable para mate o tereré frío.'
      ],
      pt: [
        'Cada país cultiva e beneficia a Ilex paraguariensis à sua maneira. O segredo está na moagem e no tempo de maturação.',
        'A erva uruguaia PU1 é fina e sem palitos, gerando creme espesso e sabor prolongado. Já o chimarrão brasileiro é colhido verde e moído na hora, trazendo frescor herbáceo inconfundível.',
        'O estilo Barbacuá argentino e paraguaio passa por 24h de secagem em fumeiro de madeira nobre, ideal para quem aprecia notas defumadas e tereré gelado.'
      ],
      en: [
        'Not all yerba mate tastes alike—the magic lies in leaf-to-stem ratio, aging time, and drying method.',
        'Uruguayan PU1 uses a fine, stemless cut that builds thick crema across an entire thermos. Brazilian Chimarrão is emerald-fresh and minimally aged for bright grassy sweetness.',
        'Argentine and Paraguayan Barbacuá spends 24 hours over aromatic hardwood embers, creating toasted depth for both hot mate and ice-cold tereré.'
      ],
      fr: [
        'Chaque terroir façonne le profil de la yerba maté selon la mouture, l’affinage et le séchage.',
        'La PU1 uruguayenne offre une mouture fine sans tige très endurante. Le Chimarrão brésilien reste vert vif avec des notes herbacées douces.',
        'Enfin, le Barbacuá argentin et paraguayen est fumé 24h au bois noble, idéal chaud ou en tereré glacé.'
      ],
    },
  },
  {
    id: 'orfebreria-alpaca',
    category: {
      ca: 'Orfebreria',
      es: 'Orfebrería',
      pt: 'Ourivesaria',
      en: 'Silversmithing',
      fr: 'Orfèvrerie',
    },
    readTime: {
      ca: '3 min lectura',
      es: '3 min lectura',
      pt: '3 min leitura',
      en: '3 min read',
      fr: '3 min lecture',
    },
    date: '05 Nov 2026',
    image: '/src/assets/images/mate_cincelado_taller_1793816551292.jpg',
    title: {
      ca: 'El cincelat crioll a mà: art en alpaca massissa d’1,2 mm',
      es: 'El cincelado criollo a mano: arte en alpaca maciza de 1,2 mm',
      pt: 'O cinzelado artesanal em alpaca maciça de 1,2 mm',
      en: 'Hand-Chiseled Alpaca Silver: Why Solid Craft Endures',
      fr: 'L’art du ciselage à la main sur virole de maillechort',
    },
    excerpt: {
      ca: 'Com treballen els mestres orfebres els motius pampa, florals i el Sol de Mayo sobre cada virola.',
      es: 'Cómo trabajan los maestros orfebres los motivos pampa, florales y el Sol de Mayo en cada virola.',
      pt: 'Como os mestres ourives gravam flores, guardas pampa e relevos únicos em cada bocal.',
      en: 'Inside the traditional hammering techniques behind floral borders and custom engravings.',
      fr: 'Dans les coulisses du martelage traditionnel des motifs floraux et pampa.',
    },
    content: {
      ca: [
        'La virola no és només un adorn: protegeix la boca de la carabassa i dóna solidesa estructural a tot el mate.',
        'Als tallers tradicionals s’utilitza xapa d’alpaca de primera llei colpejada amb petits burins i martells de precisió sobre brea calenta per esculpir relleus irrepetibles.',
        'Amb l’estudi 3D de Matemon pots visualitzar l’acabat abans d’encarregar el gravat personalitzat de les teves inicials.'
      ],
      es: [
        'La virola no es solo estética: protege el borde de la calabaza y aporta rigidez estructural al mate.',
        'Los maestros plateros moldean alpaca maciza de 1,2 mm sobre lacre o brea usando buriles y martillos de cincelado para dar volumen a guardas pampa y flores.',
        'Con el visor 3D de Matemon puedes previsualizar cada detalle y tus iniciales grabadas antes de confirmar.'
      ],
      pt: [
        'O bocal em alpaca não é apenas estético: ele protege a borda do porongo e garante durabilidade por gerações.',
        'Nossos artesãos moldam chapas maciças de 1,2 mm com cinzéis e martelos manuais para criar relevos florais e guardas pampa exclusivos.',
        'No configurador 3D da Matemon você visualiza o acabamento e sua gravação personalizada em tempo real.'
      ],
      en: [
        'A mate’s metal rim (virola) does more than gleam—it reinforces the gourd opening against moisture and daily wear.',
        'Silversmiths shape solid 1.2mm alpaca silver using precision chisels and pitch blocks to raise floral vines and pampa geometric patterns.',
        'Inside Matemon’s 3D studio, you can preview every rim finish and custom inscription from 360 degrees.'
      ],
      fr: [
        'La virole en maillechort protège l’ouverture de la calebasse tout en offrant une signature esthétique durable.',
        'Façonnée au marteau et au burin sur bloc de poix, chaque pièce reçoit des motifs géométriques ou floraux uniques.',
        'L’atelier 3D Matemon permet de prévisualiser votre gravure sous tous les angles.'
      ],
    },
  },
  {
    id: 'temperatura-agua',
    category: {
      ca: 'Guia del Cebador',
      es: 'Guía del Cebador',
      pt: 'Preparo Perfeito',
      en: 'Brewing Science',
      fr: 'Infusion',
    },
    readTime: {
      ca: '3 min lectura',
      es: '3 min lectura',
      pt: '3 min leitura',
      en: '3 min read',
      fr: '3 min lecture',
    },
    date: '01 Nov 2026',
    image: '/src/assets/images/hero_mate_argentino_1793815551419.jpg',
    title: {
      ca: 'Per què mai has de bullir l’aigua del mate (la regla dels 78°C)',
      es: 'Por qué nunca debes hervir el agua del mate (la regla de los 78°C)',
      pt: 'Por que nunca ferver a água do mate (a regra dos 78°C)',
      en: 'Why Boiling Water Ruins Mate—and the 78°C Sweet Spot',
      fr: 'Pourquoi ne jamais faire bouillir l’eau du maté (la règle des 78°C)',
    },
    excerpt: {
      ca: 'Controlar la temperatura evita cremar les fulles, conserva els antioxidants i allarga la ceba.',
      es: 'Controlar la temperatura evita quemar la hoja, conserva los antioxidantes y alarga la cebada.',
      pt: 'Controlar a temperatura evita amargor excessivo, preserva os antioxidantes e evita lavar a erva.',
      en: 'Keeping water between 75°C and 80°C preserves antioxidants and prevents bitter scorched leaves.',
      fr: 'Maintenir l’eau entre 75°C et 80°C préserve les arômes et évite de brûler les feuilles.',
    },
    content: {
      ca: [
        'L’error més comú en començar a prendre mate és abocar aigua a 100°C. Aquesta temperatura crema els olis essencials de la fulla i allibera una amargor aspra de cop.',
        'Entre 75°C i 80°C s’extreuen gradualment la mateïna, els polifenols antioxidants i els aromes fustats durant tot un termo sencer.',
        'Comença sempre mullant la base inclinada amb un rajolí d’aigua tèbia abans d’inserir la bombilla.'
      ],
      es: [
        'El error más frecuente al empezar con el mate es hervir el agua a 100°C. Esa temperatura quema la hoja en la primera cebada y vuelve amarga la infusión.',
        'Entre 75°C y 80°C se liberan gradualmente la mateína, los antioxidantes y las notas dulces durante todo el termo.',
        'Recuerda hidratar primero el fondo con agua tibia dos minutos antes de colocar la bombilla.'
      ],
      pt: [
        'O erro mais comum é despejar água a 100°C. A água fervente queima as folhas e estraga o sabor logo nas primeiras cuias.',
        'Entre 75°C e 80°C a infusão extrai antioxidantes, cafeína natural e notas suaves durante toda a térmica.',
        'Comece sempre hidratando o fundo com água morna antes de posicionar a bomba.'
      ],
      en: [
        'Pouring boiling 100°C water scalds the yerba leaves on the very first pour, releasing harsh tannins immediately.',
        'Steeping between 75°C and 80°C gradually unlocks natural energy, antioxidants, and smooth herbal notes across a full thermos.',
        'Always pre-wet the bottom hollow with lukewarm water for two minutes before seating your bombilla.'
      ],
      fr: [
        'Verser une eau bouillante à 100°C brûle immédiatement les feuilles et libère une amertume excessive.',
        'Une eau entre 75°C et 80°C préserve les antioxydants, la caféine naturelle et la rondeur aromatique sur tout un thermos.',
        'Pensez à humidifier le fond à l’eau tiède avant d’insérer la bombilla.'
      ],
    },
  },
];
