import React from 'react';

interface FooterProps {
  onNavigate?: (destination: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-tinta text-papel-claro px-4 md:px-16 py-12 border-t border-linha">
      <div className="max-w-[1280px] mx-auto space-y-10">
        {/* Main upper footer row */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          <div className="space-y-3">
            <div 
              onClick={() => onNavigate?.('home')}
              className="font-archivo text-3xl font-black uppercase tracking-tight text-papel-claro cursor-pointer hover:text-barro transition-colors leading-none"
            >
              TRAMADO
            </div>
            <p className="font-mono text-[11px] text-tinta-muted tracking-wide">
              © {currentYear} TRAMADO. ARQUIVO DIGITAL DA CULTURA PERNAMBUCANA.
            </p>
          </div>

          {/* Institutional links to the right */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sans text-[13px] font-medium text-papel-claro/70">
            <button 
              onClick={() => onNavigate?.('curadoria')} 
              className="hover:text-papel-claro hover:underline transition-all cursor-pointer"
            >
              Sobre o Projeto
            </button>
            <button 
              onClick={() => onNavigate?.('contribuir')} 
              className="hover:text-papel-claro hover:underline transition-all cursor-pointer"
            >
              Contribua
            </button>
          </div>
        </div>

        {/* Bottom divider line */}
        <div className="border-t border-tinta-suave/40 pt-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-tinta-muted text-center md:text-left flex flex-wrap gap-x-6 gap-y-2 justify-center md:justify-between items-center">
            <span>1.240 OBRAS CATALOGADAS · 200+ ARTISTAS · 12 LACUNAS ABERTAS</span>
            <span className="text-fogo bg-tinta-suave/30 px-2 py-0.5 rounded-[4px] text-[10px]">SUPORTE EDITORIAL BRASILEIRO</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
