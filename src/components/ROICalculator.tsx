import { useState } from 'react';
import { Calculator, DollarSign, ArrowUpRight, TrendingUp, Sparkles, CheckCircle } from 'lucide-react';

export default function ROICalculator() {
  const [faturamento, setFaturamento] = useState<number>(50000);
  const [estoqueMedio, setEstoqueMedio] = useState<number>(30000);
  const [rupturaEstoque, setRupturaEstoque] = useState<number>(10); // lost sales % due to out of stock
  const [taxaPerdas, setTaxaPerdas] = useState<number>(3); // % of stock lost annually

  // Calculated benefits based on average industry figures:
  // - Reduce tied-up capital in excess by 20%
  // - Reduce lost sales due to stockouts by 60%
  // - Reduce stock spoilage/loss by 25%
  
  const capitalLiberado = estoqueMedio * 0.20;
  const vendasMediasPerdidas = faturamento * (rupturaEstoque / 100);
  const vendasRecuperadas = vendasMediasPerdidas * 0.60;
  const perdasMensaisAtuais = (estoqueMedio * (taxaPerdas / 100)) / 12;
  const perdasEvitadas = perdasMensaisAtuais * 0.35;

  const economiaMensalTotal = vendasRecuperadas + perdasEvitadas;
  const retornoAnual = (economiaMensalTotal * 12) + capitalLiberado;

  // Payback compared to standard Pro plan (R$ 149/mo)
  const custoSoftware = 149;
  const paybackDias = economiaMensalTotal > 0 ? Math.round((custoSoftware / economiaMensalTotal) * 30) : 0;

  return (
    <div className="bg-white rounded-3xl p-6 md:p-10 shadow-xl border border-slate-100 grid md:grid-cols-12 gap-8 items-stretch relative">
      <div className="absolute top-4 right-4 bg-emerald-50 text-emerald-700 text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1">
        <Sparkles className="h-3.5 w-3.5" /> Simulation
      </div>

      {/* Input panel */}
      <div className="md:col-span-5 space-y-6">
        <div>
          <h4 className="font-sans font-bold text-lg text-slate-900 flex items-center gap-2">
            <Calculator className="h-5 w-5 text-emerald-600" />
            Simule Suas Economias
          </h4>
          <p className="text-slate-500 text-xs mt-1">Preencha os valores aproximados do seu negócio para ver o impacto financeiro.</p>
        </div>

        {/* Metric 1 */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs">
            <label htmlFor="input-fat" className="text-slate-600 font-semibold">Faturamento Líquido Mensal</label>
            <span className="font-mono text-slate-900 font-bold">
              {faturamento.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })}
            </span>
          </div>
          <input
            id="input-fat"
            type="range"
            min="5000"
            max="500000"
            step="5000"
            value={faturamento}
            onChange={(e) => setFaturamento(Number(e.target.value))}
            className="w-full accent-emerald-600 h-2 bg-slate-100 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400">
            <span>R$ 5mil</span>
            <span>R$ 500mil+</span>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs">
            <label htmlFor="input-est" className="text-slate-600 font-semibold">Valor Médio do Estoque Físico</label>
            <span className="font-mono text-slate-900 font-bold">
              {estoqueMedio.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })}
            </span>
          </div>
          <input
            id="input-est"
            type="range"
            min="2000"
            max="300000"
            step="2000"
            value={estoqueMedio}
            onChange={(e) => setEstoqueMedio(Number(e.target.value))}
            className="w-full accent-emerald-600 h-2 bg-slate-100 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400">
            <span>R$ 2mil</span>
            <span>R$ 300mil+</span>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-600 font-semibold">Ruptura Estimada (% Vendas Perdidas)</span>
            <span className="font-mono text-amber-600 font-bold">{rupturaEstoque}%</span>
          </div>
          <input
            type="range"
            min="1"
            max="30"
            step="1"
            value={rupturaEstoque}
            onChange={(e) => setRupturaEstoque(Number(e.target.value))}
            className="w-full accent-amber-500 h-2 bg-slate-100 rounded-lg cursor-pointer"
          />
          <p className="text-[10px] text-slate-500 italic">Clientes antes da automação perdem em média 10% do faturamento comercial por falta de produtos críticos.</p>
        </div>

        {/* Metric 4 */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-600 font-semibold">Perda Anual por Vencimento/Dispersão (% Estoque)</span>
            <span className="font-mono text-rose-500 font-bold">{taxaPerdas}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="15"
            step="1"
            value={taxaPerdas}
            onChange={(e) => setTaxaPerdas(Number(e.target.value))}
            className="w-full accent-rose-500 h-2 bg-slate-100 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400">
            <span>0%</span>
            <span>15%</span>
          </div>
        </div>
      </div>

      {/* Results panel container */}
      <div className="md:col-span-7 bg-slate-900 text-white rounded-2xl p-6 flex flex-col justify-between border border-slate-800 shadow-inner relative overflow-hidden">
        {/* Glow behind stats */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="space-y-6 relative z-10">
          <div className="border-b border-slate-800 pb-4">
            <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-400">Retorno sobre Investimento Estimado</span>
            <h5 className="font-sans font-bold text-2xl text-white mt-1">Sua economia potencial anual:</h5>
            <div id="annual-savings" className="text-3xl md:text-4xl font-extrabold text-emerald-400 mt-2 font-mono flex items-baseline gap-1 animate-pulse">
              {retornoAnual.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })}
              <span className="text-xs text-slate-400 font-sans font-normal ml-1">no primeiro ano</span>
            </div>
          </div>

          {/* Breakdown lists */}
          <div className="space-y-4">
            {/* Breakdown item 1 */}
            <div className="flex items-start justify-between text-xs py-1.5 border-b border-slate-850">
              <div className="flex items-start gap-2.5 max-w-[70%]">
                <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-bold text-slate-200 block">Capital de Giro Liberado</span>
                  <p className="text-slate-400 text-[11px] mt-0.5">Dinheiro em caixa recuperado ao eliminar excesso de estoque parado.</p>
                </div>
              </div>
              <span className="font-mono font-bold text-slate-200">
                +{capitalLiberado.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })}
              </span>
            </div>

            {/* Breakdown item 2 */}
            <div className="flex items-start justify-between text-xs py-1.5 border-b border-slate-850">
              <div className="flex items-start gap-2.5 max-w-[70%]">
                <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-bold text-slate-200 block">Recuperação de Vendas Perdidas</span>
                  <p className="text-slate-400 text-[11px] mt-0.5">Faturamento salvo ao evitar rupturas de estoque com alertas preditivos.</p>
                </div>
              </div>
              <span className="font-mono font-bold text-slate-200">
                +{vendasRecuperadas.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })}/mês
              </span>
            </div>

            {/* Breakdown item 3 */}
            <div className="flex items-start justify-between text-xs py-1.5 border-b border-slate-850">
              <div className="flex items-start gap-2.5 max-w-[70%]">
                <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-bold text-slate-200 block">Prevenção ativa de Perdas</span>
                  <p className="text-slate-400 text-[11px] mt-0.5">Economia direta ao reduzir desperdício, quebras ou vencimento de produtos.</p>
                </div>
              </div>
              <span className="font-mono font-bold text-slate-200">
                +{perdasEvitadas.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })}/mês
              </span>
            </div>
          </div>
        </div>

        {/* Interactive summary alert box */}
        <div className="mt-6 pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 z-10 relative">
          <div>
            <span className="text-[10px] text-slate-400 block font-light">Custo Mensal do Plano Pro</span>
            <span className="font-mono text-sm font-semibold text-slate-300">R$ {custoSoftware},00 / mês</span>
          </div>
          
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-2.5 text-right sm:text-left flex items-center justify-between gap-4">
            <div>
              <span className="text-[10px] text-emerald-400 block font-bold leading-none uppercase">Retorno do Investimento</span>
              <span className="text-xs text-slate-200 mt-1 block">O sistema se paga em</span>
            </div>
            <div className="text-emerald-400 font-mono font-black text-xl whitespace-nowrap">
              {paybackDias} {paybackDias === 1 ? 'dia' : 'dias'}!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
