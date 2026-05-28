import { useState } from 'react';
import Header from './components/Header';
import InteractiveDashboardDemo from './components/InteractiveDashboardDemo';
import ROICalculator from './components/ROICalculator';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

import { 
  Zap, BellRing, ScanBarcode, Users, TrendingUp, Boxes, 
  Check, ChevronDown, ChevronUp, Star, Phone, MessageSquare, 
  ArrowRight, ShieldCheck, Mail, Sparkles, Building, Lock,
  Plus, PlayCircle, Trophy, ShoppingCart, AppWindow, ArrowUpRight
} from 'lucide-react';

import { PRICING_PLANS, FAQS, FEATURES, TESTIMONIALS } from './data';
const dashboardMockup = "/src/assets/images/inventory_dashboard_mockup_1780006303339.png";

export default function App() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Helper to dynamically get features icons
  const getFeatureIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap':
        return <Zap className="h-6 w-6 text-emerald-600" />;
      case 'BellRing':
        return <BellRing className="h-6 w-6 text-emerald-600" />;
      case 'ScanBarcode':
        return <ScanBarcode className="h-6 w-6 text-emerald-600" />;
      case 'Users':
        return <Users className="h-6 w-6 text-emerald-600" />;
      case 'TrendingUp':
        return <TrendingUp className="h-6 w-6 text-emerald-600" />;
      case 'Boxes':
        return <Boxes className="h-6 w-6 text-emerald-600" />;
      default:
        return <Boxes className="h-6 w-6 text-emerald-600" />;
    }
  };

  // Helper to trigger smooth scrolling to a target id
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased font-sans flex flex-col selection:bg-emerald-500 selection:text-white">
      {/* Header component */}
      <Header onOpenDemo={() => handleScrollTo('demo')} />

      {/* Hero Section */}
      <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-radial from-slate-100 to-slate-50 border-b border-slate-100">
        {/* Glow ambient lines */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -left-12 top-1/3 w-80 h-80 bg-slate-400/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Texts info */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-semibold rounded-full shadow-sm shadow-emerald-100/15">
                <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                A nova geração de controle logístico
              </span>
              
              <h1 className="font-sans font-black text-4xl sm:text-5xl lg:text-5xl xl:text-6xl text-slate-900 tracking-tight leading-none">
                Chega de planilhas confusas. <span className="text-emerald-600 bg-emerald-50 px-2 rounded-xl border border-emerald-100/50 block sm:inline mt-1 sm:mt-0">Controle seu estoque</span> em tempo real.
              </h1>

              <p className="text-slate-600 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Sincronize vendas físicas e e-commerce, receba alertas de reposição inteligente antes de perder vendas e tome decisões automáticas guiadas por dados. Prático, ágil e 100% online.
              </p>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button
                  onClick={() => handleScrollTo('contact')}
                  className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-8 py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/25 active:scale-95 transition-all cursor-pointer text-base"
                >
                  Demonstração Grátis
                  <ArrowRight className="h-5 w-5" />
                </button>
                <button
                  onClick={() => handleScrollTo('demo')}
                  className="w-full sm:w-auto bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-semibold px-8 py-4 rounded-xl flex items-center justify-center gap-2 shadow-sm hover:shadow active:scale-95 transition-all cursor-pointer text-base"
                >
                  <PlayCircle className="h-5 w-5 text-emerald-600" />
                  Testar Simulador
                </button>
              </div>

              {/* Quick statistics checklist metrics */}
              <div className="pt-4 grid grid-cols-3 gap-4 border-t border-slate-200 max-w-md mx-auto lg:mx-0 text-left font-sans">
                <div>
                  <span className="block text-2xl font-extrabold text-slate-900">85%</span>
                  <span className="text-xs text-slate-500">menos rupturas de mercadoria</span>
                </div>
                <div>
                  <span className="block text-2xl font-extrabold text-slate-900">2x</span>
                  <span className="text-xs text-slate-500">mais rapidez no giro anual</span>
                </div>
                <div>
                  <span className="block text-2xl font-extrabold text-slate-900">14 dias</span>
                  <span className="text-xs text-slate-500">teste pro sem cartão</span>
                </div>
              </div>
            </div>

            {/* Right Images mockup section */}
            <div className="lg:col-span-6 relative flex justify-center">
              {/* Outer backdrop decorative border */}
              <div className="absolute -inset-1.5 bg-radial from-emerald-500/10 to-transparent blur-2xl rounded-full"></div>
              
              <div className="relative w-full max-w-xl bg-slate-900 p-2 sm:p-3 rounded-2xl shadow-2xl border border-slate-850">
                <div className="flex items-center gap-2 px-3 pb-3 pt-1 border-b border-slate-800">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                  <span className="text-[10px] text-slate-500 font-mono ml-2">painel-estoquepratico.io</span>
                </div>
                
                <img
                  src={dashboardMockup}
                  alt="Painel de controle do EstoquePrático mostrando gráficos e relatórios logísticos em tempo real"
                  className="w-full h-auto rounded-lg shadow-inner object-cover border border-slate-800"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Company Banner Icons */}
      <section className="bg-white py-10 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-6 font-sans">
            Garantindo a organização e lucratividade em centenas de canais ativos
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
            <div className="flex items-center gap-1.5 font-sans font-bold text-sm text-slate-700">
              <ShoppingCart className="h-5 w-5 text-emerald-600" /> Shopify Store Brasil
            </div>
            <div className="flex items-center gap-1.5 font-sans font-semibold text-sm text-slate-700">
              <AppWindow className="h-5 w-5 text-emerald-600" /> Tray Sellers integrada
            </div>
            <div className="flex items-center gap-1.5 font-mono font-black text-sm text-slate-700 tracking-tight">
              [ MercadoLivre Pro ]
            </div>
            <div className="flex items-center gap-1.5 font-sans font-bold text-sm text-slate-700">
              <Boxes className="h-5 w-5 text-emerald-600" /> Nuvemshop Parceiros
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-700 font-light">
              + 1,420 lojas locais cadastradas
            </div>
          </div>
        </div>
      </section>

      {/* Features Core representation Section */}
      <section id="features" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-emerald-600 font-extrabold text-xs uppercase tracking-wider block mb-2">Simplicidade & Automação</span>
            <h2 className="font-sans font-black text-3xl md:text-4xl text-slate-900 tracking-tight">
              Tudo o que você precisa para dominar e unificar suas operações
            </h2>
            <p className="text-slate-500 text-sm md:text-base mt-3 font-normal max-w-xl mx-auto">
              Desenvolvemos uma estrutura completa para cobrir ponta a ponta de seu armazenamento. Chega de processos manuais lentos ou erros de faturamento de produtos duplicados.
            </p>
          </div>

          {/* Grid components */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURES.map((feat, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-6 border border-slate-100 hover:border-emerald-500/25 shadow-sm hover:shadow-lg hover:scale-[1.01] transition-all duration-300"
              >
                <div className="bg-emerald-50 p-3 rounded-xl inline-block mb-4">
                  {getFeatureIcon(feat.iconName)}
                </div>
                <h3 className="font-sans font-bold text-base text-slate-900 mb-2">
                  {feat.title}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed font-normal">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Simulador Section */}
      <section id="demo" className="py-20 bg-slate-950 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-emerald-400 font-bold text-xs uppercase tracking-wider block mb-2">Teste Você Mesmo</span>
            <h2 className="font-sans font-extrabold text-3xl md:text-4xl text-white tracking-tight">
              Experimente a interface em tempo real do aplicativo
            </h2>
            <p className="text-slate-400 text-sm mt-3 font-light max-w-xl mx-auto">
              Sem burocracias. Clique nos botões de simulação abaixo na tabela para ver a saúde logística mudar, os alertas apitarem e as previsões de compra se autodeclararem imediatamente.
            </p>
          </div>

          {/* Fully interactive simulated system widget */}
          <InteractiveDashboardDemo />
        </div>
      </section>

      {/* ROI Calculator Section */}
      <section id="roi" className="py-20 bg-gradient-to-b from-slate-100 to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-emerald-600 font-extrabold text-xs uppercase tracking-wider block mb-2">Calculadora Financeira</span>
            <h2 className="font-sans font-black text-3xl text-slate-900 tracking-tight">
              Calcule quanto seu estoque está custando silenciosamente
            </h2>
            <p className="text-slate-500 text-sm mt-2 font-normal">
              Ajuste as réguas de acordo com o cenário atual do seu negócio varejista ou digital e descubra o valor estimado recuperável no primeiro mês de uso.
            </p>
          </div>

          <ROICalculator />
        </div>
      </section>

      {/* Testimonials Customers Section */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-emerald-600 font-extrabold text-xs uppercase tracking-wider block mb-2">Casos Reais</span>
            <h2 className="font-sans font-black text-3xl text-slate-900 tracking-tight">
              Quem usa, aprova e recomenda
            </h2>
            <p className="text-slate-500 text-sm mt-2 font-normal">
              Descubra como pequenas e grandes marcas saíram da caneta e papel ou planilhas pesadas para gerenciar estoques fluidos de alta lucratividade.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((test) => (
              <div 
                key={test.id}
                className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col justify-between hover:scale-[1.01] transition-transform duration-300"
              >
                <div className="space-y-4">
                  {/* Star rating icons */}
                  <div className="flex gap-1">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-slate-600 font-normal leading-relaxed italic">
                    "{test.content}"
                  </p>
                </div>

                <div className="flex items-center gap-3 mt-6 pt-4 border-t border-slate-200/60">
                  <img
                    src={test.avatarUrl}
                    alt={test.name}
                    className="h-10 w-10 rounded-full object-cover border border-slate-200"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <span className="block font-bold text-slate-900 text-xs">{test.name}</span>
                    <span className="block text-[10px] text-slate-400 font-medium">
                      {test.role} • {test.company}
                    </span>
                    <span className="block text-[10px] text-emerald-600 mt-0.5">{test.businessType}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Tiers Section */}
      <section id="pricing" className="py-20 bg-slate-550/10 border-y border-slate-100 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-emerald-600 font-extrabold text-xs uppercase tracking-wider block mb-2">Preços Transparentes</span>
            <h2 className="font-sans font-black text-3xl text-slate-900 tracking-tight">
              Investimento justo para todos os tamanhos de negócio
            </h2>
            <p className="text-slate-500 text-sm mt-2 font-normal">
              Comece no teste gratuito e migre apenas se gostar. Cancele sem complicação ou multas contratuais.
            </p>

            {/* Toggle Billing Type switch */}
            <div className="flex items-center justify-center gap-3 mt-6">
              <span className={`text-xs font-semibold ${!isAnnual ? 'text-slate-900' : 'text-slate-400'}`}>Plano Mensal</span>
              <button
                aria-label="Alternar para fatura anual"
                onClick={() => setIsAnnual(!isAnnual)}
                className={`w-12 h-6.5 rounded-full p-1 transition-colors outline-none cursor-pointer flex items-center ${
                  isAnnual ? 'bg-emerald-600' : 'bg-slate-300'
                }`}
              >
                <div className={`w-4.5 h-4.5 rounded-full bg-white shadow-sm transition-transform ${
                  isAnnual ? 'translate-x-5.5' : 'translate-x-0'
                }`} />
              </button>
              <span className={`text-xs font-semibold flex items-center gap-1.5 ${isAnnual ? 'text-slate-900 font-bold' : 'text-slate-400'}`}>
                Plano Anual
                <span className="bg-emerald-100 text-emerald-800 text-[9px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
                  25% desconto
                </span>
              </span>
            </div>
          </div>

          {/* Cards Plan Layout container */}
          <div className="grid md:grid-cols-3 gap-8 items-stretch pt-6">
            {PRICING_PLANS.map((plan) => {
              const currentPrice = isAnnual ? plan.priceAnnually : plan.priceMonthly;

              return (
                <div 
                  key={plan.id}
                  className={`bg-white rounded-3xl p-6 md:p-8 border flex flex-col justify-between relative transition-all duration-300 ${
                    plan.isPopular 
                      ? 'border-2 border-emerald-500 shadow-xl scale-[1.03] z-10' 
                      : 'border-slate-100 shadow-sm hover:shadow-lg'
                  }`}
                >
                  {plan.isPopular && (
                    <span className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-emerald-600 text-white text-[10px] font-extrabold uppercase tracking-widest px-4 py-1 rounded-full whitespace-nowrap">
                      ★ O mais vendido!
                    </span>
                  )}

                  <div className="space-y-4">
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">{plan.name}</span>
                      <p className="text-xs text-slate-500 mt-1 font-normal leading-relaxed h-12">
                        {plan.description}
                      </p>
                    </div>

                    {/* Pricing numeric value line */}
                    <div className="py-2 flex items-baseline">
                      <span className="text-slate-500 text-xs font-semibold mr-1">R$</span>
                      <span className="text-slate-900 text-4xl font-extrabold font-mono tracking-tight">
                        {currentPrice.toFixed(0)}
                      </span>
                      <span className="text-slate-500 text-xs font-medium ml-1">/mês</span>
                    </div>

                    {/* Features list */}
                    <div className="pt-4 border-t border-slate-100">
                      <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block mb-3">O que está incluído</span>
                      <ul className="space-y-2 text-xs">
                        {plan.features.map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-slate-600 font-medium">
                            <Check className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Pricing Action button bottom */}
                  <div className="pt-6">
                    <button
                      onClick={() => handleScrollTo('contact')}
                      className={`w-full text-center py-3 px-6 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        plan.isPopular 
                          ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/20 active:scale-95' 
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                      }`}
                    >
                      {plan.ctaText}
                    </button>
                    <span className="block text-[9px] text-center text-slate-400 mt-2">
                      Sem taxa de instalação • Cancela quando quiser
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section id="faq" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-emerald-600 font-extrabold text-xs uppercase tracking-wider block mb-2">Suporte & FAQ</span>
            <h2 className="font-sans font-black text-3xl text-slate-900 tracking-tight">
              Dúvidas frequentes de futuros clientes
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-1">
              Esclareça de forma simples qualquer dúvida operacional para iniciar seu teste gratuito hoje mesmo.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;

              return (
                <div 
                  key={index}
                  className="bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full text-left p-5 flex items-center justify-between font-sans font-bold text-slate-900 text-sm md:text-base hover:bg-slate-100/50 cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <ChevronUp className="h-5 w-5 text-emerald-600 flex-shrink-0 ml-4" /> : <ChevronDown className="h-5 w-5 text-slate-400 flex-shrink-0 ml-4" />}
                  </button>

                  <div 
                    className={`transition-all duration-300 ease-in-out ${
                      isOpen ? 'max-h-56 p-5 pt-0 border-t border-slate-200/50' : 'max-h-0'
                    } overflow-hidden`}
                  >
                    <p className="text-slate-600 text-xs md:text-sm font-normal leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Two Columns Bottom Capture Lead and Benefits description */}
      <section id="contact" className="py-20 bg-emerald-950 text-white relative">
        <div className="absolute top-0 right-0 w-84 h-84 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-84 h-84 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Texts description */}
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-1 bg-emerald-500/25 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-semibold text-emerald-300">
                🚀 Aceleração de Resultados
              </span>
              <h2 className="font-sans font-black text-3xl sm:text-4xl text-white tracking-tight leading-none">
                Pronto para colocar ordem e faturar mais no seu negócio?
              </h2>
              <p className="text-emerald-100 text-sm md:text-base font-light leading-relaxed">
                Pare de perder tempo com auditorias ou ter que recusar pedidos por falta de produtos críticos. Teste hoje a solução que trará tranquilidade profissional e noites de sono sossegadas para sua rotina operacional.
              </p>

              {/* Checklist benefits bullet points */}
              <div className="space-y-3.5 pt-4 border-t border-emerald-800">
                <div className="flex items-start gap-3">
                  <div className="bg-emerald-500/20 text-emerald-400 p-1.5 rounded-lg flex items-center justify-center">
                    <Check className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-bold block text-sm">Sem Dados Perdidos</span>
                    <span className="text-xs text-emerald-200/80 mt-0.5 block">Migramos de graça seu catálogo atual em planilhas Excel para nosso banco seguro.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-emerald-500/20 text-emerald-400 p-1.5 rounded-lg flex items-center justify-center">
                    <Check className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-bold block text-sm">Suporte Humanizado por Especialistas</span>
                    <span className="text-xs text-emerald-200/80 mt-0.5 block">Nada de robôs confusos. Seu treinador logístico exclusivo está disponível por zap toda semana.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-emerald-500/20 text-emerald-400 p-1.5 rounded-lg flex items-center justify-center">
                    <Check className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-bold block text-sm">Controle de Múltiplos Usuários</span>
                    <span className="text-xs text-emerald-200/80 mt-0.5 block">Configure acessos limitados para vendedores ou estoqueiros verem apenas o necessário.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Forms card segment */}
            <div className="lg:col-span-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Footer Segment */}
      <Footer />
    </div>
  );
}
