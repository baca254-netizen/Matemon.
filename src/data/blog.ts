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
    image: '/src/assets/images/mate_algarrobo_bombilla_1796233937346.jpg',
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
    image: '/src/assets/images/yerba_chimarrao_fresca_1796233936430.jpg',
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
    image: '/src/assets/images/guampa_terere_paraguay_1796233935033.jpg',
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
  {
    id: 'terere-unesco-paraguay',
    category: {
      ca: 'Terroirs',
      es: 'Terroirs',
      pt: 'Terroirs',
      en: 'Terroirs',
      fr: 'Terroirs',
    },
    readTime: {
      ca: '4 min lectura',
      es: '4 min lectura',
      pt: '4 min leitura',
      en: '4 min read',
      fr: '4 min lecture',
    },
    date: '24 Nov 2026',
    image: '/src/assets/images/yerba_terere_menta_py_1796233936788.jpg',
    title: {
      ca: 'Tereré Paraguaià i Pohã Ñana: Patrimoni Immaterial de la UNESCO',
      es: 'Tereré Paraguayo y Pohã Ñana: Patrimonio Inmaterial de la UNESCO',
      pt: 'Tereré Paraguaio e Pohã Ñana: Patrimônio Imaterial da UNESCO',
      en: 'Paraguayan Tereré & Pohã Ñana: UNESCO Cultural Heritage',
      fr: 'Tereré Paraguayen et Pohã Ñana : Patrimoine de l’UNESCO',
    },
    excerpt: {
      ca: 'Descobreix per què el ritual del mate fred amb herbes picades al morter és símbol d’amistat i frescor al Paraguai.',
      es: 'Descubre por qué el mate frío con hierbas machacadas en mortero es símbolo de pausa, frescura y amistad en Paraguay.',
      pt: 'Descubra como o ritual do tereré gelado com ervas medicinais une tradição guarani e refrescância o ano todo.',
      en: 'How ice-cold yerba steeped with mortar-crushed medicinal herbs became an emblem of Paraguayan hospitality.',
      fr: 'Comment l’infusion glacée aux herbes pilées est devenue un symbole vivant de convivialité au Paraguay.',
    },
    content: {
      ca: [
        'Declarada Patrimoni Cultural Immaterial per la UNESCO el 2020, la tradició del tereré combina fulles de yerba mate de tall gruixut amb una gerra d’aigua molt freda repleta de gel i herbes remeieres (pohã ñana).',
        'A Itapúa i Asunción es prepara una guampa en cuir o banya per protegir les mans de la condensació i mantenir la beguda gelada durant hores.',
        'És ideal per a l’estiu mediterrani: revitalitza, hidrata i conserva tota la riquesa mineral de l’Ilex paraguariensis sense cap calor excessiu.'
      ],
      es: [
        'Declarada Patrimonio Cultural Inmaterial de la UNESCO en 2020, la práctica del tereré une hojas gruesas de yerba mate con agua bien helada y hierbas refrescantes machacadas en mortero (pohã ñana).',
        'En Paraguay se sirve tradicionalmente en guampa recubierta de cuero para aislar el frío y no mojar la mano al compartir la ronda.',
        'Es una alternativa refrescante extraordinaria para días soleados, combinando hidratación botánica y energía natural.'
      ],
      pt: [
        'Reconhecido como Patrimônio Cultural Imaterial da UNESCO, o tereré paraguaio combina erva-mate de corte grosso com água trincando de gelada e ervas aromáticas frescas.',
        'A tradicional guampa forrada em couro evita o suor do gelo e mantém a bebida fria por horas em dias de calor intenso.',
        'Experimente combinar com menta, limão espremido na jarra e hortelã.'
      ],
      en: [
        'Inscribed by UNESCO in 2020 as Intangible Cultural Heritage, Paraguayan tereré pairs coarse-cut yerba leaves with chilled water and crushed pohã ñana botanical herbs.',
        'Poured into a leather-wrapped guampa that shields hands from condensation, tereré delivers cool clarity throughout sunny afternoons.',
        'Add crushed mint, verbena, or fresh lime zest to the thermos for an invigorating summer ritual.'
      ],
      fr: [
        'Classé au patrimoine immatériel de l’UNESCO, le tereré associe la yerba maté à coupe grossière à de l’eau glacée infusée d’herbes médicinales pilées au mortier.',
        'Servi dans une guampa gainée de cuir, il reste glacé tout l’après-midi sans humidifier la main.',
        'Parfait avec de la menthe fraîche ou du citron vert pendant l’été.'
      ],
    },
  },
  {
    id: 'montanita-perfecta',
    category: {
      ca: 'Guia del Cebador',
      es: 'Guía del Cebador',
      pt: 'Preparo Perfeito',
      en: 'Brewing Science',
      fr: 'Infusion',
    },
    readTime: {
      ca: '4 min lectura',
      es: '4 min lectura',
      pt: '4 min leitura',
      en: '4 min read',
      fr: '4 min lecture',
    },
    date: '20 Nov 2026',
    image: '/src/assets/images/mate_cuero_crudo_tiento_1796235266895.jpg',
    title: {
      ca: 'Com armar la "muntanyeta" perfecta perquè el mate no es renti mai',
      es: 'Cómo armar la "montañita" perfecta para que el mate no se lave',
      pt: 'Como fazer o morrinho perfeito para o mate render o termo inteiro',
      en: 'How to Build the Iconic "Montañita" Slope So Flavor Lasts',
      fr: 'Réussir la "montañita" parfaite pour éviter de laver votre maté',
    },
    excerpt: {
      ca: 'Tècnica de cebada pas a pas perquè tot un termo mantingui l’escuma i el sabor sense negar les fulles.',
      es: 'Técnica paso a paso para mantener la espuma y el sabor intenso durante un termo completo sin inundar la yerba.',
      pt: 'Técnica simples em 45 graus para preservar metade da erva seca e garantir sabor constante até o fim.',
      en: 'Keep half of your leaves dry at the start so every refill extracts fresh aroma all afternoon.',
      fr: 'Gardez une réserve sèche à 45° pour préserver l’onctuosité de votre maté du début à la fin.',
    },
    content: {
      ca: [
        'Omplir el mate de yerba fins a tres quartes parts i agitar-lo cap per avall amb el palmell de la mà fa que la pols pugi amunt i no s’embussi la bombilla.',
        'Inclina el recipient a 45 graus abans d’abocar un rajolí d’aigua tèbia just al buit inferior. Deixa-ho reposar dos minuts perquè les fulles s’inflin.',
        'Insereix la bombilla tapant-ne el broquet amb el polze i ceba sempre arran de la paret humida, deixant el cim sec per alliberar sabor a poc a poc.'
      ],
      es: [
        'Llena tres cuartos del mate, tapa la boca con la mano y agítalo suavemente boca abajo para distribuir el polvo lejos del fondo.',
        'Inclina a 45° formando una pendiente firme, hidrata el hueco vacío con agua tibia durante dos minutos e introduce la bombilla tapando la boquilla con el pulgar.',
        'Ceba siempre sobre el borde húmedo junto a la bombilla: así la reserva seca irá liberando sabor progresivamente durante todo el termo.'
      ],
      pt: [
        'Encha até 3/4 da cuia, tampe com a mão e chacoalhe inclinado a 45 graus para formar o morrinho lateral sem compactar em excesso.',
        'Hidrate o vão livre com água morna por 2 minutos antes de encaixar a bomba.',
        'Despeje a água a 78°C sempre junto ao cano da bomba para conservar o topo seco e aromático.'
      ],
      en: [
        'Fill your mate three-quarters full, cover the mouth with your palm, and tilt at a 45° angle while shaking gently so powder settles high rather than clogging the base.',
        'Pour a small splash of warm water into the empty lower pocket and wait two minutes for the bottom leaves to expand and form a sturdy wall.',
        'Seat your bombilla firmly while capping the mouthpiece with your thumb, then pour exclusively near the straw.'
      ],
      fr: [
        'Remplissez aux 3/4, couvrez avec la paume et inclinez à 45° pour tasser les feuilles d’un seul côté.',
        'Humidifiez le creux avec de l’eau tiède pendant 2 minutes puis insérez la bombilla.',
        'Versez toujours près du tube pour libérer progressivement les arômes sans noyer le sommet sec.'
      ],
    },
  },
  {
    id: 'bombillas-alpaca-limpieza',
    category: {
      ca: 'Manteniment',
      es: 'Mantenimiento',
      pt: 'Cuidados',
      en: 'Craft Care',
      fr: 'Entretien',
    },
    readTime: {
      ca: '3 min lectura',
      es: '3 min lectura',
      pt: '3 min leitura',
      en: '3 min read',
      fr: '3 min lecture',
    },
    date: '18 Nov 2026',
    image: '/src/assets/images/bombilla_pico_loro_alpaca_1796235266197.jpg',
    title: {
      ca: 'Bombilles d’alpaca cincelada vs acer inoxidable i neteja mensual',
      es: 'Bombillas de alpaca cincelada vs acero inoxidable y limpieza profunda',
      pt: 'Bombas de alpaca cinzelada vs inox e limpeza mensal profunda',
      en: 'Chiseled Alpaca vs Stainless Bombillas & Monthly Deep Cleaning',
      fr: 'Bombillas en maillechort vs inox et nettoyage en profondeur',
    },
    excerpt: {
      ca: 'Quan triar alpaca o acer i com bullir la bombilla amb bicarbonat cada mes per recuperar la brillantor i la fluïdesa.',
      es: 'Diferencias térmicas entre ambos metales y cómo hacer una limpieza mensual con bicarbonato para que siempre tire perfecto.',
      pt: 'Vantagens térmicas da alpaca e passo a passo simples para higienizar sua bomba com bicarbonato.',
      en: 'Keep your draw silky smooth with a five-minute simmering baking soda bath once a month.',
      fr: 'Entretenir l’intérieur de votre bombilla et préserver son débit en cinq minutes.',
    },
    content: {
      ca: [
        'L’alpaca massissa és el metall preferit dels artesans: treballada en relleu no escalfa en excés el llavi i permet gravar anells florals o geometria pampa irrepetibles.',
        'Un cop al mes, col·loca la bombilla en un cassó d’aigua amb una culleradeta de bicarbonat de sodi i bull-la 10 minuts per dissoldre qualsevol resta herbàcia interna.',
        'Esbandeix-la sota l’aixeta i passa el raspall fi per la base abans d’estrenar nova yerba.'
      ],
      es: [
        'La alpaca ofrece una estética platera artesanal incomparable y permite burilar anillos decorativos en el cuello sin deformarse.',
        'Una vez al mes, sumerge la bombilla en agua hirviendo con una cucharada de bicarbonato de sodio durante 10 minutos para limpiar todo el interior del filtro.',
        'Enjuaga con agua fría, pasa una escobilla fina y recupera el flujo original desde la primera cebada.'
      ],
      pt: [
        'A alpaca maciça une beleza artesanal única ao toque confortável nos lábios e acabamento cinzelado exclusivo.',
        'Uma vez por mês, ferva a bomba em água com uma colher de bicarbonato de sódio por 10 minutos para remover resíduos internos.',
        'Enxágue bem e aproveite o fluxo perfeito novamente.'
      ],
      en: [
        'Solid alpaca silver pairs silversmith art with comfortable lip feel and detailed burin-engraved collars.',
        'Once a month, simmer your bombilla for 10 minutes in water with a tablespoon of baking soda to dissolve built-up botanical tannins.',
        'Rinse thoroughly with clean water and enjoy unobstructed flow again.'
      ],
      fr: [
        'Le maillechort massif se prête admirablement au ciselage floral tout en offrant une prise en bouche agréable.',
        'Une fois par mois, faites bouillir votre bombilla 10 minutes avec une cuillère de bicarbonate pour libérer le filtre interne.',
        'Rincez à l’eau claire pour retrouver un tirage fluide.'
      ],
    },
  },
  {
    id: 'pasion-sin-fronteras',
    category: {
      ca: 'Cultura Matera',
      es: 'Cultura Matera',
      pt: 'Cultura Matera',
      en: 'Mate Culture',
      fr: 'Culture Maté',
    },
    readTime: {
      ca: '5 min lectura',
      es: '5 min lectura',
      pt: '5 min leitura',
      en: '5 min read',
      fr: '5 min lecture',
    },
    date: '02 Des 2026',
    image: '/src/assets/images/ronda_mate_tradicion_1796235266367.jpg',
    title: {
      ca: 'Una passió que no té fronteres: de la Pampa i els Andes al món',
      es: 'Una pasión que no tiene fronteras: de la ronda del Cono Sur al mundo',
      pt: 'Uma paixão sem fronteiras: da roda sul-americana para o mundo',
      en: 'A Passion Without Borders: From Patagonia to Barcelona',
      fr: 'Une passion sans frontières : du Cône Sud à Barcelone',
    },
    excerpt: {
      ca: 'Per què compartir un mate travessa oceans, idiomes i generacions mantenint intacta l’essència de trobada.',
      es: 'Por qué el ritual de cebar un mate une culturas entre Argentina, Uruguay, Brasil, Paraguay y Europa con respeto por el oficio.',
      pt: 'Como o mate ultrapassa distâncias geográficas e conecta amigos através do artesanato autêntico.',
      en: 'Why passing a single hand-chiseled mate bridges continents, craftsmanship, and unhurried conversation.',
      fr: 'Comment le rituel du maté partagé relie continents, savoir-faire et moments authentiques.',
    },
    content: {
      ca: [
        'Pocs gestos quotidians diuen tant sense paraules com passar un mate calent. A la Pampa, als peus dels Andes, a Montevideo o en un estudi de Barcelona, el temps s’alenteix quan algú ceba.',
        'El nostre lema «Una pasión que no tiene fronteras» resumeix aquesta connexió real entre els mestres orfebres del Con Sud i els amants del mate arreu d’Europa.',
        'Amb cada peça numerada i cada fulla de yerba traçable celebrem un ofici que creua fronteres mantenint viva la seva ànima artesanal.'
      ],
      es: [
        'Pocos gestos cotidianos comunican tanto sin prisa como pasar un mate bien cebado. Desde los paisajes de la Patagonia y Misiones hasta Barcelona, el mate transforma una pausa en encuentro.',
        'Nuestro lema «Una pasión que no tiene fronteras» celebra ese puente vivo entre los plateros criollos, las cooperativas yerbateras y quienes disfrutan del ritual en cualquier rincón del planeta.',
        'Cada calabaza elegida, cada virola cincelada a buril y cada cosecha regional mantienen encendida una tradición compartida.'
      ],
      pt: [
        'Poucos gestos unem tantas pessoas como compartilhar um bom chimarrão ou mate. Dos campos do sul americano até a Europa, a roda aproxima histórias.',
        'Nosso lema «Una pasión que no tiene fronteras» traduz o respeito pelo artesão de origem e pelo ritual cotidiano sem barreiras.',
        'Cada cuia moldada à mão e cada erva selecionada carregam essa conexão verdadeira.'
      ],
      en: [
        'Few everyday rituals slow the clock like sharing a single well-steeped mate. From Patagonian valleys and Misiones forests to Barcelona terraces, the gourd invites genuine conversation.',
        'Our motto «Una pasión que no tiene fronteras» honors the living bridge between South American silversmiths, yerba cooperatives, and communities worldwide.',
        'Every hand-chiseled rim and harvest keeps that cross-border warmth alive.'
      ],
      fr: [
        'Peu de rituels quotidiens invitent autant au partage qu’un maté passé de main en main. Des plaines de Patagonie aux ateliers de Barcelone, la tradition reste vivante.',
        'Notre devise « Una pasión que no tiene fronteras » rend hommage aux orfèvres et producteurs sud-américains qui font voyager ce savoir-faire à travers le monde.',
        'Chaque pièce ciselée porte cette passion commune.'
      ],
    },
  },
];

