import React, { useEffect, useState, useRef } from "react";
import {
  X,
  CreditCard,
  Link2,
  MessageCircle,
  CheckCircle2,
  Sparkles,
  Volume2,
  VolumeX,
  RotateCcw
} from "lucide-react";
import { BrandContactInfo, digitalSolutions } from "../data/content";
import { getWhatsAppUrl } from "../utils/whatsapp";

interface ExampleModalProps {
  isOpen: boolean;
  onClose: () => void;
  solutionType: "cartao-digital" | "link-na-bio";
  brandInfo: BrandContactInfo;
}

export const ExampleModal: React.FC<ExampleModalProps> = ({
  isOpen,
  onClose,
  solutionType,
  brandInfo,
}) => {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentSolution = digitalSolutions.find((s) => s.id === solutionType);
  const videoUrl = currentSolution?.videoUrl?.trim();
  const isCartao = solutionType === "cartao-digital";

  const currentWhatsappMessage = isCartao
    ? "Olá! Gostaria de solicitar um orçamento para o Cartão Digital Interativo."
    : "Olá! Gostaria de solicitar um orçamento para a página de Link na Bio personalizada.";

  const whatsappUrl = getWhatsAppUrl(brandInfo.whatsappNumber, currentWhatsappMessage);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const handleRestartVideo = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
    }
  };

  const isDirectVideoFile = (url: string) => {
    return /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url) || url.includes("cloudinary.com");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#111116] border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-800 bg-[#15151c]">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ea580c] animate-pulse" />
            <h3 className="font-bold text-white text-base sm:text-lg flex items-center gap-2">
              {isCartao ? (
                <>
                  <CreditCard className="w-4 h-4 text-[#ea580c]" />
                  <span>Demonstração: Cartão Digital Interativo</span>
                </>
              ) : (
                <>
                  <Link2 className="w-4 h-4 text-[#ea580c]" />
                  <span>Demonstração: Link na Bio</span>
                </>
              )}
            </h3>
          </div>

          <button
            onClick={onClose}
            aria-label="Fechar"
            className="p-1.5 text-zinc-400 hover:text-white rounded-lg bg-zinc-800/60 hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Main Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Column: Pure Video (Without any phone frame, notch or extra border) */}
          <div className="lg:col-span-6 flex justify-center items-center">
            {videoUrl && (
              <div className="relative w-full max-w-[290px] sm:max-w-[320px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl bg-black">
                {isDirectVideoFile(videoUrl) ? (
                  <>
                    <video
                      ref={videoRef}
                      key={videoUrl}
                      src={videoUrl}
                      autoPlay
                      loop
                      muted={isMuted}
                      playsInline
                      className="w-full h-full object-contain bg-black"
                    />

                    {/* Floating Video Controls */}
                    <div className="absolute bottom-3 right-3 flex items-center gap-1.5 z-20">
                      <button
                        onClick={handleRestartVideo}
                        title="Reiniciar vídeo"
                        className="p-2 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-md border border-white/10 transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={toggleMute}
                        title={isMuted ? "Ativar som" : "Desativar som"}
                        className="p-2 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-md border border-white/10 transition-colors"
                      >
                        {isMuted ? (
                          <VolumeX className="w-3.5 h-3.5 text-zinc-400" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5 text-orange-400" />
                        )}
                      </button>
                    </div>
                  </>
                ) : (
                  <iframe
                    key={videoUrl}
                    src={videoUrl}
                    title="Demonstração"
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                )}
              </div>
            )}
          </div>

          {/* Right Column: Detailed Explanation & Direct WhatsApp Order */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6 text-left">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {isCartao
                    ? "Vantagens do Cartão Digital"
                    : "Vantagens do Link na Bio"}
                </span>
              </div>

              <h4 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                {isCartao
                  ? "Apresentação moderna e interativa na palma da mão."
                  : "Centralize seus contatos e produtos com design exclusivo."}
              </h4>

              <p className="text-sm text-zinc-300 mt-2.5 leading-relaxed">
                {isCartao
                  ? "Substitui os cartões de papel com muito mais eficiência. Seus clientes clicam e já caem no seu WhatsApp, copiam seu PIX ou salvam seu contato na agenda do celular com 1 único toque."
                  : "Diferente de plataformas genéricas, sua página terá a sua identidade visual personalizada, carregamento ultra-rápido e sem pagamento de mensalidades recorrentes."}
              </p>

              {/* Benefits Checklist */}
              <div className="mt-5 space-y-2.5">
                {isCartao ? (
                  <>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                      <CheckCircle2 className="w-4 h-4 text-[#ea580c] shrink-0 mt-0.5" />
                      <span>Botões diretos para WhatsApp, Telefone, PIX e Endereço</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                      <CheckCircle2 className="w-4 h-4 text-[#ea580c] shrink-0 mt-0.5" />
                      <span>Funciona em qualquer smartphone sem precisar instalar aplicativo</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                      <CheckCircle2 className="w-4 h-4 text-[#ea580c] shrink-0 mt-0.5" />
                      <span>Entregue em formato digital pronto para envio rápido</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                      <CheckCircle2 className="w-4 h-4 text-[#ea580c] shrink-0 mt-0.5" />
                      <span>Design 100% exclusivo alinhado à sua marca</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                      <CheckCircle2 className="w-4 h-4 text-[#ea580c] shrink-0 mt-0.5" />
                      <span>Sem mensalidades ou assinaturas recorrentes</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                      <CheckCircle2 className="w-4 h-4 text-[#ea580c] shrink-0 mt-0.5" />
                      <span>Otimizado para o perfil do Instagram e WhatsApp</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Bottom CTA for WhatsApp */}
            <div className="pt-4 border-t border-zinc-800">
              <a
                id="modal-whatsapp-cta-btn"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#ea580c] hover:bg-[#c2410c] text-white font-bold text-sm transition-all shadow-lg shadow-orange-950/40"
              >
                <MessageCircle className="w-4 h-4 fill-white/20" />
                <span>
                  {isCartao
                    ? "Solicitar Orçamento do Cartão Digital"
                    : "Solicitar Orçamento do Link na Bio"}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
