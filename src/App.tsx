import React from "react";
import { Header } from "./components/Header";
import { PackagesSection } from "./components/PackagesSection";
import { SolutionsSection } from "./components/SolutionsSection";
import { Footer } from "./components/Footer";
import { defaultBrandInfo } from "./data/content";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "./utils/whatsapp";

export default function App() {
  const brandInfo = defaultBrandInfo;

  const floatingWhatsAppUrl = getWhatsAppUrl(
    brandInfo.whatsappNumber,
    "Olá! Gostaria de falar sobre os serviços de identidade visual e soluções digitais."
  );

  return (
    <div className="min-h-screen bg-[#0e0e11] text-zinc-100 flex flex-col font-sans selection:bg-orange-500 selection:text-white">
      {/* Top Bar / Branding */}
      <nav className="w-full border-b border-zinc-800 bg-[#121216]/95 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <div className="font-bold text-sm sm:text-base text-white tracking-tight">
            {brandInfo.brandName}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={floatingWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#ea580c] hover:bg-[#c2410c] text-white text-xs font-semibold transition-colors shadow-xs"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {/* TOPO */}
        <Header brandInfo={brandInfo} />

        {/* PACOTES DE IDENTIDADE VISUAL */}
        <PackagesSection brandInfo={brandInfo} />

        {/* SOLUÇÕES DIGITAIS */}
        <SolutionsSection brandInfo={brandInfo} />
      </main>

      {/* RODAPÉ */}
      <Footer brandInfo={brandInfo} />
    </div>
  );
}
