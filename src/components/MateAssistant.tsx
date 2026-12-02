import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MessageSquare, ArrowLeft, RotateCcw, ArrowRight, ChevronRight } from 'lucide-react';
import { AppView, Language } from '../types';
import { TRANSLATIONS } from '../data/i18n';

interface MateAssistantProps {
  lang: Language;
  isOpen: boolean;
  onToggleOpen: (open: boolean) => void;
  onSelectView: (view: AppView) => void;
}

interface AssistantOption {
  label: Record<Language, string>;
  nextNodeId: string;
}

interface AssistantNode {
  id: string;
  answer: Record<Language, string>;
  followUps: AssistantOption[];
  actionCta?: {
    label: Record<Language, string>;
    view: AppView;
  };
}

interface ThreadEntry {
  question?: string;
  answer: string;
  nodeId: string;
}

const GUIDE_NODES: Record<string, AssistantNode> = {
  root: {
    id: 'root',
    answer: {
      ca: 'Hola! Tria sobre què tens dubtes i et guiaré pas a pas amb opcions concretes:',
      es: '¡Hola! Elige tu duda y te guiaré paso a paso con respuestas concretas:',
      pt: 'Olá! Escolha sua dúvida abaixo e eu guio você passo a passo:',
      en: 'Hi! Choose a topic below and I will guide you step by step:',
      fr: 'Bonjour ! Choisissez un sujet ci-dessous pour obtenir une réponse guidée :',
    },
    followUps: [
      {
        label: {
          ca: 'Quin mate o accessori m’escau més?',
          es: '¿Qué mate o accesorio elegir?',
          pt: 'Qual cuia ou acessório escolher?',
          en: 'Which mate or accessory fits me?',
          fr: 'Quel maté ou accessoire choisir ?',
        },
        nextNodeId: 'choose_mate',
      },
      {
        label: {
          ca: 'Diferències entre yerbes per país',
          es: 'Tipos de yerba mate por país',
          pt: 'Tipos de erva-mate por país',
          en: 'Yerba mate varieties by country',
          fr: 'Types de yerba par pays',
        },
        nextNodeId: 'choose_yerba',
      },
      {
        label: {
          ca: 'Curat, temperatura i muntanyeta',
          es: 'Curado, temperatura y montañita',
          pt: 'Como curtir, temperatura e morrinho',
          en: 'Curing, water temp & montañita',
          fr: 'Curage, température et montañita',
        },
        nextNodeId: 'care_brewing',
      },
      {
        label: {
          ca: 'Disseny 3D, finançament i enviaments',
          es: 'Diseño 3D, pagos 0% y envíos',
          pt: 'Estúdio 3D, parcelamento e envios',
          en: '3D studio, 0% split pay & shipping',
          fr: 'Studio 3D, paiement 3x et suivi',
        },
        nextNodeId: 'orders_studio',
      },
    ],
  },

  choose_mate: {
    id: 'choose_mate',
    answer: {
      ca: 'Tenim quatre estils principals segons com prenguis el mate. Quin estil busques?',
      es: 'Tenemos estilos según cómo te guste cebar. ¿Qué te interesa más?',
      pt: 'Temos estilos para cada forma de preparo. O que você prefere?',
      en: 'We craft four classic silhouettes depending on how you steep. Which interests you?',
      fr: 'Nous proposons quatre silhouettes principales. Laquelle vous intéresse ?',
    },
    followUps: [
      {
        label: {
          ca: 'És el meu primer mate: recomanació fàcil',
          es: 'Es mi primer mate: recomendación fácil',
          pt: 'É minha primeira cuia: recomendação fácil',
          en: 'My first mate: easiest daily pick',
          fr: 'Mon premier maté : choix facile',
        },
        nextNodeId: 'mate_beginner',
      },
      {
        label: {
          ca: 'Imperial d’alpaca vs Torpedo uruguaià',
          es: 'Imperial de alpaca vs Torpedo uruguayo',
          pt: 'Imperial em alpaca vs Torpedo uruguaio',
          en: 'Chiseled Imperial vs Uruguayan Torpedo',
          fr: 'Impérial maillechort vs Torpille',
        },
        nextNodeId: 'mate_imperial_torpedo',
      },
      {
        label: {
          ca: 'Per a tereré fred o sense curat complex',
          es: 'Para tereré frío o madera algarrobo',
          pt: 'Para tereré gelado ou madeira algarrobo',
          en: 'For iced tereré or low-care hardwood',
          fr: 'Pour tereré glacé ou bois d’algarrobo',
        },
        nextNodeId: 'mate_terere_wood',
      },
    ],
    actionCta: {
      label: {
        ca: 'Veure els 12 productes',
        es: 'Ver los 12 productos',
        pt: 'Ver os 12 produtos',
        en: 'Browse all 12 products',
        fr: 'Voir les 12 produits',
      },
      view: 'catalog',
    },
  },

  mate_beginner: {
    id: 'mate_beginner',
    answer: {
      ca: 'Per començar sense complicacions, el Mate Camionero Pampa Noble (boca ampla) o el Mate d’Algarrobo amb 2 bombilles són ideals: fàcils de preparar i molt resistents.',
      es: 'Para empezar cómodo, te recomendamos el Mate Camionero Pampa Noble (boca ancha muy fácil de cebar) o el Mate de Algarrobo con Dúo de Bombillas Cinceladas.',
      pt: 'Para começar com facilidade, escolha a Cuia Camionero Pampa Noble (bocal largo) ou a Cuia Algarrobo com duas bombas.',
      en: 'For a stress-free start, pick the Wide-Mouth Camionero "Pampa Noble" or the Algarrobo Hardwood Set with two chiseled bombillas.',
      fr: 'Pour débuter facilement, optez pour le Camionero à large ouverture ou le coffret Algarrobo avec deux bombillas.',
    },
    followUps: [
      {
        label: {
          ca: 'Quina bombilla evita que s’embussi?',
          es: '¿Qué bombilla elijo para que no se tape?',
          pt: 'Qual bomba não entope?',
          en: 'Which bombilla avoids clogs?',
          fr: 'Quelle bombilla ne se bouche pas ?',
        },
        nextNodeId: 'care_bombilla',
      },
      {
        label: {
          ca: 'Quina yerba suau li va millor?',
          es: '¿Qué yerba suave combina mejor?',
          pt: 'Qual erva suave combina melhor?',
          en: 'Which mild yerba pairs best?',
          fr: 'Quelle yerba douce choisir avec ?',
        },
        nextNodeId: 'yerba_mild',
      },
    ],
    actionCta: {
      label: {
        ca: 'Obrir Catàleg',
        es: 'Ir al Catálogo',
        pt: 'Ir ao Catálogo',
        en: 'Open Catalog',
        fr: 'Ouvrir le Catalogue',
      },
      view: 'catalog',
    },
  },

  mate_imperial_torpedo: {
    id: 'mate_imperial_torpedo',
    answer: {
      ca: 'L’Imperial té boca ampla i virola ampla cincelada a mà (ideal per gravar). El Torpedo és més estret i concentra l’aigua per a yerbes fines tipus PU1 durant més litres.',
      es: 'El Imperial destaca por su virola ancha cincelada a mano y gran capacidad. El Torpedo uruguayo es más cónico y concentrado, perfecto para yerba PU1 de larga duración.',
      pt: 'A Imperial traz bocal largo cinzelado para gravação. Já a Torpedo uruguaia concentra o calor para erva fina PU1 render o dia todo.',
      en: 'Imperial offers a wide hand-chiseled alpaca rim great for engraving, while Uruguayan Torpedo concentrates pours for long stemless PU1 sessions.',
      fr: 'L’Impérial offre une large virole ciselée idéale pour la gravure, tandis que le Torpille optimise la yerba fine PU1.',
    },
    followUps: [
      {
        label: {
          ca: 'Vull personalitzar-lo en 3D',
          es: 'Quiero personalizarlo en el visor 3D',
          pt: 'Quero personalizar no estúdio 3D',
          en: 'Can I customize it in 3D?',
          fr: 'Puis-je le personnaliser en 3D ?',
        },
        nextNodeId: 'studio_howto',
      },
      {
        label: {
          ca: 'Com es cura la carabassa natural?',
          es: '¿Cómo curo la calabaza al recibirlo?',
          pt: 'Como curtir o porongo ao receber?',
          en: 'How do I cure the gourd first?',
          fr: 'Comment curer la calebasse ?',
        },
        nextNodeId: 'care_curing',
      },
    ],
    actionCta: {
      label: {
        ca: 'Obrir Personalitzador 3D',
        es: 'Abrir Diseñador 3D',
        pt: 'Abrir Estúdio 3D',
        en: 'Launch 3D Studio',
        fr: 'Ouvrir Studio 3D',
      },
      view: 'studio',
    },
  },

  mate_terere_wood: {
    id: 'mate_terere_wood',
    answer: {
      ca: 'Per a aigua glaçada amb llimona i herbes tria la Guampa Paraguaiana Itapúa en cuir. Si prefereixes mate calent sense fongs, el d’Algarrobo només requereix untar mantega/oli 24h.',
      es: 'Para tereré bien frío elige nuestra Guampa Paraguaya en cuero cosido a mano. Si buscas resistencia diaria para mate caliente, el Algarrobo curado es prácticamente irrompible.',
      pt: 'Para tereré gelado, a Guampa Paraguaia em couro isola o frio na mão. Para o dia a dia quente, a cuia de Algarrobo é super resistente.',
      en: 'For ice-cold tereré choose our hand-stitched Paraguayan Guampa; for near-unbreakable hot steeping choose turned Algarrobo carob wood.',
      fr: 'Pour le tereré glacé choisissez la Guampa paraguayenne; pour une robustesse maximale au chaud, le bois d’algarrobo.',
    },
    followUps: [
      {
        label: {
          ca: 'Veure yerbes per a Tereré',
          es: '¿Qué yerba va mejor para Tereré?',
          pt: 'Qual erva usar no Tereré?',
          en: 'Best yerba for Tereré?',
          fr: 'Quelle yerba pour le Tereré ?',
        },
        nextNodeId: 'yerba_smoked_cold',
      },
    ],
    actionCta: {
      label: {
        ca: 'Anar al Catàleg',
        es: 'Ir al Catálogo',
        pt: 'Ir ao Catálogo',
        en: 'View Catalog',
        fr: 'Voir le Catalogue',
      },
      view: 'catalog',
    },
  },

  choose_yerba: {
    id: 'choose_yerba',
    answer: {
      ca: 'Cada país prepara una mòlta i assecat diferent. Quin perfil de sabor prefereixes?',
      es: 'Cada país ofrece una molienda y curado distinto. ¿Qué perfil de sabor buscas?',
      pt: 'Cada país tem uma moagem própria. Qual perfil de sabor você procura?',
      en: 'Each South American terroir cuts and dries leaves differently. Pick your preferred flavor:',
      fr: 'Chaque pays possède sa propre mouture. Quel profil recherchez-vous ?',
    },
    followUps: [
      {
        label: {
          ca: 'Suau, sense acidesa o amb herbes',
          es: 'Suave, equilibrada o con hierbas serranas',
          pt: 'Suave, equilibrada ou com ervas',
          en: 'Smooth, mild, or herbal compound',
          fr: 'Douce, équilibrée ou aux herbes',
        },
        nextNodeId: 'yerba_mild',
      },
      {
        label: {
          ca: 'Forta i duradora (PU1) o Chimarrão verd',
          es: 'Intensa (Uruguay PU1) o Verde (Brasil Chimarrão)',
          pt: 'Forte (Uruguai PU1) ou Verde (Brasil Chimarrão)',
          en: 'Bold (Uruguayan PU1) or Emerald (Chimarrão)',
          fr: 'Corsée (Uruguay PU1) ou Verte (Chimarrão)',
        },
        nextNodeId: 'yerba_bold_fresh',
      },
      {
        label: {
          ca: 'Fumada Barbacuá o freda per a Tereré',
          es: 'Ahumada Barbacuá 24h o Tereré con menta',
          pt: 'Defumada Barbacuá ou Tereré refrescante',
          en: 'Smoked Barbacuá or Iced Mint Tereré',
          fr: 'Fumée Barbacuá ou Tereré menthe glacée',
        },
        nextNodeId: 'yerba_smoked_cold',
      },
    ],
    actionCta: {
      label: {
        ca: 'Explorar Yerba Mate',
        es: 'Explorar Yerba Mate',
        pt: 'Explorar Erva-Mate',
        en: 'Explore Yerba Department',
        fr: 'Explorer les Yerbas',
      },
      view: 'yerba',
    },
  },

  yerba_mild: {
    id: 'yerba_mild',
    answer: {
      ca: 'Recomanem "Pampa Reserva Orgànica" (18 mesos d’estacionament, zero acidesa) o "Brisa de Córdoba" amb menta peperina, cedró i poliol digestius.',
      es: 'Te irá genial "Pampa Reserva Orgánica" (estacionada 18 meses para eliminar acidez) o "Brisa de Córdoba" con peperina y cedrón serrano digestivos.',
      pt: 'Recomendamos a "Pampa Reserva Orgânica" (maturada 18 meses, super suave) ou a "Brisa Serrana" com menta e cidreira.',
      en: 'Try "Pampa Reserve Organic" (aged 18 months for smooth gentleness) or "Córdoba Breeze" blended with wild mountain mint and verbena.',
      fr: 'Optez pour "Pampa Réserve Bio" (18 mois d’affinage sans acidité) ou "Brise de Córdoba" à la menthe sauvage.',
    },
    followUps: [
      {
        label: {
          ca: 'A quina temperatura es posa l’aigua?',
          es: '¿A qué temperatura debe ir el agua?',
          pt: 'Qual a temperatura ideal da água?',
          en: 'What water temperature is best?',
          fr: 'Quelle température pour l’eau ?',
        },
        nextNodeId: 'care_temp',
      },
    ],
    actionCta: {
      label: {
        ca: 'Veure apartat Yerba Mate',
        es: 'Ir a Yerba Mate',
        pt: 'Ver Ervas-Mate',
        en: 'Open Yerba Section',
        fr: 'Voir section Yerba',
      },
      view: 'yerba',
    },
  },

  yerba_bold_fresh: {
    id: 'yerba_bold_fresh',
    answer: {
      ca: 'L’uruguaiana "Pura Fulla PU1" no porta pal i rendeix més d’1,5L amb amargor noble. El Chimarrão "Brasuca Nativa" s’envasa al buit fresc sense envellir: color verd brillant i tast herba dolç.',
      es: 'La uruguaya "Pura Hoja PU1" no lleva palo y rinde todo un termo con espuma espesa. El "Chimarrão Brasuca Nativa" no se estaciona: verde esmeralda dulce y cremoso.',
      pt: 'A uruguaia PU1 não tem palitos e rende muito. Já o Chimarrão Gaúcho Brasuca é moído fresco a vácuo: cor verde vibrante e espuma cremosa.',
      en: 'Uruguayan PU1 is stemless and holds bold crema for 1.5L+, while Brazilian Chimarrão is un-aged emerald flour packed vacuum-fresh for grassy sweetness.',
      fr: 'La PU1 uruguayenne sans tiges est dense et durable ; le Chimarrão brésilien est vert vif, non affiné et très crémeux.',
    },
    followUps: [
      {
        label: {
          ca: 'Com es prepara perquè no s’embussi?',
          es: '¿Cómo evitar que se tape con yerba fina?',
          pt: 'Como evitar entupimento com erva fina?',
          en: 'How to prevent fine-cut clogs?',
          fr: 'Comment éviter de boucher la bombilla ?',
        },
        nextNodeId: 'care_bombilla',
      },
    ],
    actionCta: {
      label: {
        ca: 'Comparar Yerbes',
        es: 'Comparar Yerbas',
        pt: 'Comparar Ervas',
        en: 'Compare Yerbas',
        fr: 'Comparer les Yerbas',
      },
      view: 'yerba',
    },
  },

  yerba_smoked_cold: {
    id: 'yerba_smoked_cold',
    answer: {
      ca: 'La "Barbacuá Fum de Selva" s’asseca 24 hores amb fusta noble per a un cos torrat profund. Per fred, la "Tereré Guaraní Itapúa" porta tall extra gruixut amb menta perquè mai tapi amb gel.',
      es: 'La "Barbacuá Humo de Selva" pasa 24h sobre leña aromática para un aroma tostado inolvidable. Para hielo, la "Tereré Guaraní" lleva molienda extra gruesa con menta.',
      pt: 'A "Barbacuá" defuma por 24h na lenha nobre para notas tostadas. Para o gelo, a "Tereré Guarani" tem corte grosso com menta.',
      en: '"Barbacuá Jungle Smoke" spends 24h over aromatic hardwood embers, while "Guaraní Tereré" uses extra-coarse mint-blended leaf for ice water.',
      fr: '"Barbacuá" est fumée 24h au bois noble, tandis que "Tereré Guarani" utilise une coupe très large infusée à froid.',
    },
    followUps: [
      {
        label: {
          ca: 'Llegir l’article del Tereré UNESCO al Blog',
          es: 'Leer artículo sobre Tereré en el Blog',
          pt: 'Ler artigo sobre Tereré no Blog',
          en: 'Read the UNESCO Tereré blog article',
          fr: 'Lire l’article Tereré sur le Blog',
        },
        nextNodeId: 'care_brewing',
      },
    ],
    actionCta: {
      label: {
        ca: 'Obrir Blog & Cultura',
        es: 'Ir al Blog',
        pt: 'Abrir Blog',
        en: 'Open Blog',
        fr: 'Ouvrir le Blog',
      },
      view: 'blog',
    },
  },

  care_brewing: {
    id: 'care_brewing',
    answer: {
      ca: 'Quin aspecte de preparació o manteniment vols revisar ara?',
      es: '¿Qué duda de preparación o mantenimiento quieres resolver ahora?',
      pt: 'Qual dúvida sobre preparo ou conservação você quer ver?',
      en: 'Which brewing or gourd maintenance topic would you like to review?',
      fr: 'Quelle question de préparation ou d’entretien souhaitez-vous voir ?',
    },
    followUps: [
      {
        label: {
          ca: 'Passos per curar la carabassa natural',
          es: 'Cómo curar un mate de calabaza paso a paso',
          pt: 'Como curtir cuia de porongo passo a passo',
          en: 'How to cure a natural gourd mate',
          fr: 'Comment curer une calebasse pas à pas',
        },
        nextNodeId: 'care_curing',
      },
      {
        label: {
          ca: 'Temperatura exacta de l’aigua (75°C-80°C)',
          es: 'Temperatura del agua y la regla de 78°C',
          pt: 'Temperatura da água e regra dos 78°C',
          en: 'Water temperature & the 78°C rule',
          fr: 'Température de l’eau : règle des 78°C',
        },
        nextNodeId: 'care_temp',
      },
      {
        label: {
          ca: 'Solució quan la bombilla s’embussa',
          es: 'La bombilla se tapa o quiero limpiarla',
          pt: 'Bomba entupida ou limpeza profunda',
          en: 'Clogged bombilla & monthly cleaning',
          fr: 'Bombilla bouchée et nettoyage mensuel',
        },
        nextNodeId: 'care_bombilla',
      },
    ],
    actionCta: {
      label: {
        ca: 'Veure articles al Blog',
        es: 'Ver guías en el Blog',
        pt: 'Ver guias no Blog',
        en: 'Read full guides in Blog',
        fr: 'Lire les guides sur le Blog',
      },
      view: 'blog',
    },
  },

  care_curing: {
    id: 'care_curing',
    answer: {
      ca: '1) Omple 3/4 de yerba usada humida i aigua tèbia (80°C). 2) Deixa reposar 24h i raspa suaument el teixit interior amb una cullera. 3) Repeteix 2 cops i deixa assecar sempre cap per amunt.',
      es: '1) Llena 3/4 con yerba usada húmeda y agua a 80°C. 2) Deja reposar 24h y raspa suavemente la membrana interna con una cucharita. 3) Repite una vez más y seca siempre boca arriba.',
      pt: '1) Encha 3/4 com erva usada úmida e água a 80°C por 24h. 2) Raspe delicadamente por dentro com colher. 3) Repita e seque sempre com a boca para cima.',
      en: '1) Fill 3/4 with damp steeped yerba and 80°C warm water for 24h. 2) Gently scrape away loose inner membrane with a spoon. 3) Repeat once more and always dry upright.',
      fr: '1) Remplissez aux 3/4 de yerba humide à 80°C pendant 24h. 2) Grattez doucement la membrane intérieure à la cuillère. 3) Répétez une fois et séchez toujours ouverture vers le haut.',
    },
    followUps: [
      {
        label: {
          ca: 'Com armar la muntanyeta sense negar-lo?',
          es: '¿Y cómo armo la montañita después?',
          pt: 'E como fazer o morrinho perfeito?',
          en: 'How do I build the montañita next?',
          fr: 'Comment former la montañita ensuite ?',
        },
        nextNodeId: 'care_temp',
      },
    ],
    actionCta: {
      label: {
        ca: 'Llegir Guia completa al Blog',
        es: 'Leer artículo de Curado',
        pt: 'Ler artigo completo',
        en: 'Read Curing Guide',
        fr: 'Lire le guide complet',
      },
      view: 'blog',
    },
  },

  care_temp: {
    id: 'care_temp',
    answer: {
      ca: 'Mai bullis l’aigua: entre 75°C i 80°C conserves tots els antioxidants i evites cremar les fulles. Inclina el mate a 45°, hidrata el buit inferior 2 minuts i ceba sempre arran de la bombilla.',
      es: 'Nunca hiervas el agua: entre 75°C y 80°C conservas sabor dulce y duración. Forma la montañita a 45°, hidrata primero el hueco con agua tibia 2 minutos y ceba siempre junto a la bombilla.',
      pt: 'Nunca ferva a água: use entre 75°C e 80°C. Incline a 45° formando o morrinho, hidrate com água morna 2 minutos e ceve sempre junto à bomba.',
      en: 'Never boil water—75°C to 80°C protects sweetness and antioxidants. Bank leaves at 45°, hydrate the hollow for 2 minutes first, then pour right beside the straw.',
      fr: 'Ne faites jamais bouillir l’eau (visez 75°C–80°C). Inclinez à 45°, humidifiez 2 minutes à l’eau tiède puis versez près de la bombilla.',
    },
    followUps: [
      {
        label: {
          ca: 'Veure Termo amb broquet de precisió',
          es: 'Ver Termo pico cebador de precisión',
          pt: 'Ver Garrafa Térmica bico preciso',
          en: 'Check Precision Pour Thermos',
          fr: 'Voir le Thermos bec précis',
        },
        nextNodeId: 'choose_mate',
      },
    ],
  },

  care_bombilla: {
    id: 'care_bombilla',
    answer: {
      ca: 'Dos trucs clau: 1) Tapa el broquet amb el polze en clavar la bombilla dins el mate perquè no entri pols. 2) Bull la bombilla 10 minuts un cop al mes amb aigua i bicarbonat.',
      es: 'Dos claves: 1) Tapa la boquilla con el pulgar al introducir la bombilla en el mate para evitar vacío de polvo. 2) Hierve la bombilla 10 min al mes con bicarbonato sódico.',
      pt: 'Duas dicas: 1) Tampe o bico com o polegar ao encaixar a bomba. 2) Ferva a bomba 10 minutos por mês com uma colher de bicarbonato.',
      en: 'Two essentials: 1) Seal the mouthpiece with your thumb when inserting the bombilla. 2) Simmer it once a month in water with baking soda for 10 minutes.',
      fr: 'Deux astuces : 1) Bouchez l’embout avec le pouce à l’insertion. 2) Faites bouillir 10 minutes par mois avec du bicarbonate.',
    },
    followUps: [
      {
        label: {
          ca: 'Veure Bombilla Pico de Lloro en catàleg',
          es: 'Ver Bombillas en Catálogo',
          pt: 'Ver Bombas no Catálogo',
          en: 'View Bombillas in Catalog',
          fr: 'Voir les Bombillas',
        },
        nextNodeId: 'choose_mate',
      },
    ],
    actionCta: {
      label: {
        ca: 'Anar a Catàleg',
        es: 'Ir al Catálogo',
        pt: 'Ir ao Catálogo',
        en: 'Open Catalog',
        fr: 'Ouvrir Catalogue',
      },
      view: 'catalog',
    },
  },

  orders_studio: {
    id: 'orders_studio',
    answer: {
      ca: 'Com podem ajudar-te amb la teva comanda o personalització?',
      es: '¿Qué información necesitas sobre personalización, pagos o envíos?',
      pt: 'Qual informação você precisa sobre personalização, pagamento ou envio?',
      en: 'How can we help with 3D custom mates, payments, or delivery tracking?',
      fr: 'Comment pouvons-nous vous aider pour le studio 3D, le paiement ou le suivi ?',
    },
    followUps: [
      {
        label: {
          ca: 'Com funciona el personalitzador 3D?',
          es: '¿Cómo funciona el diseñador 3D en vivo?',
          pt: 'Como funciona o estúdio 3D?',
          en: 'How does live 3D customization work?',
          fr: 'Comment fonctionne le studio 3D ?',
        },
        nextNodeId: 'studio_howto',
      },
      {
        label: {
          ca: 'Finançament en 3 quotes al 0% TAE',
          es: 'Financiación en 3 cuotas sin intereses',
          pt: 'Parcelamento em 3x sem juros',
          en: 'Split in 3 payments at 0% APR',
          fr: 'Paiement en 3x sans frais (0%)',
        },
        nextNodeId: 'financing_info',
      },
      {
        label: {
          ca: 'Localitzar enviament o demanar pressupost',
          es: 'Localizar mi envío o pedir presupuesto',
          pt: 'Rastrear envio ou pedir orçamento',
          en: 'Track shipment or request a quote',
          fr: 'Suivre mon colis ou demander un devis',
        },
        nextNodeId: 'tracking_contact_info',
      },
    ],
  },

  studio_howto: {
    id: 'studio_howto',
    answer: {
      ca: 'Al Personalitzador 3D esculls model (Imperial, Camionero, Torpedo o Cuia), dibuix de virola d’alpaca, to del cuir i el teu nom gravat girant la peça en 360° abans d’afegir-la a la cistella.',
      es: 'En el Diseñador 3D eliges modelo, estilo de virola cincelada, cuero, base y grabas tu texto o iniciales rotando el mate 360° antes de añadirlo al carrito.',
      pt: 'No Estúdio 3D você escolhe modelo, bocal de alpaca, couro e grava seu texto girando a cuia em 360° em tempo real.',
      en: 'Inside our 3D Studio you choose gourd style, chiseled alpaca rim motif, leather shade, and live engraved text in full 360° preview before adding to cart.',
      fr: 'Dans le Studio 3D, personnalisez modèle, virole ciselée, cuir et gravure en rotation 360° avant ajout au panier.',
    },
    followUps: [
      {
        label: {
          ca: 'Es pot pagar en 3 quotes?',
          es: '¿Puedo pagarlo en 3 cuotas sin intereses?',
          pt: 'Posso parcelar em 3x sem juros?',
          en: 'Can I split this in 3 payments?',
          fr: 'Puis-je payer en 3 fois sans frais ?',
        },
        nextNodeId: 'financing_info',
      },
    ],
    actionCta: {
      label: {
        ca: 'Obrir Personalitzador 3D',
        es: 'Abrir Diseñador 3D',
        pt: 'Abrir Estúdio 3D',
        en: 'Launch 3D Studio',
        fr: 'Ouvrir Studio 3D',
      },
      view: 'studio',
    },
  },

  financing_info: {
    id: 'financing_info',
    answer: {
      ca: 'Qualsevol comanda pot dividir-se en 3 quotes mensuals al 0% TAE sense comissions ocultes, o en 6–12 mesos al simulador. A més, enviament gratuït des de 50€.',
      es: 'Puedes dividir cualquier pedido en 3 cuotas al 0% TAE sin comisiones ocultas, o simular hasta 12 meses. Los pedidos desde 50€ tienen envío gratuito.',
      pt: 'Qualquer pedido pode ser parcelado em 3x sem juros (0% TAE), com frete grátis acima de €50.',
      en: 'Any order splits into 3 interest-free monthly installments (0% APR), with free delivery from €50.',
      fr: 'Toute commande est éligible au paiement en 3x sans frais (0% TAEG), livraison offerte dès 50€.',
    },
    followUps: [],
    actionCta: {
      label: {
        ca: 'Obrir Simulador 0%',
        es: 'Abrir Simulador 0%',
        pt: 'Abrir Simulador',
        en: 'Open 0% Calculator',
        fr: 'Ouvrir Simulateur',
      },
      view: 'financing',
    },
  },

  tracking_contact_info: {
    id: 'tracking_contact_info',
    answer: {
      ca: 'Pots consultar la ubicació del paquet en directe amb el teu codi a l’apartat Seguiment, o escriure’ns per lots d’empresa al formulari de Contacte i Pressupost.',
      es: 'Consulta el estado y ubicación exacta con tu código en la sección Seguimiento, o pídenos presupuesto a medida para lotes o regalos en Contacto.',
      pt: 'Acompanhe o trajeto com seu código em Rastreio, ou peça orçamento para kits corporativos em Contato.',
      en: 'Enter your tracking code in the live Tracking view, or reach out for bespoke bulk quotes in Contact.',
      fr: 'Consultez la progression de votre colis dans Suivi ou demandez un devis sur mesure dans Contact.',
    },
    followUps: [],
    actionCta: {
      label: {
        ca: 'Localitzar Enviament',
        es: 'Ir a Seguimiento',
        pt: 'Ir para Rastreio',
        en: 'Open Tracking',
        fr: 'Aller au Suivi',
      },
      view: 'tracking',
    },
  },
};

export const MateAssistant: React.FC<MateAssistantProps> = ({
  lang,
  isOpen,
  onToggleOpen,
  onSelectView,
}) => {
  const t = (key: string) => TRANSLATIONS[lang][key] || key;

  const [history, setHistory] = useState<ThreadEntry[]>([]);
  const [currentNodeId, setCurrentNodeId] = useState<string>('root');
  const scrollEndRef = useRef<HTMLDivElement>(null);

  // Sync root welcome language cleanly when history is empty
  const currentNode = GUIDE_NODES[currentNodeId] || GUIDE_NODES.root;

  useEffect(() => {
    if (scrollEndRef.current) {
      scrollEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history, currentNodeId, isOpen]);

  const handleChooseOption = (option: AssistantOption) => {
    const targetNode = GUIDE_NODES[option.nextNodeId];
    if (!targetNode) return;

    setHistory((prev) => [
      ...prev,
      {
        question: option.label[lang],
        answer: targetNode.answer[lang],
        nodeId: targetNode.id,
      },
    ]);
    setCurrentNodeId(targetNode.id);
  };

  const handleGoBack = () => {
    if (history.length <= 1) {
      setHistory([]);
      setCurrentNodeId('root');
      return;
    }
    const nextHistory = history.slice(0, -1);
    const prevEntry = nextHistory[nextHistory.length - 1];
    setHistory(nextHistory);
    setCurrentNodeId(prevEntry.nodeId);
  };

  const handleReset = () => {
    setHistory([]);
    setCurrentNodeId('root');
  };

  const backLabel: Record<Language, string> = {
    ca: 'Enrere',
    es: 'Atrás',
    pt: 'Voltar',
    en: 'Back',
    fr: 'Retour',
  };

  const resetLabel: Record<Language, string> = {
    ca: 'Menú principal',
    es: 'Menú principal',
    pt: 'Início',
    en: 'Main menu',
    fr: 'Menu principal',
  };

  const relatedLabel: Record<Language, string> = {
    ca: 'Tria una opció per continuar:',
    es: 'Elige una opción para continuar:',
    pt: 'Escolha uma opção relacionada:',
    en: 'Choose a related topic:',
    fr: 'Choisissez une option liée :',
  };

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-45 flex flex-col items-end max-w-[calc(100vw-1.5rem)]">
      {/* Guided Interactive Assistant Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 w-[calc(100vw-1.5rem)] sm:w-[400px] h-[460px] sm:h-[510px] max-h-[78vh] bg-[#FFFCF7] rounded-2xl shadow-2xl border border-[#5C5346]/25 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3 bg-[#5C5346] text-[#FFFCF7] flex items-center justify-between shrink-0 border-b-2 flag-accent-border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#FFFCF7] p-1 flex items-center justify-center shrink-0 shadow-xs">
                  <img
                    src="/assets/aistudio/Tierra_Mate_con_Flecha_Ascendente_014f4ffe.png"
                    alt="Matemon Guia"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-display text-xs sm:text-sm font-bold tracking-tight">
                    {t('assistant.title')}
                  </h3>
                  <span className="text-[11px] text-[#AFD5AA] block">
                    {t('assistant.subtitle')}
                  </span>
                </div>
              </div>

              <button
                onClick={() => onToggleOpen(false)}
                aria-label="Close assistant"
                className="p-1.5 text-[#AFD5AA] hover:text-[#FFFCF7] hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Thread History */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FFFCF7] text-xs">
              {/* Root Welcome */}
              <div className="flex items-start gap-2">
                <div className="w-7 h-7 rounded-full bg-[#FFFCF7] border border-[#5C5346]/20 p-0.5 shrink-0">
                  <img
                    src="/assets/aistudio/Tierra_Mate_con_Flecha_Ascendente_014f4ffe.png"
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="bg-white border border-[#5C5346]/15 text-[#2D2821] rounded-2xl rounded-tl-xs px-3.5 py-2.5 shadow-2xs leading-relaxed">
                  {GUIDE_NODES.root.answer[lang]}
                </div>
              </div>

              {/* Recorded Branch Steps */}
              {history.map((step, idx) => (
                <div key={idx} className="space-y-2.5">
                  {step.question && (
                    <div className="flex justify-end">
                      <div className="max-w-[85%] px-3.5 py-2 rounded-2xl rounded-tr-xs bg-[#5C5346] text-[#FFFCF7] font-medium leading-snug">
                        {step.question}
                      </div>
                    </div>
                  )}
                  <div className="flex items-start gap-2">
                    <div className="w-7 h-7 rounded-full bg-[#FFFCF7] border border-[#5C5346]/20 p-0.5 shrink-0">
                      <img
                        src="/assets/aistudio/Tierra_Mate_con_Flecha_Ascendente_014f4ffe.png"
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="bg-white border border-[#5C5346]/15 text-[#2D2821] rounded-2xl rounded-tl-xs px-3.5 py-2.5 shadow-2xs leading-relaxed">
                      {step.answer}
                    </div>
                  </div>
                </div>
              ))}

              <div ref={scrollEndRef} />
            </div>

            {/* Closed Guided Choices Dock */}
            <div className="p-3.5 bg-[#AFD5AA]/20 border-t border-[#5C5346]/15 space-y-2.5 shrink-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-[#2D2821]">
                  {relatedLabel[lang]}
                </span>
                {history.length > 0 && (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={handleGoBack}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5C5346] hover:text-[#2D2821] cursor-pointer"
                    >
                      <ArrowLeft className="w-3 h-3" />
                      <span>{backLabel[lang]}</span>
                    </button>
                    <button
                      onClick={handleReset}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5C5346] hover:text-[#2D2821] cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>{resetLabel[lang]}</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-1.5 max-h-40 overflow-y-auto pr-0.5">
                {currentNode.followUps.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleChooseOption(opt)}
                    className="w-full text-left px-3 py-2 rounded-xl bg-[#FFFCF7] hover:bg-[#AFD5AA]/45 border border-[#5C5346]/20 text-xs font-semibold text-[#2D2821] flex items-center justify-between gap-2 cursor-pointer shadow-2xs"
                  >
                    <span className="leading-snug">{opt.label[lang]}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#5C5346] shrink-0" />
                  </button>
                ))}

                {currentNode.actionCta && (
                  <button
                    onClick={() => {
                      const view = currentNode.actionCta!.view;
                      onToggleOpen(false);
                      onSelectView(view);
                    }}
                    className="w-full px-3 py-2 rounded-xl flag-accent-btn text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <span>{currentNode.actionCta.label[lang]}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Side Floating Launcher */}
      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        onClick={() => onToggleOpen(!isOpen)}
        className="group flex items-center gap-2.5 pl-3.5 pr-2 py-2 rounded-full bg-[#FFFCF7]/95 backdrop-blur-md hover:bg-[#FFFCF7] border border-[#5C5346]/25 shadow-xl cursor-pointer max-w-[calc(100vw-1.5rem)]"
      >
        <div className="flex items-center gap-1.5 text-xs font-bold text-[#2D2821] whitespace-nowrap">
          <MessageSquare className="w-3.5 h-3.5 flag-accent-text shrink-0" />
          <span className="truncate max-w-[190px] sm:max-w-none">{t('assistant.bubble')}</span>
        </div>

        <div className="w-10 h-10 rounded-full bg-[#AFD5AA]/50 border border-[#5C5346]/20 p-1 flex items-center justify-center shrink-0 shadow-xs">
          <img
            src="/assets/aistudio/Tierra_Mate_con_Flecha_Ascendente_014f4ffe.png"
            alt="Matemon Guia"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain group-hover:scale-105 transition-transform"
          />
        </div>
      </motion.button>
    </div>
  );
};
