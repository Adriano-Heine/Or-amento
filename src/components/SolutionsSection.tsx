import React, { useState } from "react";
import { Eye } from "lucide-react";
import { digitalSolutions, BrandContactInfo } from "../data/content";
import { getWhatsAppUrl } from "../utils/whatsapp";
import { ExampleModal } from "./ExampleModal";

interface SolutionsSectionProps {
  brandInfo: BrandContactInfo;
}

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({ brandInfo }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSolutionType, setSelectedSolutionType] = useState<"cartao-digital" | "link-na-bio">("cartao-digital");

  const handleOpenExample = (id: string) => {
    setSelectedSolutionType(id === "link-na-bio" ? "link-na-bio" : "cartao-digital");
    setIsModalOpen(true);
  };

  return (
    <section id="solucoes-digitais" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-zinc-800/80">
      {/* Section Title */}
      <div className="text-center mb-10">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white">
          Soluções Digitais
        </h2>
        <div className="w-12 h-0.5 bg-[#ea580c] mx-auto mt-3" />
      </div>

      {/* 2 Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto items-stretch">
        {digitalSolutions.map((solution) => {
          const whatsappUrl = getWhatsAppUrl(brandInfo.whatsappNumber, solution.whatsappMessage);

          return (
            <div
              key={solution.id}
              id={`card-solucao-${solution.id}`}
              className="flex flex-col justify-between p-6 sm:p-7 rounded-xl bg-[#14141a] border border-zinc-700/80 hover:border-zinc-500 shadow-md shadow-black/40 transition-colors"
            >
              <div>
                {/* Title */}
                <h3 className="text-sm sm:text-base font-bold text-white uppercase tracking-wide mb-2.5">
                  {solution.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6">
                  {solution.description}
                </p>
              </div>

              {/* Action Buttons: Ver Exemplo (Popup) & Solicitar Orçamento (WhatsApp) */}
              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  id={`btn-exemplo-${solution.id}`}
                  onClick={() => handleOpenExample(solution.id)}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-semibold text-xs sm:text-sm text-zinc-300 hover:text-white bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-700/80 hover:border-[#ea580c]/60 transition-colors"
                >
                  <Eye className="w-4 h-4 text-[#ea580c]" />
                  <span>Ver Exemplo</span>
                </button>

                <a
                  id={`btn-solucao-${solution.id}`}
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center py-2.5 px-4 rounded-lg font-semibold text-xs sm:text-sm text-white bg-[#ea580c] hover:bg-[#c2410c] transition-colors shadow-xs"
                >
                  {solution.buttonText}
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Example Modal Popup */}
      <ExampleModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        solutionType={selectedSolutionType}
        brandInfo={brandInfo}
      />
    </section>
  );
};
