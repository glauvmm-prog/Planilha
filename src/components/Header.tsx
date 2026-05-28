import { useState, useEffect } from 'react';
import { Boxes, Menu, X, ArrowRight } from 'lucide-react';

interface HeaderProps {
  onOpenDemo: () => void;
}

export default function Header({ onOpenDemo }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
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
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-100 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="bg-emerald-600 text-white p-2 rounded-xl flex items-center justify-center shadow-md shadow-emerald-600/20">
              <Boxes className="h-6 w-6" />
            </div>
            <span className="font-sans font-bold text-xl tracking-tight text-slate-900">
              Estoque<span className="text-emerald-600">Prático</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('features')}
              className="text-slate-600 hover:text-emerald-600 font-medium text-sm transition-colors cursor-pointer"
            >
              Recursos
            </button>
            <button
              onClick={() => scrollToSection('demo')}
              className="text-slate-600 hover:text-emerald-600 font-medium text-sm transition-colors cursor-pointer"
            >
              Simulador
            </button>
            <button
              onClick={() => scrollToSection('roi')}
              className="text-slate-600 hover:text-emerald-600 font-medium text-sm transition-colors cursor-pointer"
            >
              Cálculo de Retorno
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className="text-slate-600 hover:text-emerald-600 font-medium text-sm transition-colors cursor-pointer"
            >
              Preços
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-slate-600 hover:text-emerald-600 font-medium text-sm transition-colors cursor-pointer"
            >
              FAQ
            </button>
          </nav>

          {/* CTAs */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => scrollToSection('contact')}
              className="text-slate-700 hover:text-emerald-600 font-medium text-sm transition-colors cursor-pointer"
            >
              Falar com Vendas
            </button>
            <button
              onClick={onOpenDemo}
              className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-200 active:scale-95 flex items-center gap-1.5 shadow-sm shadow-slate-900/10 cursor-pointer"
            >
              Começar Grátis
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-slate-700 hover:text-emerald-600 p-1 cursor-pointer"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 transition-all duration-300">
          <div className="px-4 pt-2 pb-6 space-y-3 shadow-lg">
            <button
              onClick={() => scrollToSection('features')}
              className="block w-full text-left px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-emerald-600 rounded-lg"
            >
              Recursos
            </button>
            <button
              onClick={() => scrollToSection('demo')}
              className="block w-full text-left px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-emerald-600 rounded-lg"
            >
              Simulador
            </button>
            <button
              onClick={() => scrollToSection('roi')}
              className="block w-full text-left px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-emerald-600 rounded-lg"
            >
              Cálculo de Retorno
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className="block w-full text-left px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-emerald-600 rounded-lg"
            >
              Preços
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="block w-full text-left px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-emerald-600 rounded-lg"
            >
              FAQ
            </button>
            <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
              <button
                onClick={() => scrollToSection('contact')}
                className="w-full text-center py-2.5 text-base font-medium text-slate-700 hover:text-emerald-600"
              >
                Falar com Vendas
              </button>
              <button
                onClick={onOpenDemo}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-center py-2.5 rounded-xl text-base font-medium transition-colors"
              >
                Começar Grátis
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
