import React from 'react';
import { ScreenId } from '../types.ts';

interface HeaderProps {
  activeScreen?: ScreenId;
  onNavigate?: (destination: string) => void;
}

export default function Header({ activeScreen, onNavigate }: HeaderProps) {
  return (
    <header className="bg-papel-claro border-b border-linha sticky top-0 z-50 h-[72px] flex items-center">
      <div className="w-full max-w-[1280px] mx-auto px-4 md:px-16 flex justify-between items-center">
        {/* Logo left */}
        <div 
          onClick={() => onNavigate?.('home')} 
          className="font-archivo text-[22px] font-black uppercase tracking-tight text-tinta cursor-pointer leading-none hover:text-barro transition-colors"
        >
          TRAMADO
        </div>

        {/* Navigation center */}
        <nav className="hidden md:flex gap-10 items-center">
          <button 
            onClick={() => onNavigate?.('artistas')} 
            className={`font-sans text-[13px] uppercase tracking-[0.08em] font-bold transition-all relative py-1 hover:text-tinta cursor-pointer ${
              activeScreen === 'artistas' || activeScreen === 'perfil-artista'
                ? 'text-tinta border-b-2 border-barro font-extrabold translate-y-[1px]' 
                : 'text-tinta-muted'
            }`}
          >
            Artistas
          </button>
          <button 
            onClick={() => onNavigate?.('obras')} 
            className={`font-sans text-[13px] uppercase tracking-[0.08em] font-bold transition-all relative py-1 hover:text-tinta cursor-pointer ${
              activeScreen === 'obras' || activeScreen === 'obra-individual'
                ? 'text-tinta border-b-2 border-barro font-extrabold translate-y-[1px]' 
                : 'text-tinta-muted'
            }`}
          >
            Obras
          </button>
          <button 
            onClick={() => onNavigate?.('movimentos')} 
            className={`font-sans text-[13px] uppercase tracking-[0.08em] font-bold transition-all relative py-1 hover:text-tinta cursor-pointer ${
              activeScreen === 'movimentos' || activeScreen === 'movimento-especifico'
                ? 'text-tinta border-b-2 border-barro font-extrabold translate-y-[1px]' 
                : 'text-tinta-muted'
            }`}
          >
            Movimentos
          </button>
          <button 
            onClick={() => onNavigate?.('curadoria')} 
            className={`font-sans text-[13px] uppercase tracking-[0.08em] font-bold transition-all relative py-1 hover:text-tinta cursor-pointer ${
              activeScreen === 'curadoria' 
                ? 'text-tinta border-b-2 border-barro font-extrabold translate-y-[1px]' 
                : 'text-tinta-muted'
            }`}
          >
            Curadoria
          </button>
        </nav>

        {/* Contribuir button right */}
        <div>
          <button 
            onClick={() => onNavigate?.('contribuir')}
            className={`bg-tinta text-papel-claro hover:bg-barro px-[20px] py-[10px] rounded-[6px] font-sans font-bold text-[12px] uppercase tracking-[0.16em] active:scale-[0.98] transition-all cursor-pointer ${
              activeScreen === 'contribuir' ? 'ring-2 ring-barro' : ''
            }`}
          >
            Contribuir
          </button>
        </div>
      </div>
    </header>
  );
}
