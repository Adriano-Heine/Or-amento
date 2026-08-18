import React from "react";
import { MessageSquare } from "lucide-react";
import { getWhatsAppUrl } from "../utils/whatsapp";
import { BrandContactInfo } from "../data/content";

interface HeaderProps {
  brandInfo: BrandContactInfo;
}

export const Header: React.FC<HeaderProps> = ({ brandInfo }) => {
  const heroWhatsappUrl = getWhatsAppUrl(
    brandInfo.whatsappNumber,
    "Olá! Gostaria de conversar sobre os serviços de identidade visual e soluções digitais."
  );

  return (
    <header id="topo" className="pt-12 pb-14 sm:pt-16 sm:pb-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-800/80 bg-[#101014]">
      <div className="max-w-3xl mx-auto text-center">
        {/* Title */}
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight mb-4">
          Identidade visual e presença digital para marcas que querem{" "}
          <span className="text-[#ea580c]">ser lembradas.</span>
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed max-w-xl mx-auto mb-7">
          Escolha o pacote ideal para sua marca ou contrate uma solução digital individual.
        </p>

        {/* Single WhatsApp Button */}
        <div>
          <a
            id="hero-whatsapp-btn"
            href={heroWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] text-white font-semibold text-sm transition-colors duration-150 shadow-sm"
          >
            <MessageSquare className="w-4 h-4 fill-white/20" />
            <span>Falar pelo WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
};
