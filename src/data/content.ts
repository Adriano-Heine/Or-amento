export interface PackageItem {
  id: string;
  name: string;
  isPopular?: boolean;
  price: string;
  features: string[];
  buttonText: string;
  whatsappMessage: string;
}

export interface SolutionItem {
  id: string;
  title: string;
  description: string;
  buttonText: string;
  whatsappMessage: string;
}

export interface BrandContactInfo {
  brandName: string;
  whatsappNumber: string; // digits with DDI/DDD: 5571991261474
  whatsappDisplay: string; // (71) 99126-1474
  instagramHandle: string; // @solucoes_premium
  instagramUrl: string;
}

export const defaultBrandInfo: BrandContactInfo = {
  brandName: "Soluções Premium",
  whatsappNumber: "5571991261474",
  whatsappDisplay: "(71) 99126-1474",
  instagramHandle: "@solucoes_premium",
  instagramUrl: "https://instagram.com/solucoes_premium",
};

export const visualIdentityPackages: PackageItem[] = [
  {
    id: "essencial",
    name: "ESSENCIAL",
    isPopular: false,
    price: "199,90",
    features: [
      "Logotipo vetorizado",
      "Logotipo 3D",
      "Marca d'água preta",
      "Marca d'água branca",
    ],
    buttonText: "Escolher Essencial",
    whatsappMessage: "Olá! Tenho interesse no pacote ESSENCIAL de Identidade Visual (R$ 199,90).",
  },
  {
    id: "profissional",
    name: "PROFISSIONAL",
    isPopular: true,
    price: "399,90",
    features: [
      "Tudo do Essencial",
      "Ícone da marca",
      "Cartão de visita",
      "Papel timbrado",
      "Arquivo editável da logo no Canva",
    ],
    buttonText: "Escolher Profissional",
    whatsappMessage: "Olá! Tenho interesse no pacote PROFISSIONAL de Identidade Visual (R$ 399,90).",
  },
  {
    id: "autoridade",
    name: "AUTORIDADE",
    isPopular: false,
    price: "599,90",
    features: [
      "Tudo do Profissional",
      "Assinatura de e-mail",
      "Logo assinatura",
      "Logo animada",
    ],
    buttonText: "Escolher Autoridade",
    whatsappMessage: "Olá! Tenho interesse no pacote AUTORIDADE de Identidade Visual (R$ 599,90).",
  },
];

export const digitalSolutions: SolutionItem[] = [
  {
    id: "cartao-digital",
    title: "CARTÃO DIGITAL INTERATIVO",
    description:
      "Apresentação digital moderna com informações, contatos, redes sociais e botões interativos.",
    buttonText: "Solicitar orçamento",
    whatsappMessage: "Olá! Gostaria de solicitar um orçamento para o Cartão Digital Interativo.",
  },
  {
    id: "link-na-bio",
    title: "LINK NA BIO",
    description:
      "Página personalizada para reunir links, redes sociais, contatos, produtos e canais de atendimento.",
    buttonText: "Solicitar orçamento",
    whatsappMessage: "Olá! Gostaria de solicitar um orçamento para a página de Link na Bio personalizada.",
  },
  {
    id: "portfolio-vivo",
    title: "PORTFÓLIO VIVO",
    description:
      "Portfólio digital moderno para apresentar trabalhos, projetos e serviços de forma profissional.",
    buttonText: "Solicitar orçamento",
    whatsappMessage: "Olá! Gostaria de solicitar um orçamento para o Portfólio Vivo.",
  },
];
