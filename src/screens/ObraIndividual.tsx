import React, { useState } from 'react';
import Header from '../components/Header.tsx';
import Footer from '../components/Footer.tsx';
import { obras, artistas, Obra } from '../data.ts';
import { Play, Pause, Share2, Heart, ZoomIn, ArrowLeft } from 'lucide-react';

interface ObraIndividualProps {
  slug?: string;
  onNavigate?: (destination: string) => void;
}

export default function ObraIndividual({ slug = 'cenas-do-cais-do-sertao', onNavigate }: ObraIndividualProps) {
  // Fallback to avoid crashes
  const targetObra: Obra = obras[slug] || obras['cenas-do-cais-do-sertao'];
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [hasWitnessed, setHasWitnessed] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Extract author data if available
  const targetArtista = Object.values(artistas).find(art => art.slug === targetObra.autorSlug);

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

  const design = getCategoryThemeColors(targetObra.categoria);

  return (
    <div className="bg-papel-claro min-h-screen text-tinta font-sans flex flex-col">
      {/* Structural header */}
      <Header activeScreen="obras" onNavigate={onNavigate} />

      {/* Main Area */}
      <main className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-16 py-8 space-y-6">
        
        {/* Breadcrumb nav */}
        <nav className="flex justify-between items-center text-xs font-bold tracking-[0.12em] text-tinta-muted border-b border-linha-clara pb-3 uppercase">
          <div className="flex items-center gap-2">
            <span 
              onClick={() => onNavigate?.('obras')}
              className="hover:text-barro cursor-pointer transition-colors"
            >
              OBRAS
            </span>
            <span>&rsaquo;</span>
            <span className="text-tinta font-extrabold">{targetObra.titulo}</span>
          </div>

          <button 
            onClick={() => onNavigate?.('obras')}
            className="flex items-center gap-1.5 hover:text-barro transition-colors cursor-pointer text-[11px]"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> VOLTAR AO ACERVO
          </button>
        </nav>

        {/* Metadados row above */}
        <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="font-mono text-xs text-tinta-muted tracking-wider">
            ID CATALOGRÁFICO: <span className="font-bold text-tinta">{targetObra.idOriginal}</span>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => {
                alert(`Link de compartilhamento copiado:\ntramado.design/obras/${targetObra.slug}`);
              }}
              className="bg-transparent hover:bg-tinta hover:text-papel border border-linha px-4 py-2 rounded-[6px] text-[11px] font-sans font-bold uppercase tracking-[0.12em] flex items-center gap-2 cursor-pointer transition-colors"
            >
              <Share2 className="w-3.5 h-3.5" /> COMPARTILHAR
            </button>
            <button 
              onClick={() => setIsSaved(!isSaved)}
              className={`border px-4 py-2 rounded-[6px] text-[11px] font-sans font-bold uppercase tracking-[0.12em] flex items-center gap-2 transition-colors cursor-pointer ${
                isSaved 
                  ? 'bg-barro text-papel border-barro' 
                  : 'bg-transparent border-linha hover:border-tinta'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} /> 
              {isSaved ? 'SALVO NO ACERVO' : '♡ SALVAR'}
            </button>
          </div>
        </section>

        {/* 2 COLUMNS LAYOUT AND DETAILS: 60% Image + 40% Metadata */}
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-8 items-start">
          
          {/* COLUNA ESQUERDA — IMAGEM (60%) */}
          <section className="lg:col-span-6 space-y-6">
            
            {/* Visual Frame */}
            <div className={`relative ${design.bg} aspect-[4/3] w-full rounded-[8px] border border-linha overflow-hidden flex items-center justify-center p-4 group`}>
              <span className={`absolute top-4 left-4 font-sans text-xs font-bold uppercase tracking-[0.18em] ${design.textEyebrow}`}>
                {targetObra.categoria}
              </span>

              <span className={`absolute top-4 right-4 px-3 py-1 rounded-[4px] font-sans text-[10px] font-bold uppercase tracking-[0.08em] ${design.badgeBg} ${design.textBadge}`}>
                {targetObra.estadoConservacao.replace('-', ' ')}
              </span>

              {targetObra.imagem ? (
                <img 
                  src={targetObra.imagem} 
                  alt={targetObra.titulo} 
                  className="w-full h-full object-cover rounded-[4px]" 
                />
              ) : (
                <div className="text-center space-y-2 p-6 max-w-sm">
                  <span className={`font-fraunces italic text-3xl font-bold ${design.textEyebrow}`}>
                    {targetObra.titulo}
                  </span>
                  <div className={`font-mono text-xs opacity-70 ${design.textEyebrow}`}>
                    FUNDO CATEGORIA REGISTRADO
                  </div>
                </div>
              )}

              {/* Overlaid expansion icon */}
              <div className="absolute bottom-4 right-4">
                <button 
                  onClick={() => setIsLightboxOpen(true)}
                  className="bg-branco hover:bg-papel text-tinta border border-linha shadow-md px-3.5 py-2 rounded-[6px] text-[11px] font-sans font-bold uppercase tracking-[0.12em] flex items-center gap-2 cursor-pointer transition-transform duration-200"
                >
                  <ZoomIn className="w-4 h-4" /> AMPLIAR REGISTRO
                </button>
              </div>

              {/* Informative footer */}
              <div className="absolute bottom-4 left-4 font-mono text-[10px] tracking-widest text-[#1a1a1a]/60 select-none">
                {targetObra.licenca === 'dominio-publico' ? 'DOMÍNIO PÚBLICO' : targetObra.licenca === 'cc-by' ? 'CREATIVE COMMONS (CC BY)' : targetObra.licenca === 'licenciada' ? 'LICENÇA EDITORIAL AUTORIZADA' : 'AGUARDA DOCUMENTAÇÃO IMAGEM'}
              </div>
            </div>

            {/* Credit & Dimensions below */}
            <div className="flex justify-between items-center bg-branco border border-linha p-3.5 rounded-[6px] font-mono text-[11px] text-tinta-muted">
              <span>{targetObra.credito || 'REGISTRO DE LICENÇA EDITORIAL PENDENTE'}</span>
              <span className="font-bold text-tinta">Dimensões: {targetObra.dimensoes || 'Não catalogadas'}</span>
            </div>

            {/* Sobre o registro */}
            <div className="border-t border-linha pt-6 space-y-3">
              <h3 className="font-archivo text-lg uppercase tracking-[0.15em] text-tinta">
                SOBRE O REGISTRO
              </h3>
              <p className="font-fraunces text-[17px] leading-relaxed text-tinta-suave">
                {targetObra.sinopse || 'Este registro visual aguarda a inclusão de uma sinopse curatorial completa validada pelos pesquisadores. Ao contribuir, você ajuda o Tramado a documentar de forma detalhada o valor histórico de cada elemento.'}
              </p>
            </div>

          </section>

          {/* COLUNA DIREITA — METADADOS (40%) */}
          <aside className="lg:col-span-4 space-y-6">
            
            {/* Header tags and titles */}
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <span className="bg-tinta text-papel-claro px-3 py-1 rounded-[4px] text-[10px] font-sans font-bold uppercase tracking-wider">
                  {targetObra.categoria}
                </span>
                <span className="bg-fogo text-tinta px-3 py-1 rounded-[4px] text-[10px] font-sans font-bold uppercase tracking-wider">
                  PRESERVAÇÃO CRÍTICA
                </span>
              </div>

              <h1 className="font-archivo text-3xl md:text-[44px] font-black uppercase leading-[1.05] tracking-tight text-tinta">
                {targetObra.titulo.toUpperCase()}
              </h1>

              <p className="font-fraunces italic text-xl md:text-2xl text-barro font-semibold leading-tight">
                {targetObra.autor} · {targetObra.ano}
              </p>

              {/* AUDIO CORNER GUIDE LINE */}
              <div className="flex items-center gap-4 bg-papel border border-linha p-5 rounded-[8px]">
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="bg-tinta text-papel shadow-md p-3.5 rounded-full hover:bg-barro transition-all shrink-0 active:scale-95 cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5 fill-current" />
                  ) : (
                    <Play className="w-5 h-5 fill-[#FAF7F0] translate-x-[1px]" />
                  )}
                </button>
                <div className="flex-grow space-y-1">
                  <p className="font-sans text-xs text-tinta-suave line-clamp-2">
                    Narrado por <span className="font-bold">{targetObra.narrador || 'Mestre Tradicional'}</span>, Curadoria 2024
                  </p>
                  <p className="font-mono text-[10px] text-tinta-muted">
                    {isPlaying ? 'REPRODUZINDO GUIA COGNITIVO' : 'REPRODUÇÃO DISPONÍVEL'}
                  </p>
                </div>
                <div className="font-mono text-xs text-tinta-muted">02:46</div>
              </div>
            </div>

            {/* PASSAPORTE DE ORIGEM (Fundo Branco, Borda Linha) */}
            <div className="bg-branco border border-linha rounded-[8px] p-6 space-y-4">
              <h3 className="font-archivo text-base font-black uppercase tracking-[0.16em] text-tinta border-b border-linha-clara pb-2">
                PASSAPORTE DE ORIGEM
              </h3>
              
              <div className="space-y-3 font-sans text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-tinta-muted uppercase font-bold tracking-[0.1em] text-[10px]">Fotógrafo</span>
                  <span className="font-bold text-tinta">{targetObra.autorSlug === 'mestre-gilberto' ? 'Mário Lins' : 'Carlos Alberto Dias'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-tinta-muted uppercase font-bold tracking-[0.1em] text-[10px]">Contribuidor</span>
                  <span className="font-bold text-tinta">Coleção Particular / Acervo Pernambucano</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-tinta-muted uppercase font-bold tracking-[0.1em] text-[10px]">Verificação</span>
                  <span className="font-bold text-green-700 flex items-center gap-1">✓ Autêntico em Registro</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-tinta-muted uppercase font-bold tracking-[0.1em] text-[10px]">Publicação</span>
                  <span className="font-bold text-tinta">{targetObra.publicacao || 'Coleção de Fomento 2024'}</span>
                </div>
              </div>
            </div>

            {/* BOX DE ARTISTA (CLICÁVEL) */}
            {targetArtista && (
              <div 
                onClick={() => onNavigate?.(`artista-${targetArtista.slug}`)}
                className="bg-branco border border-linha rounded-[8px] p-5 flex items-center gap-4 hover:border-tinta transition-all duration-200 cursor-pointer group"
              >
                {/* Micro avatar profile */}
                <div className="w-[56px] h-[56px] rounded-full bg-linha overflow-hidden relative border border-linha shrink-0 flex items-center justify-center">
                  <span className="font-archivo text-xs text-[#1a1c1c]/20">ART</span>
                </div>
                
                <div className="flex-1 min-w-0 space-y-0.5">
                  <span className="font-sans text-[9px] font-bold uppercase tracking-[0.16em] text-barro">
                    {targetArtista.badge}
                  </span>
                  <h4 className="font-fraunces text-lg font-bold text-tinta group-hover:text-barro transition-colors truncate">
                    {targetArtista.nome}
                  </h4>
                  <p className="font-mono text-[10px] text-tinta-muted">
                    Espaço Físico Aberto: <span className="font-bold font-sans text-tinta">{targetArtista.espacoFisicoAberto ? 'SIM' : 'NÃO'}</span>
                  </p>
                </div>
              </div>
            )}

            {/* BUTTON INTERACTIVITIES */}
            <div className="space-y-4 pt-2">
              <button 
                onClick={() => {
                  alert("Relatório de Registro gerado com sucesso. O download de metadados em formato RDF e XML começará em breve.");
                }}
                className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-barro text-center block w-full hover:underline decoration-1 underline-offset-4"
              >
                BAIXAR OU IMPRIMIR REGISTRO ↓
              </button>

              <button 
                onClick={() => {
                  setHasWitnessed(true);
                  alert(`Testemunho registrado!\nVocê declarou testemunho material para a obra: "${targetObra.titulo}".`);
                  onNavigate?.(`contribuir?contexto=testemunho&obra=${targetObra.slug}`);
                }}
                className={`w-full py-4 rounded-[6px] font-sans font-bold text-xs uppercase tracking-[0.16em] flex justify-center items-center gap-2 transition-all cursor-pointer ${
                  hasWitnessed 
                    ? 'bg-green-800 text-white border border-green-800 hover:bg-green-900' 
                    : 'bg-tinta hover:bg-barro text-papel-claro'
                }`}
              >
                ✓ {hasWitnessed ? 'TESTEMUNHO REGISTRADO COLETIVAMENTE' : '✓ TESTEMUNHAR — EU VI ESTA OBRA'}
              </button>
            </div>

          </aside>

        </div>

      </main>

      {/* Lightbox dialog modal (no-AI real mock) */}
      {isLightboxOpen && (
        <div 
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 bg-tinta/95 z-[999] flex flex-col items-center justify-center p-4 animate-fadeIn cursor-zoom-out"
        >
          <div className="max-w-4xl text-center space-y-4">
            <span className="font-sans text-xs font-bold text-fogo uppercase tracking-[0.2em]">LIGHTBOX FILTRADO — CONTROLE DE PRESERVAÇÃO</span>
            <div className={`border border-linha aspect-[4/3] max-h-[70vh] rounded-[8px] mx-auto ${design.bg} flex items-center justify-center p-8 relative`}>
              <span className={`font-fraunces italic text-4xl font-bold ${design.textEyebrow} max-w-lg`}>
                {targetObra.titulo}
              </span>
              <span className="absolute bottom-4 right-4 font-mono text-xs text-[#faf7f0]/60">ID original: {targetObra.idOriginal}</span>
            </div>
            <div className="text-papel-claro space-y-1">
              <h4 className="font-fraunces text-xl font-bold text-white">{targetObra.titulo}</h4>
              <p className="font-sans text-sm text-papel-claro/80">Processamento fotográfico em alta resolução indisponível (Aguardando fomento de direitos autorais)</p>
              <p className="font-mono text-xs text-tinta-muted uppercase">Clique em qualquer local para sair</p>
            </div>
          </div>
        </div>
      )}

      {/* Shared Footer component */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
