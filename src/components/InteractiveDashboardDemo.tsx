import { useState, useMemo } from 'react';
import { Product, ActivityLog } from '../types';
import { INITIAL_PRODUCTS, INITIAL_LOGS } from '../data';
import { 
  Boxes, ShieldAlert, Search, PlusCircle, MinusCircle, 
  RotateCcw, History, TrendingUp, ShoppingCart, ShoppingBag, 
  Plus, Minus, RefreshCcw, Eye, PackageCheck, AlertTriangle
} from 'lucide-react';

export default function InteractiveDashboardDemo() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [logs, setLogs] = useState<ActivityLog[]>(INITIAL_LOGS);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [activeTab, setActiveTab] = useState<'estoque' | 'previsão' | 'giro'>('estoque');

  // Categories list
  const categories = useMemo(() => {
    return ['Todos', ...Array.from(new Set(products.map(p => p.category)))];
  }, [products]);

  // Handle sales simulation
  const handleSale = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (!product || product.stock <= 0) return;

    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        return {
          ...p,
          stock: Math.max(0, p.stock - 1),
          lastUpdated: 'Agora mesmo'
        };
      }
      return p;
    }));

    // Add log
    const newLog: ActivityLog = {
      id: `log-${Date.now()}`,
      type: 'saida',
      productName: product.name,
      quantity: 1,
      timestamp: 'Agora mesmo',
      user: 'Visitante (Você)'
    };
    setLogs(prev => [newLog, ...prev.slice(0, 5)]);
  };

  // Handle stock addition simulation
  const handleRestock = (productId: string, amount: number = 5) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        return {
          ...p,
          stock: p.stock + amount,
          lastUpdated: 'Agora mesmo'
        };
      }
      return p;
    }));

    // Add log
    const newLog: ActivityLog = {
      id: `log-${Date.now()}`,
      type: 'entrada',
      productName: product.name,
      quantity: amount,
      timestamp: 'Agora mesmo',
      user: 'Visitante (Você)'
    };
    setLogs(prev => [newLog, ...prev.slice(0, 5)]);
  };

  // Adjust thresholds
  const adjustMinLimit = (productId: string, increment: boolean) => {
    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        const adjustment = increment ? 1 : -1;
        return {
          ...p,
          minLimit: Math.max(1, p.minLimit + adjustment)
        };
      }
      return p;
    }));
  };

  // Reset the interactive state
  const handleReset = () => {
    setProducts(INITIAL_PRODUCTS);
    setLogs(INITIAL_LOGS);
    setSearch('');
    setSelectedCategory('Todos');
  };

  // Statistics calculation
  const stats = useMemo(() => {
    const totalItems = products.length;
    const understocked = products.filter(p => p.stock > 0 && p.stock <= p.minLimit).length;
    const outOfStock = products.filter(p => p.stock === 0).length;
    const totalValue = products.reduce((sum, p) => sum + (p.stock * p.price), 0);

    return { totalItems, understocked, outOfStock, totalValue };
  }, [products]);

  // Filtered products list
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                            p.sku.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'Todos' || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, search, selectedCategory]);

  return (
    <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 shadow-2xl border border-slate-800 relative overflow-hidden">
      {/* Absolute decorative glow background */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-slate-500/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 relative z-10">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-semibold tracking-wider uppercase rounded-full mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Simulador Interativo Real-Time
          </span>
          <h3 className="font-sans font-bold text-2xl text-white">Como seria seu estoque com o EstoquePrático?</h3>
          <p className="text-slate-400 text-sm mt-1">Interaja com os botões para simular vendas rápidas e reposições automatizadas.</p>
        </div>
        <button
          onClick={handleReset}
          className="self-start md:self-center flex items-center gap-2 px-3 py-2 bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-300 text-xs font-semibold rounded-xl transition-all cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          Reiniciar Simulador
        </button>
      </div>

      {/* Counter Statistics Dashboard Blocks */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8 relative z-10">
        <div id="stat-total" className="bg-slate-850 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block font-medium">Produtos em Catálogo</span>
            <span className="text-2xl font-bold font-sans mt-1 block">{stats.totalItems}</span>
          </div>
          <div className="bg-slate-800 p-2.5 rounded-xl text-emerald-400 h-10 w-10 flex items-center justify-center">
            <Boxes className="h-5 w-5" />
          </div>
        </div>

        <div id="stat-warning" className="bg-slate-850 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block font-medium">Parâmetros Criticos</span>
            <span className={`text-2xl font-bold font-sans mt-1 block ${stats.understocked > 0 ? 'text-amber-400 animate-pulse' : 'text-white'}`}>
              {stats.understocked}
            </span>
          </div>
          <div className={`p-2.5 rounded-xl h-10 w-10 flex items-center justify-center ${stats.understocked > 0 ? 'bg-amber-500/10 text-amber-400' : 'bg-slate-800 text-slate-400'}`}>
            <AlertTriangle className="h-5 w-5" />
          </div>
        </div>

        <div id="stat-out" className="bg-slate-850 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block font-medium">Itens de Estoque Zerado</span>
            <span className={`text-2xl font-bold font-sans mt-1 block ${stats.outOfStock > 0 ? 'text-rose-400 font-bold' : 'text-white'}`}>
              {stats.outOfStock}
            </span>
          </div>
          <div className={`p-2.5 rounded-xl h-10 w-10 flex items-center justify-center ${stats.outOfStock > 0 ? 'bg-rose-500/10 text-rose-400' : 'bg-slate-800 text-slate-400'}`}>
            <ShieldAlert className="h-5 w-5" />
          </div>
        </div>

        <div id="stat-value" className="bg-slate-850 p-4 rounded-2xl border border-slate-800 flex items-center justify-between font-mono">
          <div>
            <span className="text-xs text-slate-400 block font-sans font-medium">Capital Imobilizado</span>
            <span className="text-lg md:text-xl font-bold mt-1 block text-emerald-400">
              {stats.totalValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </span>
          </div>
          <div className="bg-slate-800 p-2.5 rounded-xl text-teal-400 h-10 w-10 flex items-center justify-center">
            <span className="text-sm font-bold font-sans">R$</span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-800 mb-6 relative z-10">
        <button
          onClick={() => setActiveTab('estoque')}
          className={`px-4 py-3 text-sm font-semibold transition-all flex items-center gap-2 border-b-2 cursor-pointer ${
            activeTab === 'estoque' 
              ? 'border-emerald-500 text-emerald-400 bg-slate-800/20' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Boxes className="h-4 w-4" />
          Planilha de Estoque Ativo
        </button>
        <button
          onClick={() => setActiveTab('previsão')}
          className={`px-4 py-3 text-sm font-semibold transition-all flex items-center gap-2 border-b-2 cursor-pointer ${
            activeTab === 'previsão' 
              ? 'border-emerald-500 text-emerald-400 bg-slate-800/20' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <PackageCheck className="h-4 w-4" />
          Previsão de Compras
          {products.some(p => p.stock <= p.minLimit) && (
            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('giro')}
          className={`px-4 py-3 text-sm font-semibold transition-all flex items-center gap-2 border-b-2 cursor-pointer ${
            activeTab === 'giro' 
              ? 'border-emerald-500 text-emerald-400 bg-slate-800/20' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <TrendingUp className="h-4 w-4" />
          Análise de Giro
        </button>
      </div>

      {/* Tab Contents */}
      {activeTab === 'estoque' && (
        <div className="relative z-10">
          {/* Controls Filters */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Buscar por nome do produto ou SKU..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            
            {/* Category selection pill container */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    selectedCategory === category 
                      ? 'bg-emerald-600 text-white' 
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-750'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto border border-slate-800 rounded-xl bg-slate-950/60 backdrop-blur-sm">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 bg-slate-900">
                  <th className="py-3 px-4 font-semibold text-xs">Produto / SKU</th>
                  <th className="py-3 px-4 font-semibold text-xs text-center">Estoque</th>
                  <th className="py-3 px-4 font-semibold text-xs text-center">Alertas Recorrentes</th>
                  <th className="py-3 px-4 font-semibold text-xs text-right">Preço Unit.</th>
                  <th className="py-3 px-4 font-semibold text-xs text-center">Simulações de Uso</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-850">
                {filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-500 text-sm">
                      Nenhum produto correspondente encontrado para sua pesquisa.
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map(p => {
                    // Determine stock status and corresponding class colors
                    let statusLabel = 'Estoque Saudável';
                    let statusColor = 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
                    
                    if (p.stock === 0) {
                      statusLabel = 'Zerar!';
                      statusColor = 'bg-rose-500/10 text-rose-400 border border-rose-500/20';
                    } else if (p.stock <= p.minLimit) {
                      statusLabel = 'Estoque Crítico';
                      statusColor = 'bg-amber-500/10 text-amber-400 border border-amber-500/30 animate-pulse';
                    }

                    return (
                      <tr key={p.id} className="hover:bg-slate-900/40 transition-colors">
                        <td className="py-4 px-4">
                          <span className="font-semibold block text-slate-200">{p.name}</span>
                          <span className="text-xs text-slate-500 font-mono mt-0.5 block">{p.sku} • {p.category}</span>
                        </td>
                        <td className="py-4 px-4 text-center">
                          <span className={`text-base font-bold font-mono ${p.stock <= p.minLimit ? 'text-amber-400' : 'text-white'}`}>
                            {p.stock}
                          </span>
                          <span className="text-xs text-slate-400 ml-1">un</span>
                        </td>
                        <td className="py-4 px-4 text-center">
                          <div className="flex flex-col items-center justify-center gap-1.5">
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusColor}`}>
                              {statusLabel}
                            </span>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-[10px] text-slate-400 font-medium">Mín. Alerta:</span>
                              <div className="flex items-center bg-slate-800 rounded-md border border-slate-700 px-1 py-0.5">
                                <button 
                                  onClick={() => adjustMinLimit(p.id, false)}
                                  className="text-slate-400 hover:text-white p-0.5 rounded focus:outline-none"
                                  title="Diminuir ponto de alerta"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="text-xs font-mono font-bold px-1.5 text-slate-200">{p.minLimit}</span>
                                <button 
                                  onClick={() => adjustMinLimit(p.id, true)}
                                  className="text-slate-400 hover:text-white p-0.5 rounded focus:outline-none"
                                  title="Aumentar ponto de alerta"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-right font-mono text-slate-300">
                          {p.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => handleSale(p.id)}
                              disabled={p.stock <= 0}
                              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                                p.stock <= 0 
                                  ? 'bg-slate-800/45 text-slate-600 border border-slate-800 cursor-not-allowed' 
                                  : 'bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 active:scale-95 cursor-pointer'
                              }`}
                              title="Simular 1 venda do item"
                            >
                              <ShoppingBag className="h-3.5 w-3.5" />
                              Simular Venda (-1)
                            </button>
                            <button
                              onClick={() => handleRestock(p.id, 5)}
                              className="flex items-center gap-1 px-2.5 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 rounded-lg text-xs font-semibold active:scale-95 transition-all cursor-pointer"
                              title="Simular recebimento de 5 itens"
                            >
                              <RefreshCcw className="h-3.5 w-3.5" />
                              Repor (+5)
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Interactive Logs Live Feed Area */}
          <div className="mt-6 bg-slate-900/60 rounded-xl p-4 border border-slate-800">
            <div className="flex items-center gap-2 mb-3">
              <History className="h-4 w-4 text-slate-400" />
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Log de Sincronização em Tempo Real</span>
            </div>
            <div className="space-y-2">
              {logs.map(log => (
                <div key={log.id} className="flex items-center justify-between text-xs py-1.5 border-b border-slate-850 last:border-0">
                  <div className="flex items-center gap-2">
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                      log.type === 'entrada' 
                        ? 'bg-emerald-500/10 text-emerald-400' 
                        : log.type === 'saida' 
                        ? 'bg-rose-500/10 text-rose-400' 
                        : 'bg-sky-500/10 text-sky-400'
                    }`}>
                      {log.type.toUpperCase()}
                    </span>
                    <span className="text-slate-300 font-medium">
                      {log.productName} 
                      <span className="text-slate-500 text-[11px] ml-1">
                        ({log.quantity > 0 ? `+${log.quantity}` : log.quantity} {log.quantity === 1 || log.quantity === -1 ? 'unidade' : 'unidades'})
                      </span>
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-slate-500 italic">por {log.user}</span>
                    <span className="text-slate-500 font-mono text-[10px]">{log.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'previsão' && (
        <div className="space-y-6 relative z-10 transition-opacity duration-300">
          <div className="bg-slate-850 p-5 rounded-2xl border border-slate-800">
            <h4 className="font-sans font-bold text-lg text-emerald-400 flex items-center gap-2 mb-2">
              <PackageCheck className="h-5 w-5" />
              Sugestão Inteligente de Compra (Automática)
            </h4>
            <p className="text-sm text-slate-300">
              O sistema analisa constantemente as taxas de consumo e pontos críticos de sua distribuição. Abaixo estão as recomendações geradas agora com base nas suas simulações de estoque:
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {/* Procurement Order Summary Column */}
            <div className="p-4 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="text-xs font-bold text-slate-400 uppercase block tracking-wider mb-3">Ordem de Compra Necessária</span>
              
              <div className="space-y-3">
                {products.filter(p => p.stock <= p.minLimit).length === 0 ? (
                  <div className="py-8 text-center text-slate-500 text-sm">
                    ✨ Tudo perfeito! Todos os produtos e SKUs estão acima do estoque mínimo estimado. Não há sugestões de compra pendentes.
                  </div>
                ) : (
                  products.filter(p => p.stock <= p.minLimit).map(p => {
                    const recommendedQuantity = Math.max(10, (p.minLimit * 3) - p.stock);
                    const orderValue = recommendedQuantity * p.price;

                    return (
                      <div key={p.id} className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-between">
                        <div>
                          <span className="font-bold text-sm block text-slate-200">{p.name}</span>
                          <span className="text-xs text-amber-400 mt-0.5 block font-medium">Estoque atual: {p.stock} un (Abaixo do limite {p.minLimit})</span>
                          <span className="text-xs text-slate-400 block font-light">Sugestão de Compra: <strong className="text-emerald-400 font-bold">{recommendedQuantity} un</strong></span>
                        </div>
                        <div className="text-right">
                          <span className="text-xs text-slate-500 block">Custo Estimado</span>
                          <span className="text-sm font-semibold font-mono text-emerald-400">
                            {orderValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Smart logic value proposition */}
            <div className="p-5 bg-slate-850 rounded-xl border border-slate-800 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-xs font-bold text-emerald-400 uppercase block tracking-wider">Benefício da Reposição Inteligente</span>
                <p className="text-sm text-slate-300">
                  Em planilhas normais, você precisa lembrar de verificar item por item ou acaba criando fórmulas manuais pesadas.
                </p>
                <div className="space-y-2.5">
                  <div className="flex items-start gap-2.5">
                    <span className="p-1 rounded-full bg-emerald-500/10 text-emerald-400 mt-0.5 flex-shrink-0">✓</span>
                    <p className="text-xs text-slate-400"><strong className="text-slate-200">Previsibilidade Total:</strong> O EstoquePrático calcula o ritmo de vendas diário para te dizer exatamente em quantos dias o produto estará zerado.</p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="p-1 rounded-full bg-emerald-500/10 text-emerald-400 mt-0.5 flex-shrink-0">✓</span>
                    <p className="text-xs text-slate-400"><strong className="text-slate-200">Ordens de Compra em 1 Clique:</strong> Gere formulários preenchidos com produtos e quantidades de reposição prontos para encaminhar por Whatsapp para seus distribuidores cadastrados.</p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="p-1 rounded-full bg-emerald-500/10 text-emerald-400 mt-0.5 flex-shrink-0">✓</span>
                    <p className="text-xs text-slate-400"><strong className="text-slate-200">Capital Protegido:</strong> Evite adiantar pagamentos de estoque parado. Compre estritamente quando for necessário.</p>
                  </div>
                </div>
              </div>

              {/* Simulation Help Notice */}
              <div className="mt-4 pt-4 border-t border-slate-800 text-xs text-slate-500">
                💡 Dica: Volte à planilha e simule vendas exageradas de outros itens para vê-los aparecer nesta lista de sugestões de compra automaticamente!
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'giro' && (
        <div className="space-y-6 relative z-10">
          <div className="p-5 bg-slate-850 rounded-2xl border border-slate-800">
            <h4 className="font-sans font-bold text-lg text-emerald-400 flex items-center gap-2 mb-2">
              <TrendingUp className="h-5 w-5" />
              Gargalo do Estoque e Curva ABC
            </h4>
            <p className="text-sm text-slate-300">
              Visualização de giro e lucratividade para saber exatamente onde seu dinheiro está rendendo e qual capital de giro está sofrendo desvalorização silenciosa por falta de circulação.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-950/60 p-5 rounded-xl border border-slate-800">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-4">Giro de Vendas Estimado por Categoria</span>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-medium text-slate-200">Eletrônicos (Curva A - Alta Rotatividade)</span>
                    <span className="text-emerald-400 font-bold">85% giro</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full rounded-full transition-all duration-500" style={{ width: '85%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-medium text-slate-200">Acessórios (Curva B - Rotatividade Média)</span>
                    <span className="text-emerald-400 font-bold font-mono">60% giro</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-500/80 h-full rounded-full transition-all duration-500" style={{ width: '60%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-medium text-slate-200">Informática (Curva B - Ticket Médio Elevado)</span>
                    <span className="text-emerald-400 font-bold font-mono">42% giro</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-500/60 h-full rounded-full transition-all duration-500" style={{ width: '42%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-medium text-slate-200">Móveis (Curva C - Baixo Giro / Ativo de Longo Prazo)</span>
                    <span className="text-emerald-400 font-bold font-mono">18% giro</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-500/30 h-full rounded-full transition-all duration-500" style={{ width: '18%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-850 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-xs font-bold text-emerald-400 uppercase block tracking-wider">O que é a Curva ABC de Estoque?</span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Nem todos os produtos do seu estoque possuem a mesma importância financeira ou frequência de saída.
                </p>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <span className="font-mono text-xs font-bold bg-emerald-500/10 text-emerald-400 px-2.5 py-0.5 rounded-md">Classe A</span>
                    <p className="text-xs text-slate-400">Representa cerca de <strong className="text-slate-200">20% dos itens</strong>, mas responde por <strong className="text-slate-200">80% do faturamento</strong> comercial. Nunca podem ficar zerados.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-mono text-xs font-bold bg-amber-500/10 text-amber-400 px-2.5 py-0.5 rounded-md">Classe B</span>
                    <p className="text-xs text-slate-400">Produtos intermediários. Correspondem a <strong className="text-slate-200">30% dos itens</strong> e geram <strong className="text-slate-200">15% do seu faturamento</strong>.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-mono text-xs font-bold bg-slate-700/50 text-slate-300 px-2.5 py-0.5 rounded-md">Classe C</span>
                    <p className="text-xs text-slate-400">Baixo giro. Representam <strong className="text-slate-200">50% do catálogo</strong>, mas respondem por apenas <strong className="text-slate-200">5% da receita</strong>. Cuidado com excessos.</p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 p-3.5 rounded-xl border border-emerald-500/10 text-[11px] text-slate-400 mt-4 leading-normal">
                📈 <strong className="text-emerald-400 font-semibold">Gargalo Identificado:</strong> O estoque médio do seu armazém está girando a cada 32 dias. Com nosso assistente inteligente de reposições, clientes reduzem esse prazo para 19 dias, acelerando em até 2x o retorno sobre o seu investimento.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
