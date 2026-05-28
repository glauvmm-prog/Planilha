import { Boxes, Github, Linkedin, Lock, Ship, ShieldCheck, Mail, HelpCircle } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          {/* Logo Brand information */}
          <div className="col-span-1 md:col-span-4 space-y-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={handleScrollToTop}>
              <div className="bg-emerald-600 text-white p-2 rounded-xl flex items-center justify-center">
                <Boxes className="h-5 w-5" />
              </div>
              <span className="font-sans font-bold text-lg tracking-tight text-white">
                Estoque<span className="text-emerald-500">Prático</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Automatizando operações e impulsionando a eficiência logística com tecnologia de ponta para empresas do varejo, e-commerce, atacado e indústrias nacionais.
            </p>
            <div className="flex items-center gap-4 text-xs mt-2 text-slate-500">
              <span className="hover:text-white transition-colors duration-200 cursor-pointer">SLA: 99.9%</span>
              <span>•</span>
              <span className="hover:text-white transition-colors duration-200 cursor-pointer">Hospedagem Nacional</span>
              <span>•</span>
              <span className="hover:text-white transition-colors duration-200 cursor-pointer">LGPD OK</span>
            </div>
          </div>

          {/* Nav links columns */}
          <div className="col-span-1 sm:col-span-6 md:col-span-3 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300 block">Navegação Rápida</span>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#features" className="hover:text-emerald-400 transition-colors">Benefícios e Recursos</a>
              </li>
              <li>
                <a href="#demo" className="hover:text-emerald-400 transition-colors">Painel de Demonstração</a>
              </li>
              <li>
                <a href="#roi" className="hover:text-emerald-400 transition-colors">Calculadora de ROI de Estoque</a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-emerald-400 transition-colors">Planos de Assinatura</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-emerald-400 transition-colors">Perguntas Frequentes (FAQ)</a>
              </li>
            </ul>
          </div>

          {/* Support and Safety Policies columns */}
          <div className="col-span-1 sm:col-span-6 md:col-span-3 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300 block">Fale Conosco e Ajuda</span>
            <ul className="space-y-2 text-xs">
              <li>
                <span className="block text-slate-500">Suporte Técnico:</span>
                <span className="text-white">suporte@estoquepratico.com.br</span>
              </li>
              <li>
                <span className="block text-slate-500">Vendas Corporativas:</span>
                <span className="text-white">comercial@estoquepratico.com.br</span>
              </li>
              <li>
                <span className="block text-slate-500">Telefone / Sede Comercial:</span>
                <span className="text-slate-300">São Paulo, SP • (11) 4003-ESTQ</span>
              </li>
            </ul>
          </div>

          {/* Compliance column */}
          <div className="col-span-1 md:col-span-2 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300 block">Selo de Proteção</span>
            <div className="flex flex-col items-start gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                <Lock className="h-4 w-4" />
                Segurança SSL
              </div>
              <p className="text-[10px] text-slate-500 leading-normal">
                Transmissão de dados segura com criptografia SHA-256 e backups automáticos na nuvem de nível militar.
              </p>
            </div>
          </div>
        </div>

        {/* Legal notice bottom */}
        <div className="mt-12 pt-8 border-t border-slate-800 text-center flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs font-light text-slate-500">
          <span>
            © {currentYear} EstoquePrático Ltda. Todos os direitos reservados. CNPJ: 12.345.678/0001-90.
          </span>
          <div className="flex items-center justify-center gap-6">
            <span className="hover:text-slate-300 transition-colors cursor-pointer">Termos de Uso</span>
            <span className="hover:text-slate-300 transition-colors cursor-pointer">Diretrizes de Privacidade</span>
            <span className="hover:text-slate-300 transition-colors cursor-pointer">Segurança Cibernética</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
