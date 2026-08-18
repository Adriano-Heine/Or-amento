import React from "react";
import { digitalSolutions, BrandContactInfo } from "../data/content";
import { getWhatsAppUrl } from "../utils/whatsapp";

interface SolutionsSectionProps {
  brandInfo: BrandContactInfo;
}

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({ brandInfo }) => {
  return (
    <section id="solucoes-digitais" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-zinc-800/80">
      {/* Section Title */}
      <div className="text-center mb-10">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white">
          Soluções Digitais
        </h2>
        <div className="w-12 h-0.5 bg-[#ea580c] mx-auto mt-3" />
      </div>

      {/* 3 Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 items-stretch">
        {digitalSolutions.map((solution) => {
          const whatsappUrl = getWhatsAppUrl(brandInfo.whatsappNumber, solution.whatsappMessage);

          return (
            <div
              key={solution.id}
              id={`card-solucao-${solution.id}`}
              className="flex flex-col justify-between p-6 rounded-xl bg-[#14141a] border border-zinc-700/80 hover:border-zinc-500 shadow-md shadow-black/40 transition-colors"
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

              {/* Action Button */}
              <div>
                <a
                  id={`btn-solucao-${solution.id}`}
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center py-2.5 px-4 rounded-lg font-semibold text-xs sm:text-sm text-zinc-200 bg-zinc-800 hover:bg-[#ea580c] hover:text-white border border-zinc-700 transition-colors"
                >
                  {solution.buttonText}
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
