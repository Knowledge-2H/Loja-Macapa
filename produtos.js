const LOJA_CONFIG = {
  nome: "Verde & Casa Macapá",
  whatsapp: "5596999999999",
  endereco: "Av. Lourenço Araújo de Sá, 1852 — Novo Horizonte, Macapá/AP (CEP 68909-829)",
  cnpj: "00.000.000/0001-00",
  freteGratisMinimo: 150.00
};

const PRODUTOS = [
  {
    id: 1,
    nome: "Jiboia Verde (Pote 15)",
    categoria: "Plantas Naturais",
    preco: 35.90,
    icone: "🪴",
    planta: {
      luz: "Meia-sombra",
      rega: "2x por semana",
      altura: "25 cm (pendente)",
      petFriendly: false
    },
    descricao: "Planta pendente super resistente e fácil de cuidar, ideal para ambientes internos bem iluminados."
  },
  {
    id: 2,
    nome: "Pacová (Babosa-de-Pau)",
    categoria: "Plantas Naturais",
    preco: 68.00,
    icone: "🌱",
    planta: {
      luz: "Sombra / Meia-sombra",
      rega: "1x a 2x por semana",
      altura: "45 cm",
      petFriendly: true
    },
    descricao: "Folhas largas, brilhantes e tropicais. Segura para cães e gatos e perfeita para salas."
  },
  {
    id: 3,
    nome: "Vaso Autoirrigável Terracota M",
    categoria: "Vasos & Jardinagem",
    preco: 42.50,
    icone: "🏺",
    descricao: "Mantém a umidade ideal da terra por até 10 dias e evita água parada (proteção contra dengue)."
  },
  {
    id: 4,
    nome: "Cachepô Cerâmica Areia Fosco",
    categoria: "Decoração",
    preco: 54.90,
    icone: "🕯️",
    descricao: "Acabamento minimalista feito à mão. Combina com qualquer estilo de sala ou escritório."
  },
  {
    id: 5,
    nome: "Kit Organizador Hermético (3 Potes)",
    categoria: "Utilidades Domésticas",
    preco: 79.90,
    icone: "🫙",
    descricao: "Vedação em silicone que conserva alimentos frescos por muito mais tempo na despensa."
  },
  {
    id: 6,
    nome: "Kit Boas-Vindas: Zamioculca + Vaso",
    categoria: "Kits & Presentes",
    preco: 95.00,
    icone: "🎁",
    planta: {
      luz: "Sombra",
      rega: "1x por semana",
      altura: "40 cm",
      petFriendly: false
    },
    descricao: "Presente completo pronto para decorar. Acompanha cartão personalizado grátis."
  }
];
