import React, { useState, useEffect, FormEvent } from 'react';
import { ContactLead } from '../types';
import { Send, CheckCircle2, AlertCircle, Building, Users, Mail, Phone, User, MessageSquare } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactLead>({
    name: '',
    email: '',
    phone: '',
    companySize: '',
    message: ''
  });

  const [errors, setErrors] = useState<Partial<ContactLead>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [savedSubmissions, setSavedSubmissions] = useState<ContactLead[]>([]);

  // Load existing mock/saved submissions from local storage for high fidelity interaction
  useEffect(() => {
    const historicalLeads = localStorage.getItem('estoque_landing_leads');
    if (historicalLeads) {
      try {
        setSavedSubmissions(JSON.parse(historicalLeads));
      } catch (err) {
        // ignore
      }
    }
  }, []);

  const validate = (): boolean => {
    const tempErrors: Partial<ContactLead> = {};
    let isValid = true;

    if (!formData.name.trim()) {
      tempErrors.name = 'Por favor, informe seu nome completo.';
      isValid = false;
    }

    if (!formData.email.trim()) {
      tempErrors.email = 'O e-mail comercial é obrigatório.';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'E-mail com formato inválido.';
      isValid = false;
    }

    if (!formData.phone.trim()) {
      tempErrors.phone = 'Por favor, informe um telefone de contato.';
      isValid = false;
    }

    if (!formData.companySize) {
      tempErrors.companySize = 'Selecione o tamanho do seu estoque.';
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      const updatedLeads = [formData, ...savedSubmissions];
      setSavedSubmissions(updatedLeads);
      localStorage.setItem('estoque_landing_leads', JSON.stringify(updatedLeads));
      setIsSubmitted(true);
    }
  };

  const handleResetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      companySize: '',
      message: ''
    });
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <div className="bg-white rounded-3xl p-6 md:p-10 shadow-xl border border-slate-100 flex flex-col justify-between h-full relative overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full blur-2xl pointer-events-none"></div>

      {!isSubmitted ? (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="mb-2">
            <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-600 block">Fale com Nossos Especialistas</span>
            <h4 className="font-sans font-extrabold text-2xl text-slate-900 mt-1">Solicite uma demonstração guiada gratuita</h4>
            <p className="text-slate-500 text-xs mt-1">Agende 15 minutos de vídeo com um especialista para modelar a ferramenta ideal ao seu estoque físico ou virtual.</p>
          </div>

          {/* Name Input */}
          <div className="space-y-1.5">
            <label htmlFor="lead-name" className="text-xs font-semibold text-slate-700 block">Nome do Responsável</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
              <input
                id="lead-name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Ex: João da Silva"
                className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border ${
                  errors.name ? 'border-rose-500 ring-1 ring-rose-200' : 'border-slate-200'
                } rounded-xl text-sm placeholder-slate-400 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all`}
              />
            </div>
            {errors.name && (
              <span className="text-xs text-rose-500 flex items-center gap-1">
                <AlertCircle className="h-3 w-3" /> {errors.name}
              </span>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {/* Email Input */}
            <div className="space-y-1.5">
              <label htmlFor="lead-email" className="text-xs font-semibold text-slate-700 block">E-mail Corporativo</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
                <input
                  id="lead-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Ex: joao@empresa.com.br"
                  className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border ${
                    errors.email ? 'border-rose-500 ring-1 ring-rose-200' : 'border-slate-200'
                  } rounded-xl text-sm placeholder-slate-400 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all`}
                />
              </div>
              {errors.email && (
                <span className="text-xs text-rose-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" /> {errors.email}
                </span>
              )}
            </div>

            {/* Phone Input */}
            <div className="space-y-1.5">
              <label htmlFor="lead-phone" className="text-xs font-semibold text-slate-700 block">WhatsApp com DDD</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
                <input
                  id="lead-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="Ex: (11) 99999-9999"
                  className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border ${
                    errors.phone ? 'border-rose-500 ring-1 ring-rose-200' : 'border-slate-200'
                  } rounded-xl text-sm placeholder-slate-400 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all`}
                />
              </div>
              {errors.phone && (
                <span className="text-xs text-rose-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" /> {errors.phone}
                </span>
              )}
            </div>
          </div>

          {/* Company Size Sector Selection */}
          <div className="space-y-1.5">
            <label htmlFor="lead-size" className="text-xs font-semibold text-slate-700 block">Tamanho Estimado de Seu Estoque</label>
            <div className="relative">
              <Building className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
              <select
                id="lead-size"
                value={formData.companySize}
                onChange={(e) => setFormData({ ...formData, companySize: e.target.value })}
                className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border ${
                  errors.companySize ? 'border-rose-500 ring-1 ring-rose-250' : 'border-slate-200'
                } rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all`}
              >
                <option value="">Selecione uma opção...</option>
                <option value="starter">Iniciante (Até 100 SKU / Produtos diferentes)</option>
                <option value="small">Pequeno Porte (100 a 1.000 SKU)</option>
                <option value="medium">Médio Porte (1.000 a 10.000 SKU)</option>
                <option value="large">Grande Volume (Acima de 10.000 SKU / Galpões Múltiplos)</option>
              </select>
            </div>
            {errors.companySize && (
              <span className="text-xs text-rose-500 flex items-center gap-1">
                <AlertCircle className="h-3 w-3" /> {errors.companySize}
              </span>
            )}
          </div>

          {/* Optional message text block */}
          <div className="space-y-1.5">
            <div className="flex justify-between">
              <label htmlFor="lead-message" className="text-xs font-semibold text-slate-700 block">Segmento ou Canal de Vendas principal (Opcional)</label>
              <span className="text-[10px] text-slate-400">Ex: Shopify, Varejo Físico</span>
            </div>
            <div className="relative">
              <MessageSquare className="absolute left-3 top-3.5 text-slate-400 h-4 w-4" />
              <textarea
                id="lead-message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Conte brevemente sobre qual sistema ERP ou ERP local você utiliza ou canais do e-commerce..."
                rows={3}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm placeholder-slate-400 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Form CTA Submission Button */}
          <button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-sans text-sm font-bold py-3 px-6 rounded-xl shadow-md shadow-emerald-600/10 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Send className="h-4 w-4" />
            Enviar Solicitação Gratuitamente
          </button>

          <p className="text-center text-[10px] text-slate-400 mt-2">
            🔒 Garantia de Sigilo: Seus dados estão 100% seguros com base na LGPD. Não enviamos spam.
          </p>
        </form>
      ) : (
        <div className="py-8 text-center flex flex-col items-center justify-center space-y-6">
          <div className="bg-emerald-50 text-emerald-600 p-4 rounded-full border border-emerald-100 flex items-center justify-center">
            <CheckCircle2 className="h-12 w-12" />
          </div>

          <div className="space-y-2">
            <h4 className="font-sans font-extrabold text-2xl text-slate-900">Conversão Efetuada! 🚀</h4>
            <p className="text-slate-600 text-sm max-w-sm mx-auto">
              Olá, <strong className="text-slate-900">{formData.name}</strong>! Seus dados foram guardados na sessão interativa local.
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 text-left border border-slate-200 w-full max-w-md text-xs space-y-2 font-light text-slate-700">
            <span className="font-bold text-slate-900 block text-center pb-2 border-b border-slate-200">Próximas Instruções de Atendimento</span>
            <div className="flex items-start gap-2">
              <span className="text-emerald-600">✓</span>
              <span>Enviaremos uma mensagem de boas-vindas para o WhatsApp <strong className="text-slate-900">{formData.phone}</strong> em menos de 10 minutos.</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-emerald-600">✓</span>
              <span>Você receberá links e credenciais para testar nossa versão Beta secreta no email <strong className="text-slate-900">{formData.email}</strong>.</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-emerald-600">✓</span>
              <span>Nosso time selecionará casos resolvidos específicos para empresas do tamanho informado.</span>
            </div>
          </div>

          <button
            onClick={handleResetForm}
            className="text-emerald-600 hover:text-emerald-700 text-sm font-semibold cursor-pointer underline hover:no-underline"
          >
            Submeter nova simulação de lead
          </button>
        </div>
      )}

      {/* Historical mock submissions listing so they can play and test the storage */}
      {savedSubmissions.length > 1 && (
        <div className="mt-6 pt-4 border-t border-slate-100">
          <span className="text-[10px] text-slate-400 font-bold uppercase block mb-2">Simulação: Leads Coletados Localmente ({savedSubmissions.length})</span>
          <div className="space-y-1.5 max-h-24 overflow-y-auto">
            {savedSubmissions.map((sub, idx) => (
              <div key={idx} className="flex justify-between text-[11px] bg-slate-50 px-2 py-1.5 rounded border border-slate-100">
                <span className="text-slate-600 font-medium">{sub.name} ({sub.email})</span>
                <span className="text-slate-400 font-mono italic">{sub.companySize === 'starter' ? 'Iniciante' : sub.companySize === 'small' ? 'Pequeno' : sub.companySize === 'medium' ? 'Médio' : 'Grande'}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
