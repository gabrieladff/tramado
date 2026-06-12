import React, { useState, useMemo } from 'react';
import Header from '../components/Header.tsx';
import Footer from '../components/Footer.tsx';
import { movimentos, obras, artistas, Movimento, Obra } from '../data.ts';
import { Grid, List, Map, Network, ArrowRight } from 'lucide-react';

interface MovimentoEspecificoProps {
  slug?: string;
  onNavigate?: (destination: string) => void;
}

export default function MovimentoEspecifico({ slug = 'manguebeat', onNavigate }: MovimentoEspecificoProps) {
  const currentMov: Movimento = movimentos[slug] || movimentos['manguebeat'];

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filter works associated with this movement
  const relatedObras = useMemo(() => {
    return Object.values(obras).filter(
      (obra: Obra) => obra.movimento === currentMov.slug
    );
  }, [currentMov.slug]);

  // Filter artists associated with this movement based on influences / bio / timeline
  const relatedArtistas = useMemo(() => {
    return Object.values(artistas).filter(
      (art) => 
        art.influencias.includes(currentMov.nome) || 
        art.bio.includes(currentMov.nome) ||
        (art.slug === 'chico-science' && currentMov.slug === 'manguebeat') ||
        (art.slug === 'gilvan-samico' && currentMov.slug === 'armorial') ||
        (art.slug === 'mestre-gilberto' && currentMov.slug === 'armorial') ||
        (art.slug === 'aloisio-magalhaes' && currentMov.slug === 'modernismo')
    );
  }, [currentMov.nome, currentMov.slug]);

  // Color mappings
  const bgCorPrefix = (cor: string) => {
    switch (cor) {
      case 'esmalte': return 'bg-esmalte text-papel';
      case 'barro': return 'bg-barro text-papel';
      case 'mangue': return 'bg-mangue text-papel';
      case 'fogo': return 'bg-fogo text-tinta';
      case 'tinta': return 'bg-tinta text-papel-claro';
      default: return 'bg-linha text-tinta';
    }
  };

  const borderCorPrefix = (cor: string) => {
    switch (cor) {
      case 'esmalte': return 'border-esmalte';
      case 'barro': return 'border-barro';
      case 'mangue': return 'border-mangue';
      case 'fogo': return 'border-fogo';
      case 'tinta': return 'border-tinta';
      default: return 'border-linha';
    }
  };

  const textCorPrefix = (cor: string) => {
    switch (cor) {
      case 'esmalte': return 'text-esmalte';
      case 'barro': return 'text-barro';
      case 'mangue': return 'text-mangue';
      case 'fogo': return 'text-fogo';
      case 'tinta': return 'text-tinta';
      default: return 'text-tinta-suave';
    }
  };

  return (
    <div className="bg-papel-claro min-h-screen text-tinta font-sans flex flex-col">
      {/* Structural header */}
      <Header activeScreen="movimentos" onNavigate={onNavigate} />

      {/* Breadcrumb row */}
      <nav className="w-full max-w-[1280px] mx-auto px-4 md:px-16 pt-6">
        <div className="flex gap-2 text-xs font-bold uppercase tracking-[0.15em] text-tinta-muted pb-3 border-b border-linha-clara">
          <span onClick={() => onNavigate?.('movimentos')} className="hover:text-barro cursor-pointer transition-colors">MOVIMENTOS</span>
          <span>&rsaquo;</span>
          <span className="text-tinta font-extrabold">{currentMov.nome.toUpperCase()}</span>
        </div>
      </nav>

      {/* HERO BANNER SECTION (Custom background color based on movement) */}
      <section className={`${bgCorPrefix(currentMov.corDestaque)} py-16 px-4 md:px-16 relative overflow-hidden border-b border-linha`}>
        <div className="max-w-[1280px] mx-auto w-full flex flex-col justify-between min-h-[320px] relative z-2 text-left space-y-8">
          
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.18em] opacity-80">
            MOVIMENTO CULTURAL
          </span>

          <h1 className="font-archivo text-5xl md:text-[72px] font-black uppercase leading-[0.92] tracking-tighter text-white">
            {currentMov.nome}
          </h1>

          <div className="border-t border-white/20 pt-6 grid grid-cols-1 md:grid-cols-3 gap-6 font-sans text-xs">
            <div className="space-y-1">
              <span className="opacity-60 block uppercase tracking-wider text-[10px]">PERÍODO</span>
              <span className="font-bold text-sm md:text-base">{currentMov.periodo}</span>
            </div>
            <div className="space-y-1 border-y md:border-y-0 md:border-x border-white/20 py-3 md:py-0 md:px-6">
              <span className="opacity-60 block uppercase tracking-wider text-[10px]">ORIGEM GEOGRÁFICA</span>
              <span className="font-bold text-sm md:text-base">{currentMov.origem}</span>
            </div>
            <div className="space-y-1 md:pl-6">
              <span className="opacity-60 block uppercase tracking-wider text-[10px]">MANIFESTO</span>
              <span className="font-bold text-sm md:text-base italic">{currentMov.manifesto}</span>
            </div>
          </div>
        </div>

        {/* Counter floating right bottom */}
        <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 font-mono text-[10px] tracking-widest text-[#FAF7F0]/40 text-right leading-relaxed select-none">
          {currentMov.estatisticas.obras} OBRAS CATALOGADAS<br/>
          {currentMov.estatisticas.artistas} AGENTES MAPEADOS<br/>
          {currentMov.estatisticas.lacunas} LACUNAS ABERTAS
        </div>
      </section>

      {/* SECTION CONTEXTUALIZAÇÃO HISTÓRICA (Fundo Branco, 2 Colunas) */}
      <section className="bg-branco border-b border-linha py-16 px-4 md:px-16">
        <div className="max-w-[1280px] mx-auto w-full grid grid-cols-1 lg:grid-cols-10 gap-10 items-center text-left">
          
          {/* Coluna Esquerda: Contexto (60%) */}
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-archivo text-2xl md:text-[28px] font-black uppercase tracking-tight text-tinta">
              CONTEXTUALIZAÇÃO HISTÓRICA
            </h2>
            <p className="font-fraunces text-lg md:text-[19px] text-tinta-suave leading-relaxed">
              {currentMov.contextualizacao}
            </p>
          </div>

          {/* Coluna Direita: Container Visual Placeholder (40%) */}
          <div className="lg:col-span-4">
            <div className={`aspect-[4/5] rounded-[8px] border border-linha ${bgCorPrefix(currentMov.corDestaque)} p-6 flex flex-col justify-between shrink-0 relative overflow-hidden group`}>
              {currentMov.imagemHero && (
                <>
                  <img 
                    src={currentMov.imagemHero} 
                    alt={currentMov.nome} 
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/45 z-2" />
                </>
              )}
              <div className="relative z-10 flex flex-col justify-between h-full w-full">
                <span className="font-mono text-[11px] tracking-wider opacity-60 text-white">REGISTRO CURATORIAL</span>
                
                <div className="text-center p-4">
                  <span className="font-fraunces italic text-3xl font-bold text-white block">
                    {currentMov.nome}
                  </span>
                  <span className="font-sans text-[10px] uppercase tracking-widest text-[#FAF7F0] font-bold block mt-1 opacity-90">
                    HISTÓRIA VIVA
                  </span>
                </div>

                <span className="font-mono text-[9px] tracking-widest opacity-75 uppercase text-center text-white">
                  {currentMov.credito}
                </span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION MAPA DE ARTISTAS (Fundo Papel Claro) */}
      <section className="bg-papel border-b border-linha py-16 px-4 md:px-16">
        <div className="max-w-[1280px] mx-auto w-full space-y-10 text-left">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-2 border-b border-linha pb-4">
            <h2 className="font-archivo text-2xl md:text-[28px] font-black uppercase tracking-tight text-tinta">
              MAPA DE ARTISTAS E AGENTES
            </h2>
            <button 
              onClick={() => alert("Grafo de redes intelectuais e relações estéticas gerado com base em indexadores históricos.")}
              className="font-sans text-[11px] font-bold text-barro uppercase tracking-[0.16em] hover:underline"
            >
              VISUALIZAÇÃO DE REDES E INFLUÊNCIAS →
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-10 gap-10 items-start">
            
            {/* Coluna Esquerda: Placeholder de grafo (60%) */}
            <div className="lg:col-span-6 bg-branco border border-linha p-8 rounded-[8px] flex flex-col justify-between min-h-[340px]">
              {/* Graphic node schema using SVG */}
              <div className="flex-grow flex items-center justify-center p-4">
                <svg className="w-full max-w-[400px] h-48" viewBox="0 0 200 100">
                  <line x1="100" y1="50" x2="50" y2="25" stroke="#D8D2C4" strokeWidth="1" />
                  <line x1="100" y1="50" x2="150" y2="25" stroke="#D8D2C4" strokeWidth="1" />
                  <line x1="100" y1="50" x2="40" y2="75" stroke="#D8D2C4" strokeWidth="1" />
                  <line x1="100" y1="50" x2="160" y2="75" stroke="#D8D2C4" strokeWidth="1" />
                  
                  {/* Central node */}
                  <circle cx="100" cy="50" r="10" className={`fill-tinta`} />
                  <text x="100" y="54" fontSize="5" textAnchor="middle" fill="#FAF7F0" fontStyle="bold">MANIFESTO</text>
                  
                  {/* Surrounding nodes */}
                  <circle cx="50" cy="25" r="7" className={`fill-barro`} />
                  <circle cx="150" cy="25" r="7" className={`fill-esmalte`} />
                  <circle cx="40" cy="75" r="7" className={`fill-mangue`} />
                  <circle cx="160" cy="75" r="7" className={`fill-fogo`} />
                </svg>
              </div>
              <div className="font-sans text-xs text-tinta-muted text-center italic border-t border-linha-clara pt-4 mt-4">
                Nós representando canais de fomento rítmico, literaturas locais e conexões estéticas fundamentais.
              </div>
            </div>

            {/* Coluna Direita: Principais Agentes (40%) */}
            <div className="lg:col-span-4 bg-branco border border-linha p-6 rounded-[8px] space-y-6">
              <h4 className="font-archivo text-base font-black uppercase tracking-[0.12em] text-tinta border-b border-linha-clara pb-2">
                PRINCIPAIS AGENTES
              </h4>

              <div className="space-y-4">
                {relatedArtistas.length > 0 ? (
                  relatedArtistas.map((art) => (
                    <div 
                      key={art.slug}
                      onClick={() => onNavigate?.(`artista-${art.slug}`)}
                      className="flex items-center gap-3 p-3 rounded-[6px] hover:bg-papel-claro transition-colors cursor-pointer group"
                    >
                      <span className="text-barro">■</span>
                      <div className="flex-grow">
                        <span className="font-fraunces text-base font-bold text-tinta group-hover:text-barro transition-colors block">
                          {art.nome}
                        </span>
                        <span className="text-[11px] font-mono text-tinta-muted uppercase">
                          {art.datas}
                        </span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-tinta-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  ))
                ) : (
                  <div className="text-xs text-tinta-muted py-6">
                    Mestres e parceiros de fomento estão sendo mapeados cooperativamente no banco de dados.
                  </div>
                )}
              </div>

              <button 
                onClick={() => onNavigate?.('artistas')}
                className="w-full bg-papel-claro border border-linha text-tinta hover:bg-tinta hover:text-papel-claro transition-colors tracking-[0.1em] text-[11px] font-sans font-bold py-3 uppercase rounded-[6px]"
              >
                VER TODOS OS ARTISTAS →
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION LINHA DO TEMPO (Fundo Branco) */}
      <section className="bg-branco border-b border-linha py-16 px-4 md:px-16">
        <div className="max-w-[1280px] mx-auto w-full space-y-10 text-left">
          <h2 className="font-archivo text-2xl md:text-[28px] font-black uppercase tracking-tight text-tinta border-b border-linha-clara pb-4">
            LINHA DO TEMPO
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {/* Horizontal timeline line behind elements (Desktop only) */}
            <div className="hidden md:block absolute left-0 right-0 top-[28px] h-[1px] bg-linha z-1"></div>

            {currentMov.timeline && currentMov.timeline.length > 0 ? (
              currentMov.timeline.map((step, idx) => (
                <article key={idx} className="relative z-2 bg-branco pt-6 md:pt-10 flex flex-col justify-between">
                  {/* Timeline dot marker */}
                  <div className="hidden md:block absolute top-[24px] left-0 w-3 h-3 bg-barro rounded-full border border-branco"></div>
                  
                  <div className="space-y-4">
                    <span className="font-archivo text-3xl md:text-[36px] font-black text-tinta block tracking-tighter">
                      {step.year}
                    </span>
                    <h4 className="font-fraunces text-base font-bold text-barro leading-tight">
                      {step.title || 'Marco de Ação'}
                    </h4>
                    <p className="font-sans text-xs text-tinta-suave leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </article>
              ))
            ) : (
              <div className="text-xs text-tinta-muted">Linha do tempo histórica detalhada em catalogação.</div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION OBRAS REPRESENTATIVAS (Fundo Papel Claro) */}
      <section className="bg-papel-claro border-b border-linha py-16 px-4 md:px-16">
        <div className="max-w-[1280px] mx-auto w-full space-y-10 text-left">
          <div className="flex justify-between items-center border-b border-linha pb-4">
            <h2 className="font-archivo text-2xl md:text-[28px] font-black uppercase tracking-tight text-tinta">
              OBRAS REPRESENTATIVAS
            </h2>
            
            {/* Grid/Lista view mode toggle */}
            <div className="flex border border-linha rounded-[6px] overflow-hidden bg-branco">
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-2 transition-colors ${viewMode === 'grid' ? 'bg-tinta text-papel-claro' : 'text-tinta-muted hover:bg-papel-claro'}`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={`p-2 transition-colors ${viewMode === 'list' ? 'bg-tinta text-papel-claro' : 'text-tinta-muted hover:bg-papel-claro'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Grid display mode */}
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedObras.length > 0 ? (
                relatedObras.map((obra) => (
                  <article 
                    key={obra.slug}
                    onClick={() => onNavigate?.(`obra-${obra.slug}`)}
                    className="bg-branco border border-linha hover:border-tinta transition-all duration-200 group cursor-pointer rounded-[8px] overflow-hidden flex flex-col justify-between h-full"
                  >
                    <div className={`aspect-[4/3] bg-linha relative flex items-center justify-center p-4`}>
                      <span className="font-fraunces italic text-sm text-tinta-suave text-center block">
                        {obra.titulo}
                      </span>
                    </div>
                    <div className="p-4 space-y-2">
                      <h4 className="font-fraunces text-base font-bold text-tinta group-hover:text-barro truncate">
                        {obra.titulo}
                      </h4>
                      <p className="font-sans text-xs text-tinta-suave">
                        {obra.autor} · {obra.ano}
                      </p>
                    </div>
                  </article>
                ))
              ) : (
                <div className="col-span-4 text-center py-10 font-sans text-xs text-tinta-muted">
                  Nenhuma obra indexada diretamente para este movimento ainda.
                </div>
              )}
            </div>
          ) : (
            /* List display mode */
            <div className="bg-branco border border-linha rounded-[8px] divide-y divide-linha-clara overflow-hidden">
              {relatedObras.map((obra) => (
                <div 
                  key={obra.slug}
                  onClick={() => onNavigate?.(`obra-${obra.slug}`)}
                  className="p-4 hover:bg-papel-claro cursor-pointer transition-colors flex justify-between items-center text-xs group"
                >
                  <div className="space-y-0.5">
                    <span className="font-bold text-tinta text-sm block group-hover:text-barro transition-colors">{obra.titulo}</span>
                    <span className="text-tinta-suave italic">{obra.autor} · {obra.ano}</span>
                  </div>
                  <span className="font-sans text-[10px] uppercase font-bold tracking-[0.1em] text-tinta-muted">
                    ID: {obra.idOriginal}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CONEXÕES EXTERNAS */}
      <section className="bg-branco py-16 px-4 md:px-16 border-b border-linha">
        <div className="max-w-[1280px] mx-auto w-full space-y-6 text-left">
          <h2 className="font-archivo text-2xl md:text-[28px] font-black uppercase tracking-tight text-tinta">
            CONEXÕES EXTERNAS
          </h2>

          <div className="flex flex-wrap gap-4 pt-2">
            {currentMov.conexoes && currentMov.conexoes.map((cx, idx) => (
              <span 
                key={idx}
                className="bg-papel border border-linha text-tinta font-sans font-bold text-xs uppercase tracking-[0.18em] px-6 py-4 rounded-[6px] hover:border-barro hover:text-barro transition-all cursor-pointer select-none"
              >
                ⚭ {cx}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Shared Footer component */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
