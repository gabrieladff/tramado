import React, { useState, useMemo } from 'react';
import Header from '../components/Header.tsx';
import Footer from '../components/Footer.tsx';
import { artistas, Artista } from '../data.ts';
import { Palette, Clock, MapPin } from 'lucide-react';

interface ArtistasProps {
  onNavigate?: (destination: string) => void;
}

export default function Artistas({ onNavigate }: ArtistasProps) {
  const [activeFilter, setActiveFilter] = useState<string>('Todos');

  const allArtistas = useMemo(() => Object.values(artistas), []);

  const filteredArtistas = useMemo(() => {
    switch (activeFilter) {
      case 'Vivos':
        return allArtistas.filter(art => art.vivo);
      case 'Patrimônios Vivos':
        return allArtistas.filter(art => art.patrimonio);
      case 'Artes Visuais':
        return allArtistas.filter(art => art.linguagem.includes('Gravura') || art.linguagem.includes('Pintura') || art.linguagem.includes('Escultura'));
      case 'Música':
        return allArtistas.filter(art => art.linguagem.includes('Música') || art.linguagem.includes('Canto') || art.linguagem.includes('Ciranda'));
      case 'Cultura Popular':
        return allArtistas.filter(art => art.badge === 'MESTRE' || art.patrimonio || art.linguagem.includes('Barro') || art.linguagem.includes('Ciranda'));
      case 'Design e Tipografia':
        return allArtistas.filter(art => art.linguagem.includes('Design'));
      default:
        return allArtistas;
    }
  }, [allArtistas, activeFilter]);

  return (
    <div className="bg-papel-claro min-h-screen text-tinta font-sans flex flex-col">
      {/* Header element */}
      <Header activeScreen="artistas" onNavigate={onNavigate} />

      {/* Hero layout */}
      <section className="bg-papel border-b border-linha py-16 px-4 md:px-16 text-left relative overflow-hidden">
        <div className="max-w-[1280px] mx-auto w-full relative z-2 space-y-8">
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-tinta-muted">
            O QUE VOCÊ ENCONTRA AQUI
          </span>

          <div className="space-y-4">
            <h1 className="font-archivo text-4xl md:text-[72px] font-black uppercase leading-[0.92] tracking-tighter text-tinta">
              ARTISTAS, MESTRES E<br />
              DESIGNERS PERNAMBUCANOS
            </h1>
            <p className="font-fraunces italic text-base md:text-[18px] text-tinta-suave max-w-2xl leading-relaxed">
              Catálogo biográfico, conceitual e arquivístico do Tramado. Mapeamos mestres tradicionais detentores do saber popular, designers gráficos que modernizaram a linguagem editorial do Brasil, e criadores de movimentos emblemáticos.
            </p>
          </div>

          <div className="border-t border-linha pt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-1">
              <span className="font-archivo text-4xl md:text-[48px] font-black text-barro block">{allArtistas.length}</span>
              <span className="font-sans text-xs font-bold text-tinta-muted uppercase tracking-wider">Artistas catalogados</span>
            </div>
            <div className="space-y-1 border-y md:border-y-0 md:border-x border-linha py-4 md:py-0 md:px-6">
              <span className="font-archivo text-4xl md:text-[48px] font-black text-barro block">38</span>
              <span className="font-sans text-xs font-bold text-tinta-muted uppercase tracking-wider">Patrimônios Vivos de Pernambuco</span>
            </div>
            <div className="space-y-1 md:pl-6">
              <span className="font-archivo text-4xl md:text-[48px] font-black text-barro block">60+</span>
              <span className="font-sans text-xs font-bold text-tinta-muted uppercase tracking-wider font-semibold">Mestres da cultura popular</span>
            </div>
          </div>
        </div>
      </section>

      {/* Como navegar section (three cards layout) */}
      <section className="bg-papel-claro border-b border-linha py-16 px-4 md:px-16 text-left">
        <div className="max-w-[1280px] mx-auto w-full space-y-8">
          <h2 className="font-archivo text-2xl md:text-[28px] font-black uppercase tracking-tight text-tinta animate-fadeIn">
            NICHOS DE CATALOGAÇÃO
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="bg-branco border border-linha rounded-[8px] p-6 space-y-4">
              <div className="bg-papel rounded-full w-10 h-10 flex items-center justify-center text-tinta">
                <Palette className="w-5 h-5 text-barro" />
              </div>
              <div className="space-y-1">
                <h4 className="font-archivo text-sm font-black uppercase tracking-wide text-tinta">POR LINGUAGEM</h4>
                <p className="font-sans text-xs text-tinta-suave leading-relaxed">
                  Da cerâmica vitrificada dos templos ao desenho conceitual tipográfico editorial do Gráfico Amador.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-branco border border-linha rounded-[8px] p-6 space-y-4">
              <div className="bg-papel rounded-full w-10 h-10 flex items-center justify-center text-tinta">
                <Clock className="w-5 h-5 text-esmalte" />
              </div>
              <div className="space-y-1">
                <h4 className="font-archivo text-sm font-black uppercase tracking-wide text-tinta">POR PERÍODO</h4>
                <p className="font-sans text-xs text-tinta-suave leading-relaxed">
                  Pioneiros das primeiras décadas modernistas, movimentos setentistas até as reverberações cibernéticas contemporâneas.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-branco border border-linha rounded-[8px] p-6 space-y-4">
              <div className="bg-papel rounded-full w-10 h-10 flex items-center justify-center text-tinta">
                <MapPin className="w-5 h-5 text-mangue" />
              </div>
              <div className="space-y-1">
                <h4 className="font-archivo text-sm font-black uppercase tracking-wide text-tinta">POR TERRITÓRIO</h4>
                <p className="font-sans text-xs text-tinta-suave leading-relaxed">
                  Agentes originários do semiárido sertanejo, oficinas serranas do Agreste e heranças praieiras da Zona da Mata.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filtros rápidos bar */}
      <section className="bg-branco border-b border-linha py-6 px-4 md:px-16 sticky top-[72px] z-40 shadow-sm">
        <div className="max-w-[1280px] mx-auto w-full flex flex-wrap gap-2 items-center">
          <span className="font-sans text-[11px] font-bold text-tinta-muted uppercase tracking-[0.16em] mr-4 hidden lg:inline">
            RECORTE FILTRADO:
          </span>
          {['Todos', 'Vivos', 'Patrimônios Vivos', 'Artes Visuais', 'Música', 'Cultura Popular', 'Design e Tipografia'].map(opt => {
            const isActive = activeFilter === opt;
            return (
              <button
                key={opt}
                onClick={() => setActiveFilter(opt)}
                className={`py-2 px-4 rounded-full text-xs font-semibold cursor-pointer border transition-all ${
                  isActive 
                    ? 'bg-tinta text-papel border-tinta font-bold'
                    : 'bg-transparent text-tinta-suave border-linha hover:border-tinta'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </section>

      {/* Grid listing */}
      <section className="bg-papel-claro py-16 px-4 md:px-16 border-b border-linha">
        <div className="max-w-[1280px] mx-auto w-full space-y-10 text-left">
          <div className="flex justify-between items-center border-b border-linha pb-4">
            <h3 className="font-archivo text-2xl font-black uppercase tracking-tight text-tinta">
              EM DESTAQUE AGORA
            </h3>
            <span className="font-mono text-xs text-tinta-muted font-bold uppercase tracking-wider">
              {filteredArtistas.length} DE {allArtistas.length} ARTISTAS EXIBIDOS
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredArtistas.map((artist: Artista) => (
              <div 
                key={artist.slug}
                onClick={() => onNavigate?.(`artista-${artist.slug}`)}
                className="bg-branco border border-linha rounded-[8px] p-5 flex flex-col justify-between hover:border-tinta hover:scale-[1.01] transition-all duration-200 cursor-pointer group h-full"
              >
                {/* 3:4 Aspect ratio placeholder */}
                <div className="w-full aspect-[3/4] bg-linha rounded-[6px] mb-4 flex flex-col items-center justify-center p-4 relative overflow-hidden">
                  <span className="absolute top-3 right-3 bg-fogo text-tinta font-sans font-bold text-[9px] px-2 py-0.5 rounded-[4px] tracking-[0.1em] z-10">
                    {artist.badge}
                  </span>
                  
                  {artist.foto ? (
                    <img 
                      src={artist.foto} 
                      alt={artist.nome} 
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                    />
                  ) : (
                    <>
                      <span className="font-archivo text-5xl text-[#1a1a1a]/5 tracking-tighter select-none uppercase text-center break-all">
                        {artist.nome.split(' ').pop()}
                      </span>

                      <span className="font-mono text-[9px] text-[#1A1A1A]/40 tracking-widest absolute bottom-4">
                        FOTO EM CATALOGAÇÃO
                      </span>
                    </>
                  )}
                </div>

                <div className="space-y-2 mt-auto">
                  <h3 className="font-fraunces text-xl md:text-[22px] font-bold text-tinta leading-tight group-hover:text-barro transition-colors">
                    {artist.nome}
                  </h3>
                  <p className="font-sans text-[13px] text-tinta-suave">
                    {artist.datas} · {artist.cidade}
                  </p>
                  <p className="font-sans text-[11px] font-bold text-tinta-muted uppercase tracking-[0.15em] pt-1">
                    {artist.linguagem}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-dashed border-linha-clara flex justify-between items-center">
                  <span className="font-sans font-bold text-[11px] text-barro tracking-[0.16em] uppercase">
                    VER PERFIL →
                  </span>
                  {artist.patrimonio && (
                    <span className="font-sans text-[9px] bg-fogo/20 text-barro font-bold px-1.5 py-0.5 rounded">PATRIMÔNIO</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-8">
            <button 
              onClick={() => alert("Todo o catálogo de artistas está pre-visualizado na lista filtrável acima.")}
              className="bg-transparent text-tinta border border-tinta hover:bg-tinta hover:text-papel-claro transition-colors px-8 py-3.5 rounded-[6px] font-sans font-bold text-xs uppercase tracking-[0.16em]"
            >
              VER TODOS OS {allArtistas.length} ARTISTAS
            </button>
          </div>
        </div>
      </section>

      {/* Curiosidade block (Clay Barro color) */}
      <section className="bg-barro text-papel-claro py-16 px-6 md:px-16 text-center space-y-6 border-b border-linha">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-fogo">
            CURIOSIDADE
          </span>
          <p className="font-fraunces italic text-xl md:text-[24px] leading-relaxed text-white max-w-[760px] mx-auto">
            &ldquo;Sabia que o Dia Nacional do Design é celebrado em 5 de novembro em homenagem ao nascimento de Aloísio Magalhães? O pernambucano foi um dos maiores expoentes da modernização visual do Brasil, integrando arte, design e gestão cultural de forma única.&rdquo;
          </p>
          <span className="font-mono text-[11px] uppercase tracking-wide text-fogo block">
            HISTÓRIAS DE ACERVO DO TRAMADO
          </span>
        </div>
      </section>

      {/* Shared Footer component */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
