const autoAnelPreto = { url: "/images/products/auto-anel-preto.webp" };
const autoAnelAzul = { url: "/images/products/auto-anel-azul.webp" };
const autoAnelBege = { url: "/images/products/auto-anel-bege.webp" };
const autoAnelCinza = { url: "/images/products/auto-anel-cinza.webp" };
const autoGrande = { url: "/images/products/auto-grande.webp" };
const autoMini = { url: "/images/products/auto-mini.webp" };
const autoClassico = { url: "/images/products/auto-classico.webp" };
const imgClassicoVerde = { url: "/images/products/classico-verde.webp" };
const imgCompactoPreto = { url: "/images/products/compacto-preto.webp" };
const imgCompactoCinza = { url: "/images/products/compacto-cinza.webp" };
const imgBubbleClaro = { url: "/images/products/bubble-transparente-claro.webp" };
const imgNuvensAzul = { url: "/images/products/infantil-nuvens-azul.webp" };
const imgNuvensLilas = { url: "/images/products/infantil-nuvens-lilas.webp" };
const imgInvertidoMarinho = { url: "/images/products/invertido-marinho.webp" };
const imgPremiumPreto = { url: "/images/products/premium-preto.webp" };
const imgUvRosa = { url: "/images/products/uv-rosa.webp" };
const princesaRosa = { url: "/images/products/cortina-princesa-rosa.webp" };
const ruaRosa = { url: "/images/products/rua-cortina-rosa.webp" };
const lotusVerde = { url: "/images/products/cortina-lotus-verde.webp" };
const azulCoroa = { url: "/images/products/cortina-azul-coroa.webp" };
const floralAmarelo = { url: "/images/products/cortina-floral-amarelo.webp" };
const pretoUrbano = { url: "/images/products/cortina-preto-urbano.webp" };
const frozen = { url: "/images/products/cortina-frozen.webp" };
const frozenTopo = { url: "/images/products/cortina-frozen-topo.webp" };
const frozenLateral = { url: "/images/products/cortina-frozen-lateral.webp" };
const infantilCortina = { url: "/images/products/infantil-cortina-rosa.webp" };
const classicoPreto = { url: "/images/products/classico-preto.webp" };
const compactoMarinho = { url: "/images/products/compacto-marinho.webp" };
const bubble = { url: "/images/products/bubble-transparente.webp" };
const infantilNuvens = { url: "/images/products/infantil-nuvens.webp" };
const invertido = { url: "/images/products/invertido-cinza.webp" };
const floralRosa = { url: "/images/products/floral-rosa.webp" };
const premiumVinho = { url: "/images/products/premium-vinho.webp" };
const aranha = { url: "/images/products/infantil-cortina-aranha.png" };
const uvLilas = { url: "/images/products/uv-lilas.webp" };
const collageCortinas = { url: "/images/products/collage-cortinas.png" };

export const IMAGES = {
  hero: ruaRosa.url,
  heroAlt: collageCortinas.url,
  kids: aranha.url,
};

export type Audience = "feminino" | "masculino" | "infantil" | "unissex";
export type Feature =
  | "com-cortina"
  | "tradicional"
  | "compacto"
  | "automatico"
  | "transparente"
  | "invertido"
  | "anti-vento"
  | "protecao-uv"
  | "premium";

export type Measurements = {
  alturaTotal?: string;
  alturaCobertura?: string;
  alturaCortina?: string;
  diametro?: string;
  larguraBase?: string;
  circunferencia?: string;
  peso?: string;
  alturaUsuario?: string;
  fechado?: string;
};

export const MEASUREMENT_LABELS: Record<keyof Measurements, string> = {
  alturaTotal: "Altura total",
  alturaCobertura: "Altura da cobertura",
  alturaCortina: "Altura da cortina",
  diametro: "Diâmetro",
  larguraBase: "Largura da base",
  circunferencia: "Circunferência",
  peso: "Peso",
  alturaUsuario: "Altura recomendada do usuário",
  fechado: "Fechado",
};

export type ColorVariant = {
  name: string;
  swatch: string; // product color shown on the swatch (catalog data)
  image?: string;
  stock: number;
  sku?: string;
};

export type SizeOption = {
  label: string;
  description?: string;
  measurements?: Measurements; // leave empty when the supplier has not confirmed
  priceDelta?: number;
  stock?: number;
};

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  categories: string[];
  audience: Audience[];
  features: Feature[];
  price: number;
  compareAtPrice?: number;
  checkoutUrl?: string;
  images: string[];
  colors: ColorVariant[];
  sizes: SizeOption[];
  popularity: number;
  isNew?: boolean;
};

export type Category = {
  slug: string;
  name: string;
  short: string;
  image?: string;
};

export const CATEGORIES: Category[] = [
  { slug: "com-cortina", name: "Guarda-chuvas com cortina", short: "Com cortina", image: princesaRosa.url },
  { slug: "tradicionais", name: "Guarda-chuvas tradicionais", short: "Tradicionais", image: classicoPreto.url },
  { slug: "transparentes", name: "Guarda-chuvas transparentes", short: "Transparentes", image: bubble.url },
  { slug: "infantis", name: "Guarda-chuvas infantis", short: "Infantis", image: infantilNuvens.url },
  { slug: "femininos", name: "Guarda-chuvas femininos", short: "Femininos", image: floralRosa.url },
  { slug: "masculinos", name: "Guarda-chuvas masculinos", short: "Masculinos", image: pretoUrbano.url },
  { slug: "automaticos", name: "Guarda-chuvas automáticos", short: "Automáticos", image: compactoMarinho.url },
  { slug: "compactos", name: "Guarda-chuvas compactos", short: "Compactos", image: uvLilas.url },
  { slug: "invertidos", name: "Guarda-chuvas invertidos", short: "Invertidos", image: invertido.url },
  { slug: "resistentes-ao-vento", name: "Resistentes ao vento", short: "Anti-vento", image: premiumVinho.url },
  { slug: "protecao-uv", name: "Com proteção UV", short: "Proteção UV", image: uvLilas.url },
  { slug: "premium", name: "Premium e exclusivos", short: "Premium", image: azulCoroa.url },
  { slug: "acessorios", name: "Acessórios", short: "Acessórios" },
];

const CORTINA_DESC =
  "Cobertura superior com cortina transparente que envolve o corpo e protege contra chuva e vento. Zíper frontal de ponta a ponta para entrar e sair com facilidade, base com aro de acabamento e cabo curvo. Fecha como um guarda-chuva comum para levar com você.";

// Diameter of 36 in (≈ 91 cm) is printed on the supplier's photos for these four models.
const CORTINA_SUPPLIER_SIZE: SizeOption = {
  label: "Único",
  description: "Modelo adulto",
  measurements: { diametro: "91 cm (36 pol.)" },
};

export const PRODUCTS: Product[] = [
  {
    slug: "guarda-chuva-cortina-princesa-rosa",
    checkoutUrl: "https://checkout.wiven.com.br/checkout/cmwwyjqb13mqg01olzrohwkj5?offer=QZ9I9B1",
    name: "Cortina Princesa Rosa",
    tagline: "Tiara dourada, rosas e cortina transparente",
    description: CORTINA_DESC,
    highlights: ["Cobertura com tiara e pedra rosa", "Arabescos dourados com rosas na cortina", "Zíper frontal inteiro", "Proteção 360°"],
    categories: ["com-cortina", "femininos", "premium"],
    audience: ["feminino"],
    features: ["com-cortina", "premium"],
    price: 319.9,
    images: [princesaRosa.url, ruaRosa.url],
    colors: [{ name: "Rosa", swatch: "#e65a8d", image: princesaRosa.url, stock: 12, sku: "MGC-CRT-PRN-RS" }],
    sizes: [CORTINA_SUPPLIER_SIZE],
    popularity: 100,
    isNew: true,
  },
  {
    slug: "guarda-chuva-cortina-lotus-verde",
    name: "Cortina Lótus Verde",
    tagline: "Flores de lótus com ornamentos dourados",
    description: CORTINA_DESC,
    highlights: ["Cobertura verde com lótus", "Ramos dourados na cortina", "Zíper verde de ponta a ponta", "Cabo curvo dourado"],
    categories: ["com-cortina", "femininos"],
    audience: ["feminino"],
    features: ["com-cortina"],
    price: 319.9,
    images: [lotusVerde.url],
    colors: [{ name: "Verde", swatch: "#7fae4a", image: lotusVerde.url, stock: 8, sku: "MGC-CRT-LOT-VD" }],
    sizes: [CORTINA_SUPPLIER_SIZE],
    popularity: 80,
    isNew: true,
  },
  {
    slug: "guarda-chuva-cortina-coroa-azul",
    name: "Cortina Coroa Azul",
    tagline: "Coroa com pérolas e flores azuis",
    description: CORTINA_DESC,
    highlights: ["Coroa com pérolas na cobertura", "Flores azuis e brancas na cortina", "Detalhes dourados", "Proteção 360°"],
    categories: ["com-cortina", "femininos", "premium"],
    audience: ["feminino"],
    features: ["com-cortina", "premium"],
    price: 319.9,
    images: [azulCoroa.url],
    colors: [{ name: "Azul", swatch: "#86a6dc", image: azulCoroa.url, stock: 6, sku: "MGC-CRT-COR-AZ" }],
    sizes: [CORTINA_SUPPLIER_SIZE],
    popularity: 85,
  },
  {
    slug: "guarda-chuva-cortina-floral-amarelo",
    name: "Cortina Floral Amarelo",
    tagline: "Peônias vermelhas e rendado dourado",
    description: CORTINA_DESC,
    highlights: ["Peônia vermelha na cobertura", "Rendado floral na cortina", "Zíper inteiro", "Cabo curvo"],
    categories: ["com-cortina", "femininos"],
    audience: ["feminino"],
    features: ["com-cortina"],
    price: 319.9,
    images: [floralAmarelo.url],
    colors: [{ name: "Amarelo", swatch: "#f2c230", image: floralAmarelo.url, stock: 5, sku: "MGC-CRT-FLR-AM" }],
    sizes: [CORTINA_SUPPLIER_SIZE],
    popularity: 60,
  },
  {
    slug: "guarda-chuva-cortina-urbano-preto",
    name: "Cortina Urbano Preto",
    tagline: "Proteção completa em versão discreta",
    description:
      "Cobertura preta com cortina transparente lisa, sem estampas, para quem quer ficar seco da cabeça aos pés sem chamar atenção. Ideal para trajetos a pé, pontos de ônibus e eventos ao ar livre.",
    highlights: ["Cortina transparente lisa", "Cobertura preta", "Visual discreto", "Proteção 360°"],
    categories: ["com-cortina", "masculinos"],
    audience: ["masculino", "unissex"],
    features: ["com-cortina"],
    price: 319.9,
    images: [pretoUrbano.url],
    colors: [{ name: "Preto", swatch: "#1f1f22", image: pretoUrbano.url, stock: 10, sku: "MGC-CRT-URB-PT" }],
    sizes: [{ label: "Único", description: "Modelo adulto" }],
    popularity: 90,
  },
  {
    slug: "guarda-chuva-cortina-frozen",
    name: "Cortina Frozen",
    tagline: "Castelo de gelo, flocos e cortina transparente",
    description: CORTINA_DESC,
    highlights: [
      "Cúpula com estampa de castelo de gelo",
      "Flocos de neve por toda a cortina",
      "Zíper frontal de ponta a ponta",
      "Base reforçada com aro de acabamento",
    ],
    categories: ["com-cortina", "femininos"],
    audience: ["feminino"],
    features: ["com-cortina"],
    price: 319.9,
    images: [frozen.url, frozenTopo.url, frozenLateral.url],
    colors: [{ name: "Azul", swatch: "#4f8fd6", image: frozen.url, stock: 9, sku: "MGC-CRT-FRZ-AZ" }],
    sizes: [CORTINA_SUPPLIER_SIZE],
    popularity: 95,
    isNew: true,
  },
  {
    slug: "capa-guarda-chuva-infantil-aranha",
    name: "Infantil com Cortina Aranha",
    tagline: "Herói da chuva com teias e cortina transparente",
    description:
      "Proteção de corpo inteiro para os pequenos: chapéu transparente com estampa de herói aranha, cortina com teias e aro vermelho na barra. As mãos ficam livres para brincar.",
    highlights: ["Mãos livres", "Estampa de herói aranha", "Barra com aro vermelho", "Leve para crianças"],
    categories: ["infantis", "com-cortina"],
    audience: ["infantil"],
    features: ["com-cortina", "transparente"],
    price: 249.9,
    images: [aranha.url],
    colors: [{ name: "Vermelho", swatch: "#d62d2d", image: aranha.url, stock: 10, sku: "MGC-INF-CRT-AR" }],
    sizes: [{ label: "Infantil", description: "Para crianças" }],
    popularity: 98,
    isNew: true,
  },
  {
    slug: "capa-guarda-chuva-infantil-laco-rosa",
    name: "Infantil com Cortina Laço Rosa",
    tagline: "Chapéu transparente com laço e cortina divertida",
    description:
      "Proteção de corpo inteiro pensada para os pequenos: chapéu transparente com laço, cortina estampada e aro rosa na barra. As mãos ficam livres para brincar.",
    highlights: ["Mãos livres", "Estampa divertida", "Barra com aro rosa", "Leve para crianças"],
    categories: ["infantis", "com-cortina"],
    audience: ["infantil"],
    features: ["com-cortina", "transparente"],
    price: 249.9,
    images: [infantilCortina.url],
    colors: [{ name: "Rosa", swatch: "#ef5f9b", image: infantilCortina.url, stock: 9, sku: "MGC-INF-CRT-RS" }],
    sizes: [{ label: "Infantil", description: "Para crianças" }],
    popularity: 75,
    isNew: true,
  },
  {
    slug: "guarda-chuva-classico-cabo-madeira",
    name: "Clássico Cabo de Madeira",
    tagline: "Cabo longo em J e acabamento atemporal",
    description:
      "O guarda-chuva de sempre, bem feito: haste longa, cabo curvo de madeira e cobertura ampla. Funciona como bengala de apoio quando fechado.",
    highlights: ["Cabo em J de madeira", "Cobertura ampla", "Ponteiras metálicas", "Uso diário"],
    categories: ["tradicionais", "masculinos"],
    audience: ["masculino", "unissex"],
    features: ["tradicional"],
    price: 119.9,
    images: [classicoPreto.url],
    colors: [
      { name: "Preto", swatch: "#1f1f22", image: classicoPreto.url, stock: 15, sku: "MGC-TRD-CLS-PT" },
      { name: "Verde-escuro", swatch: "#29433a", image: imgClassicoVerde.url, stock: 4, sku: "MGC-TRD-CLS-VE" },
    ],
    sizes: [{ label: "Único" }],
    popularity: 70,
  },
  {
    slug: "guarda-chuva-compacto-automatico",
    name: "Compacto Automático",
    tagline: "Abre e fecha no botão, cabe na mochila",
    description:
      "Abertura e fechamento automáticos com um toque. Dobrável em três partes, vem com capa e alça de pulso.",
    highlights: ["Abre e fecha no botão", "Dobrável", "Capa protetora", "Alça de pulso"],
    categories: ["compactos", "automaticos", "masculinos", "tradicionais"],
    audience: ["unissex", "masculino"],
    features: ["compacto", "automatico", "tradicional"],
    price: 119.9,
    images: [compactoMarinho.url],
    colors: [
      { name: "Azul-marinho", swatch: "#1f2f57", image: compactoMarinho.url, stock: 20, sku: "MGC-CMP-AUT-AM" },
      { name: "Preto", swatch: "#1f1f22", image: imgCompactoPreto.url, stock: 14, sku: "MGC-CMP-AUT-PT" },
      { name: "Cinza", swatch: "#7b7f86", image: imgCompactoCinza.url, stock: 0, sku: "MGC-CMP-AUT-CZ" },
    ],
    sizes: [{ label: "Único" }],
    popularity: 95,
  },
  {
    slug: "guarda-chuva-bubble-transparente",
    name: "Bubble Transparente",
    tagline: "Cúpula funda transparente com acabamento rosa",
    description:
      "Formato bolha que desce mais nas laterais e protege ombros e cabelo. Transparente para enxergar o caminho, com debrum e cabo rosa.",
    highlights: ["Formato cúpula", "Visão total", "Debrum rosa", "Cabo curvo"],
    categories: ["transparentes", "femininos", "tradicionais"],
    audience: ["feminino"],
    features: ["transparente", "tradicional"],
    price: 119.9,
    images: [bubble.url],
    colors: [
      { name: "Rosa", swatch: "#f2a7bd", image: bubble.url, stock: 18, sku: "MGC-TRS-BBL-RS" },
      { name: "Transparente", swatch: "#e9eef2", image: imgBubbleClaro.url, stock: 7, sku: "MGC-TRS-BBL-TR" },
    ],
    sizes: [{ label: "Único" }],
    popularity: 65,
  },
  {
    slug: "guarda-chuva-infantil-nuvens",
    name: "Infantil Nuvens e Estrelas",
    tagline: "Amarelo alegre para dias cinzentos",
    description:
      "Leve e colorido, com ponteiras arredondadas e cabo curvo do tamanho da mão das crianças.",
    highlights: ["Ponteiras arredondadas", "Estampa de nuvens", "Leve", "Cabo infantil"],
    categories: ["infantis", "tradicionais"],
    audience: ["infantil"],
    features: ["tradicional"],
    price: 89.9,
    images: [infantilNuvens.url],
    colors: [
      { name: "Amarelo", swatch: "#f6cf2a", image: infantilNuvens.url, stock: 16, sku: "MGC-INF-NUV-AM" },
      { name: "Azul", swatch: "#7fb3e6", image: imgNuvensAzul.url, stock: 6, sku: "MGC-INF-NUV-AZ" },
      { name: "Lilás", swatch: "#bfa3e0", image: imgNuvensLilas.url, stock: 3, sku: "MGC-INF-NUV-LL" },
    ],
    sizes: [{ label: "Infantil" }],
    popularity: 55,
  },
  {
    slug: "guarda-chuva-invertido-grafite",
    name: "Invertido Grafite",
    tagline: "Fecha ao contrário e não pinga no carro",
    description:
      "Fecha de dentro para fora, guardando a parte molhada para dentro. Cabo em C para deixar as mãos livres e camada dupla que resiste melhor ao vento.",
    highlights: ["Fechamento invertido", "Camada dupla", "Cabo em C", "Fica em pé sozinho"],
    categories: ["invertidos", "resistentes-ao-vento", "masculinos", "tradicionais"],
    audience: ["unissex", "masculino"],
    features: ["invertido", "anti-vento", "tradicional"],
    price: 119.9,
    images: [invertido.url],
    colors: [
      { name: "Grafite", swatch: "#4a4c52", image: invertido.url, stock: 11, sku: "MGC-INV-GRF" },
      { name: "Azul-marinho", swatch: "#1f2f57", image: imgInvertidoMarinho.url, stock: 5, sku: "MGC-INV-AM" },
    ],
    sizes: [{ label: "Único" }],
    popularity: 72,
  },
  {
    slug: "guarda-chuva-compacto-floral-rosa",
    name: "Compacto Floral Rosé",
    tagline: "Estampa romântica para levar na bolsa",
    description:
      "Rosas em tons de blush e cabo dourado. Dobrável para caber na bolsa do dia a dia.",
    highlights: ["Estampa floral", "Cabo dourado", "Dobrável", "Alça de pulso"],
    categories: ["femininos", "compactos"],
    audience: ["feminino"],
    features: ["compacto"],
    price: 119.9,
    images: [floralRosa.url],
    colors: [{ name: "Floral", swatch: "#e8b4c0", image: floralRosa.url, stock: 13, sku: "MGC-CMP-FLR" }],
    sizes: [{ label: "Único" }],
    popularity: 78,
    isNew: true,
  },
  {
    slug: "guarda-chuva-premium-vinho",
    name: "Premium Vinho",
    tagline: "Hastes reforçadas e cabo de madeira nobre",
    description:
      "Cobertura ampla cor vinho, hastes em fibra flexível que voltam ao lugar com rajadas de vento e cabo de madeira envernizada.",
    highlights: ["Hastes flexíveis", "Cabo de madeira", "Cobertura ampla", "Acabamento premium"],
    categories: ["premium", "resistentes-ao-vento", "tradicionais"],
    audience: ["unissex"],
    features: ["premium", "anti-vento", "tradicional"],
    price: 119.9,
    images: [premiumVinho.url],
    colors: [
      { name: "Vinho", swatch: "#6b1f2c", image: premiumVinho.url, stock: 4, sku: "MGC-PRM-VN" },
      { name: "Preto", swatch: "#1f1f22", image: imgPremiumPreto.url, stock: 3, sku: "MGC-PRM-PT" },
    ],
    sizes: [{ label: "G", description: "Cobertura ampla" }],
    popularity: 50,
  },
  {
    slug: "guarda-chuva-uv-lilas",
    name: "Automático Proteção UV Lilás",
    tagline: "Para chuva e para o sol forte",
    description:
      "Revestimento interno prateado que bloqueia o sol, abertura automática e tamanho compacto. Um só guarda-chuva para o ano inteiro.",
    highlights: ["Revestimento prateado", "Abertura automática", "Compacto", "Chuva e sol"],
    categories: ["protecao-uv", "compactos", "automaticos", "femininos"],
    audience: ["feminino", "unissex"],
    features: ["protecao-uv", "compacto", "automatico"],
    price: 119.9,
    images: [uvLilas.url],
    colors: [
      { name: "Lilás", swatch: "#c7b2e8", image: uvLilas.url, stock: 10, sku: "MGC-UV-LL" },
      { name: "Rosa", swatch: "#f1a9c3", image: imgUvRosa.url, stock: 8, sku: "MGC-UV-RS" },
    ],
    sizes: [{ label: "Único" }],
    popularity: 68,
  },
  {
    slug: "guarda-chuva-automatico-cabo-anel",
    name: "Automático Cabo Anel 12 Varetas",
    tagline: "Abre e fecha num clique, à prova de vento",
    description:
      "Guarda-chuva automático portátil com 12 varetas reforçadas, tecido 210T com revestimento vinil que repele a água e bloqueia o sol, e cabo ergonômico em anel para pendurar.",
    highlights: ["12 varetas reforçadas", "Abre e fecha no botão", "Tecido 210T com proteção UV", "Cabo anel ergonômico"],
    categories: ["automaticos", "compactos", "resistentes-ao-vento", "protecao-uv"],
    audience: ["unissex"],
    features: ["automatico", "compacto", "anti-vento", "protecao-uv"],
    price: 119.9,
    images: [autoAnelPreto.url, autoAnelAzul.url, autoAnelBege.url, autoAnelCinza.url],
    colors: [
      { name: "Preto", swatch: "#1f1f22", image: autoAnelPreto.url, stock: 25, sku: "MGC-AUT-ANL-PT" },
      { name: "Azul", swatch: "#4b6a96", image: autoAnelAzul.url, stock: 15, sku: "MGC-AUT-ANL-AZ" },
      { name: "Bege", swatch: "#d8cbb8", image: autoAnelBege.url, stock: 12, sku: "MGC-AUT-ANL-BG" },
      { name: "Cinza", swatch: "#6f7277", image: autoAnelCinza.url, stock: 12, sku: "MGC-AUT-ANL-CZ" },
    ],
    sizes: [{ label: "Único" }],
    popularity: 97,
    isNew: true,
  },
  {
    slug: "guarda-chuva-automatico-grande-fibra",
    name: "Automático Grande Fibra de Vidro",
    tagline: "Cobertura grande para duas pessoas",
    description:
      "Modelo longo com abertura automática, 12 varetas em fibra de vidro flexível que não entortam com o vento e cabo emborrachado antiderrapante.",
    highlights: ["12 varetas em fibra de vidro", "Abertura automática", "Cobertura extra grande", "Cabo emborrachado"],
    categories: ["automaticos", "resistentes-ao-vento", "masculinos", "tradicionais"],
    audience: ["unissex", "masculino"],
    features: ["automatico", "anti-vento", "tradicional"],
    price: 119.9,
    images: [autoGrande.url],
    colors: [{ name: "Azul-marinho", swatch: "#1f2f57", image: autoGrande.url, stock: 18, sku: "MGC-AUT-GRD-AM" }],
    sizes: [{ label: "Único" }],
    popularity: 88,
    isNew: true,
  },
  {
    slug: "guarda-chuva-mini-automatico-capsula",
    name: "Mini Automático com Estojo Cápsula",
    tagline: "Ultra leve, cabe no bolso da bolsa",
    description:
      "Mini guarda-chuva dobrável em cinco partes com botão de abrir e fechar, proteção UV e estojo cápsula rígido que mantém a bolsa seca.",
    highlights: ["Estojo cápsula", "Botão abre e fecha", "Ultra leve", "Proteção UV"],
    categories: ["automaticos", "compactos", "femininos", "protecao-uv"],
    audience: ["feminino", "unissex"],
    features: ["automatico", "compacto", "protecao-uv"],
    price: 119.9,
    images: [autoMini.url],
    colors: [{ name: "Rosa", swatch: "#f2c4cc", image: autoMini.url, stock: 14, sku: "MGC-AUT-MIN-RS" }],
    sizes: [{ label: "Único" }],
    popularity: 84,
    isNew: true,
  },
  {
    slug: "guarda-chuva-automatico-classico-madeira",
    name: "Automático Clássico Cabo J Madeira",
    tagline: "Elegância com abertura no botão",
    description:
      "Guarda-chuva longo de estilo clássico com abertura automática, haste e cabo J em madeira e tecido preto de secagem rápida.",
    highlights: ["Cabo J em madeira", "Abertura automática", "Tecido de secagem rápida", "Estilo social"],
    categories: ["automaticos", "premium", "masculinos", "tradicionais"],
    audience: ["unissex", "masculino"],
    features: ["automatico", "premium", "tradicional"],
    price: 119.9,
    compareAtPrice: 149.9,
    images: [autoClassico.url],
    colors: [{ name: "Preto", swatch: "#1f1f22", image: autoClassico.url, stock: 10, sku: "MGC-AUT-CLS-PT" }],
    sizes: [{ label: "Único" }],
    popularity: 76,
    isNew: true,
  },
];

export const FEATURE_LABELS: Record<Feature, string> = {
  "com-cortina": "Com cortina",
  tradicional: "Tradicional",
  compacto: "Compacto",
  automatico: "Automático",
  transparente: "Transparente",
  invertido: "Invertido",
  "anti-vento": "Resistente ao vento",
  "protecao-uv": "Proteção UV",
  premium: "Premium",
};

export const AUDIENCE_LABELS: Record<Audience, string> = {
  feminino: "Feminino",
  masculino: "Masculino",
  infantil: "Infantil",
  unissex: "Adulto / unissex",
};

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function hasMeasurements(size: SizeOption) {
  return !!size.measurements && Object.values(size.measurements).some(Boolean);
}

export function sizePrice(product: Product, size?: SizeOption) {
  return Math.round((product.price + (size?.priceDelta ?? 0)) * 100) / 100;
}

export function allColors() {
  return Array.from(new Set(PRODUCTS.flatMap((p) => p.colors.map((c) => c.name)))).sort();
}

export function allSizes() {
  return Array.from(new Set(PRODUCTS.flatMap((p) => p.sizes.map((s) => s.label))));
}

function normalize(s: string) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export function productSearchText(p: Product) {
  return normalize(
    [
      p.name,
      p.tagline,
      p.description,
      ...p.categories.map((c) => getCategory(c)?.name ?? c),
      ...p.colors.map((c) => c.name),
      ...p.sizes.map((s) => s.label),
      ...p.features.map((f) => FEATURE_LABELS[f]),
      ...p.audience.map((a) => AUDIENCE_LABELS[a]),
    ].join(" "),
  );
}

export type Sort = "relevancia" | "menor-preco" | "maior-preco" | "mais-vendidos" | "novidades";
export type ProductFilters = {
  q?: string | undefined;
  categoria?: string | undefined;
  tipo?: Feature | undefined;
  publico?: Audience | undefined;
  cor?: string | undefined;
  tamanho?: string | undefined;
  preco?: "ate-100" | "100-200" | "acima-200" | undefined;
  ordem?: Sort | undefined;
};

export function filterProducts(list: Product[], f: ProductFilters) {
  let out = list.slice();
  if (f.q) {
    const terms = normalize(f.q).split(/\s+/).filter(Boolean);
    out = out.filter((p) => {
      const text = productSearchText(p);
      return terms.every((t) => text.includes(t));
    });
  }
  if (f.categoria) out = out.filter((p) => p.categories.includes(f.categoria!));
  if (f.tipo) out = out.filter((p) => p.features.includes(f.tipo!));
  if (f.publico) out = out.filter((p) => p.audience.includes(f.publico!));
  if (f.cor) out = out.filter((p) => p.colors.some((c) => c.name === f.cor));
  if (f.tamanho) out = out.filter((p) => p.sizes.some((s) => s.label === f.tamanho));
  if (f.preco === "ate-100") out = out.filter((p) => p.price <= 100);
  if (f.preco === "100-200") out = out.filter((p) => p.price > 100 && p.price <= 200);
  if (f.preco === "acima-200") out = out.filter((p) => p.price > 200);
  switch (f.ordem) {
    case "menor-preco":
      out.sort((a, b) => a.price - b.price);
      break;
    case "maior-preco":
      out.sort((a, b) => b.price - a.price);
      break;
    case "mais-vendidos":
      out.sort((a, b) => b.popularity - a.popularity);
      break;
    case "novidades":
      out.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew) || b.popularity - a.popularity);
      break;
  }
  return out;
}

export function relatedProducts(p: Product, n = 4) {
  return PRODUCTS.filter((o) => o.slug !== p.slug)
    .map((o) => ({ o, score: o.categories.filter((c) => p.categories.includes(c)).length }))
    .sort((a, b) => b.score - a.score || b.o.popularity - a.o.popularity)
    .slice(0, n)
    .map((x) => x.o);
}
