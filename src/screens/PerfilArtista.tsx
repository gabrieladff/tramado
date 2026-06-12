import React, { useState, useMemo } from 'react';
import Header from '../components/Header.tsx';
import Footer from '../components/Footer.tsx';
import { artistas, obras, Obra, Artista } from '../data.ts';
import { Play, Pause, MapPin, ArrowRight } from 'lucide-react';

interface PerfilArtistaProps {
  slug?: string;
  onNavigate?: (destination: string) => void;
}

export default function PerfilArtista({ slug = 'mestre-gilberto', onNavigate }: PerfilArtistaProps) {
  const currentArt: Artista = artistas[slug] || artistas['mestre-gilberto'];

  const [isPlaying, setIsPlaying] = useState(false);

  // Filter works owned by this author
  const authorWorks = useMemo(() => {
    return Object.values(obras).filter(
      (obra: Obra) => obra.autorSlug === currentArt.slug
    );
  }, [currentArt.slug]);

  // Color categories matching part 1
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

  return (
    <div className="bg-papel-claro min-h-screen text-tinta font-sans flex flex-col">
      {/* Structural header */}
      <Header activeScreen="artistas" onNavigate={onNavigate} />

      {/* Breadcrumb section */}
      <nav className="w-full max-w-[1280px] mx-auto px-4 md:px-16 pt-6">
        <div className="flex gap-2 text-xs font-bold uppercase tracking-[0.15em] text-tinta-muted pb-3 border-b border-linha-clara">
          <span onClick={() => onNavigate?.('artistas')} className="hover:text-barro cursor-pointer transition-colors">ARTISTAS</span>
          <span>&rsaquo;</span>
          <span className="text-tinta font-extrabold">{currentArt.nome.toUpperCase()}</span>
        </div>
      </nav>

      {/* HERO SECTION (2 colunas, fundo papel-claro, padding lg) */}
      <section className="bg-papel-claro py-12 px-4 md:px-16 border-b border-linha">
        <div className="max-w-[1280px] mx-auto w-full grid grid-cols-1 lg:grid-cols-10 gap-10 items-start text-left">
          
          {/* COLUNA ESQUERDA (40%) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="w-full aspect-[3/4] bg-linha border border-linha rounded-[8px] flex flex-col items-center justify-center p-6 relative overflow-hidden group">
              <span className="absolute top-4 right-4 bg-fogo text-tinta font-sans font-bold text-[10px] px-2.5 py-1 rounded-[4px] tracking-[0.1em] z-10">
                {currentArt.badge}
              </span>

              {currentArt.foto ? (
                <img 
                  src={currentArt.foto} 
                  alt={currentArt.nome} 
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                />
              ) : (
                <>
                  {/* Large initials backdrop */}
                  <span className="font-archivo text-8xl text-[#1a1a1a]/5 tracking-tighter select-none uppercase">
                    {currentArt.nome.split(' ').pop()}
                  </span>

                  <span className="font-mono text-[10px] text-tinta-muted tracking-[0.15em] uppercase text-center max-w-[200px] absolute bottom-6">
                    IMAGEM ARQUIVADA EM LICENCIAMENTO
                  </span>
                </>
              )}
            </div>

            <div className="font-mono text-[10px] text-tinta-muted tracking-wider text-center">
              {currentArt.foto ? (currentArt.credito || 'Foto: Acervo do artista') : 'FOTO DOCUMENTAR: AGUARDANDO LIBERAÇÃO DE CESSÃO DE DIREITOS'}
            </div>

            {/* Badges row below aspect */}
            <div className="flex flex-wrap gap-2 pt-2 justify-center lg:justify-start">
              <span className="bg-tinta text-papel px-3 py-1 text-[10px] font-sans font-bold uppercase tracking-wider rounded-[4px]">
                {currentArt.linguagem}
              </span>
              <span className="bg-papel border border-linha text-tinta px-3 py-1 text-[10px] font-sans font-bold uppercase tracking-wider rounded-[4px]">
                {currentArt.cidade}
              </span>
              <span className={`px-3 py-1 text-[10px] font-sans font-bold uppercase tracking-wider rounded-[4px] ${
                currentArt.vivo ? 'bg-mangue/20 text-mangue' : 'bg-tinta-suave text-papel'
              }`}>
                {currentArt.vivo ? 'ATIVO / VIVO' : 'NÃO VIVO'}
              </span>
            </div>
          </div>

          {/* COLUNA DIREITA (60%) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <h1 className="font-archivo text-4xl md:text-[64px] font-black uppercase leading-[1] tracking-tight text-tinta">
                {currentArt.nome}
              </h1>
              <p className="font-fraunces text-2xl md:text-3xl italic text-barro font-semibold">
                {currentArt.datas}
              </p>
            </div>

            {/* Simulated audio voice component */}
            <div className="flex items-center gap-4 bg-papel border border-linha p-5 rounded-[8px]">
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="bg-tinta text-papel rounded-full p-3.5 hover:bg-barro transition-colors shrink-0 cursor-pointer active:scale-95 shadow-md flex items-center justify-center"
              >
                {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current translate-x-[1px]" />}
              </button>
              <div className="space-y-1">
                <p className="font-sans text-xs font-bold text-tinta">DEPOIMENTO COM ORALIDADE REGISTRADA</p>
                <p className="font-mono text-[10px] text-tinta-muted uppercase">Relato de arquivo captado no Recife • Duração 04:12 mins</p>
              </div>
              <span className="font-mono text-xs text-tinta-muted ml-auto hidden sm:inline">04:12</span>
            </div>

            <div className="border-t border-linha-clara pt-4 space-y-4 relative">
              <h3 className="font-archivo text-base font-black uppercase tracking-[0.16em] text-tinta-muted">
                BIOGRAFIA
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                  <p className="font-fraunces text-base md:text-[18px] leading-relaxed text-tinta-suave text-left">
                    {currentArt.bio}
                  </p>
                </div>

                {/* VISITAÇÃO BOX ON THE RIGHT SIDE OF PARAGRAPH */}
                <div className="bg-branco border border-linha p-5 rounded-[8px] space-y-3 h-fit text-left">
                  <div className="text-barro"><MapPin className="w-5 h-5" /></div>
                  <h4 className="font-archivo text-xs font-black uppercase tracking-[0.15em] text-tinta">
                    MEMORIAL {currentArt.nome.toUpperCase()}
                  </h4>
                  <p className="font-sans text-[11px] text-tinta-suave leading-relaxed">
                    {currentArt.localVisita || "O acervo deste mestre é itinerante ou faz parte da curadoria estadual."}
                  </p>
                  <p className="font-mono text-[9px] text-tinta-muted">
                    {currentArt.horarioVisita || "Consulte horários específicos municipais."}
                  </p>
                  <button 
                    onClick={() => alert(`Direcionando para o mapeamento geográfico do espaço:\n${currentArt.localVisita || 'Olinda PE'}`)}
                    className="font-sans text-[10px] font-bold text-barro uppercase tracking-[0.1em] hover:underline block pt-2"
                  >
                    VER NO MAPA →
                  </button>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* TRAJETÓRIA E MARCOS SECTION */}
      <section className="bg-papel border-b border-linha py-16 px-4 md:px-16">
        <div className="max-w-[1280px] mx-auto w-full space-y-10 text-left">
          <h2 className="font-archivo text-2xl md:text-[28px] font-black uppercase tracking-tight text-tinta border-b border-linha pb-4">
            TRAJETÓRIA E MARCOS BIOGRÁFICOS
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
            {/* Connection thin line behind */}
            <div className="hidden md:block absolute left-0 right-0 top-[28px] h-[1px] bg-linha z-1"></div>

            {currentArt.timeline && currentArt.timeline.map((step, idx) => (
              <div key={idx} className="relative z-2 bg-papel pt-6">
                {/* Dots indicating checkpoints */}
                <div className={`hidden md:block absolute top-[24px] left-0 w-3.5 h-3.5 rounded-full border border-papel transition-all ${
                  idx === 0 ? 'bg-barro' : 'bg-transparent border-linha'
                }`}></div>

                <div className="space-y-3">
                  <span className="font-archivo text-2xl md:text-[32px] font-black tracking-tighter text-tinta">
                    {step.year}
                  </span>
                  <p className="font-sans text-xs text-tinta-suave leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OBRAS NO ACERVO SECTION */}
      <section className="bg-branco border-b border-linha py-16 px-4 md:px-16">
        <div className="max-w-[1280px] mx-auto w-full space-y-10 text-left">
          <div className="flex justify-between items-end border-b border-linha-clara pb-4">
            <h2 className="font-archivo text-2xl md:text-[28px] font-black uppercase tracking-tight text-tinta">
              OBRAS NO ACERVO ({authorWorks.length})
            </h2>
            <button 
              onClick={() => onNavigate?.(`obras`)}
              className="font-sans text-[11px] font-bold text-barro uppercase tracking-[0.16em] hover:underline"
            >
              VER CATÁLOGO COMPLETO →
            </button>
          </div>

          {authorWorks.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {authorWorks.map((obra) => {
                const design = getCategoryThemeColors(obra.categoria);
                return (
                  <article 
                    key={obra.slug}
                    onClick={() => onNavigate?.(`obra-${obra.slug}`)}
                    className="bg-branco border border-linha hover:border-tinta transition-all duration-200 group cursor-pointer rounded-[8px] overflow-hidden flex flex-col justify-between h-full"
                  >
                    <div className={`aspect-[4/3] ${design.bg} relative flex items-center justify-center p-4`}>
                      <span className={`absolute top-3 left-3 text-[9px] font-bold uppercase tracking-wider ${design.textEyebrow}`}>
                        {obra.categoria}
                      </span>
                      <span className={`font-fraunces italic text-xs leading-tight text-center ${design.textEyebrow}`}>
                        {obra.titulo}
                      </span>
                    </div>
                    <div className="p-4 space-y-1.5 flex-grow">
                      <h4 className="font-fraunces text-base font-bold text-tinta group-hover:text-barro truncate">
                        {obra.titulo}
                      </h4>
                      <p className="font-sans text-[11px] text-tinta-suave">
                        {obra.ano} · {obra.tecnica}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-10 font-sans text-xs text-tinta-muted">
              Nenhuma obra assinada por este artista foi catalogada neste módulo do acervo.
            </div>
          )}
        </div>
      </section>

      {/* TEIA DE INFLUÊNCIAS SECTION */}
      <section className="bg-papel py-16 px-4 md:px-16 border-b border-linha">
        <div className="max-w-[1280px] mx-auto w-full space-y-10 text-left">
          <h2 className="font-archivo text-2xl md:text-[28px] font-black uppercase tracking-tight text-tinta border-b border-linha pb-4">
            TEIA DE INFLUÊNCIAS
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-10 gap-8 items-start">
            {/* Coluna Esquerda: Lista de Influências (35%) */}
            <div className="lg:col-span-4 bg-branco border border-linha p-6 rounded-[8px] space-y-6">
              
              <div className="space-y-4">
                <h4 className="font-archivo text-xs font-bold uppercase tracking-[0.16em] text-barro">
                  DIÁLOGOS E INFLUÊNCIAS
                </h4>
                <ul className="space-y-2 font-fraunces text-base font-bold flex flex-col">
                  {currentArt.influencias && currentArt.influencias.map((inf, idx) => (
                    <li 
                      key={idx}
                      onClick={() => alert(`Mapeando laço de influência com "${inf}" de forma arquivística.`)}
                      className="hover:text-barro transition-all cursor-pointer flex items-center gap-2 border-b border-linha-clara pb-1"
                    >
                      <span>■ {inf}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 pt-4 border-t border-linha-clara">
                <h4 className="font-archivo text-xs font-bold uppercase tracking-[0.16em] text-barro">
                  CORRENTES INFLUENCIADAS POR ELE
                </h4>
                <ul className="space-y-2 font-fraunces text-base font-bold flex flex-col">
                  {currentArt.influenciados && currentArt.influenciados.map((inf, idx) => (
                    <li 
                      key={idx}
                      onClick={() => alert(`Mapeando laço de herança estética estrutural de: "${inf}".`)}
                      className="hover:text-barro transition-all cursor-pointer flex items-center gap-2 border-b border-linha-clara pb-1"
                    >
                      <span>■ {inf}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Coluna Direita: Placeholder de Grafo SVG (65%) */}
            <div className="lg:col-span-6 bg-branco border border-linha p-8 rounded-[8px] flex flex-col justify-between min-h-[300px]">
              <div className="flex-grow flex items-center justify-center">
                <svg className="w-full max-w-[420px] h-48" viewBox="0 0 200 100">
                  <line x1="100" y1="50" x2="60" y2="30" stroke="#C73E1D" strokeWidth="1.5" />
                  <line x1="100" y1="50" x2="140" y2="30" stroke="#C73E1D" strokeWidth="1" />
                  <line x1="100" y1="50" x2="70" y2="75" stroke="#C73E1D" strokeWidth="1.2" />
                  <line x1="100" y1="50" x2="130" y2="75" stroke="#C73E1D" strokeWidth="1" />
                  
                  {/* Central node - Target Artist */}
                  <circle cx="100" cy="50" r="12" className="fill-barro cursor-pointer animate-pulse" />
                  <text x="100" y="53" fontSize="5" textAnchor="middle" fill="#FAF7F0" fontWeight="bold">FOCO</text>
                  
                  {/* Surrounding nodes */}
                  <circle cx="60" cy="30" r="7" className="fill-tinta cursor-pointer" onClick={() => alert("Mestre Inspirador")} />
                  <text x="60" y="22" fontSize="5" textAnchor="middle" fill="#1A1A1A">Inspiração</text>
                  
                  <circle cx="140" cy="30" r="7" className="fill-esmalte cursor-pointer" />
                  <text x="140" y="22" fontSize="5" textAnchor="middle" fill="#1A1A1A">Linguagem</text>

                  <circle cx="70" cy="75" r="7" className="fill-mangue cursor-pointer" />
                  <circle cx="130" cy="75" r="7" className="fill-fogo cursor-pointer" />
                </svg>
              </div>
              <div className="font-sans text-[11px] text-tinta-muted text-center border-t border-linha-clara pt-4 mt-2">
                RELAÇÕES DE AFINIDADE DE ESTÉTICA FILMADAS • CLIQUE NOS NÓS PARA EXIBIR RELAÇÕES
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Shared Footer component */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
