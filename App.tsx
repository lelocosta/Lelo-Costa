import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { User, DollarSign, FileText, AlertTriangle, CheckCircle, Shield, Scale, ScrollText, Key, Calendar, MapPin, Award } from 'lucide-react';
import { LegalBackground } from './components/LegalBackground';
import { Card, SlideTitle, ProgressBar, NavButton, ArticleBadge } from './components/UIComponents';

const TOTAL_SLIDES = 13;

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = useCallback(() => {
    if (currentSlide < TOTAL_SLIDES - 1) {
      setDirection(1);
      setCurrentSlide(prev => prev + 1);
    }
  }, [currentSlide]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide(prev => prev - 1);
    }
  }, [currentSlide]);

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  // Slide Variants for cinematic transition
  const slideVariants: Variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.9,
      filter: "blur(4px)"
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 },
        scale: { duration: 0.4 }
      }
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 1.1,
      filter: "blur(4px)",
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 },
        scale: { duration: 0.4 }
      }
    })
  };

  const renderSlideContent = (index: number) => {
    switch (index) {
      case 0: // CAPA
        return (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="mb-8 p-6 border-2 border-[#3282B8] rounded-full bg-[#0A1B2A]/50 backdrop-blur-sm"
            >
              <Scale size={64} className="text-[#3282B8]" />
            </motion.div>
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold font-heading text-transparent bg-clip-text bg-gradient-to-r from-white via-[#C8D1D9] to-[#3282B8] mb-6 max-w-4xl"
            >
              Fundamentação Jurídica do Contrato de Compra e Venda
            </motion.h1>
            <motion.h2 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-2xl md:text-3xl text-[#3282B8] font-light font-body mb-12"
            >
              Atividade A3
            </motion.h2>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left bg-[#113B4F]/30 p-8 rounded-xl border border-[#3282B8]/20 backdrop-blur-md"
            >
              <div>
                <p className="text-sm uppercase tracking-widest text-[#3282B8] font-bold mb-2">Professor</p>
                <p className="text-xl text-white font-body">Jelson Styburski</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-widest text-[#3282B8] font-bold mb-2">Acadêmicos</p>
                <ul className="text-lg text-[#C8D1D9] font-body space-y-1">
                  <li>Aline Rodrigues</li>
                  <li>Lelo Costa</li>
                  <li>Larissa Tauane</li>
                  <li>Patricia Nicoletti</li>
                  <li>Wesley Geffer</li>
                </ul>
              </div>
            </motion.div>
          </div>
        );

      case 1: // RESUMO DO CASO
        return (
          <div className="h-full flex flex-col justify-center">
            <SlideTitle subtitle="Entenda a Negociação">Resumo do Caso</SlideTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card delay={0.1}>
                <div className="flex items-center mb-4 text-[#3282B8]"><User className="mr-2" /> <span className="font-bold">Vendedor</span></div>
                <h3 className="text-2xl text-white font-heading">Sr. Carlos</h3>
                <p className="text-[#C8D1D9]">Engenheiro</p>
              </Card>
              <Card delay={0.2}>
                <div className="flex items-center mb-4 text-[#3282B8]"><User className="mr-2" /> <span className="font-bold">Comprador</span></div>
                <h3 className="text-2xl text-white font-heading">Sr. Luciano</h3>
                <p className="text-[#C8D1D9]">Médico</p>
              </Card>
              <Card delay={0.3}>
                <div className="flex items-center mb-4 text-[#3282B8]"><DollarSign className="mr-2" /> <span className="font-bold">Valor Total</span></div>
                <h3 className="text-3xl text-[#4ADE80] font-heading font-bold">R$ 92.000,00</h3>
              </Card>
              <Card delay={0.4} className="md:col-span-1">
                <div className="flex items-center mb-4 text-[#3282B8]"><Calendar className="mr-2" /> <span className="font-bold">Pagamento</span></div>
                <p className="text-white text-lg">Entrada + 6 Parcelas</p>
              </Card>
              <Card delay={0.5} className="md:col-span-2">
                <div className="flex items-center mb-4 text-[#3282B8]"><Shield className="mr-2" /> <span className="font-bold">Garantias e Condições</span></div>
                <ul className="text-[#C8D1D9] space-y-2 list-disc list-inside">
                  <li>Cláusula rigorosa de atraso</li>
                  <li>Rescisão automática após 2 parcelas</li>
                </ul>
              </Card>
            </div>
          </div>
        );

      case 2: // ETAPAS
        return (
          <div className="h-full flex flex-col justify-center">
            <SlideTitle>Etapas da Análise</SlideTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-3/5">
              <Card className="flex flex-col justify-center items-center text-center border-t-4 border-t-[#3282B8]" delay={0.2}>
                <FileText size={64} className="mb-6 text-[#3282B8]" />
                <h3 className="text-3xl font-heading text-white mb-4">O Contrato</h3>
                <p className="text-lg text-[#C8D1D9] leading-relaxed">
                  Estrutura formal do contrato de compra e venda. O que deve conter para ter validade jurídica.
                </p>
              </Card>
              <Card className="flex flex-col justify-center items-center text-center border-t-4 border-t-white" delay={0.4}>
                <Scale size={64} className="mb-6 text-white" />
                <h3 className="text-3xl font-heading text-white mb-4">Fundamentação</h3>
                <p className="text-lg text-[#C8D1D9] leading-relaxed">
                  A base legal que sustenta cada cláusula. Por que citar cada artigo do Código Civil?
                </p>
              </Card>
            </div>
          </div>
        );

      case 3: // IDENTIFICAÇÃO DAS PARTES
        return (
          <div className="h-full flex flex-col justify-center">
            <SlideTitle>Identificação das Partes</SlideTitle>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="col-span-1 md:col-span-3 bg-[#0A1B2A]/80">
                 <p className="text-xl text-white text-center">Dados Pessoais Completos: RG, CPF, Endereço, Profissão e Estado Civil.</p>
              </Card>
              <Card delay={0.2}>
                <ArticleBadge>Art. 104 CC</ArticleBadge>
                <p className="text-[#C8D1D9] italic">"A validade do negócio jurídico requer: I - agente capaz..."</p>
                <p className="mt-4 text-sm text-[#3282B8] font-bold">Capacidade Civil</p>
              </Card>
              <Card delay={0.3}>
                <ArticleBadge>Art. 113 CC</ArticleBadge>
                <p className="text-[#C8D1D9] italic">"Os negócios jurídicos devem ser interpretados conforme a boa-fé..."</p>
                <p className="mt-4 text-sm text-[#3282B8] font-bold">Boa-fé Objetiva</p>
              </Card>
              <Card delay={0.4}>
                <ArticleBadge>Art. 116 CC</ArticleBadge>
                <p className="text-[#C8D1D9] italic">"A manifestação de vontade subsiste ainda que o seu autor haja feito a reserva mental..."</p>
                <p className="mt-4 text-sm text-[#3282B8] font-bold">Manifestação de Vontade</p>
              </Card>
            </div>
          </div>
        );

      case 4: // DESCRIÇÃO DO BEM
        return (
          <div className="h-full flex flex-col justify-center items-center">
            <SlideTitle>Descrição do Bem</SlideTitle>
            <Card className="max-w-4xl w-full p-10 border-l-8 border-l-[#3282B8]">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-1">
                  <h3 className="text-3xl font-heading text-white mb-6">Objeto do Contrato</h3>
                  <ul className="space-y-4 text-lg text-[#C8D1D9]">
                    <li className="flex items-center"><CheckCircle size={20} className="mr-3 text-[#3282B8]" /> Marca e Modelo</li>
                    <li className="flex items-center"><CheckCircle size={20} className="mr-3 text-[#3282B8]" /> Placa e Renavam</li>
                    <li className="flex items-center"><CheckCircle size={20} className="mr-3 text-[#3282B8]" /> Número do Chassi</li>
                    <li className="flex items-center"><CheckCircle size={20} className="mr-3 text-[#3282B8]" /> Cor e Ano de Fabricação</li>
                  </ul>
                </div>
                <div className="flex-1 bg-[#0A1B2A]/50 p-6 rounded-xl border border-[#3282B8]/20">
                  <ArticleBadge>Art. 482 CC</ArticleBadge>
                  <blockquote className="text-xl font-serif text-white italic leading-relaxed">
                    "A compra e venda, quando pura, considerar-se-á obrigatória e perfeita, desde que as partes acordarem no objeto e no preço."
                  </blockquote>
                </div>
              </div>
            </Card>
          </div>
        );

      case 5: // PREÇO E PAGAMENTO
        return (
          <div className="h-full flex flex-col justify-center">
            <SlideTitle>Preço e Condições de Pagamento</SlideTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="flex flex-col justify-between bg-gradient-to-br from-[#113B4F] to-[#0A1B2A]">
                <div>
                    <h3 className="text-2xl text-white font-bold mb-4">Estrutura do Pagamento</h3>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center border-b border-[#3282B8]/30 pb-2">
                            <span className="text-[#C8D1D9]">Valor Total</span>
                            <span className="text-2xl text-white font-bold">R$ 92.000,00</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-[#3282B8]/30 pb-2">
                            <span className="text-[#C8D1D9]">Entrada</span>
                            <span className="text-xl text-[#3282B8] font-bold">Definida</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-[#C8D1D9]">Parcelamento</span>
                            <span className="text-xl text-white">6x Fixas</span>
                        </div>
                    </div>
                </div>
              </Card>
              <div className="space-y-6">
                <Card delay={0.2}>
                    <ArticleBadge>Art. 481 CC</ArticleBadge>
                    <p className="text-[#C8D1D9]">
                        "Pelo contrato de compra e venda, um dos contratantes se obriga a transferir o domínio de certa coisa, e o outro, a pagar-lhe certo preço em dinheiro."
                    </p>
                </Card>
                <Card delay={0.4}>
                    <ArticleBadge>Art. 395, Parágrafo Único CC</ArticleBadge>
                    <p className="text-[#C8D1D9]">
                       Se a prestação, devido à mora, se tornar inútil ao credor, este poderá enjeitá-la, e exigir a satisfação das perdas e danos.
                    </p>
                </Card>
              </div>
            </div>
          </div>
        );

      case 6: // POSSE E TRANSFERÊNCIA
        return (
          <div className="h-full flex flex-col justify-center">
            <SlideTitle>Posse e Transferência</SlideTitle>
            <div className="relative">
                 {/* Visual Connector */}
                <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-[#3282B8]/20 -translate-x-1/2 hidden md:block"></div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="text-right space-y-4">
                        <motion.div initial={{x: -50, opacity: 0}} animate={{x: 0, opacity: 1}} transition={{delay: 0.2}}>
                            <h3 className="text-2xl text-white font-bold">Reserva de Domínio</h3>
                            <p className="text-[#C8D1D9] mt-2">A posse indireta e a propriedade permanecem com o vendedor até a quitação integral.</p>
                        </motion.div>
                         <Card className="text-left bg-[#0A1B2A]" delay={0.3}>
                            <ArticleBadge>Art. 1.267 CC</ArticleBadge>
                            <p className="text-sm text-[#C8D1D9]">"A propriedade das coisas não se transfere pelos negócios jurídicos antes da tradição."</p>
                        </Card>
                    </div>

                    <div className="text-left space-y-4">
                        <motion.div initial={{x: 50, opacity: 0}} animate={{x: 0, opacity: 1}} transition={{delay: 0.4}}>
                             <h3 className="text-2xl text-white font-bold">Responsabilidade</h3>
                             <p className="text-[#C8D1D9] mt-2">O vendedor responde pela evicção e vícios da coisa.</p>
                        </motion.div>
                        <Card className="bg-[#0A1B2A]" delay={0.5}>
                            <ArticleBadge>Art. 447 CC</ArticleBadge>
                            <p className="text-sm text-[#C8D1D9]">"Nos contratos onerosos, o alienante responde pela evicção..."</p>
                        </Card>
                    </div>
                </div>
            </div>
          </div>
        );

      case 7: // CLÁUSULA DE RESCISÃO
        return (
          <div className="h-full flex flex-col justify-center items-center relative overflow-hidden">
             {/* Dramatic Background Pulse */}
             <motion.div 
                animate={{ opacity: [0, 0.2, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-red-900/30 z-0 pointer-events-none"
             />
             
             <div className="z-10 text-center max-w-4xl">
                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }}>
                    <AlertTriangle size={80} className="text-red-500 mx-auto mb-6" />
                </motion.div>
                
                <h2 className="text-5xl md:text-6xl font-bold font-heading text-white mb-8 tracking-tight">
                    Cláusula de Rescisão
                </h2>

                <Card className="bg-red-950/40 border-red-500/50 backdrop-blur-md mb-8">
                    <p className="text-3xl text-white font-bold">
                        Atraso de <span className="text-red-500">2 parcelas</span>
                        <br/>
                        = Rescisão Imediata
                    </p>
                </Card>

                <div className="flex justify-center gap-6">
                    <div className="bg-[#0A1B2A] px-6 py-3 rounded-lg border border-[#3282B8]/30">
                        <span className="text-[#3282B8] font-bold text-xl block">Art. 395 CC</span>
                        <span className="text-sm text-[#C8D1D9]">Mora do Devedor</span>
                    </div>
                    <div className="bg-[#0A1B2A] px-6 py-3 rounded-lg border border-[#3282B8]/30">
                        <span className="text-[#3282B8] font-bold text-xl block">Art. 475 CC</span>
                        <span className="text-sm text-[#C8D1D9]">Resolução do Contrato</span>
                    </div>
                </div>
             </div>
          </div>
        );

      case 8: // ENTREGA DE DOCUMENTOS
        return (
          <div className="h-full flex flex-col justify-center items-center">
            <SlideTitle>Entrega de Documentos</SlideTitle>
            <Card className="max-w-3xl w-full text-center py-12">
                <ScrollText size={64} className="mx-auto text-[#3282B8] mb-6" />
                <h3 className="text-3xl text-white font-heading font-bold mb-4">CRV e Nota Fiscal</h3>
                <p className="text-xl text-[#C8D1D9] mb-8">
                    A entrega formal dos documentos ocorre apenas mediante a <span className="text-white font-bold">quitação integral</span> do valor.
                </p>
                <div className="flex flex-col md:flex-row justify-center gap-4">
                    <ArticleBadge>Art. 285 CC</ArticleBadge>
                    <ArticleBadge>Art. 286 CC</ArticleBadge>
                </div>
                <p className="mt-4 text-sm text-[#C8D1D9]/70">Cessão de crédito e transferência de obrigações.</p>
            </Card>
          </div>
        );

      case 9: // GARANTIAS & ÔNUS
        return (
          <div className="h-full flex flex-col justify-center">
            <SlideTitle>Garantias e Ônus</SlideTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card delay={0.1}>
                    <div className="flex justify-between items-start mb-2">
                        <h4 className="text-xl font-bold text-white">Evicção</h4>
                        <ArticleBadge>Art. 447 CC</ArticleBadge>
                    </div>
                    <p className="text-[#C8D1D9] text-sm">Garantia contra perda da posse ou propriedade por decisão judicial.</p>
                </Card>

                <Card delay={0.2}>
                    <div className="flex justify-between items-start mb-2">
                        <h4 className="text-xl font-bold text-white">Responsabilidade</h4>
                        <ArticleBadge>Art. 448 CC</ArticleBadge>
                    </div>
                    <p className="text-[#C8D1D9] text-sm">As partes podem reforçar, diminuir ou excluir a responsabilidade pela evicção.</p>
                </Card>

                <Card delay={0.3}>
                    <div className="flex justify-between items-start mb-2">
                        <h4 className="text-xl font-bold text-white">Vícios Ocultos</h4>
                        <ArticleBadge>Art. 442 CC</ArticleBadge>
                    </div>
                    <p className="text-[#C8D1D9] text-sm">Opção do adquirente: rejeitar a coisa ou reclamar abatimento no preço.</p>
                </Card>

                <Card delay={0.4}>
                    <div className="flex justify-between items-start mb-2">
                        <h4 className="text-xl font-bold text-white">Vícios Redibitórios</h4>
                        <ArticleBadge>Art. 443 CC</ArticleBadge>
                    </div>
                    <p className="text-[#C8D1D9] text-sm">Se o alienante conhecia o vício, restituirá o valor + perdas e danos.</p>
                </Card>
            </div>
          </div>
        );

      case 10: // OUTRAS CLÁUSULAS
        return (
          <div className="h-full flex flex-col justify-center">
            <SlideTitle>Cláusulas Gerais</SlideTitle>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card className="flex flex-col items-center text-center h-full justify-center" delay={0.1}>
                    <Shield className="mb-4 text-[#3282B8]" />
                    <h4 className="text-white font-bold mb-2">Conservação</h4>
                    <p className="text-xs text-[#C8D1D9]">Dever de manter o bem em perfeito estado.</p>
                </Card>
                <Card className="flex flex-col items-center text-center h-full justify-center" delay={0.2}>
                    <MapPin className="mb-4 text-[#3282B8]" />
                    <h4 className="text-white font-bold mb-2">Foro</h4>
                    <p className="text-xs text-[#C8D1D9]">Eleição do local para dirimir conflitos.</p>
                </Card>
                <Card className="flex flex-col items-center text-center h-full justify-center" delay={0.3}>
                    <Calendar className="mb-4 text-[#3282B8]" />
                    <h4 className="text-white font-bold mb-2">Prazo</h4>
                    <p className="text-xs text-[#C8D1D9]">Vigência e datas limites do contrato.</p>
                </Card>
                <Card className="flex flex-col items-center text-center h-full justify-center bg-[#3282B8]/20 border-[#3282B8]" delay={0.4}>
                    <Key className="mb-4 text-white" />
                    <h4 className="text-white font-bold mb-2">Liberdade</h4>
                    <p className="text-xs text-[#C8D1D9]">Arts. 421 e 422: Liberdade contratual e Boa-fé.</p>
                </Card>
            </div>
          </div>
        );

      case 11: // DICAS DE OURO
        return (
           <div className="h-full flex flex-col justify-center items-center">
            <SlideTitle>Dicas de Ouro</SlideTitle>
            
            <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                <motion.div 
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="space-y-4"
                >
                    <h3 className="text-2xl text-[#3282B8] font-bold mb-4 font-heading border-b border-[#3282B8] pb-2 inline-block">Artigos Fundamentais</h3>
                    <ul className="grid grid-cols-2 gap-4 text-lg text-white font-body">
                        <li className="bg-[#0A1B2A] p-2 rounded border border-[#3282B8]/30 text-center">Art. 104</li>
                        <li className="bg-[#0A1B2A] p-2 rounded border border-[#3282B8]/30 text-center">Art. 481</li>
                        <li className="bg-[#0A1B2A] p-2 rounded border border-[#3282B8]/30 text-center">Art. 482</li>
                        <li className="bg-[#0A1B2A] p-2 rounded border border-[#3282B8]/30 text-center">Art. 1.267</li>
                    </ul>
                </motion.div>

                <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    <div className="bg-gradient-to-br from-[#F59E0B] to-[#D97706] p-1 rounded-2xl shadow-[0_0_30px_rgba(245,158,11,0.3)]">
                        <div className="bg-[#000] p-8 rounded-xl h-full flex flex-col justify-center items-center text-center">
                            <Award size={48} className="text-[#F59E0B] mb-6" />
                            <p className="text-2xl font-heading font-bold text-white leading-relaxed">
                                "Negócio jurídico sem identificar partes, objeto e preço = <span className="text-[#F59E0B]">problema jurídico na certa!</span>"
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
           </div>
        );

      case 12: // ENCERRAMENTO
        return (
          <div className="h-full flex flex-col items-center justify-center text-center">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
            >
                <h1 className="text-7xl font-bold font-heading text-white tracking-widest mb-4">OBRIGADO!</h1>
                <div className="w-24 h-1 bg-[#3282B8] mx-auto rounded-full"></div>
                <p className="mt-8 text-[#C8D1D9] font-light">Fundamentação Jurídica do Contrato de Compra e Venda</p>
            </motion.div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black text-white font-body selection:bg-[#3282B8] selection:text-white">
      <LegalBackground />
      
      <ProgressBar current={currentSlide} total={TOTAL_SLIDES} />
      
      <NavButton direction="left" onClick={prevSlide} disabled={currentSlide === 0} />
      <NavButton direction="right" onClick={nextSlide} disabled={currentSlide === TOTAL_SLIDES - 1} />

      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0 w-full h-full p-8 md:p-16 flex flex-col"
        >
            {renderSlideContent(currentSlide)}
        </motion.div>
      </AnimatePresence>

      <div className="fixed bottom-4 right-6 text-[#C8D1D9]/30 text-sm font-light tracking-widest z-50">
        SLIDE {currentSlide + 1} / {TOTAL_SLIDES}
      </div>
    </div>
  );
}