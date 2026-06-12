import React, { useState, useMemo } from 'react';
import Header from '../components/Header.tsx';
import Footer from '../components/Footer.tsx';
import { movimentos, Movimento } from '../data.ts';
import { Clock, MapPin, Share2 } from 'lucide-react';

interface MovimentosProps {
  onNavigate?: (destination: string) => void;
}

export default function Movimentos({ onNavigate }: MovimentosProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');

  const movementsList = useMemo(() => Object.values(movimentos), []);

  const filteredMovements = useMemo(() => {
    if (selectedCategory === 'Todos') return movementsList;
    if (selectedCategory === 'Patrimônios Imateriais') {
      return movementsList.filter(m => m.categoria === 'PATRIMÔNIO IMATERIAL' || m.slug === 'frevo');
    }
    if (selectedCategory === 'Artes Plásticas') {
      return movementsList.filter(m => m.categoria.includes('ARTES PLÁSTICAS') || m.categoria.includes('PINTURA'));
    }
    if (selectedCategory === 'Música') {
      return movementsList.filter(m => m.categoria.includes('MÚSICA') || m.slug === 'frevo');
    }
    if (selectedCategory === 'Teatro') {
      return movementsList.filter(m => m.slug === 'mamulengo');
    }
    if (selectedCategory === 'Design e Cultura Visual') {
      return movementsList.filter(m => m.categoria.includes('DESIGN') || m.categoria.includes('GRÁFICAS'));
    }
    if (selectedCategory === 'Literatura') {
      return movementsList.filter(m => m.categoria.includes('LITERATURA'));
    }
    return movementsList;
  }, [movementsList, selectedCategory]);

  // Color mappings based on part 1 & part 3 instructions
  const getCorDestaqueClass = (cor: string) => {
    switch (cor) {
      case 'barro':
        return 'bg-barro text-papel border-barro';
      case 'esmalte':
        return 'bg-esmalte text-papel border-esmalte';
      case 'fogo':
        return 'bg-fogo text-tinta border-fogo';
      case 'mangue':
        return 'bg-mangue text-papel border-mangue';
      case 'tinta':
        return 'bg-tinta text-papel-claro border-tinta';
      default:
        return 'bg-linha text-tinta border-linha';
    }
  };

  return (
    <div className="bg-papel-claro min-h-screen text-tinta font-sans flex flex-col">
      {/* Navbar header */}
      <Header activeScreen="movimentos" onNavigate={onNavigate} />

      {/* Hero section */}
      <section className="bg-papel border-b border-linha relative py-16 px-4 md:px-16 overflow-hidden">
        {/* SVG Renda Renascença pattern */}
        <svg width="100%" height="100%" preserveAspectRatio="none"
             className="absolute top-0 left-0 opacity-10 pointer-events-none z-1"
             aria-hidden="true">
          <defs>
            <pattern id="renascenca_movs" x="0" y="0" width="80" height="80"
                     patternUnits="userSpaceOnUse">
              <circle cx="40" cy="40" r="18" fill="none" stroke="#1A1A1A"
                      strokeWidth="0.8"/>
              <circle cx="40" cy="40" r="6" fill="none" stroke="#1A1A1A"
                      strokeWidth="0.8"/>
              <path d="M 40 22 L 40 4 M 40 58 L 40 76 M 22 40 L 4 40
                       M 58 40 L 76 40" stroke="#1A1A1A" strokeWidth="0.8"/>
              <path d="M 27 27 L 14 14 M 53 27 L 66 14 M 27 53 L 14 66
                       M 53 53 L 66 66" stroke="#1A1A1A" strokeWidth="0.6"/>
              <circle cx="0" cy="0" r="3" fill="#1A1A1A"/>
              <circle cx="80" cy="0" r="3" fill="#1A1A1A"/>
              <circle cx="0" cy="80" r="3" fill="#1A1A1A"/>
              <circle cx="80" cy="80" r="3" fill="#1A1A1A"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#renascenca_movs)"/>
        </svg>

        {/* Content */}
        <div className="max-w-[1280px] mx-auto w-full relative z-2 space-y-8 text-left">
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-tinta-muted">
            O QUE VOCÊ ENCONTRA AQUI
          </span>
          
          <div className="space-y-4">
            <h1 className="font-archivo text-4xl md:text-[72px] font-black uppercase leading-[0.92] tracking-tighter text-tinta">
              MOVIMENTOS CULTURAIS<br/>
              PERNAMBUCANOS
            </h1>
            <p className="font-fraunces italic text-base md:text-[18px] text-tinta-suave max-w-2xl leading-relaxed">
              Pernambuco é um dos territórios brasileiros mais férteis em movimentos artísticos e culturais. Do frevo do final do século XIX ao Manguebeat dos anos 1990, esta seção reúne os principais movimentos que moldaram a identidade visual, sonora e literária do estado — cada um com manifesto, linha do tempo, artistas fundadores e obras representativas.
            </p>
          </div>

          <div className="border-t border-linha pt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-1">
              <span className="font-archivo text-4xl md:text-[48px] font-black text-barro block">12+</span>
              <span className="font-sans text-xs font-bold text-tinta-muted uppercase tracking-wider">Movimentos catalogados</span>
            </div>
            <div className="space-y-1 border-y md:border-y-0 md:border-x border-linha py-4 md:py-0 md:px-6">
              <span className="font-archivo text-4xl md:text-[48px] font-black text-barro block">8</span>
              <span className="font-sans text-xs font-bold text-tinta-muted uppercase tracking-wider">Patrimônios reconhecidos pelo Iphan/UNESCO</span>
            </div>
            <div className="space-y-1 md:pl-6">
              <span className="font-archivo text-4xl md:text-[48px] font-black text-barro block">200+</span>
              <span className="font-sans text-xs font-bold text-tinta-muted uppercase tracking-wider">Artistas e mestres mapeados</span>
            </div>
          </div>
        </div>
      </section>

      {/* Como navegar section (fundo papel claro) */}
      <section className="bg-papel-claro border-b border-linha py-16 px-4 md:px-16">
        <div className="max-w-[1280px] mx-auto w-full space-y-10 text-left">
          <h2 className="font-archivo text-2xl md:text-[28px] font-black uppercase tracking-tight text-tinta">
            COMO NAVEGAR NESTA SEÇÃO
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="bg-branco border border-linha rounded-[8px] p-6 space-y-4">
              <div className="bg-papel rounded-full w-10 h-10 flex items-center justify-center text-tinta shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-archivo text-sm font-black uppercase tracking-wide text-tinta">POR PERÍODO</h4>
                <p className="font-sans text-xs text-tinta-suave leading-relaxed">
                  Do final do século XIX (Frevo) à cena contemporânea, organizado em linha do tempo navegável.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-branco border border-linha rounded-[8px] p-6 space-y-4">
              <div className="bg-papel rounded-full w-10 h-10 flex items-center justify-center text-tinta shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-archivo text-sm font-black uppercase tracking-wide text-tinta">POR TERRITÓRIO</h4>
                <p className="font-sans text-xs text-tinta-suave leading-relaxed">
                  Movimentos do Recife metropolitano, Zona da Mata, Agreste e Sertão.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-branco border border-linha rounded-[8px] p-6 space-y-4">
              <div className="bg-papel rounded-full w-10 h-10 flex items-center justify-center text-tinta shrink-0">
                <Share2 className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-archivo text-sm font-black uppercase tracking-wide text-tinta">POR CONEXÃO</h4>
                <p className="font-sans text-xs text-tinta-suave leading-relaxed">
                  Cada movimento traz seus diálogos com outros — locais e globais — em mapas de influência.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filtros rápidos section */}
      <section className="bg-branco border-b border-linha py-6 px-4 md:px-16 sticky top-[72px] z-40 shadow-sm">
        <div className="max-w-[1280px] mx-auto w-full flex flex-wrap gap-2 items-center">
          <span className="font-sans text-[11px] font-bold text-tinta-muted uppercase tracking-[0.16em] mr-4 hidden md:inline">
            FILTROS DE SEGMENTO:
          </span>
          {['Todos', 'Patrimônios Imateriais', 'Artes Plásticas', 'Música', 'Teatro', 'Design e Cultura Visual', 'Literatura'].map(cat => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`py-2 px-4 rounded-full text-xs font-semibold cursor-pointer border transition-all ${
                  isActive 
                    ? 'bg-tinta text-papel border-tinta'
                    : 'bg-transparent text-tinta-suave border-linha hover:border-tinta'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* Grid of movements (3x2 layout) */}
      <section className="bg-papel-claro py-16 px-4 md:px-16 border-b border-linha">
        <div className="max-w-[1280px] mx-auto w-full space-y-10 text-left">
          <div className="border-b border-linha-clara pb-4">
            <h3 className="font-archivo text-2xl font-black uppercase tracking-tight text-tinta">
              MOVIMENTOS EM DESTAQUE ({filteredMovements.length})
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredMovements.map((mov: Movimento) => {
              const corTheme = getCorDestaqueClass(mov.corDestaque);
              return (
                <article
                  key={mov.slug}
                  onClick={() => onNavigate?.(`movimento-${mov.slug}`)}
                  className="bg-branco border border-linha rounded-[8px] hover:border-tinta transition-all duration-200 cursor-pointer overflow-hidden flex flex-col justify-between h-full group"
                >
                  {/* Aspect 16:9 banner preview */}
                  <div className={`aspect-[16/9] ${corTheme} relative p-5 flex flex-col justify-between overflow-hidden`}>
                    {mov.imagemHero && (
                      <>
                        <img 
                          src={mov.imagemHero} 
                          alt={mov.nome} 
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/45 z-[1]" />
                      </>
                    )}
                    <div className="relative z-10 flex flex-col justify-between h-full w-full">
                      <span className="font-sans text-[10px] font-bold uppercase tracking-[0.18em] opacity-90 text-white">
                        {mov.periodo}
                      </span>
                      
                      <span className="font-archivo text-3xl font-black uppercase tracking-tight leading-none block text-white">
                        {mov.nome.toUpperCase().replace('MOVIMENTO ', '').replace('TEATRO DE BONECOS ', '').replace('CULTURA DO ', '')}
                      </span>

                      <span className="font-mono text-[9px] tracking-widest absolute bottom-0 right-0 opacity-60 uppercase text-white pointer-events-none">
                        REGISTRO HISTÓRICO
                      </span>
                    </div>
                  </div>

                  {/* Text Details */}
                  <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-sans text-[11px] font-bold uppercase text-tinta-muted tracking-[0.16em]">
                        <span>{mov.categoria}</span>
                      </div>
                      
                      <p className="font-fraunces text-base text-tinta-suave leading-relaxed line-clamp-3">
                        {mov.contextualizacao}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-dashed border-linha-clara flex justify-between items-center text-mono text-[10px]">
                      <span className="text-tinta-muted">
                        {mov.estatisticas.obras} OBRAS · {mov.estatisticas.artistas} AGENTES
                      </span>
                      <span className="font-sans font-bold text-barro uppercase tracking-[0.12em] opacity-0 group-hover:opacity-100 transition-opacity">
                        EXPLORAR →
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="text-center pt-8">
            <button 
              onClick={() => alert("Todos os movimentos históricos já foram filtrados e exibidos acima.")}
              className="bg-tinta text-papel-claro hover:bg-barro transition-colors px-10 py-4 rounded-[6px] font-sans font-bold text-xs uppercase tracking-[0.16em] active:scale-[0.98]"
            >
              VER TODOS OS MOVIMENTOS
            </button>
          </div>
        </div>
      </section>

      {/* Curiosidade block (Part 4) */}
      <section className="bg-tinta text-papel-claro py-16 px-6 md:px-16 text-center space-y-6">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-fogo">
            CURIOSIDADE
          </span>
          <blockquote className="font-fraunces italic text-2xl md:text-[32px] leading-relaxed text-white max-w-[720px] mx-auto">
            &ldquo;A imagem-símbolo do Manguebeat, descrita por Fred Zero Quatro no manifesto, não é um caranguejo — é uma antena parabólica fincada na lama.&rdquo;
          </blockquote>
          <cite className="font-sans text-xs font-bold text-papel-claro/80 uppercase tracking-[0.16em] block pt-2">
            — MANIFESTO &ldquo;CARANGUEJOS COM CÉREBRO&rdquo;, 1992
          </cite>
        </div>
      </section>

      {/* Reusable footer */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
