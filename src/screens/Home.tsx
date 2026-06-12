import React from 'react';
import Header from '../components/Header.tsx';
import Footer from '../components/Footer.tsx';
import { obras, artistas, movimentos } from '../data.ts';

interface HomeProps {
  onNavigate?: (destination: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  // Extract specific destaque data
  const destaqueObras = [
    obras['cenas-do-cais-do-sertao'],
    obras['composicao-nordestina'],
    obras['abertura-do-caos']
  ];

  const destaqueArtistas = [
    artistas['aloisio-magalhaes'],
    artistas['gilvan-samico'],
    artistas['francisco-brennand'],
    artistas['lia-de-itamaraca']
  ];

  // Colors mapping for category images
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
      {/* Navbar header */}
      <Header activeScreen="home" onNavigate={onNavigate} />

      {/* Hero section */}
      <section className="bg-papel border-b border-linha relative py-16 md:py-24 px-4 md:px-16 overflow-hidden min-h-[460px] flex items-center">
        {/* SVG Renda Renascença pattern */}
        <svg width="100%" height="100%" preserveAspectRatio="none"
             className="absolute top-0 left-0 opacity-10 pointer-events-none z-1"
             aria-hidden="true">
          <defs>
            <pattern id="renascenca" x="0" y="0" width="80" height="80"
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
          <rect width="100%" height="100%" fill="url(#renascenca)"/>
        </svg>

        {/* Hero content */}
        <div className="max-w-[1280px] mx-auto w-full relative z-2 text-left space-y-6">
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-barro block">
            ARQUIVO DIGITAL · PERNAMBUCO · 2026
          </span>

          <h1 className="font-archivo text-5xl md:text-[84px] font-black uppercase leading-[0.92] tracking-tighter text-tinta max-w-4xl">
            Memória viva da<br/>
            cultura <span className="text-barro">pernambucana</span>
          </h1>

          <p className="font-fraunces italic font-normal text-lg md:text-[19px] text-tinta-suave max-w-[540px] leading-relaxed">
            Acervo construído sob critérios de rigor histórico e relevância cultural regional, com referências primárias declaradas em cada peça.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => onNavigate?.('obras')}
              className="bg-tinta text-papel-claro hover:bg-barro px-6 py-4 rounded-[6px] font-sans font-bold text-xs uppercase tracking-[0.16em] transition-colors shadow-sm focus:ring-2 focus:ring-barro focus:ring-offset-2"
            >
              EXPLORAR O ACERVO →
            </button>
            <button 
              onClick={() => onNavigate?.('curadoria')}
              className="bg-transparent text-tinta hover:bg-tinta hover:text-papel-claro border border-tinta px-6 py-4 rounded-[6px] font-sans font-bold text-xs uppercase tracking-[0.16em] transition-colors"
            >
              SOBRE A CURADORIA
            </button>
          </div>
        </div>
      </section>

      {/* Obras em Destaque Section */}
      <section className="bg-branco border-b border-linha py-16 px-4 md:px-16">
        <div className="max-w-[1280px] mx-auto w-full space-y-10">
          <div className="flex justify-between items-end border-b border-linha-clara pb-4">
            <h2 className="font-archivo text-2xl md:text-[32px] font-black uppercase tracking-tight text-tinta">
              OBRAS EM DESTAQUE
            </h2>
            <button 
              onClick={() => onNavigate?.('obras')}
              className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-barro hover:underline underline-offset-4 decoration-1"
            >
              VER TODAS →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {destaqueObras.map((obra) => {
              const design = getCategoryThemeColors(obra.categoria);
              return (
                <article 
                  key={obra.slug}
                  onClick={() => onNavigate?.(`obra-${obra.slug}`)}
                  className="bg-branco border border-linha hover:border-tinta transition-all duration-200 group cursor-pointer rounded-[8px] overflow-hidden flex flex-col h-full"
                >
                  {/* Category based visual container */}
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
                          <span className={`font-fraunces italic text-lg ${design.textEyebrow}`}>
                            {obra.titulo}
                          </span>
                        </div>

                        <span className="absolute bottom-4 right-4 font-mono text-[10px] tracking-widest text-[#1a1a1a]/60 font-medium">
                          AGUARDA IMAGEM
                        </span>
                      </>
                    )}
                  </div>

                  {/* Metalabel below */}
                  <div className="p-5 flex-grow flex flex-col justify-between space-y-3">
                    <div className="space-y-1">
                      <h4 className="font-fraunces text-[19px] font-bold leading-tight text-tinta group-hover:text-barro transition-colors">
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
                        Ficha completo →
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Artistas em Destaque Section */}
      <section className="bg-papel border-b border-linha py-16 px-4 md:px-16">
        <div className="max-w-[1280px] mx-auto w-full space-y-10">
          <div className="flex justify-between items-end border-b border-linha pb-4">
            <h2 className="font-archivo text-2xl md:text-[32px] font-black uppercase tracking-tight text-tinta">
              ARTISTAS EM DESTAQUE
            </h2>
            <button 
              onClick={() => onNavigate?.('artistas')}
              className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-barro hover:underline underline-offset-4 decoration-1"
            >
              VER TODOS →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {destaqueArtistas.map((artista) => (
              <div 
                key={artista.slug}
                onClick={() => onNavigate?.(`artista-${artista.slug}`)}
                className="bg-branco border border-linha rounded-[8px] p-4 flex flex-col justify-between hover:border-tinta hover:scale-[1.01] transition-all duration-200 cursor-pointer group h-full"
              >
                {/* Visual placeholder 3:4 */}
                <div className="w-full aspect-[3/4] bg-linha rounded-[6px] mb-4 flex flex-col items-center justify-center p-4 relative overflow-hidden">
                  <span className="absolute top-3 right-3 bg-fogo text-tinta font-sans font-bold text-[9px] px-2 py-0.5 rounded-[4px] tracking-[0.1em] z-10">
                    {artista.badge}
                  </span>
                  
                  {artista.foto ? (
                    <img 
                      src={artista.foto} 
                      alt={artista.nome} 
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                    />
                  ) : (
                    <>
                      <span className="font-archivo text-6xl text-[#1a1a1a]/5 tracking-tighter select-none uppercase">
                        {artista.nome.split(' ').pop()}
                      </span>

                      <span className="font-mono text-[9px] text-[#1A1A1A]/40 tracking-widest absolute bottom-4">
                        FOTO EM LICENCIAMENTO
                      </span>
                    </>
                  )}
                </div>

                <div className="space-y-2 mt-auto">
                  <h3 className="font-fraunces text-[22px] font-bold text-tinta leading-tight group-hover:text-barro transition-colors">
                    {artista.nome}
                  </h3>
                  <p className="font-sans text-[13px] text-tinta-suave">
                    {artista.datas}
                  </p>
                  <p className="font-sans text-[11px] font-bold text-tinta-muted uppercase tracking-[0.15em] pt-1">
                    {artista.linguagem}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-dashed border-linha-clara">
                  <span className="font-sans font-bold text-[11px] text-barro tracking-[0.16em] uppercase">
                    VER PERFIL →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Movimento em Foco Section */}
      <section className="bg-esmalte text-papel border-b border-linha py-16 px-4 md:px-16 relative overflow-hidden group">
        {movimentos['manguebeat']?.imagemHero && (
          <>
            <img 
              src={movimentos['manguebeat'].imagemHero} 
              alt="Manguebeat" 
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/55 z-[1]" />
          </>
        )}
        {/* Background metadata */}
        <div className="absolute top-4 right-4 md:top-8 md:right-8 font-mono text-[10px] tracking-widest text-[#FAF7F0]/70 text-right leading-relaxed select-none z-10">
          {movimentos['manguebeat']?.credito || 'REGISTRO DE ARQUIVO'}
        </div>

        <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 font-sans text-[11px] uppercase tracking-[0.12em] text-[#FAF7F0]/60 select-none text-right hidden md:block z-10">
          07 OBRAS · 42 ARTISTAS · 12 LACUNAS ABERTAS
        </div>

        <div className="max-w-[1280px] mx-auto w-full space-y-6 text-left relative z-10">
          <span className="font-sans text-[12px] font-bold uppercase tracking-[0.18em] text-fogo bg-tinta/20 px-3 py-1 rounded-[4px] inline-block">
            MOVIMENTO EM FOCO
          </span>

          <h3 className="font-archivo text-5xl md:text-[56px] font-black uppercase tracking-tight text-white leading-none">
            MANGUEBEAT
          </h3>

          <p className="font-fraunces italic text-lg md:text-[22px] text-[#C9D8E0] leading-relaxed">
            1991 — presente · Recife e Olinda
          </p>

          <p className="font-fraunces text-[17px] leading-[1.55] text-[#E8EEF1] max-w-[520px]">
            &ldquo;Tradição fincada, antena aberta.&rdquo; A imagem-símbolo do movimento, descrita por Fred Zero Quatro, não é um caranguejo — é uma antena parabólica fincada na lama do mangue.
          </p>

          <div className="pt-4">
            <button 
              onClick={() => onNavigate?.('movimentos')}
              className="bg-transparent hover:bg-papel-claro hover:text-tinta text-papel border border-papel px-6 py-3.5 rounded-[6px] font-sans font-bold text-xs uppercase tracking-[0.16em] transition-all"
            >
              EXPLORAR MOVIMENTO →
            </button>
          </div>
        </div>
      </section>

      {/* Lacunas Abertas Section */}
      <section className="bg-branco py-16 px-4 md:px-16 border-b border-linha">
        <div className="max-w-[1280px] mx-auto w-full space-y-10">
          <div className="space-y-2">
            <h2 className="font-archivo text-2xl md:text-[32px] font-black uppercase tracking-tight text-tinta">
              LACUNAS ABERTAS
            </h2>
            <p className="font-fraunces text-base text-tinta-suave max-w-2xl leading-relaxed">
              O arquivo é construído coletivamente. Identificamos abaixo lacunas que ainda não possuem registros visuais ou dados completos.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left side: 3 cards (8 columns on Desktop) */}
            <div className="lg:col-span-8 space-y-4">
              {/* Card 1 */}
              <div 
                onClick={() => onNavigate?.('contribuir?contexto=lacuna&item=vento-direita')}
                className="bg-papel-claro border border-linha rounded-[8px] p-6 hover:border-tinta transition-colors duration-200 cursor-pointer flex flex-col md:flex-row justify-between items-start md:items-center gap-4 group"
              >
                <div className="space-y-1">
                  <h4 className="font-fraunces text-lg font-bold text-tinta">
                    Xilogravura &ldquo;Vento da Direita&rdquo; (1978)
                  </h4>
                  <p className="font-sans text-xs text-tinta-muted">
                    Autor: Gilvan Samico · Localização desconhecida
                  </p>
                </div>
                <button className="text-barro font-sans font-bold text-[11px] uppercase tracking-[0.16em] group-hover:underline text-left md:text-right shrink-0">
                  CONTRIBUIR →
                </button>
              </div>

              {/* Card 2 */}
              <div 
                onClick={() => onNavigate?.('contribuir?contexto=lacuna&item=meninos-do-recife')}
                className="bg-papel-claro border border-linha rounded-[8px] p-6 hover:border-tinta transition-colors duration-200 cursor-pointer flex flex-col md:flex-row justify-between items-start md:items-center gap-4 group"
              >
                <div className="space-y-1">
                  <h4 className="font-fraunces text-lg font-bold text-tinta">
                    Série &ldquo;Meninos do Recife&rdquo;
                  </h4>
                  <p className="font-sans text-xs text-tinta-muted">
                    Autor: Abelardo da Hora · Acervo parcial pendente catalogação física
                  </p>
                </div>
                <button className="text-barro font-sans font-bold text-[11px] uppercase tracking-[0.16em] group-hover:underline text-left md:text-right shrink-0">
                  CONTRIBUIR →
                </button>
              </div>

              {/* Card 3 */}
              <div 
                onClick={() => onNavigate?.('contribuir?contexto=lacuna&item=mamulengo-mata-sul')}
                className="bg-papel-claro border border-linha rounded-[8px] p-6 hover:border-tinta transition-colors duration-200 cursor-pointer flex flex-col md:flex-row justify-between items-start md:items-center gap-4 group"
              >
                <div className="space-y-1">
                  <h4 className="font-fraunces text-lg font-bold text-tinta">
                    Mestres do mamulengo da Zona da Mata Sul
                  </h4>
                  <p className="font-sans text-xs text-tinta-muted">
                    Mapeamento de brinquedos vivos · Sub-representados na catalogação atual
                  </p>
                </div>
                <button className="text-barro font-sans font-bold text-[11px] uppercase tracking-[0.16em] group-hover:underline text-left md:text-right shrink-0">
                  CONTRIBUIR →
                </button>
              </div>
            </div>

            {/* Right side: Highlighted Box (4 columns on Desktop) */}
            <div className="lg:col-span-4 bg-barro text-papel-claro rounded-[8px] p-8 flex flex-col justify-between h-full space-y-6">
              <div className="space-y-3">
                <h3 className="font-archivo text-2xl font-black uppercase tracking-tight text-white">
                  SOBRE A CURADORIA
                </h3>
                <p className="font-sans text-[13px] md:text-sm leading-relaxed text-[#f4efe8]/90">
                  A curadoria do Tramado opera sob critérios de rigor histórico e relevância cultural regional. Nosso processo envolve pesquisadores locais, historiadores das Artes Plásticas e mestres detentores de saberes tradicionais para garantir uma narrativa plural e fidedigna.
                </p>
              </div>
              <div className="pt-4 border-t border-[#faf7f0]/20">
                <button 
                  onClick={() => onNavigate?.('curadoria')}
                  className="bg-transparent border border-papel-claro text-papel bg-[#faf7f0]/10 hover:bg-papel-claro hover:text-barro w-full py-3.5 rounded-[6px] font-sans font-bold text-xs uppercase tracking-[0.16em] transition-all"
                >
                  ENTENDA COMO CURAMOS →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer layout */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
