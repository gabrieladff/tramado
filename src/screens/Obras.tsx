import React, { useState, useMemo } from 'react';
import Header from '../components/Header.tsx';
import Footer from '../components/Footer.tsx';
import { obras, Obra } from '../data.ts';
import { Search, SlidersHorizontal } from 'lucide-react';

interface ObrasProps {
  onNavigate?: (destination: string) => void;
}

export default function Obras({ onNavigate }: ObrasProps) {
  // Filters state
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<'Recent', 'AZ', 'Relevance'>('Recent');
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedMovements, setSelectedMovements] = useState<string[]>([]);
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [selectedStatus, setSelectedStatus] = useState<string[]>([]);
  const [periodRange, setPeriodRange] = useState<number>(2026);
  const [itemsToShow, setItemsToShow] = useState<number>(6);

  const allObrasList = useMemo(() => Object.values(obras), []);

  const handleTypeToggle = (type: string) => {
    setSelectedTypes(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const handleMovementToggle = (mov: string) => {
    setSelectedMovements(prev => 
      prev.includes(mov) ? prev.filter(m => m !== mov) : [...prev, mov]
    );
  };

  const handleRegionToggle = (reg: string) => {
    setSelectedRegions(prev => 
      prev.includes(reg) ? prev.filter(r => r !== reg) : [...prev, reg]
    );
  };

  const handleStatusToggle = (stat: string) => {
    setSelectedStatus(prev => 
      prev.includes(stat) ? prev.filter(s => s !== stat) : [...prev, stat]
    );
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSortOption('Recent');
    setSelectedTypes([]);
    setSelectedMovements([]);
    setSelectedRegions([]);
    setSelectedStatus([]);
    setPeriodRange(2026);
    setItemsToShow(6);
  };

  // Category visual themes matching Part 1
  const getCategoryThemeColors = (category: string) => {
    switch (category) {
      case 'escultura':
        return { bg: 'bg-barro', textEyebrow: 'text-papel', textBadge: 'text-tinta', badgeBg: 'bg-papel' };
      case 'xilogravura':
        return { bg: 'bg-papel', textEyebrow: 'text-tinta', textBadge: 'text-papel', badgeBg: 'bg-tinta' };
      case 'musica':
        return { bg: 'bg-esmalte', textEyebrow: 'text-papel', textBadge: 'text-tinta', badgeBg: 'bg-fogo' };
      case 'pintura':
        return { bg: 'bg-tinta', textEyebrow: 'text-papel', textBadge: 'text-tinta', badgeBg: 'bg-papel-claro' };
      case 'manuscritos':
        return { bg: 'bg-papel-claro', textEyebrow: 'text-tinta', textBadge: 'text-papel', badgeBg: 'bg-tinta' };
      default:
        return { bg: 'bg-linha', textEyebrow: 'text-tinta', textBadge: 'text-tinta', badgeBg: 'bg-branco' };
    }
  };

  // Filter & sort logic
  const filteredObras = useMemo(() => {
    let list = [...allObrasList];

    // Free text search (matches title or artist)
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      list = list.filter(item => 
        item.titulo.toLowerCase().includes(q) || 
        item.autor.toLowerCase().includes(q)
      );
    }

    // Types mapping to tags
    if (selectedTypes.length > 0) {
      list = list.filter(item => {
        const catMap: Record<string, string> = {
          'Pintura': 'pintura',
          'Escultura': 'escultura',
          'Gravura': 'xilogravura',
          'Cerâmica': 'escultura', // Ceramics fall into sculpture colors
          'Fotografia': 'musica', // Or treat generally
          'Cordel': 'xilogravura',
          'Partitura': 'manuscritos',
          'Objeto ritual': 'escultura'
        };
        const currentMapped = catMap[selectedTypes[0]]; // Simplify for prototype or support any
        return selectedTypes.some(selectedType => {
          const expectedCategory = catMap[selectedType];
          return expectedCategory ? item.categoria === expectedCategory : false;
        });
      });
    }

    // Movements mapping
    if (selectedMovements.length > 0) {
      list = list.filter(item => {
        return selectedMovements.some(mov => {
          const slugifiedMov = mov.toLowerCase().replace(/ /g, '-');
          if (slugifiedMov === 'armorial') return item.movimento === 'armorial' || item.movimento === 'mestre-vitalino';
          if (slugifiedMov === 'ateliê-coletivo') return item.movimento === 'atelie-coletivo';
          return item.movimento === slugifiedMov;
        });
      });
    }

    // Regions mapping
    if (selectedRegions.length > 0) {
      list = list.filter(item => {
        // Mock region mappings based on author
        return selectedRegions.some(reg => {
          if (reg === 'Sertão') return item.autorSlug === 'mestre-vitalino' || item.autorSlug === 'j-borges';
          if (reg === 'Agreste') return item.autorSlug === 'mestre-vitalino' || item.autorSlug === 'j-borges';
          if (reg === 'RMR') return item.autorSlug !== 'j-borges' && item.autorSlug !== 'mestre-vitalino';
          return true;
        });
      });
    }

    // Conservação mapping
    if (selectedStatus.length > 0) {
      list = list.filter(item => {
        return selectedStatus.some(stat => {
          const mapStat: Record<string, string> = {
            'Bem documentada': 'bem-documentada',
            'Fragmentária': 'fragmentaria',
            'Só notícia': 'so-noticia'
          };
          return item.estadoConservacao === mapStat[stat];
        });
      });
    }

    // Period Range (made <= periodRange)
    list = list.filter(item => item.ano <= periodRange);

    // Sorting options
    if (sortOption === 'Recent') {
      list.sort((a, b) => b.ano - a.ano);
    } else if (sortOption === 'AZ') {
      list.sort((a, b) => a.titulo.localeCompare(b.titulo));
    } else if (sortOption === 'Relevance') {
      // Prioritize patrimonio then year
      list.sort((a, b) => {
        if (a.patrimonio && !b.patrimonio) return -1;
        if (!a.patrimonio && b.patrimonio) return 1;
        return b.ano - a.ano;
      });
    }

    return list;
  }, [allObrasList, searchQuery, selectedTypes, selectedMovements, selectedRegions, selectedStatus, periodRange, sortOption]);

  const visibleObras = useMemo(() => {
    return filteredObras.slice(0, itemsToShow);
  }, [filteredObras, itemsToShow]);

  return (
    <div className="bg-papel-claro min-h-screen text-tinta font-sans flex flex-col">
      {/* Navbar header */}
      <Header activeScreen="obras" onNavigate={onNavigate} />

      {/* Main Container */}
      <main className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-16 py-12 space-y-12">
        {/* Top Header */}
        <section className="bg-papel-claro space-y-2">
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-tinta-muted">
            ACERVO
          </span>
          <h1 className="font-archivo text-4xl md:text-[56px] font-black uppercase leading-tight tracking-tight text-tinta">
            ACERVO DE OBRAS
          </h1>
          <p className="font-fraunces italic text-lg md:text-xl text-tinta-suave">
            1.240 obras catalogadas no sistema de preservação cultural de Pernambuco.
          </p>
        </section>

        {/* Two Columns Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* STICKY FILTERS COLUMN (LEFT) - 320px equivalents */}
          <aside className="lg:col-span-4 bg-branco border border-linha p-6 rounded-[8px] space-y-6 sticky top-24 self-start max-h-[85vh] overflow-y-auto timeline-scroll">
            
            {/* Header row */}
            <div className="flex items-center justify-between border-b border-linha pb-3">
              <span className="font-sans text-xs font-bold uppercase tracking-[0.15em] text-tinta flex items-center gap-2">
                <SlidersHorizontal className="w-3.5 h-3.5" /> FILTROS DE PESQUISA
              </span>
              <button 
                onClick={clearFilters}
                className="font-sans text-[10px] font-bold text-barro uppercase tracking-[0.1em] hover:underline"
              >
                LIMPAR TUDO
              </button>
            </div>

            {/* Buscar */}
            <div className="space-y-2">
              <label className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-tinta-muted block">
                BUSCA LIVRE
              </label>
              <div className="relative">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Nome de obra, artista, instituição..." 
                  className="w-full bg-branco border border-linha px-4 py-3 text-sm text-tinta focus:border-barro focus:outline-none transition-colors"
                />
                <Search className="w-4 h-4 text-tinta-muted absolute right-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {/* Ordenar por Toggle de 3 Estados */}
            <div className="space-y-2">
              <label className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-tinta-muted block">
                ORDENAR POR
              </label>
              <div className="grid grid-cols-3 border border-linha rounded-[6px] overflow-hidden bg-papel-claro">
                <button
                  onClick={() => setSortOption('Recent')}
                  className={`text-[10px] font-bold uppercase tracking-wider py-2.5 transition-colors ${
                    sortOption === 'Recent' ? 'bg-tinta text-papel-claro' : 'text-tinta-suave hover:bg-linha-clara'
                  }`}
                >
                  Recentes
                </button>
                <button
                  onClick={() => setSortOption('AZ')}
                  className={`text-[10px] font-bold uppercase tracking-wider py-2.5 transition-colors border-x border-linha ${
                    sortOption === 'AZ' ? 'bg-tinta text-papel-claro' : 'text-tinta-suave hover:bg-linha-clara'
                  }`}
                >
                  A-Z
                </button>
                <button
                  onClick={() => setSortOption('Relevance')}
                  className={`text-[10px] font-bold uppercase tracking-wider py-2.5 transition-colors ${
                    sortOption === 'Relevance' ? 'bg-tinta text-papel-claro' : 'text-tinta-suave hover:bg-linha-clara'
                  }`}
                >
                  Relevância
                </button>
              </div>
            </div>

            {/* Tipo de Arte (Pílulas de Seleção Múltipla) */}
            <div className="space-y-2.5">
              <label className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-tinta-muted block">
                TIPO DE ARTE
              </label>
              <div className="flex flex-wrap gap-2">
                {['Pintura', 'Escultura', 'Gravura', 'Cerâmica', 'Fotografia', 'Desenho', 'Cordel', 'Partitura', 'Objeto ritual'].map(type => {
                  const isActive = selectedTypes.includes(type);
                  return (
                    <button
                      key={type}
                      onClick={() => handleTypeToggle(type)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                        isActive 
                          ? 'bg-tinta text-papel-claro border-tinta' 
                          : 'bg-transparent text-tinta-suave border-linha hover:border-tinta'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Movimento Section (Checkboxes) */}
            <div className="space-y-2 pt-2 border-t border-linha-clara">
              <label className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-tinta-muted block">
                MOVIMENTO CULTURAL
              </label>
              <div className="space-y-2">
                {['Armorial', 'Modernismo', 'Ateliê Coletivo', 'Manguebeat', 'Arte Popular', 'Geração Independente'].map(mov => {
                  const checked = selectedMovements.includes(mov);
                  return (
                    <label key={mov} className="flex items-center gap-3 cursor-pointer select-none group">
                      <div className="relative flex items-center">
                        <input 
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleMovementToggle(mov)}
                          className="w-[18px] h-[18px] border border-tinta rounded-none appearance-none cursor-pointer checked:bg-tinta checked:border-tinta focus:outline-none"
                        />
                        {checked && (
                          <span className="absolute inset-0 flex items-center justify-center text-papel-claro text-[10px] pointer-events-none">
                            ✓
                          </span>
                        )}
                      </div>
                      <span className="font-sans text-xs font-semibold text-tinta group-hover:text-barro transition-colors">
                        {mov}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Região (Checkboxes) */}
            <div className="space-y-2 pt-2 border-t border-linha-clara">
              <label className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-tinta-muted block">
                REGIÃO DE PERNAMBUCO
              </label>
              <div className="space-y-2">
                {['RMR', 'Agreste', 'Sertão', 'Zona da Mata'].map(reg => {
                  const checked = selectedRegions.includes(reg);
                  return (
                    <label key={reg} className="flex items-center gap-3 cursor-pointer select-none group">
                      <div className="relative flex items-center">
                        <input 
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleRegionToggle(reg)}
                          className="w-[18px] h-[18px] border border-tinta rounded-none appearance-none cursor-pointer checked:bg-tinta checked:border-tinta focus:outline-none"
                        />
                        {checked && (
                          <span className="absolute inset-0 flex items-center justify-center text-papel-claro text-[10px] pointer-events-none">
                            ✓
                          </span>
                        )}
                      </div>
                      <span className="font-sans text-xs font-semibold text-tinta group-hover:text-barro transition-colors">
                        {reg === 'RMR' ? 'Região Metropolitana (RMR)' : reg}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Conservação (Checkboxes) */}
            <div className="space-y-2 pt-2 border-t border-linha-clara">
              <label className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-tinta-muted block">
                ESTADO DE CONSERVAÇÃO
              </label>
              <div className="space-y-2">
                {['Bem documentada', 'Fragmentária', 'Só notícia'].map(stat => {
                  const checked = selectedStatus.includes(stat);
                  return (
                    <label key={stat} className="flex items-center gap-3 cursor-pointer select-none group">
                      <div className="relative flex items-center">
                        <input 
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleStatusToggle(stat)}
                          className="w-[18px] h-[18px] border border-tinta rounded-none appearance-none cursor-pointer checked:bg-tinta checked:border-tinta focus:outline-none"
                        />
                        {checked && (
                          <span className="absolute inset-0 flex items-center justify-center text-papel-claro text-[10px] pointer-events-none">
                            ✓
                          </span>
                        )}
                      </div>
                      <span className="font-sans text-xs font-semibold text-tinta group-hover:text-barro transition-colors">
                        {stat}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Period Slider Range */}
            <div className="space-y-3 pt-2 border-t border-linha-clara">
              <div className="flex justify-between items-center">
                <label className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-tinta-muted">
                  PERÍODO
                </label>
                <span className="font-mono text-xs text-tinta-suave font-bold">Até {periodRange}</span>
              </div>
              <input 
                type="range"
                min="1900"
                max="2026"
                value={periodRange}
                onChange={(e) => setPeriodRange(Number(e.target.value))}
                className="w-full accent-barro h-1 bg-linha appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-tinta-muted font-mono">
                <span>1900</span>
                <span>Anos 2020</span>
              </div>
            </div>

          </aside>

          {/* GRID OF ART PIECES (RIGHT) - Grid 3xN split */}
          <section className="lg:col-span-8 space-y-10">
            {visibleObras.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleObras.map((obra: Obra) => {
                  const design = getCategoryThemeColors(obra.categoria);
                  return (
                    <article 
                      key={obra.slug}
                      onClick={() => onNavigate?.(`obra-${obra.slug}`)}
                      className="bg-branco border border-linha hover:border-tinta transition-all duration-200 group cursor-pointer rounded-[8px] overflow-hidden flex flex-col h-full"
                    >
                      {/* Image representation container */}
                      <div className={`aspect-[4/3] ${design.bg} relative flex items-center justify-center p-4 transition-all duration-300 overflow-hidden`}>
                        {obra.imagem ? (
                          <>
                            <img 
                              src={obra.imagem} 
                              alt={obra.titulo} 
                              referrerPolicy="no-referrer"
                              className="absolute inset-0 w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                            />
                            <div className="absolute inset-0 bg-black/15 group-hover:bg-black/10 transition-colors z-2" />
                            
                            <span className="absolute top-4 left-4 z-10 font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-white bg-black/50 px-2 py-0.5 rounded">
                              {obra.categoria}
                            </span>

                            <span className="absolute top-4 right-4 z-10 px-2 py-0.5 rounded-[4px] font-sans text-[9px] font-bold uppercase tracking-[0.08em] bg-white text-tinta">
                              {obra.estadoConservacao.replace('-', ' ')}
                            </span>

                            <span className="absolute bottom-4 right-4 z-10 font-mono text-[9px] tracking-widest text-[#FAF7F0] bg-black/50 px-1.5 py-0.5 rounded">
                              {obra.credito || 'Registro visual'}
                            </span>
                          </>
                        ) : (
                          <>
                            <span className={`absolute top-4 left-4 font-sans text-[10px] font-bold uppercase tracking-[0.18em] ${design.textEyebrow}`}>
                              {obra.categoria}
                            </span>

                            <span className={`absolute top-4 right-4 px-2 py-0.5 rounded-[4px] font-sans text-[9px] font-bold uppercase tracking-[0.08em] ${design.badgeBg} ${design.textBadge}`}>
                              {obra.estadoConservacao.replace('-', ' ')}
                            </span>

                            <div className="text-center p-4">
                              <span className={`font-fraunces italic text-base leading-snug block ${design.textEyebrow}`}>
                                {obra.titulo}
                              </span>
                            </div>

                            <span className="absolute bottom-4 right-4 font-mono text-[9px] tracking-widest text-[#1a1a1a]/60 font-medium">
                              AGUARDA IMAGEM
                            </span>
                          </>
                        )}
                      </div>

                      {/* Info block below */}
                      <div className="p-4 flex-grow flex flex-col justify-between space-y-3">
                        <div className="space-y-1">
                          <h4 className="font-fraunces text-lg font-bold leading-tight text-tinta group-hover:text-barro transition-colors line-clamp-2">
                            {obra.titulo}
                          </h4>
                          <p className="font-sans text-xs text-tinta-suave">
                            {obra.autor} · {obra.ano}
                          </p>
                        </div>
                        <div className="pt-2 border-t border-dashed border-linha-clara flex justify-between items-center">
                          <span className="font-mono text-[10px] tracking-wider text-tinta-muted">
                            ID: {obra.idOriginal}
                          </span>
                          <span className="font-sans text-[11px] font-bold uppercase text-barro tracking-[0.1em] opacity-0 group-hover:opacity-100 transition-opacity">
                            Ver →
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="border border-dashed border-linha rounded-[8px] bg-branco p-16 text-center space-y-4">
                <span className="text-4xl block">🔍</span>
                <h3 className="font-fraunces text-xl font-bold text-tinta">Nenhuma obra elegível para este filtro</h3>
                <p className="font-sans text-sm text-tinta-muted max-w-sm mx-auto">
                  Tente alterar os termos da pesquisa, as categorias e tags, ou limpe todos os filtros para reiniciar o catálogo.
                </p>
                <button 
                  onClick={clearFilters}
                  className="bg-tinta text-papel-claro hover:bg-barro px-5 py-3 rounded-[6px] font-sans font-bold text-xs uppercase tracking-[0.16em]"
                >
                  RESTAURAR BUSCA
                </button>
              </div>
            )}

            {/* Pagination / Loaded indicators */}
            <div className="flex flex-col items-center justify-center pt-8 border-t border-linha-clara space-y-6">
              <div className="font-mono text-xs text-tinta-muted">
                Exibindo {visibleObras.length} de {filteredObras.length} obras catalogadas
              </div>

              {/* Paginação de Página */}
              <div className="flex gap-1.5 justify-center items-center font-sans tracking-wide">
                <button className="px-3 py-1.5 border border-linha bg-branco text-tinta hover:border-tinta text-xs font-semibold rounded-[4px] cursor-pointer">&lsaquo;</button>
                <button className="px-3.5 py-1.5 bg-tinta text-papel-claro text-xs font-bold rounded-[4px]">1</button>
                <button className="px-3.5 py-1.5 border border-transparent hover:bg-linha-clara text-tinta-suave text-xs font-semibold rounded-[4px]">2</button>
                <button className="px-3.5 py-1.5 border border-transparent hover:bg-linha-clara text-tinta-suave text-xs font-semibold rounded-[4px]">3</button>
                <span className="px-2 text-tinta-muted">...</span>
                <button className="px-3 py-1.5 border border-linha bg-branco text-tinta hover:border-tinta text-xs font-semibold rounded-[4px] cursor-pointer">42</button>
                <button className="px-3 py-1.5 border border-linha bg-branco text-tinta hover:border-tinta text-xs font-semibold rounded-[4px] cursor-pointer">&rsaquo;</button>
              </div>

              {filteredObras.length > visibleObras.length && (
                <button 
                  onClick={() => setItemsToShow(prev => prev + 6)}
                  className="bg-tinta hover:bg-barro text-papel-claro py-3.5 px-8 rounded-[6px] text-xs font-bold uppercase tracking-[0.16em]"
                >
                  CARREGAR MAIS OBRAS
                </button>
              )}
            </div>
          </section>

        </div>
      </main>

      {/* Footer reusable row */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
