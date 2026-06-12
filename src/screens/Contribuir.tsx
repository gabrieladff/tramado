import React, { useState, useEffect } from 'react';
import Header from '../components/Header.tsx';
import Footer from '../components/Footer.tsx';
import { AlertCircle, CheckCircle, Info } from 'lucide-react';

interface ContribuirProps {
  contexto?: string | null;
  item?: string | null;
  onNavigate?: (destination: string) => void;
}

export default function Contribuir({ contexto = null, item = null, onNavigate }: ContribuirProps) {
  // Local Form state
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [tipoContrib, setTipoContrib] = useState('lacuna');
  const [relacionado, setRelacionado] = useState('');
  const [relato, setRelato] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // React to contextual inputs mapped by App routing
  useEffect(() => {
    if (contexto === 'lacuna') {
      setTipoContrib('lacuna');
      if (item) {
        setRelacionado(item.toUpperCase().replace(/-/g, ' '));
      }
    } else if (contexto === 'testemunho') {
      setTipoContrib('testemunho');
      if (item) {
        setRelacionado(item.toUpperCase().replace(/-/g, ' '));
      }
    }
  }, [contexto, item]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!termsAccepted) {
      alert("Você deve aceitar a declaração de autenticidade para enviar.");
      return;
    }
    setFormSubmitted(true);
  };

  return (
    <div className="bg-papel-claro min-h-screen text-tinta font-sans flex flex-col">
      {/* Dynamic Navigation */}
      <Header activeScreen="contribuir" onNavigate={onNavigate} />

      {/* Conditionally reveal dynamic context banner if routed state is present */}
      {contexto && item && (
        <aside className="bg-fogo/20 border-b border-fogo text-tinta py-4 px-4 md:px-16">
          <div className="max-w-[1280px] mx-auto flex items-center gap-3">
            <AlertCircle className="text-barro shrink-0 w-5 h-5" />
            <p className="font-sans text-xs md:text-sm font-bold tracking-wide uppercase">
              {contexto === 'lacuna' ? (
                <span>VOCÊ ESTÁ PREENCHENDO UMA LACUNA CRÍTICA DO ACERVO: <span className="font-extrabold text-barro">{item.toUpperCase().replace(/-/g, ' ')}</span></span>
              ) : (
                <span>VOCÊ ESTÁ DECLARANDO UM TESTEMUNHO MATERIAL PARA: <span className="font-extrabold text-barro">{item.toUpperCase().replace(/-/g, ' ')}</span></span>
              )}
            </p>
          </div>
        </aside>
      )}

      {/* Hero section */}
      <section className="bg-papel border-b border-linha py-16 px-4 md:px-16 text-left relative overflow-hidden">
        <div className="max-w-[1280px] mx-auto w-full relative z-2 space-y-6">
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-barro">
            FUTURO DO ACERVO COLETIVO
          </span>

          <div className="space-y-4">
            <h1 className="font-archivo text-4xl md:text-[68px] font-black uppercase leading-[0.92] tracking-tighter text-tinta">
              CONTRIBUA COM O<br />
              ACERVO VIVO DO TRAMADO
            </h1>
            <p className="font-fraunces italic text-base md:text-[18px] text-tinta-suave max-w-3xl leading-relaxed">
              O acervo do Tramado é construído coletivamente por designers, catalogadores e guardiões da memória viva de Pernambuco. Ajude-nos a preencher lacunas críticas de registros, fotografias idôneas, relatos orais históricos e metadados.
            </p>
          </div>
        </div>
      </section>

      {/* Form and Info Section */}
      <section className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-16 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-10 items-start text-left">
          
          {/* COLUMN LEFT: FORMULÁRIO (60%) */}
          <div className="lg:col-span-6 bg-branco border border-linha rounded-[8px] p-6 md:p-10 space-y-6 shadow-sm">
            
            {formSubmitted ? (
              <div className="text-center py-12 space-y-4">
                <CheckCircle className="w-16 h-16 text-green-700 mx-auto" />
                <h3 className="font-archivo text-2xl font-black uppercase text-tinta">CONTRIBUIÇÃO RECEBIDA COM SUCESSO!</h3>
                <p className="font-fraunces text-base text-tinta-suave max-w-md mx-auto leading-relaxed">
                  Obrigado por colaborar com a preservação da nossa memória viva. Sua atribuição passará pelo crivo curatorial científico do colegiado antes de ser publicada.
                </p>
                <button 
                  onClick={() => {
                    setFormSubmitted(false);
                    setNome('');
                    setEmail('');
                    setRelato('');
                    setImageUrl('');
                    setRelacionado('');
                  }}
                  className="bg-tinta text-papel hover:bg-barro transition-all py-3 px-8 rounded-[6px] text-xs font-bold uppercase tracking-[0.15em] cursor-pointer"
                >
                  ENVIAR NOVO REGISTRO
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="border-b border-linha pb-3">
                  <h3 className="font-archivo text-base font-black uppercase tracking-[0.16em] text-tinta">
                    FORMULÁRIO DE ATRIBUIÇÃO E SALVAGUARDA
                  </h3>
                  <p className="text-xs text-tinta-muted">Preencha com dados reais e verídicos.</p>
                </div>

                {/* Name and email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label id="lbl-nome" htmlFor="in-nome" className="font-sans text-[10px] font-bold text-tinta uppercase tracking-wider block">
                      NOME COMPLETO
                    </label>
                    <input 
                      id="in-nome"
                      type="text" 
                      required
                      placeholder="Ex: Maria das Graças Lira"
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      className="w-full bg-papel-claro border border-linha rounded-[6px] py-2.5 px-3.5 text-sm focus:outline-none focus:border-tinta"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label id="lbl-email" htmlFor="in-email" className="font-sans text-[10px] font-bold text-tinta uppercase tracking-wider block">
                      ENDEREÇO DE E-MAIL
                    </label>
                    <input 
                      id="in-email"
                      type="email" 
                      required
                      placeholder="Ex: gracalira@provedor.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-papel-claro border border-linha rounded-[6px] py-2.5 px-3.5 text-sm focus:outline-none focus:border-tinta"
                    />
                  </div>
                </div>

                {/* Select Type and Target Related */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label id="lbl-tipo" htmlFor="sel-tipo" className="font-sans text-[10px] font-bold text-tinta uppercase tracking-wider block">
                      TIPO DE CONTRIBUIÇÃO
                    </label>
                    <select 
                      id="sel-tipo"
                      value={tipoContrib}
                      onChange={(e) => setTipoContrib(e.target.value)}
                      className="w-full bg-papel-claro border border-linha rounded-[6px] py-2.5 px-3.5 text-sm focus:outline-none focus:border-tinta cursor-pointer"
                    >
                      <option value="lacuna">PREENCHER UMA LACUNA CRÍTICA DO ACERVO</option>
                      <option value="testemunho">RELATAR TESTEMUNHO MATERIAL EM ORALIDADE</option>
                      <option value="imagem">CEDER FOTOGRAFIA HISTÓRICA OU LICENÇA CC</option>
                      <option value="metadado">SOLICITAR CORREÇÃO DE METADADOS CATALOGRÁFICOS</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label id="lbl-relacionado" htmlFor="in-relacionado" className="font-sans text-[10px] font-bold text-tinta uppercase tracking-wider block">
                      PEÇA OU AGENTE RELACIONADO
                    </label>
                    <input 
                      id="in-relacionado"
                      type="text" 
                      required
                      placeholder="Ex: Cenas do Cais do Sertão / Mestre Gilberto"
                      value={relacionado}
                      onChange={(e) => setRelacionado(e.target.value)}
                      className="w-full bg-papel-claro border border-linha rounded-[6px] py-2.5 px-3.5 text-sm focus:outline-none focus:border-tinta"
                    />
                  </div>
                </div>

                {/* Text Area Description */}
                <div className="space-y-1.5">
                  <label id="lbl-relato" htmlFor="txt-relato" className="font-sans text-[10px] font-bold text-tinta uppercase tracking-wider block">
                    DESCRIÇÃO DETALHADA / CONTEÚDO DO DEPOIMENTO
                  </label>
                  <textarea 
                    id="txt-relato"
                    rows={6}
                    required
                    placeholder="Descreva o contexto do registro, as fontes históricas que o sustentam, ou transcreva seu testemunho material fidedigno..."
                    value={relato}
                    onChange={(e) => setRelato(e.target.value)}
                    className="w-full bg-papel-claro border border-linha rounded-[6px] py-2.5 px-3.5 text-sm focus:outline-none focus:border-tinta resize-y font-sans leading-relaxed"
                  />
                </div>

                {/* Image Input field for Lacunas or Ceding image */}
                <div className="space-y-1.5">
                  <label id="lbl-img" htmlFor="in-img" className="font-sans text-[10px] font-bold text-tinta uppercase tracking-wider block">
                    LINQUE UMA URL DE IMAGEM COERENTE (SE APLICÁVEL)
                  </label>
                  <input 
                    id="in-img"
                    type="url"
                    placeholder="https://exemplo.com/fotodocumental.jpg"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="w-full bg-papel-claro border border-linha rounded-[6px] py-2.5 px-3.5 text-sm focus:outline-none focus:border-tinta font-mono"
                  />
                  <span className="font-mono text-[9px] text-tinta-muted">NOTAS: PREFERIR HOSPEDAGENS CONFIÁVEIS DO WIKIMEDIA COMMONS OU ACERVOS MUNICIPAIS.</span>
                </div>

                {/* Checkbox Obligatory directive */}
                <div className="flex items-start gap-3 pt-2">
                  <input 
                    id="chk-terms"
                    type="checkbox" 
                    required
                    checked={termsAccepted}
                      onChange={(e) => setTermsAccepted(e.target.checked)}
                      className="mt-1 rounded border-linha text-tinta focus:ring-tinta cursor-pointer"
                    />
                    <label htmlFor="chk-terms" className="font-sans text-xs text-tinta-suave leading-relaxed select-none cursor-pointer">
                      Declaro formalmente que estas informações provêm de fontes autênticas, documentos catalogados ou testemunho material legítimo própria e aceito a cessão gratuita para conservação perpétua no acervo público digital de licença aberta do <span className="font-bold">Tramado</span>.
                    </label>
                </div>

                {/* Form Button */}
                <div className="pt-4 text-center sm:text-left">
                  <button 
                    type="submit"
                    className="bg-tinta hover:bg-barro text-papel-claro transition-all font-sans font-bold text-xs uppercase tracking-[0.16em] py-4 px-8 rounded-[6px] w-full sm:w-auto cursor-pointer"
                  >
                    ENVIAR CONTRIBUIÇÃO AO CURADOR →
                  </button>
                </div>

              </form>
            )}

          </div>

          {/* COLUMN RIGHT: POR QUE REQUEREMOS ATRIBUIÇÕES? (40%) */}
          <aside className="lg:col-span-4 bg-branco border border-linha rounded-[8px] p-6 space-y-6">
            
            <div className="space-y-4">
              <h3 className="font-archivo text-base font-black uppercase tracking-[0.16em] text-tinta border-b border-linha-clara pb-2 flex items-center gap-2">
                <Info className="w-5 h-5 text-barro" />
                RIGOR ARQUIVÍSTICO
              </h3>
              
              <div className="space-y-4 text-xs leading-relaxed text-tinta-suave">
                <p className="font-fraunces text-sm">
                  O Tramado rege-se sob diretrizes estritas de documentação patrimonial viva. Não publicamos representações geradas artificialmente (IA) ou dados imprecisos.
                </p>
                <div className="border-l-2 border-barro pl-3 space-y-2 py-1">
                  <p className="font-bold uppercase text-[9px] tracking-wider text-barro">PRODUÇÃO COOPERATIVA</p>
                  <p>
                    Toda contribuição recebida passa por triagem científica pelo nosso comitê de designers e historiadores, verificando se está de acordo com as leis brasileiras de direitos autorais e preservação crítica.
                  </p>
                </div>
                <div>
                  <p className="font-bold text-tinta">DIRETRIZES DE DIREITOS AUTORAIS:</p>
                  <ul className="list-disc list-inside space-y-1.5 pt-1.5">
                    <li>Domínio Público (Imagens de livre circulação)</li>
                    <li>Licenciamento Creative Commons (Atribuições preservadas)</li>
                    <li>Direitos de Uso Exclusivos de Fomento Estadual</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Micro FAQ alert boxes */}
            <div className="bg-papel border border-linha-clara p-4 rounded-[6px] space-y-2">
              <h4 className="font-sans font-bold text-[10px] text-tinta uppercase tracking-wider">O que constitui uma Lacuna Crítica?</h4>
              <p className="font-sans text-[11px] text-tinta-suave leading-relaxed">
                São peças registradas em manifestos históricos, mas cujo paradeiro visual, dimensões exatas ou fotografia genuína ainda não foram inseridos permanentemente no acervo.
              </p>
            </div>

          </aside>

        </div>
      </section>

      {/* Shared Footer component */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
