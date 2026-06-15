export interface AnswerOption {
  spanish: string;
  armenian: string;
}

export interface QuestionItem {
  id: number;
  spanish: string;
  armenian: string;
  answers: AnswerOption[];
}

export const questionItems: QuestionItem[] = [
  {
    id: 1,
    spanish: "¿A qué hora te levantas normalmente?",
    armenian: "Սովորաբար ժամը քանիսի՞ն ես արթնանում։",
    answers: [
      {
        spanish: "Normalmente me levanto a las siete.",
        armenian: "Սովորաբար ես արթնանում եմ ժամը յոթին։"
      },
      {
        spanish: "Me levanto a las ocho de la mañana.",
        armenian: "Ես արթնանում եմ առավոտյան ժամը ութին։"
      },
      {
        spanish: "Los fines de semana me levanto tarde.",
        armenian: "Հանգստյան օրերին ես ուշ եմ արթնանում։"
      }
    ]
  },
  {
    id: 2,
    spanish: "¿Qué desayunas por la mañana?",
    armenian: "Առավոտյան ի՞նչ ես նախաճաշում։",
    answers: [
      {
        spanish: "Desayuno café con leche y una tostada.",
        armenian: "Ես նախաճաշում եմ կաթով սուրճ և տոստ։"
      },
      {
        spanish: "Normalmente desayuno huevos, pan y té.",
        armenian: "Սովորաբար նախաճաշում եմ ձու, հաց և թեյ։"
      },
      {
        spanish: "Por la mañana no desayuno mucho.",
        armenian: "Առավոտյան շատ չեմ նախաճաշում։"
      }
    ]
  },
  {
    id: 3,
    spanish: "¿Cómo vas al centro: en autobús, en coche o a pie?",
    armenian: "Ինչպե՞ս ես գնում կենտրոն՝ ավտոբուսով, մեքենայո՞վ, թե՞ ոտքով։",
    answers: [
      {
        spanish: "Voy al centro en autobús.",
        armenian: "Ես կենտրոն եմ գնում ավտոբուսով։"
      },
      {
        spanish: "Voy al centro a pie porque vivo cerca.",
        armenian: "Ես կենտրոն եմ գնում ոտքով, որովհետև մոտ եմ ապրում։"
      },
      {
        spanish: "Voy al centro en coche.",
        armenian: "Ես կենտրոն եմ գնում մեքենայով։"
      }
    ]
  },
  {
    id: 4,
    spanish: "¿Qué ropa llevas hoy?",
    armenian: "Այսօր ի՞նչ հագուստ ես կրում։",
    answers: [
      {
        spanish: "Hoy llevo una camiseta y pantalones.",
        armenian: "Այսօր ես շապիկ և տաբատ եմ կրում։"
      },
      {
        spanish: "Hoy llevo un vestido.",
        armenian: "Այսօր ես զգեստ եմ կրում։"
      },
      {
        spanish: "Llevo ropa cómoda.",
        armenian: "Ես հարմար հագուստ եմ կրում։"
      }
    ]
  },
  {
    id: 5,
    spanish: "¿Qué compras normalmente en una tienda de ropa?",
    armenian: "Սովորաբար ի՞նչ ես գնում հագուստի խանութում։",
    answers: [
      {
        spanish: "Normalmente compro camisetas y pantalones.",
        armenian: "Սովորաբար գնում եմ շապիկներ և տաբատներ։"
      },
      {
        spanish: "Compro vestidos, zapatos y chaquetas.",
        armenian: "Ես գնում եմ զգեստներ, կոշիկներ և բաճկոններ։"
      },
      {
        spanish: "A veces compro ropa cómoda para todos los días.",
        armenian: "Երբեմն գնում եմ հարմար հագուստ ամեն օրվա համար։"
      }
    ]
  },
  {
    id: 6,
    spanish: "¿Qué color prefieres para una chaqueta?",
    armenian: "Բաճկոնի համար ո՞ր գույնն ես նախընտրում։",
    answers: [
      {
        spanish: "Prefiero una chaqueta negra.",
        armenian: "Ես նախընտրում եմ սև բաճկոն։"
      },
      {
        spanish: "Me gusta más el color verde.",
        armenian: "Ինձ ավելի շատ դուր է գալիս կանաչ գույնը։"
      },
      {
        spanish: "Prefiero colores oscuros.",
        armenian: "Ես նախընտրում եմ մուգ գույներ։"
      }
    ]
  },
  {
    id: 7,
    spanish: "¿Dónde está tu casa: cerca o lejos del centro?",
    armenian: "Քո տունը որտե՞ղ է՝ կենտրոնի մո՞տ, թե՞ հեռու։",
    answers: [
      {
        spanish: "Mi casa está cerca del centro.",
        armenian: "Իմ տունը կենտրոնի մոտ է։"
      },
      {
        spanish: "Mi casa está lejos del centro.",
        armenian: "Իմ տունը կենտրոնից հեռու է։"
      },
      {
        spanish: "Vivo en una zona tranquila, no muy lejos del centro.",
        armenian: "Ես ապրում եմ հանգիստ շրջանում՝ կենտրոնից ոչ շատ հեռու։"
      }
    ]
  },
  {
    id: 8,
    spanish: "¿Qué habitaciones hay en tu casa?",
    armenian: "Քո տանը ի՞նչ սենյակներ կան։",
    answers: [
      {
        spanish: "En mi casa hay un salón, una cocina, un dormitorio y un baño.",
        armenian: "Իմ տանը կա հյուրասենյակ, խոհանոց, ննջասենյակ և լոգարան։"
      },
      {
        spanish: "Hay dos dormitorios, una cocina y un salón grande.",
        armenian: "Կա երկու ննջասենյակ, խոհանոց և մեծ հյուրասենյակ։"
      },
      {
        spanish: "En mi casa hay pocas habitaciones, pero es cómoda.",
        armenian: "Իմ տանը քիչ սենյակներ կան, բայց այն հարմարավետ է։"
      }
    ]
  },
  {
    id: 9,
    spanish: "¿Qué haces en la cocina?",
    armenian: "Ի՞նչ ես անում խոհանոցում։",
    answers: [
      {
        spanish: "En la cocina preparo café y cocino.",
        armenian: "Խոհանոցում ես սուրճ եմ պատրաստում և ուտելիք եմ պատրաստում։"
      },
      {
        spanish: "En la cocina desayuno y friego los platos.",
        armenian: "Խոհանոցում ես նախաճաշում եմ և լվանում եմ ամանները։"
      },
      {
        spanish: "A veces preparo la comida para mi familia.",
        armenian: "Երբեմն ես ուտելիք եմ պատրաստում ընտանիքիս համար։"
      }
    ]
  },
  {
    id: 10,
    spanish: "¿Tienes perro o gato?",
    armenian: "Շուն կամ կատու ունե՞ս։",
    answers: [
      {
        spanish: "Sí, tengo un perro.",
        armenian: "Այո, ես շուն ունեմ։"
      },
      {
        spanish: "Sí, tengo un gato.",
        armenian: "Այո, ես կատու ունեմ։"
      },
      {
        spanish: "No, no tengo animales en casa.",
        armenian: "Ոչ, տանը կենդանիներ չունեմ։"
      }
    ]
  },
  {
    id: 11,
    spanish: "¿Qué haces cuando estás cansado/a?",
    armenian: "Ի՞նչ ես անում, երբ հոգնած ես։",
    answers: [
      {
        spanish: "Cuando estoy cansada, descanso.",
        armenian: "Երբ հոգնած եմ, հանգստանում եմ։"
      },
      {
        spanish: "Cuando estoy cansado, duermo un poco.",
        armenian: "Երբ հոգնած եմ, մի քիչ քնում եմ։"
      },
      {
        spanish: "Cuando estoy cansada, escucho música o veo una película.",
        armenian: "Երբ հոգնած եմ, երաժշտություն եմ լսում կամ ֆիլմ եմ դիտում։"
      }
    ]
  },
  {
    id: 12,
    spanish: "¿Qué haces en tu tiempo libre?",
    armenian: "Ի՞նչ ես անում ազատ ժամանակ։",
    answers: [
      {
        spanish: "En mi tiempo libre escucho música y leo libros.",
        armenian: "Ազատ ժամանակ ես երաժշտություն եմ լսում և գրքեր եմ կարդում։"
      },
      {
        spanish: "Salgo con mis amigos y paseo por la ciudad.",
        armenian: "Դուրս եմ գալիս ընկերներիս հետ և զբոսնում եմ քաղաքում։"
      },
      {
        spanish: "Veo películas, estudio español y descanso.",
        armenian: "Ֆիլմեր եմ դիտում, իսպաներեն եմ սովորում և հանգստանում եմ։"
      }
    ]
  },
  {
    id: 13,
    spanish: "¿Te gusta pasear por el parque?",
    armenian: "Քեզ դուր գալի՞ս է զբոսնել այգում։",
    answers: [
      {
        spanish: "Sí, me gusta mucho pasear por el parque.",
        armenian: "Այո, ինձ շատ է դուր գալիս զբոսնել այգում։"
      },
      {
        spanish: "Sí, porque es tranquilo y bonito.",
        armenian: "Այո, որովհետև այնտեղ հանգիստ է և գեղեցիկ։"
      },
      {
        spanish: "No mucho, prefiero pasear por el centro.",
        armenian: "Ոչ այնքան, ես նախընտրում եմ զբոսնել կենտրոնում։"
      }
    ]
  },
  {
    id: 14,
    spanish: "¿Qué deporte practicas?",
    armenian: "Ի՞նչ սպորտով ես զբաղվում։",
    answers: [
      {
        spanish: "Practico yoga.",
        armenian: "Ես զբաղվում եմ յոգայով։"
      },
      {
        spanish: "Juego al fútbol.",
        armenian: "Ես ֆուտբոլ եմ խաղում։"
      },
      {
        spanish: "No practico deporte, pero camino mucho.",
        armenian: "Ես սպորտով չեմ զբաղվում, բայց շատ եմ քայլում։"
      }
    ]
  },
  {
    id: 15,
    spanish: "¿Qué haces los fines de semana?",
    armenian: "Ի՞նչ ես անում հանգստյան օրերին։",
    answers: [
      {
        spanish: "Los fines de semana descanso y veo películas.",
        armenian: "Հանգստյան օրերին ես հանգստանում եմ և ֆիլմեր եմ դիտում։"
      },
      {
        spanish: "Salgo con mis amigos.",
        armenian: "Դուրս եմ գալիս ընկերներիս հետ։"
      },
      {
        spanish: "Estudio español y paso tiempo con mi familia.",
        armenian: "Իսպաներեն եմ սովորում և ժամանակ եմ անցկացնում ընտանիքիս հետ։"
      }
    ]
  },
  {
    id: 16,
    spanish: "¿Te gusta comer en restaurantes?",
    armenian: "Քեզ դուր գալի՞ս է ուտել ռեստորաններում։",
    answers: [
      {
        spanish: "Sí, me gusta comer en restaurantes.",
        armenian: "Այո, ինձ դուր է գալիս ուտել ռեստորաններում։"
      },
      {
        spanish: "Sí, pero no voy muy a menudo.",
        armenian: "Այո, բայց շատ հաճախ չեմ գնում։"
      },
      {
        spanish: "No mucho, prefiero comer en casa.",
        armenian: "Ոչ այնքան, ես նախընտրում եմ ուտել տանը։"
      }
    ]
  },
  {
    id: 17,
    spanish: "¿Qué pides normalmente en un restaurante?",
    armenian: "Սովորաբար ի՞նչ ես պատվիրում ռեստորանում։",
    answers: [
      {
        spanish: "Normalmente pido ensalada y pollo.",
        armenian: "Սովորաբար պատվիրում եմ աղցան և հավ։"
      },
      {
        spanish: "Pido pescado, patatas fritas y agua sin gas.",
        armenian: "Պատվիրում եմ ձուկ, տապակած կարտোֆիլ և ոչ գազավորված ջուր։"
      },
      {
        spanish: "A veces pido un postre y café.",
        armenian: "Երբեմն պատվիրում եմ աղանդեր և սուրճ։"
      }
    ]
  },
  {
    id: 18,
    spanish: "¿Qué bebida prefieres: agua, zumo, café o té?",
    armenian: "Ո՞ր խմիչքն ես նախընտրում՝ ջուր, հյութ, սուրճ, թե՞ թեյ։",
    answers: [
      {
        spanish: "Prefiero café.",
        armenian: "Ես նախընտրում եմ սուրճ։"
      },
      {
        spanish: "Prefiero té con azúcar.",
        armenian: "Ես նախընտրում եմ շաքարով թեյ։"
      },
      {
        spanish: "Me gusta más el zumo de naranja.",
        armenian: "Ինձ ավելի շատ դուր է գալիս նարնջի հյութը։"
      }
    ]
  },
  {
    id: 19,
    spanish: "¿A qué país quieres viajar?",
    armenian: "Ո՞ր երկիր ես ուզում ճանապարհորդել։",
    answers: [
      {
        spanish: "Quiero viajar a España.",
        armenian: "Ես ուզում եմ ճանապարհորդել Իսպանիա։"
      },
      {
        spanish: "Me gustaría viajar a Italia.",
        armenian: "Ես կցանկանայի ճանապարհորդել Իտալիա։"
      },
      {
        spanish: "Sueño con viajar a Francia.",
        armenian: "Ես երազում եմ ճանապարհորդել Ֆրանսիա։"
      }
    ]
  },
  {
    id: 20,
    spanish: "¿Qué necesitas llevar en una maleta para un viaje?",
    armenian: "Ի՞նչ պետք է վերցնես ճամպրուկում ճանապարհորդության համար։",
    answers: [
      {
        spanish: "Necesito llevar ropa, documents y zapatos cómodos.",
        armenian: "Պետք է վերցնեմ հագուստ, փաստաթղթեր և հարմար կոշիկներ։"
      },
      {
        spanish: "Llevo una chaqueta, pantalones, una camiseta y el pasaporte.",
        armenian: "Վերցնում եմ բաճկոն, տաբատ, շապիկ և անձնագիր։"
      },
      {
        spanish: "Para un viaje necesito ropa cómoda, dinero y el billete.",
        armenian: "Ճանապարհորդության համար ինձ պետք է հարմար հագուստ, գումար և տոմս։"
      }
    ]
  }
];
