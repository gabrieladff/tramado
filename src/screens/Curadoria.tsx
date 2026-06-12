import React from 'react';
import Header from '../components/Header.tsx';
import Footer from '../components/Footer.tsx';
import { BookOpen, ShieldCheck, HeartHandshake } from 'lucide-react';

interface CuradoriaProps {
  onNavigate?: (destination: string) => void;
}

export default function Curadoria({ onNavigate }: CuradoriaProps) {
  return (
    <div className="bg-papel-claro min-h-screen text-tinta font-sans flex flex-col">
      {/* Structural header */}
      <Header activeScreen="curadoria" onNavigate={onNavigate} />

      {/* Hero section */}
      <section className="bg-papel border-b border-linha py-16 px-4 md:px-16 text-left relative overflow-hidden">
        {/* Subtle background SVG pattern */}
        <svg width="100%" height="100%" preserveAspectRatio="none"
             className="absolute top-0 left-0 opacity-5 pointer-events-none z-1"
             aria-hidden="true">
          <rect width="100%" fill="none" />
          <path d="M 0 10 L 1280 10 M 0 30 L 1280 30 M 0 50 L 1280 50" stroke="#1A1A1A" strokeWidth="0.5"/>
        </svg>

        <div className="max-w-[1280px] mx-auto w-full relative z-2 space-y-6">
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-barro">
            MANIFESTO EDITORIAL
          </span>

          <div className="space-y-4">
            <h1 className="font-archivo text-4xl md:text-[68px] font-black uppercase leading-[0.92] tracking-tighter text-tinta">
              RIGOR CURATORIAL E<br />
              PRESERVAÇÃO CRÍTICA
            </h1>
            <p className="font-fraunces italic text-base md:text-[20px] text-tinta-suave max-w-3xl leading-relaxed">
              O Tramado não é apenas um repositório inerte de arquivos, mas uma ferramenta ativa de fomento e reflexão sobre a cultura visual pernambucana. Trabalhamos sob a política do respeito absoluto às fontes originais, às comunidades de saberes e à integridade histórica de cada fomento registrado.
            </p>
          </div>
        </div>
      </section>

      {/* Main manifesto essay details */}
      <section className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-16 py-16 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-12">
          
          {/* Main text (Column Left 60%) */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="font-sans text-[11px] font-bold text-barro uppercase tracking-[0.16em]">
                TRADIÇÃO FINCADA, ANTENA ABERTA
              </span>
              <h2 className="font-archivo text-2xl md:text-[32px] font-black uppercase text-tinta leading-tight">
                A CONFLUÊNCIA ENTRE O SABER TRADICIONAL E A ESTÉTICA EDITORIAL CONTEMPORÂNEA
              </h2>
            </div>

            <div className="font-fraunces text-base md:text-lg leading-relaxed text-tinta-suave space-y-6">
              <p>
                Inspirada em monumentos arquivísticos digitais brasileiros de rigor editorial contemporâneo — como o projeto Badauê — a curadoria do Tramado pauta-se pelo compromisso de documentar a história viva da arte pernambucana sem resvalar no folclorismo passivo ou no tecnicismo frio.
              </p>
              <p>
                Nosso propósito é duplo. Por um lado, estruturar passaportes de origem transparentes que localizem geograficamente e historicamente as obras. Por outro lado, servir de plataforma viva para que designers, artistas gráficos e estudantes contemporâneos possam decodificar estes padrões rítmicos, xilográficos, utilitários e conceituais do nosso estado e traduzi-los para novas antenas brasileiras.
              </p>
              <blockquote className="border-l-4 border-barro pl-6 my-8 font-serif italic text-xl md:text-2xl text-tinta">
                &ldquo;Preservação viva não consiste em conservar as cinzas, mas em manter as chamas acesas de geração em geração.&rdquo;
              </blockquote>
              <p>
                Este repositório mantém uma rede aberta de colaboradores de acervos públicos municipais e de coleções de arte representativas brasileiras. Toda inserção, fotografia documental cedida e áudio de oralidade captado cumpre os critérios éticos científicos de catalogação para garantir a fidedignidade da salvaguarda pública.
              </p>
            </div>
          </div>

          {/* Guidelines on the right side (Column Right 40%) */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Box 1 */}
            <div className="bg-branco border border-linha rounded-[8px] p-6 space-y-4">
              <div className="text-barro"><BookOpen className="w-6 h-6" /></div>
              <h3 className="font-archivo text-sm font-black uppercase tracking-wide text-tinta">
                LINHAS DE CATALOGAÇÃO CIENTÍFICA
              </h3>
              <p className="font-sans text-xs text-tinta-suave leading-relaxed">
                Cada obra catalogada no acervo é submetida à investigação de autoria, dimensões formais, materiais, licenças reprodutivas aplicadas e correlação direta com marcos geográficos no estado.
              </p>
            </div>

            {/* Box 2 */}
            <div className="bg-branco border border-linha rounded-[8px] p-6 space-y-4">
              <div className="text-esmalte"><ShieldCheck className="w-6 h-6" /></div>
              <h3 className="font-archivo text-sm font-black uppercase tracking-wide text-tinta">
                REPÚDIO ÀS REPRESENTAÇÕES ARTIFICIAIS
              </h3>
              <p className="font-sans text-xs text-tinta-suave leading-relaxed">
                O Tramado recusa terminantemente quaisquer inserções de imagens geradas por Inteligência Artificial (AI) ou distorções de escala que apaguem as texturas, falhas físicas e a organicidade material dos registros tradicionais pernambucanos.
              </p>
            </div>

            {/* Box 3 */}
            <div className="bg-branco border border-linha rounded-[8px] p-6 space-y-4">
              <div className="text-mangue"><HeartHandshake className="w-6 h-6" /></div>
              <h3 className="font-archivo text-sm font-black uppercase tracking-wide text-tinta">
                DIÁLOGO COM DETENTORES DE SABER
              </h3>
              <p className="font-sans text-xs text-tinta-suave leading-relaxed">
                Garantimos que o mapeamento de mestres tradicionais e patrimônios vivos seja conduzido ouvindo suas vozes na forma de oralidade arquivada, respeitando os direitos comunitários locais.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Shared Footer component */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
