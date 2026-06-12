import React, { useState } from 'react';
import Home from './screens/Home.tsx';
import Artistas from './screens/Artistas.tsx';
import Movimentos from './screens/Movimentos.tsx';
import Obras from './screens/Obras.tsx';
import ObraIndividual from './screens/ObraIndividual.tsx';
import Contribuir from './screens/Contribuir.tsx';
import MovimentoEspecifico from './screens/MovimentoEspecifico.tsx';
import Curadoria from './screens/Curadoria.tsx';
import PerfilArtista from './screens/PerfilArtista.tsx';
import { ScreenId, ScreenInfo } from './types.ts';
import { Clock } from 'lucide-react';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('home');

  // States to keep track of slugs and params
  const [selectedObraSlug, setSelectedObraSlug] = useState<string>('cenas-do-cais-do-sertao');
  const [selectedArtistaSlug, setSelectedArtistaSlug] = useState<string>('mestre-gilberto');
  const [selectedMovimentoSlug, setSelectedMovimentoSlug] = useState<string>('manguebeat');
  const [contribContext, setContribContext] = useState<string | null>(null);
  const [contribItem, setContribItem] = useState<string | null>(null);

  // List of screens tracking progress
  const screens: ScreenInfo[] = [
    { id: 'home', title: '1. Home (Início)', isUnlocked: true, rawDescription: 'Porta de entrada do Tramado com destaques de obras, artistas, curadoria e lacunas.' },
    { id: 'artistas', title: '2. Artistas', isUnlocked: true, rawDescription: 'Índice de artistas, mestres e designers pernambucanos.' },
    { id: 'obras', title: '3. Obras', isUnlocked: true, rawDescription: 'Catálogo de obras, acervo de preservação visual de Pernambuco.' },
    { id: 'movimentos', title: '4. Movimentos', isUnlocked: true, rawDescription: 'Índice de movimentos culturais, tradições e vanguardas de Pernambuco.' },
    { id: 'obra-individual', title: '5. Obra Individual', isUnlocked: true, rawDescription: 'Detalhes completos de uma obra individual com passaporte de origem.' },
    { id: 'contribuir', title: '6. Contribuir', isUnlocked: true, rawDescription: 'Formulário passo a passo para mapear novas obras e origens.' },
    { id: 'movimento-especifico', title: '7. Movimento Específico', isUnlocked: true, rawDescription: 'Detalhes de movimento específico com mapa de artistas e linha do tempo.' },
    { id: 'curadoria', title: '8. Curadoria', isUnlocked: true, rawDescription: 'Comissão editorial de fomento, equipe de design e critérios de inclusão.' },
    { id: 'perfil-artista', title: '9. Perfil de Artista', isUnlocked: true, rawDescription: 'Detalhes individuais de um mestre com depoimento de áudio e teia de influências.' },
  ];

  const handleNavigate = (destination: string) => {
    if (destination === 'home') {
      setCurrentScreen('home');
    } else if (destination === 'artistas') {
      setCurrentScreen('artistas');
    } else if (destination === 'obras') {
      setCurrentScreen('obras');
    } else if (destination === 'movimentos') {
      setCurrentScreen('movimentos');
    } else if (destination === 'curadoria') {
      setCurrentScreen('curadoria');
    } else if (destination === 'contribuir') {
      setContribContext(null);
      setContribItem(null);
      setCurrentScreen('contribuir');
    } else if (destination.startsWith('contribuir')) {
      if (destination.includes('?')) {
        const queryStr = destination.split('?')[1];
        const params = new URLSearchParams(queryStr);
        setContribContext(params.get('contexto'));
        setContribItem(params.get('obra') || params.get('item'));
      } else {
        setContribContext(null);
        setContribItem(null);
      }
      setCurrentScreen('contribuir');
    } else if (destination.startsWith('obra-')) {
      const slug = destination.replace('obra-', '');
      setSelectedObraSlug(slug);
      setCurrentScreen('obra-individual');
    } else if (destination === 'obra-individual') {
      setCurrentScreen('obra-individual');
    } else if (destination.startsWith('artista-')) {
      const slug = destination.replace('artista-', '');
      setSelectedArtistaSlug(slug);
      setCurrentScreen('perfil-artista');
    } else if (destination === 'perfil-artista') {
      setCurrentScreen('perfil-artista');
    } else if (destination.startsWith('movimento-')) {
      const slug = destination.replace('movimento-', '');
      setSelectedMovimentoSlug(slug);
      setCurrentScreen('movimento-especifico');
    } else if (destination === 'movimento-especifico') {
      setCurrentScreen('movimento-especifico');
    } else {
      console.log(`Navegação mapeada para: ${destination}`);
    }
  };

  return (
    <div className="relative min-h-screen bg-papel-claro text-tinta selection:bg-fogo/20">
      {/* Dynamic Screen Renderer */}
      {currentScreen === 'home' ? (
        <Home onNavigate={handleNavigate} />
      ) : currentScreen === 'artistas' ? (
        <Artistas onNavigate={handleNavigate} />
      ) : currentScreen === 'obras' ? (
        <Obras onNavigate={handleNavigate} />
      ) : currentScreen === 'movimentos' ? (
        <Movimentos onNavigate={handleNavigate} />
      ) : currentScreen === 'obra-individual' ? (
        <ObraIndividual slug={selectedObraSlug} onNavigate={handleNavigate} />
      ) : currentScreen === 'contribuir' ? (
        <Contribuir contexto={contribContext} item={contribItem} onNavigate={handleNavigate} />
      ) : currentScreen === 'movimento-especifico' ? (
        <MovimentoEspecifico slug={selectedMovimentoSlug} onNavigate={handleNavigate} />
      ) : currentScreen === 'curadoria' ? (
        <Curadoria onNavigate={handleNavigate} />
      ) : currentScreen === 'perfil-artista' ? (
        <PerfilArtista slug={selectedArtistaSlug} onNavigate={handleNavigate} />
      ) : (
        <div className="min-h-screen flex flex-col items-center justify-center bg-tinta text-papel-claro px-6 py-12">
          <div className="max-w-md w-full border border-linha bg-[#111] p-8 rounded-lg text-center space-y-6 shadow-xl">
            <div className="mx-auto w-16 h-16 bg-linha/20 border border-linha flex items-center justify-center rounded-full text-papel">
              <Clock className="w-8 h-8 animate-pulse" />
            </div>
            
            <div className="space-y-2">
              <span className="inline-block px-3 py-1 text-[10px] font-semibold uppercase tracking-wider bg-tinta border border-linha text-papel">
                Página em Construção
              </span>
              <h2 className="text-xl font-bold tracking-tight text-white">
                {screens.find(s => s.id === currentScreen)?.title}
              </h2>
              <p className="text-sm text-papel/80 leading-relaxed">
                Este espaço de visualização está pronto para receber o conteúdo correspondente.
              </p>
            </div>

            <div className="pt-4 border-t border-linha flex justify-center">
              <button
                onClick={() => setCurrentScreen('home')}
                className="bg-branco text-tinta font-semibold text-xs py-2 px-4 shadow hover:bg-neutral-200 transition-colors uppercase tracking-wider"
              >
                Voltar para a Home
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
