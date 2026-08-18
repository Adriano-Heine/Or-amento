import React from "react";
import { Instagram, MessageCircle } from "lucide-react";
import { BrandContactInfo } from "../data/content";
import { getWhatsAppUrl } from "../utils/whatsapp";

interface FooterProps {
  brandInfo: BrandContactInfo;
}

export const Footer: React.FC<FooterProps> = ({ brandInfo }) => {
  const whatsappUrl = getWhatsAppUrl(
    brandInfo.whatsappNumber,
    "Olá! Gostaria de falar sobre um projeto."
  );

  return (
    <footer id="rodape" className="bg-[#0b0b0d] border-t border-zinc-800/80 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        {/* Nome da marca */}
        <div>
          <h3 className="text-sm font-bold text-white tracking-wide">
            {brandInfo.brandName}
          </h3>
          <p className="text-xs text-zinc-400 mt-0.5">
            Identidade visual e soluções digitais
          </p>
        </div>

        {/* Apenas os ícones configurados com os links */}
        <div className="flex items-center gap-3">
          {/* Instagram Icon Link */}
          <a
            id="footer-instagram-btn"
            href={brandInfo.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Instagram"
            aria-label="Instagram"
            className="w-10 h-10 rounded-lg bg-[#14141a] border border-zinc-700/80 hover:border-[#ea580c] hover:bg-zinc-800 text-zinc-300 hover:text-[#ea580c] flex items-center justify-center transition-colors shadow-xs"
          >
            <Instagram className="w-5 h-5" />
          </a>

          {/* WhatsApp Icon Link */}
          <a
            id="footer-whatsapp-btn"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="WhatsApp"
            aria-label="WhatsApp"
            className="w-10 h-10 rounded-lg bg-[#14141a] border border-zinc-700/80 hover:border-[#ea580c] hover:bg-zinc-800 text-zinc-300 hover:text-[#ea580c] flex items-center justify-center transition-colors shadow-xs"
          >
            <MessageCircle className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
