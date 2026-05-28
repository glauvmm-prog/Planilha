import { Product, ActivityLog, Testimonial, PricingPlan, FAQItem } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Smartphone Galaxy S24 Ultra',
    sku: 'CEL-S24U-512',
    stock: 24,
    minLimit: 10,
    price: 5899.00,
    category: 'Eletrônicos',
    unit: 'un',
    lastUpdated: '10 min atrás',
  },
  {
    id: '2',
    name: 'Notebook Dell Inspiron 15',
    sku: 'NOT-DEL-I15',
    stock: 4,
    minLimit: 8, // Stock alert!
    price: 3499.00,
    category: 'Informática',
    unit: 'un',
    lastUpdated: '2 horas atrás',
  },
  {
    id: '3',
    name: 'Teclado Mecânico RGB Pro',
    sku: 'TEC-MEC-RGB',
    stock: 42,
    minLimit: 15,
    price: 289.90,
    category: 'Acessórios',
    unit: 'un',
    lastUpdated: 'Ontem',
  },
  {
    id: '4',
    name: 'Monitor UltraWide 29" IPS',
    sku: 'MON-LG-29W',
    stock: 2,
    minLimit: 5, // Stock alert!
    price: 1199.00,
    category: 'Eletrônicos',
    unit: 'un',
    lastUpdated: '30 min atrás',
  },
  {
    id: '5',
    name: 'Cadeira Ergonômica Office X',
    sku: 'CAD-ERG-OFF',
    stock: 18,
    minLimit: 5,
    price: 849.00,
    category: 'Móveis',
    unit: 'un',
    lastUpdated: '1 dia atrás',
  },
  {
    id: '6',
    name: 'Fone de Ouvido Bluetooth ANC',
    sku: 'FON-BLU-ANC',
    stock: 0,
    minLimit: 12, // Out of stock alert!
    price: 459.00,
    category: 'Acessórios',
    unit: 'un',
    lastUpdated: '4 horas atrás',
  }
];

export const INITIAL_LOGS: ActivityLog[] = [
  {
    id: 'log-1',
    type: 'saida',
    productName: 'Notebook Dell Inspiron 15',
    quantity: 2,
    timestamp: 'Há 15 min',
    user: 'Mariana Silva (Vendas)',
  },
  {
    id: 'log-2',
    type: 'entrada',
    productName: 'Teclado Mecânico RGB Pro',
    quantity: 15,
    timestamp: 'Há 45 min',
    user: 'Carlos Souza (Estoque)',
  },
  {
    id: 'log-3',
    type: 'ajuste',
    productName: 'Monitor UltraWide 29" IPS',
    quantity: -1,
    timestamp: 'Há 2 horas',
    user: 'Ana Costa (Inventário)',
  },
  {
    id: 'log-4',
    type: 'saida',
    productName: 'Smartphone Galaxy S24 Ultra',
    quantity: 1,
    timestamp: 'Há 3 horas',
    user: 'Integração Shopify (Automático)',
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Rodrigo Medeiros',
    role: 'Diretor de Operações',
    company: 'TechStore Brasil',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    content: 'O sistema transformou nossa expedição. Antes perdíamos horas cruzando planilhas e hoje temos controle 100% integrado com canais de vendas. Reduzimos a ruptura de estoque em 85%.',
    rating: 5,
    businessType: 'E-commerce de Eletrônicos'
  },
  {
    id: 't-2',
    name: 'Camila Negrini',
    role: 'Sócia Fundadora',
    company: 'Boutique Flor de Lis',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    content: 'Eu usava cadernos e planilhas confusas. Com a ferramenta recebo alertas automáticos de reposição direto no celular e evito comprar peças que já têm pouca saída. A usabilidade é incrível.',
    rating: 5,
    businessType: 'Varejo de Moda'
  },
  {
    id: 't-3',
    name: 'Ricardo Nogueira',
    role: 'Gerente Geral',
    company: 'Distribuidora Aliança',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    content: 'Temos mais de 2.000 SKUs ativos e múltiplos galpões de estocagem. A facilidade de dar entradas com o leitor de código de barras acelerou nosso recebimento em 120%. Indico de olhos fechados.',
    rating: 5,
    businessType: 'Distribuição e Atacado'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'plan-starter',
    name: 'Essencial',
    priceMonthly: 89.00,
    priceAnnually: 69.00,
    description: 'Perfeito para autônomos, pequenos comércios e e-commerces iniciantes otimizarem sua organização básica.',
    features: [
      'Até 500 produtos cadastrados',
      'Integração com 1 canal de venda',
      'Alertas de estoque baixo via Email',
      'Relatórios básicos de movimentação',
      'Importação de produtos via Excel',
      'Painel de controle simplificado',
      'Suporte via ticket em até 24h',
    ],
    isPopular: false,
    ctaText: 'Começar Teste Grátis'
  },
  {
    id: 'plan-pro',
    name: 'Profissional',
    priceMonthly: 199.00,
    priceAnnually: 149.00,
    description: 'Para empresas em expansão que exigem automação, relatórios avançados de demanda e integrações de canais.',
    features: [
      'Produtos cadastrados ilimitados',
      'Multi-canal (Shopify, Mercado Livre, etc.)',
      'Alertas inteligentes em tempo real (WhatsApp)',
      'Leitor de código de barras mobile',
      'Previsão de demanda impulsionada por IA',
      'Histórico de movimentações ilimitado',
      'Gestão de múltiplos estoque/galpões',
      'Suporte prioritário via WhatsApp / Chat',
    ],
    isPopular: true,
    ctaText: 'Testar Pro Grátis por 14 Dias'
  },
  {
    id: 'plan-enterprise',
    name: 'Corporativo',
    priceMonthly: 499.00,
    priceAnnually: 399.00,
    description: 'Solução sob medida para indústrias, grandes distribuidoras e redes complexas que exigem integrações ERP personalizadas.',
    features: [
      'Tudo do plano Profissional',
      'Múltiplas empresas e CNPJs',
      'Integrações personalizadas via API REST',
      'Usuários e acessos ilimitados',
      'Onboarding assistido por especialista',
      'Gerente de conta exclusivo',
      'Contrato de SLA de 99.9%',
      'Customizações exclusivas de layout',
    ],
    isPopular: false,
    ctaText: 'Falar com Especialista'
  }
];

export const FAQS: FAQItem[] = [
  {
    category: 'Geral',
    question: 'Como funciona o período de teste grátis?',
    answer: 'Você pode testar todos os recursos do plano Profissional por 14 dias inteiramente grátis. Não exigimos cartão de crédito para iniciar o teste'
  },
  {
    category: 'Integrações',
    question: 'O sistema se integra com minha loja virtual?',
    answer: 'Sim! Nos planos Profissional e Enterprise, oferecemos integrações nativas em tempo real com Shopify, Mercado Livre, Nuvemshop, WooCommerce, e via Bling e Tray. Suas vendas dão baixa automática no estoque em segundos.'
  },
  {
    category: 'Segurança',
    question: 'Meus dados estão seguros na nuvem?',
    answer: 'Totalmente. Utilizamos servidores redundantes de alta segurança com criptografia de ponta a ponta na transmissão de dados, copias de segurança (backups) diárias e conformidade total com a LGPD.'
  },
  {
    category: 'Cancelamento',
    question: 'Existe fidelidade ou taxa de cancelamento?',
    answer: 'Não. Nosso serviço é por assinatura mensal ou anual recorrente. Você pode cancelar a qualquer momento sem nenhuma multa ou taxa adicional. Se optar pelo plano anual, garante 25% de desconto e tem o serviço ativo até o fim do período letivo contratado.'
  },
  {
    category: 'Funcionamento',
    question: 'Posso usar o celular para ler códigos de barra?',
    answer: 'Sim! O nosso aplicativo mobile possui um leitor de código de barras integrado que utiliza a câmera do seu smartphone para dar entrada, saída ou realizar auditorias rápidas no estoque.'
  },
  {
    category: 'Suporte',
    question: 'O suporte técnico está incluído na mensalidade?',
    answer: 'Com certeza. Todos os clientes contam com canais de ajuda dedicados. O plano Essencial possui suporte por ticket/email de segunda a sexta, e os planos Pro e Corporativo dispõem de suporte em tempo real por WhatsApp e Chat.'
  }
];

export const FEATURES = [
  {
    title: 'Monitoramento em tempo real',
    description: 'Cada venda ou devolução é processada instantaneamente, sincronizando seu estoque em tempo real em todas as lojas físicas e virtuais.',
    iconName: 'Zap'
  },
  {
    title: 'Alertas Inteligentes',
    description: 'Evite perder vendas. Receba alertas antes que os produtos acabem, sugerindo a quantidade exata de reposição para poupar capital.',
    iconName: 'BellRing'
  },
  {
    title: 'Leitor de Código de Barras',
    description: 'Utilize a própria câmera do seu celular para registrar entradas, saídas ou realizar auditorias rápidas e eficientes no estoque.',
    iconName: 'ScanBarcode'
  },
  {
    title: 'Gestor de Fornecedores',
    description: 'Tenha o histórico de compras, prazos de entrega e preços de compras compilados em um só lugar. Automatize ordens de compra.',
    iconName: 'Users'
  },
  {
    title: 'Análises de Giro e Demanda',
    description: 'Descubra quais produtos dão mais lucro, quais demoram mais tempo na prateleira e a projeção de compras para o próximo mês.',
    iconName: 'TrendingUp'
  },
  {
    title: 'Múltiplos Depósitos',
    description: 'Controle almoxarifados separados, carrinhos de entrega e lojas filiais, transferindo produtos entre depósitos de forma documentada.',
    iconName: 'Boxes'
  }
];
