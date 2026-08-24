// Catálogo Brava Canecas - dados separados do layout
// Para adicionar um item, duplique um objeto do array PRODUCTS.

const CATEGORIES = [
  {
    "slug": "todos",
    "label": "Todos"
  },
  {
    "slug": "caneca-branca",
    "label": "Caneca Branca"
  },
  {
    "slug": "caneca-colorida",
    "label": "Caneca Colorida"
  },
  {
    "slug": "xicara",
    "label": "Xícara"
  },
  {
    "slug": "kit",
    "label": "Kit"
  },
  {
    "slug": "acessorios",
    "label": "Itens Especiais"
  }
];

const PRODUCTS = [
  {
    "id": "caneca-personalizada-catalogo",
    "name": "Caneca Personalizada do Catálogo",
    "cat": "caneca-branca",
    "sub": "Personalizada",
    "badge": false,
    "desc": "Escolha uma arte do nosso catálogo e deixe a caneca com a sua cara.",
    "longDesc": "Caneca branca de cerâmica personalizada com uma das artes do nosso catálogo — escolha o tema que mais combina com você ou com quem vai receber de presente.",
    "feats": [
      "Arte à escolha do catálogo",
      "Impressão de alta durabilidade",
      "Cerâmica branca de alta espessura"
    ],
    "options": [
      "Azul",
      "Branco",
      "Rosa Pink",
      "Lilás",
      "Preto",
      "Vermelho"
    ],
    "price": "R$ 29,90",
    "from": false,
    "images": [
      "assets/img_05.jpg",
      "assets/img_06.jpg",
      "assets/img_36.webp"
    ]
  },
  {
    "id": "caneca-colorida-coracao",
    "name": "Caneca Colorida com Alça de Coração",
    "cat": "caneca-colorida",
    "sub": null,
    "badge": true,
    "desc": "Alça em formato de coração e arte à sua escolha. Um mimo daqueles.",
    "longDesc": "Caneca colorida com alça especial em formato de coração, personalizada com arte do nosso catálogo. Um dos itens queridinhos pra presentear com carinho.",
    "feats": [
      "Alça em formato de coração",
      "Arte à escolha do catálogo",
      "Interior branco, exterior colorido"
    ],
    "options": [
      "Rosa Lavanda",
      "Azul",
      "Preto",
      "Vermelho"
    ],
    "price": "R$ 46,90",
    "from": false,
    "images": [
      "assets/img_08.jpg",
      "assets/img_09.webp",
      "assets/img_36.webp"
    ]
  },
  {
    "id": "caneca-colorida-catalogo",
    "name": "Caneca Colorida com Arte do Catálogo",
    "cat": "caneca-colorida",
    "sub": null,
    "badge": false,
    "desc": "Cor por fora, personalização à sua escolha por dentro da proposta.",
    "longDesc": "Caneca branca por dentro e colorida por fora, com a arte que você escolher do nosso catálogo. Visual moderno e resistente ao dia a dia.",
    "feats": [
      "Arte à escolha do catálogo",
      "Interior branco, exterior colorido",
      "Impressão de alta durabilidade"
    ],
    "price": "R$ 40,00",
    "from": false,
    "images": [
      "assets/img_11.jpg",
      "assets/img_12.jpg",
      "assets/img_36.webp"
    ]
  },
  {
    "id": "xicara-pires-madeira-retangular",
    "name": "Xícara Branca c/ Pires de Madeira Retangular",
    "cat": "xicara",
    "sub": null,
    "badge": true,
    "desc": "Xícara branca com pires de madeira retangular, inicial e nome gravados.",
    "longDesc": "Conjunto de xícara branca com pires de madeira em formato retangular, personalizado com inicial e nome. Um item sofisticado pra quem gosta de detalhes — um dos nossos lançamentos mais pedidos.",
    "feats": [
      "Pires de madeira retangular",
      "Personalização de inicial e nome",
      "Xícara em cerâmica branca"
    ],
    "options": [
      "Personalização de nome",
      "Personalização de inicial"
    ],
    "price": "R$ 49,90",
    "from": false,
    "images": [
      "assets/img_14.jpg",
      "assets/img_15.jpg",
      "assets/img_36.webp"
    ]
  },
  {
    "id": "mini-xicara-personalizada-afeto",
    "name": "Mini Xícara Personalizada Afeto",
    "cat": "xicara",
    "sub": "75 ml",
    "badge": true,
    "desc": "Mini xícara branca com pires em cerâmica, personalizada com inicial e nome.",
    "longDesc": "Xícara branca com pires também em cerâmica, personalizados com inicial e nome. Conjunto delicado pra um café (ou chá) com estilo.",
    "feats": [
      "Pires em cerâmica",
      "Personalização de inicial e nome",
      "Conjunto delicado e resistente (75 ml)"
    ],
    "options": [
      "Personalização de nome",
      "Personalização de inicial"
    ],
    "price": "R$ 32,00",
    "from": false,
    "images": [
      "assets/img_17.webp",
      "assets/img_18.webp",
      "assets/img_36.webp"
    ]
  },
  {
    "id": "xicara-pires-madeira",
    "name": "Xícara Branca c/ Pires de Madeira",
    "cat": "xicara",
    "sub": null,
    "badge": false,
    "desc": "Xícara branca com pires de madeira, personalizada com inicial e nome.",
    "longDesc": "Xícara branca com pires de madeira, personalizada com inicial e nome — clássica e charmosa pra qualquer cantinho do café.",
    "feats": [
      "Pires de madeira",
      "Personalização de inicial e nome",
      "Xícara em cerâmica branca"
    ],
    "options": [
      "Personalização de nome",
      "Personalização de inicial"
    ],
    "price": "R$ 43,90",
    "from": false,
    "images": [
      "https://cdn.awsli.com.br/300x300/1072/1072919/produto/285867645/elo-7-e-shopee--12--o24nf7s582.png",
      "assets/img_36.webp"
    ]
  },
  {
    "id": "xicara-pires-ceramica",
    "name": "Xícara Branca c/ Pires de Cerâmica",
    "cat": "xicara",
    "sub": null,
    "badge": false,
    "desc": "Combinação toda em cerâmica, com inicial e nome personalizados.",
    "longDesc": "Xícara branca com pires também em cerâmica, personalizados com inicial e nome. Conjunto delicado pra um café (ou chá) com estilo.",
    "feats": [
      "Pires em cerâmica",
      "Personalização de inicial e nome",
      "Conjunto delicado e resistente"
    ],
    "options": [
      "Personalização de nome",
      "Personalização de inicial"
    ],
    "price": "R$ 39,90",
    "from": false,
    "images": [
      "https://cdn.awsli.com.br/300x300/1072/1072919/produto/285865345/elo-7-e-shopee--9--qy2m8arui3.png",
      "assets/img_36.webp"
    ]
  },
  {
    "id": "kit-cafe-meu-momento",
    "name": "Kit Café Meu Momento",
    "cat": "kit",
    "sub": null,
    "badge": true,
    "desc": "Xícara personalizada + pires de madeira, entregues na caixinha.",
    "longDesc": "Nosso kit mais pedido: xícara personalizada com pires de madeira, entregue em caixinha especial. Ideal pra presentear alguém especial — ou se presentear também.",
    "feats": [
      "Xícara + pires de madeira",
      "Caixinha de presente inclusa",
      "Personalização de nome e inicial"
    ],
    "options": [
      "Personalização de nome",
      "Personalização de inicial"
    ],
    "price": "R$ 89,90",
    "from": false,
    "images": [
      "https://cdn.awsli.com.br/300x300/1072/1072919/produto/402309733/36e12470759847ab9cf9526d2a6208fc-wgrxioctw2.png",
      "assets/img_36.webp"
    ]
  },
  {
    "id": "pedra-ardosia-personalizada-15x10",
    "name": "Pedra de Ardósia Personalizada 15x10cm",
    "cat": "acessorios",
    "sub": null,
    "badge": false,
    "desc": "Pedra de ardósia personalizada. Presente completo.",
    "longDesc": "Pedra de ardósia personalizada na caixinha craft — um presente completo e cheio de cuidado pra quem você quer surpreender.",
    "feats": [
      "Porta retrato de pedra",
      "Personalização de nome ou arte",
      "Ótimo pra presente"
    ],
    "options": [
      "foto à escolha"
    ],
    "price": "R$ 69,90",
    "from": false,
    "images": [
      "assets/img_23.webp",
      "assets/img_24.webp",
      "assets/img_36.webp"
    ]
  },
  {
    "id": "kit-xicara-pires-madeira-caixa",
    "name": "Kit Xícara c/ Pires de Madeira na Caixinha",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Xícara personalizada, pires de madeira e caixinha de presente — tudo incluso.",
    "longDesc": "Xícara personalizada com pires de madeira, entregue em caixinha própria pra presente. Simples, bonito e na medida certa.",
    "feats": [
      "Xícara + pires de madeira",
      "Caixinha de presente inclusa",
      "Personalização de nome e inicial"
    ],
    "options": [
      "Personalização de nome",
      "Personalização de inicial"
    ],
    "price": "R$ 57,00",
    "from": false,
    "images": [
      "https://cdn.awsli.com.br/300x300/1072/1072919/produto/286109128/2-0stqlfoo3r.png",
      "assets/img_36.webp"
    ]
  },
  {
    "id": "kit-xicara-pires-ceramica-caixa",
    "name": "Kit Xícara c/ Pires de Cerâmica na Caixinha",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Xícara personalizada com pires de cerâmica, na caixinha de presente.",
    "longDesc": "Xícara personalizada com pires de cerâmica, também entregue em caixinha de presente — pra quem prefere o conjunto todo em cerâmica.",
    "feats": [
      "Xícara + pires de cerâmica",
      "Caixinha de presente inclusa",
      "Personalização de nome e inicial"
    ],
    "options": [
      "Personalização de nome",
      "Personalização de inicial"
    ],
    "price": "R$ 55,00",
    "from": false,
    "images": [
      "https://cdn.awsli.com.br/300x300/1072/1072919/produto/286110710/elo-7-e-shopee--18--pvfgy105wv.png",
      "assets/img_36.webp"
    ]
  },
  
  {
    "id": "torre-3-xicaras",
    "name": "Torre com 3 Xícaras Personalizadas",
    "cat": "kit",
    "sub": null,
    "badge": true,
    "desc": "Três xícaras personalizadas com artes do catálogo, em formato de torre.",
    "longDesc": "Torre com três xícaras personalizadas, cada uma com uma arte do nosso catálogo. Um presente generoso pra quem ama café em boa companhia.",
    "feats": [
      "3 xícaras personalizadas",
      "Artes à escolha do catálogo",
      "Apresentação em torre, pronta pra presente"
    ],
    "options": [
      "Artes à escolha do catálogo"
    ],
    "price": "R$ 125,00",
    "from": false,
    "images": [
      "https://cdn.awsli.com.br/300x300/1072/1072919/produto/286391300/1-pbt9xd3edr.png",
      "assets/img_36.webp"
    ]
  },
  {
    "id": "torre-2-xicaras",
    "name": "Torre com 2 Xícaras Personalizadas",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Duas xícaras personalizadas com artes do catálogo, em formato de torre.",
    "longDesc": "Torre com duas xícaras personalizadas, cada uma com uma arte à sua escolha do nosso catálogo. Ideal pra um presente a dois ou pra você e alguém especial.",
    "feats": [
      "2 xícaras personalizadas",
      "Artes à escolha do catálogo",
      "Apresentação em torre, pronta pra presente"
    ],
    "options": [
      "Artes à escolha do catálogo"
    ],
    "price": "R$ 84,00",
    "from": false,
    "images": [
      "assets/torre_2_xicaras_principal.jpg",
      "assets/img_31.jpg",
      "assets/img_36.webp"
    ]
  },
  {
    "id": "torre-4-xicaras",
    "name": "Torre com 4 Xícaras Personalizadas",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Quatro xícaras personalizadas com artes do catálogo, em formato de torre.",
    "longDesc": "Torre com quatro xícaras personalizadas, cada uma com uma arte à sua escolha do catálogo. Perfeita pra presentear a família toda ou um grupo de amigos.",
    "feats": [
      "4 xícaras personalizadas",
      "Artes à escolha do catálogo",
      "Apresentação em torre, pronta pra presente"
    ],
    "options": [
      "Artes à escolha do catálogo"
    ],
    "price": "R$ 150,00",
    "from": false,
    "images": [
      "https://cdn.awsli.com.br/300x300/1072/1072919/produto/286390758/2-ahxkspbpf6.png",
      "assets/img_36.webp"
    ]
  },
  {
    "id": "kit-xicaras-pires-madeira-caixinha",
    "name": "Kit de Xícaras c/ Pires de Madeira na Caixinha",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Kit com xícaras personalizadas e pires de madeira, entregues na caixinha.",
    "longDesc": "Kit com xícaras personalizadas e pires de madeira, entregue em caixinha de presente. Perfeito pra quem quer presentear mais de uma pessoa especial.",
    "feats": [
      "Xícaras + pires de madeira",
      "Caixinha de presente inclusa",
      "Personalização de nome e inicial"
    ],
    "options": [
      "Personalização de nome",
      "Personalização de inicial"
    ],
    "price": "R$ 103,00",
    "from": false,
    "images": [
      "https://cdn.awsli.com.br/300x300/1072/1072919/produto/285847555/fotos-site-hlgcqnwsi0.png",
      "assets/img_36.webp"
    ]
  },
  {
    "id": "kit-xicara-pires-madeira-porta-retrato",
    "name": "Kit Xícara e Pires de Madeira c/ Porta-Retrato",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Xícara personalizada, pires de madeira e porta-retrato — um presente completo e afetivo.",
    "longDesc": "Kit com xícara personalizada, pires de madeira e porta-retrato — uma combinação cheia de carinho pra guardar momentos especiais.",
    "feats": [
      "Xícara + pires de madeira",
      "Porta-retrato incluso",
      "Personalização de nome e inicial"
    ],
    "options": [
      "Personalização de nome",
      "Personalização de inicial"
    ],
    "price": "R$ 70,00",
    "from": false,
    "images": [
      "https://cdn.awsli.com.br/300x300/1072/1072919/produto/286075421/52-vjdk4prgkn.png",
      "assets/img_36.webp"
    ]
  },
  {
    "id": "kit-bloquinho-xicara-pires",
    "name": "Kit Bloquinho c/ Xícara e Pires de Madeira",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Bloquinho personalizado com xícara e pires de madeira, na caixa de presente.",
    "longDesc": "Kit com bloquinho personalizado, xícara e pires de madeira, entregues em caixa própria pra presente. Ótimo pra quem ama organizar o dia a dia com estilo.",
    "feats": [
      "Bloquinho + xícara + pires de madeira",
      "Caixa de presente inclusa",
      "Personalização de nome e arte"
    ],
    "options": [
      "Personalização de nome",
      "Arte à escolha do catálogo"
    ],
    "price": "R$ 75,00",
    "from": false,
    "images": [
      "https://cdn.awsli.com.br/300x300/1072/1072919/produto/285858581/elo-7-e-shopee--8--ulm7zxg2or.png",
      "assets/img_36.webp"
    ]
  },
  {
    "id": "kit-bolsinha-personalizada-caneca",
    "name": "Kit Bolsinha Personalizada c/ Caneca Personalizada",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Bolsinha e caneca personalizadas, combinando em um só kit.",
    "longDesc": "Kit com bolsinha personalizada e caneca personalizada — um presente prático e cheio de estilo pra quem gosta de levar tudo combinando.",
    "feats": [
      "Bolsinha + caneca combinando",
      "Personalização de nome ou arte",
      "Ótimo custo-benefício"
    ],
    "options": [
      "Arte à escolha do catálogo",
      "Personalização de nome"
    ],
    "price": "R$ 56,00",
    "from": false,
    "images": [
      "https://cdn.awsli.com.br/300x300/1072/1072919/produto/285850006/elo-7-e-shopee--4--5bi6j1femk.png",
      "assets/img_36.webp"
    ]
  },
  {
    "id": "kit-porta-retrato-caneca",
    "name": "Kit Porta-Retrato com Caneca",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Caneca personalizada acompanhada de porta-retrato — presente completo e afetivo.",
    "longDesc": "Kit com caneca personalizada e porta-retrato — perfeito pra guardar uma foto especial junto com o cafézinho de todo dia.",
    "feats": [
      "Caneca personalizada",
      "Porta-retrato incluso",
      "Personalização de nome ou foto"
    ],
    "options": [
      "Personalização de nome",
      "Personalização de foto"
    ],
    "price": "R$ 52,90",
    "from": false,
    "images": [
      "https://cdn.awsli.com.br/300x300/1072/1072919/produto/285461679/elo-7-e-shopee--2--29rde6pb9l.png",
      "assets/img_36.webp"
    ]
  },
  {
    "id": "kit-xicaras-pires-ceramica-caixinha",
    "name": "Kit de Xícaras c/ Pires de Cerâmica na Caixinha",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Kit com xícaras personalizadas e pires de cerâmica, na caixinha de presente.",
    "longDesc": "Kit com xícaras personalizadas e pires de cerâmica, entregue em caixinha de presente — pra quem prefere presentear com o conjunto todo em cerâmica.",
    "feats": [
      "Xícaras + pires de cerâmica",
      "Caixinha de presente inclusa",
      "Personalização de nome e inicial"
    ],
    "options": [
      "Personalização de nome",
      "Personalização de inicial"
    ],
    "price": "R$ 99,00",
    "from": false,
    "images": [
      "https://cdn.awsli.com.br/300x300/1072/1072919/produto/281912963/elo-7-e-shopee--2--bx2rwn7ld3.png",
      "assets/img_36.webp"
    ]
  },
  {
    "id": "bloquinho-catalogo",
    "name": "Bloquinho Personalizado c/ Arte do Catálogo",
    "cat": "acessorios",
    "sub": null,
    "badge": false,
    "desc": "Bloquinho de anotações com a arte que você escolher do catálogo.",
    "longDesc": "Bloquinho personalizado com uma arte do nosso catálogo — um complemento prático para combinar com seus produtos personalizados.",
    "feats": [
      "Arte à escolha do catálogo",
      "Ótimo pra combinar com sua caneca",
      "Acessório personalizado"
    ],
    "options": [
      "Arte à escolha do catálogo"
    ],
    "price": "R$ 18,00",
    "from": false,
    "images": [
      "assets/bloquinho_personalizado_01.jpg",
      "assets/bloquinho_personalizado_02.jpg",
      "assets/bloquinho_personalizado_03.jpg"
    ]
  },
  {
    "id": "xicara-singular",
    "name": "Xícara Singular",
    "cat": "xicara",
    "sub": null,
    "badge": false,
    "desc": "1 xícara 180 ml. Não acompanha pires.",
    "longDesc": "Xícara Singular. 1 xícara 180 ml; Não acompanha pires.",
    "feats": [
      "1 xícara 180 ml",
      "Não acompanha pires"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 32,90",
    "from": false,
    "images": [
      "assets/catalogo/p02_01.webp",
      "assets/catalogo/p02_02.webp"
    ]
  },
  {
    "id": "singular-fru-fru",
    "name": "Singular Fru-Fru",
    "cat": "xicara",
    "sub": null,
    "badge": false,
    "desc": "1 xícara 180 ml. Não acompanha pires.",
    "longDesc": "Singular Fru-Fru. 1 xícara 180 ml; Não acompanha pires; Embalagem Fru-Fru.",
    "feats": [
      "1 xícara 180 ml",
      "Não acompanha pires",
      "Embalagem Fru-Fru"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 37,80",
    "from": false,
    "images": [
      "assets/catalogo/p02_04.webp",
      "assets/catalogo/p02_05.webp"
    ]
  },
  {
    "id": "convite-singular",
    "name": "Convite Singular",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "1 xícara branca 180 ml. Caixa MDF.",
    "longDesc": "Convite Singular. 1 xícara branca 180 ml; Caixa MDF; Cartão convite.",
    "feats": [
      "1 xícara branca 180 ml",
      "Caixa MDF",
      "Cartão convite"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 53,90",
    "from": false,
    "images": [
      "assets/catalogo/p03_01.webp",
      "assets/catalogo/p03_02.webp"
    ]
  },
  {
    "id": "mini-mug-rustica",
    "name": "Mini Mug Rústica",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "1 Mini Mug branca 180 ml. Caixa MDF P.",
    "longDesc": "Mini Mug Rústica. 1 Mini Mug branca 180 ml; Caixa MDF P.",
    "feats": [
      "1 Mini Mug branca 180 ml",
      "Caixa MDF P"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 47,90",
    "from": false,
    "images": [
      "assets/mini_mug_rustica_01.jpg",
      "assets/mini_mug_rustica_02.jpg"
    ]
  },
  {
    "id": "mini-afeto-fru-fru",
    "name": "Mini Afeto Fru-Fru",
    "cat": "xicara",
    "sub": null,
    "badge": false,
    "desc": "Mini xícara 75 ml. Pires de cerâmica.",
    "longDesc": "Mini Afeto Fru-Fru. Mini xícara 75 ml; Pires de cerâmica; Embalagem Fru-Fru.",
    "feats": [
      "Mini xícara 75 ml",
      "Pires de cerâmica",
      "Embalagem Fru-Fru"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 36,90",
    "from": false,
    "images": [
      "assets/mini_afeto_fru_fru_01.jpg",
      "assets/mini_afeto_fru_fru_02.jpg"
    ]
  },
  
  {
    "id": "mini-afeto-rustico",
    "name": "Mini Afeto Rústico",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Mini xícara 75 ml. Pires de cerâmica.",
    "longDesc": "Mini Afeto Rústico. Mini xícara 75 ml; Pires de cerâmica; 2 chocolates; Embalagem rústica.",
    "feats": [
      "Mini xícara 75 ml",
      "Pires de cerâmica",
      "2 chocolates",
      "Embalagem rústica"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 49,40",
    "from": false,
    "images": [
      "assets/mini_afeto_rustico_01.jpg",
      "assets/mini_afeto_rustico_02.jpg"
    ]
  },
  {
    "id": "harmonia-fru-fru",
    "name": "Harmonia Fru-Fru",
    "cat": "xicara",
    "sub": null,
    "badge": false,
    "desc": "Xícara 180 ml. Pires de cerâmica.",
    "longDesc": "Harmonia Fru-Fru. Xícara 180 ml; Pires de cerâmica; Embalagem Fru-Fru.",
    "feats": [
      "Xícara 180 ml",
      "Pires de cerâmica",
      "Embalagem Fru-Fru"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 44,90",
    "from": false,
    "images": [
      "assets/catalogo/p06_01.webp",
      "assets/catalogo/p06_02.webp"
    ]
  },
  {
    "id": "xicara-aconchego",
    "name": "Xícara Aconchego",
    "cat": "xicara",
    "sub": null,
    "badge": false,
    "desc": "Xícara 180 ml. Base de crochê.",
    "longDesc": "Xícara Aconchego. Xícara 180 ml; Base de crochê.",
    "feats": [
      "Xícara 180 ml",
      "Base de crochê"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 43,00",
    "from": false,
    "images": [
      "assets/catalogo/p08_01.webp",
      "assets/catalogo/p08_02.webp"
    ]
  },
  {
    "id": "xicara-harmonia-plus",
    "name": "Xícara Harmonia Plus",
    "cat": "xicara",
    "sub": null,
    "badge": false,
    "desc": "Xícara branca 180 ml. Pires de cerâmica.",
    "longDesc": "Xícara Harmonia Plus. Xícara branca 180 ml; Pires de cerâmica; Adesivo de pires.",
    "feats": [
      "Xícara branca 180 ml",
      "Pires de cerâmica",
      "Adesivo de pires"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 46,00",
    "from": false,
    "images": [
      "assets/catalogo/p09_01.webp",
      "assets/catalogo/p09_02.webp"
    ]
  },
  
  {
    "id": "harmonia-rustica",
    "name": "Harmonia Rústica",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Xícara 180 ml. Pires de cerâmica.",
    "longDesc": "Harmonia Rústica. Xícara 180 ml; Pires de cerâmica; Caixa rústica P.",
    "feats": [
      "Xícara 180 ml",
      "Pires de cerâmica",
      "Caixa rústica P"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 52,00",
    "from": false,
    "images": [
      "assets/harmonia_rustica_01.jpg",
      "assets/harmonia_rustica_02.jpg"
    ]
  },
  {
    "id": "convite-harmonia-rustica",
    "name": "Convite Harmonia Rústica",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Xícara 180 ml. Pires de cerâmica.",
    "longDesc": "Convite Harmonia Rústica. Xícara 180 ml; Pires de cerâmica; Caixa rústica P; Cartão convite.",
    "feats": [
      "Xícara 180 ml",
      "Pires de cerâmica",
      "Caixa rústica P",
      "Cartão convite"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 58,00",
    "from": false,
    "images": [
      "assets/convite_harmonia_rustica_01.jpg",
      "assets/convite_harmonia_rustica_02.jpg"
    ]
  },
  {
    "id": "kit-mimoso-ceramica",
    "name": "Kit Mimoso Cerâmica",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Xícara branca 180 ml. Pires de cerâmica.",
    "longDesc": "Kit Mimoso Cerâmica. Xícara branca 180 ml; Pires de cerâmica; Bloquinho; Caixa rústica G.",
    "feats": [
      "Xícara branca 180 ml",
      "Pires de cerâmica",
      "Bloquinho",
      "Caixa rústica G"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 71,00",
    "from": false,
    "images": [
      "assets/kit_mimoso_ceramica_01.jpg",
      "assets/kit_mimoso_ceramica_02.jpg"
    ]
  },
  {
    "id": "kit-harmonico-doce",
    "name": "Kit Harmônico Doce",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Xícara 180 ml. Pires de cerâmica.",
    "longDesc": "Kit Harmônico Doce. Xícara 180 ml; Pires de cerâmica; Caixa MDF M; Escolha entre sachê de café ou 2 Ouro Branco.",
    "feats": [
      "Xícara 180 ml",
      "Pires de cerâmica",
      "Caixa MDF M",
      "Escolha entre sachê de café ou 2 Ouro Branco"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 59,40",
    "from": false,
    "images": [
      "assets/catalogo/p11_01.webp",
      "assets/catalogo/p11_02.webp"
    ]
  },
  {
    "id": "harmonia-amanteigado",
    "name": "Harmonia Amanteigado",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Xícara branca 180 ml. Pires de cerâmica.",
    "longDesc": "Harmonia Amanteigado. Xícara branca 180 ml; Pires de cerâmica; Pacote de amanteigado; Caixa rústica completa.",
    "feats": [
      "Xícara branca 180 ml",
      "Pires de cerâmica",
      "Pacote de amanteigado",
      "Caixa rústica completa"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 70,80",
    "from": false,
    "images": [
      "assets/catalogo/p11_03.webp",
      "assets/catalogo/p11_04.webp"
    ]
  },
  {
    "id": "kit-perfeito",
    "name": "Kit Perfeito",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Xícara branca 180 ml. Pires de cerâmica.",
    "longDesc": "Kit Perfeito. Xícara branca 180 ml; Pires de cerâmica; Adesivo de pires; Caixa elegante.",
    "feats": [
      "Xícara branca 180 ml",
      "Pires de cerâmica",
      "Adesivo de pires",
      "Caixa elegante"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 63,00",
    "from": false,
    "images": [
      "assets/catalogo/p12_01.webp",
      "assets/catalogo/p12_02.webp"
    ]
  },
  {
    "id": "harmonia-elegante",
    "name": "Harmonia Elegante",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Xícara 180 ml. Pires de cerâmica.",
    "longDesc": "Harmonia Elegante. Xícara 180 ml; Pires de cerâmica; Caixa elegante.",
    "feats": [
      "Xícara 180 ml",
      "Pires de cerâmica",
      "Caixa elegante"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 55,00",
    "from": false,
    "images": [
      "assets/catalogo/p12_03.webp",
      "assets/catalogo/p12_04.webp"
    ]
  },
  {
    "id": "kit-pitel",
    "name": "Kit Pitel",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Xícara branca. Pires de madeira.",
    "longDesc": "Kit Pitel. Xícara branca; Pires de madeira; Bloquinho personalizado; Bolsinha personalizada.",
    "feats": [
      "Xícara branca",
      "Pires de madeira",
      "Bloquinho personalizado",
      "Bolsinha personalizada"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 84,00",
    "from": false,
    "images": [
      "assets/kit_pitel_01.jpg",
      "assets/kit_pitel_02.jpg"
    ]
  },
  
  
  {
    "id": "kit-retrato-encanto",
    "name": "Kit Retrato Encanto",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Xícara branca. Pires de madeira.",
    "longDesc": "Kit Retrato Encanto. Xícara branca; Pires de madeira; Porta-retrato de tricotin; Foto plastificada inclusa.",
    "feats": [
      "Xícara branca",
      "Pires de madeira",
      "Porta-retrato de tricotin",
      "Foto plastificada inclusa"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 68,00",
    "from": false,
    "images": [
      "assets/catalogo/p14_03.webp",
      "assets/catalogo/p14_04.webp"
    ]
  },
  {
    "id": "kit-rustico-encanto",
    "name": "Kit Rústico Encanto",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Xícara com pires de madeira. Caixa rústica P.",
    "longDesc": "Kit Rústico Encanto. Xícara com pires de madeira; Caixa rústica P.",
    "feats": [
      "Xícara com pires de madeira",
      "Caixa rústica P"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 56,00",
    "from": false,
    "images": [
      "assets/catalogo/p15_01.webp"
    ]
  },
  {
    "id": "convite-rustico-encantado",
    "name": "Convite Rústico Encantado",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Xícara branca com pires de madeira. Cartão convite.",
    "longDesc": "Convite Rústico Encantado. Xícara branca com pires de madeira; Cartão convite; Caixa rústica P.",
    "feats": [
      "Xícara branca com pires de madeira",
      "Cartão convite",
      "Caixa rústica P"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 64,00",
    "from": false,
    "images": [
      "assets/catalogo/p15_02.webp"
    ]
  },
  {
    "id": "amanteigado-rustico-encantado",
    "name": "Amanteigado Rústico Encantado",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Xícara branca 180 ml. Pires de madeira.",
    "longDesc": "Amanteigado Rústico Encantado. Xícara branca 180 ml; Pires de madeira; Caixa rústica P completa; Pacote de biscoito.",
    "feats": [
      "Xícara branca 180 ml",
      "Pires de madeira",
      "Caixa rústica P completa",
      "Pacote de biscoito"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 73,80",
    "from": false,
    "images": [
      "assets/catalogo/p15_03.webp",
      "assets/catalogo/p15_04.webp"
    ]
  },
  {
    "id": "presente-rustico-encantado",
    "name": "Presente Rústico Encantado",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Xícara branca. Pires de madeira.",
    "longDesc": "Presente Rústico Encantado. Xícara branca; Pires de madeira; Caixa MDF; Escolha entre terço ou ursinho.",
    "feats": [
      "Xícara branca",
      "Pires de madeira",
      "Caixa MDF",
      "Escolha entre terço ou ursinho"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 69,90",
    "from": false,
    "images": [
      "assets/presente_rustico_encantado_01.jpg",
      "assets/presente_rustico_encantado_02.jpg",
      "assets/presente_rustico_encantado_03.jpg"
    ]
  },
  {
    "id": "lembranca-encantada",
    "name": "Lembrança Encantada",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Xícara branca. Pires de madeira ou crochê.",
    "longDesc": "Lembrança Encantada. Xícara branca; Pires de madeira ou crochê; 2 polaroids; Caixa MDF.",
    "feats": [
      "Xícara branca",
      "Pires de madeira ou crochê",
      "2 polaroids",
      "Caixa MDF"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 63,00",
    "from": false,
    "images": [
      "assets/lembranca_encantada_01.jpg",
      "assets/lembranca_encantada_02.jpg"
    ]
  },
  {
    "id": "kit-amanteigado-rustico-g-xicara",
    "name": "Kit Amanteigado Rústico G - Xícara",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Xícara branca. Pires de madeira lisa.",
    "longDesc": "Kit Amanteigado Rústico G - Xícara. Xícara branca; Pires de madeira lisa; Pote de biscoito amanteigado; Caixa rústica G.",
    "feats": [
      "Xícara branca",
      "Pires de madeira lisa",
      "Pote de biscoito amanteigado",
      "Caixa rústica G"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 89,90",
    "from": false,
    "images": [
      "assets/catalogo/p17_01.webp",
      "assets/catalogo/p17_02.webp"
    ]
  },
  {
    "id": "kit-amanteigado-elegante-g-xicara",
    "name": "Kit Amanteigado Elegante G - Xícara",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Xícara branca 180 ml. Pires de madeira.",
    "longDesc": "Kit Amanteigado Elegante G - Xícara. Xícara branca 180 ml; Pires de madeira; Vidro de amanteigado; Caixa elegante completa.",
    "feats": [
      "Xícara branca 180 ml",
      "Pires de madeira",
      "Vidro de amanteigado",
      "Caixa elegante completa"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 92,00",
    "from": false,
    "images": [
      "assets/catalogo/p17_04.webp",
      "assets/catalogo/p17_05.webp"
    ]
  },
  {
    "id": "caneca-convite",
    "name": "Caneca Convite",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Caneca tradicional. Cartão convite.",
    "longDesc": "Caneca Convite. Caneca tradicional; Cartão convite; Caixa MDF P.",
    "feats": [
      "Caneca tradicional",
      "Cartão convite",
      "Caixa MDF P"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 49,90",
    "from": false,
    "images": [
      "assets/catalogo/p22_01.webp",
      "assets/catalogo/p22_02.webp"
    ]
  },
  {
    "id": "kit-duplo",
    "name": "Kit Duplo",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Caneca branca. Bloco de anotações com capa PVC.",
    "longDesc": "Kit Duplo. Caneca branca; Bloco de anotações com capa PVC.",
    "feats": [
      "Caneca branca",
      "Bloco de anotações com capa PVC"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 47,90",
    "from": false,
    "images": [
      "assets/kit_duplo_01.jpg",
      "assets/kit_duplo_02.jpg",
      "assets/kit_duplo_03.jpg",
      "assets/kit_duplo_04.jpg"
    ]
  },
  {
    "id": "kit-arretado-fofo",
    "name": "Kit Arretado Fofo",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Caneca tradicional. Bolsinha personalizada.",
    "longDesc": "Kit Arretado Fofo. Caneca tradicional; Bolsinha personalizada; Ursinho.",
    "feats": [
      "Caneca tradicional",
      "Bolsinha personalizada",
      "Ursinho"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 62,00",
    "from": false,
    "images": [
      "assets/catalogo/p24_01.webp",
      "assets/catalogo/p24_02.webp"
    ]
  },
  {
    "id": "kit-arretado-doce",
    "name": "Kit Arretado Doce",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Caneca tradicional. Caixinha simples.",
    "longDesc": "Kit Arretado Doce. Caneca tradicional; Caixinha simples; Bolsinha personalizada; 4 chocolates.",
    "feats": [
      "Caneca tradicional",
      "Caixinha simples",
      "Bolsinha personalizada",
      "4 chocolates"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 59,80",
    "from": false,
    "images": [
      "assets/catalogo/p24_03.webp",
      "assets/catalogo/p24_04.webp"
    ]
  },
  {
    "id": "kit-mimoso-caneca",
    "name": "Kit Mimoso - Caneca",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Caneca tradicional. Bloco de anotações.",
    "longDesc": "Kit Mimoso - Caneca. Caneca tradicional; Bloco de anotações; Caixa elegante.",
    "feats": [
      "Caneca tradicional",
      "Bloco de anotações",
      "Caixa elegante"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 62,00",
    "from": false,
    "images": [
      "assets/catalogo/p25_01.webp",
      "assets/catalogo/p25_02.webp"
    ]
  },
  {
    "id": "kit-amanteigado-caneca",
    "name": "Kit Amanteigado - Caneca",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Caneca tradicional. Pote de biscoito amanteigado.",
    "longDesc": "Kit Amanteigado - Caneca. Caneca tradicional; Pote de biscoito amanteigado; Caixa rústica G.",
    "feats": [
      "Caneca tradicional",
      "Pote de biscoito amanteigado",
      "Caixa rústica G"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 75,00",
    "from": false,
    "images": [
      "assets/catalogo/p25_03.webp",
      "assets/catalogo/p25_04.webp"
    ]
  },
  {
    "id": "kit-retrato-caneca",
    "name": "Kit Retrato - Caneca",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "Caneca tradicional. Porta-retrato.",
    "longDesc": "Kit Retrato - Caneca. Caneca tradicional; Porta-retrato; Caixa rústica G.",
    "feats": [
      "Caneca tradicional",
      "Porta-retrato",
      "Caixa rústica G"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 63,90",
    "from": false,
    "images": [
      "assets/catalogo/p25_01.webp",
      "assets/catalogo/p25_02.webp"
    ]
  },
  {
    "id": "kit-casal",
    "name": "Kit Casal",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "2 canecas tradicionais. Caixa rústica G completa.",
    "longDesc": "Kit Casal. 2 canecas tradicionais; Caixa rústica G completa.",
    "feats": [
      "2 canecas tradicionais",
      "Caixa rústica G completa"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 69,00",
    "from": false,
    "images": [
      "assets/catalogo/p28_01.webp"
    ]
  },
  {
    "id": "kit-casal-convite",
    "name": "Kit Casal Convite",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "2 canecas tradicionais. Cartão interno.",
    "longDesc": "Kit Casal Convite. 2 canecas tradicionais; Cartão interno; Caixa rústica G completa.",
    "feats": [
      "2 canecas tradicionais",
      "Cartão interno",
      "Caixa rústica G completa"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 77,00",
    "from": false,
    "images": [
      "assets/catalogo/p28_02.webp",
      "assets/catalogo/p27_02.webp"
    ]
  },
  {
    "id": "casal-amanteigado",
    "name": "Casal Amanteigado",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "2 canecas tradicionais. Caixa rústica G completa.",
    "longDesc": "Casal Amanteigado. 2 canecas tradicionais; Caixa rústica G completa; Pacote de amanteigado; Cartão simples.",
    "feats": [
      "2 canecas tradicionais",
      "Caixa rústica G completa",
      "Pacote de amanteigado",
      "Cartão simples"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 94,80",
    "from": false,
    "images": [
      "assets/catalogo/p28_04.webp",
      "assets/catalogo/p28_05.webp"
    ]
  },
  {
    "id": "kit-casal-singular",
    "name": "Kit Casal Singular",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "2 xícaras brancas 180 ml. Caixa rústica G completa.",
    "longDesc": "Kit Casal Singular. 2 xícaras brancas 180 ml; Caixa rústica G completa; Cartão convite; Sem pires.",
    "feats": [
      "2 xícaras brancas 180 ml",
      "Caixa rústica G completa",
      "Cartão convite",
      "Sem pires"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 87,80",
    "from": false,
    "images": [
      "assets/catalogo/p29_01.webp"
    ]
  },
  {
    "id": "casal-afeto-convite",
    "name": "Casal Afeto Convite",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "2 xícaras 75 ml. 2 pires de cerâmica.",
    "longDesc": "Casal Afeto Convite. 2 xícaras 75 ml; 2 pires de cerâmica; Cartão interno; Caixa MDF M.",
    "feats": [
      "2 xícaras 75 ml",
      "2 pires de cerâmica",
      "Cartão interno",
      "Caixa MDF M"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 86,00",
    "from": false,
    "images": [
      "assets/catalogo/p29_02.webp"
    ]
  },
  {
    "id": "kit-casal-encanto-elegante",
    "name": "Kit Casal Encanto Elegante",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "2 xícaras brancas. 2 pires de madeira.",
    "longDesc": "Kit Casal Encanto Elegante. 2 xícaras brancas; 2 pires de madeira; Caixa elegante G.",
    "feats": [
      "2 xícaras brancas",
      "2 pires de madeira",
      "Caixa elegante G"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 102,00",
    "from": false,
    "images": [
      "assets/catalogo/p29_03.webp",
      "assets/catalogo/p29_04.webp"
    ]
  },
  {
    "id": "kit-casal-harmonico",
    "name": "Kit Casal Harmônico",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "2 xícaras brancas. 2 pires de cerâmica.",
    "longDesc": "Kit Casal Harmônico. 2 xícaras brancas; 2 pires de cerâmica; Caixa rústica G.",
    "feats": [
      "2 xícaras brancas",
      "2 pires de cerâmica",
      "Caixa rústica G"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 92,00",
    "from": false,
    "images": [
      "assets/catalogo/p28_02.webp"
    ]
  },
  {
    "id": "kit-casal-convite-harmonico",
    "name": "Kit Casal Convite Harmônico",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "2 xícaras. 2 pires de cerâmica.",
    "longDesc": "Kit Casal Convite Harmônico. 2 xícaras; 2 pires de cerâmica; Cartão interno; Caixa rústica completa.",
    "feats": [
      "2 xícaras",
      "2 pires de cerâmica",
      "Cartão interno",
      "Caixa rústica completa"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 99,90",
    "from": false,
    "images": [
      "assets/catalogo/p30_02.webp",
      "assets/catalogo/p30_03.webp"
    ]
  },
  {
    "id": "kit-fotos-rustico",
    "name": "Kit Fotos Rústico",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "2 xícaras brancas. 2 pires de cerâmica.",
    "longDesc": "Kit Fotos Rústico. 2 xícaras brancas; 2 pires de cerâmica; 6 polaroids; Caixa rústica G.",
    "feats": [
      "2 xícaras brancas",
      "2 pires de cerâmica",
      "6 polaroids",
      "Caixa rústica G"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 102,80",
    "from": false,
    "images": [
      "assets/catalogo/p30_04.webp",
      "assets/catalogo/p30_05.webp"
    ]
  },
  {
    "id": "kit-casal-encanto",
    "name": "Kit Casal Encanto",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "2 xícaras brancas. 2 pires de madeira.",
    "longDesc": "Kit Casal Encanto. 2 xícaras brancas; 2 pires de madeira; Caixa rústica G.",
    "feats": [
      "2 xícaras brancas",
      "2 pires de madeira",
      "Caixa rústica G"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 99,90",
    "from": false,
    "images": [
      "assets/catalogo/p31_01.webp"
    ]
  },
  {
    "id": "kit-casal-convite-encanto",
    "name": "Kit Casal Convite Encanto",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "2 xícaras brancas. 2 pires de madeira.",
    "longDesc": "Kit Casal Convite Encanto. 2 xícaras brancas; 2 pires de madeira; Cartão interno; Caixa rústica completa.",
    "feats": [
      "2 xícaras brancas",
      "2 pires de madeira",
      "Cartão interno",
      "Caixa rústica completa"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 107,90",
    "from": false,
    "images": [
      "assets/catalogo/p31_02.webp"
    ]
  },
  {
    "id": "kit-coffee-rustico",
    "name": "Kit Coffee Rústico",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "2 xícaras brancas. 2 pires de madeira.",
    "longDesc": "Kit Coffee Rústico. 2 xícaras brancas; 2 pires de madeira; 2 sachês de café; Caixa rústica G.",
    "feats": [
      "2 xícaras brancas",
      "2 pires de madeira",
      "2 sachês de café",
      "Caixa rústica G"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 109,70",
    "from": false,
    "images": [
      "assets/catalogo/p31_03.webp",
      "assets/catalogo/p31_04.webp"
    ]
  },
  
  {
    "id": "kit-casal-foto-convite",
    "name": "Kit Casal Foto Convite",
    "cat": "kit",
    "sub": null,
    "badge": false,
    "desc": "2 xícaras brancas 180 ml. 2 pires de cerâmica.",
    "longDesc": "Kit Casal Foto Convite. 2 xícaras brancas 180 ml; 2 pires de cerâmica; Porta-retrato 10x15 cm com foto; Caixa rústica G; Cartão convite.",
    "feats": [
      "2 xícaras brancas 180 ml",
      "2 pires de cerâmica",
      "Porta-retrato 10x15 cm com foto",
      "Caixa rústica G",
      "Cartão convite"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 119,90",
    "from": false,
    "images": [
      "assets/catalogo/p32_03.webp"
    ]
  },
  {
    "id": "bolsinha-necessaire-personalizada",
    "name": "Bolsinha (Necessaire) Personalizada",
    "cat": "acessorios",
    "sub": null,
    "badge": false,
    "desc": "Necessaire personalizada.",
    "longDesc": "Bolsinha (Necessaire) Personalizada. Necessaire personalizada.",
    "feats": [
      "Necessaire personalizada"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 23,00",
    "from": false,
    "images": [
      "assets/bolsinha_necessaire_personalizada_01.jpg",
      "assets/bolsinha_necessaire_personalizada_02.jpg",
      "assets/bolsinha_necessaire_personalizada_03.jpg"
    ]
  },
  {
    "id": "porta-retrato-de-tricotin",
    "name": "Porta-Retrato de Tricotin",
    "cat": "acessorios",
    "sub": null,
    "badge": false,
    "desc": "Porta-retrato de tricotin. Foto inclusa.",
    "longDesc": "Porta-Retrato de Tricotin. Porta-retrato de tricotin; Foto inclusa.",
    "feats": [
      "Porta-retrato de tricotin",
      "Foto inclusa"
    ],
    "options": [
      "Personalização conforme catálogo"
    ],
    "price": "R$ 25,00",
    "from": false,
    "images": [
      "assets/porta_retrato_tricotin_01.jpg",
      "assets/porta_retrato_tricotin_02.jpg",
      "assets/porta_retrato_tricotin_03.jpg"
    ]
  }
];
