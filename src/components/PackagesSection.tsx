import React from "react";
import { Check, Star } from "lucide-react";
import { visualIdentityPackages, BrandContactInfo } from "../data/content";
import { getWhatsAppUrl } from "../utils/whatsapp";

interface PackagesSectionProps {
  brandInfo: BrandContactInfo;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({ brandInfo }) => {
  return (
    <section id="pacotes" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Section Title */}
      <div className="text-center mb-10">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white">
          Pacotes de Identidade Visual
        </h2>
        <div className="w-12 h-0.5 bg-[#ea580c] mx-auto mt-3" />
      </div>

      {/* 3 Columns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch pt-2">
        {visualIdentityPackages.map((pkg) => {
          const isFeatured = pkg.isPopular;
          const whatsappUrl = getWhatsAppUrl(brandInfo.whatsappNumber, pkg.whatsappMessage);

          return (
            <div
              key={pkg.id}
              id={`card-pacote-${pkg.id}`}
              className={`relative flex flex-col justify-between rounded-xl p-6 transition-all ${
                isFeatured
                  ? "bg-[#16161f] border-2 border-[#ea580c] shadow-xl shadow-orange-950/30 md:-translate-y-1"
                  : "bg-[#14141a] border border-zinc-700/80 hover:border-zinc-500 shadow-md shadow-black/40"
              }`}
            >
              {/* Modern Floating Badge: 'Mais escolhido' on a single line */}
              {isFeatured && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-orange-600 to-amber-500 text-white font-bold text-xs tracking-wide shadow-md shadow-black/50 border border-orange-300/30 whitespace-nowrap">
                    <Star className="w-3 h-3 fill-white text-white shrink-0" />
                    <span>Mais escolhido</span>
                  </div>
                </div>
              )}

              <div>
                {/* Package Name */}
                <h3 className="text-base font-bold uppercase tracking-wider text-zinc-100 mb-4">
                  {pkg.name}
                </h3>

                {/* Price Display */}
                <div className="mb-6 pb-4 border-b border-zinc-800 flex items-baseline gap-1">
                  <span className="text-xs font-semibold text-zinc-400">R$</span>
                  <span className="text-3xl font-extrabold text-white tracking-tight tabular-price">
                    {pkg.price}
                  </span>
                </div>

                {/* Features List */}
                <ul className="space-y-2.5 mb-6">
                  {pkg.features.map((feature, idx) => {
                    const isAllFromPrevious = feature.startsWith("Tudo do");
                    return (
                      <li key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm">
                        <div
                          className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                            isFeatured
                              ? "bg-[#ea580c]/20 text-[#ea580c]"
                              : "bg-zinc-800 text-zinc-300"
                          }`}
                        >
                          <Check className="w-3 h-3 stroke-[2.5]" />
                        </div>
                        <span
                          className={
                            isAllFromPrevious
                              ? "text-orange-400 font-semibold"
                              : "text-zinc-300"
                          }
                        >
                          {feature}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Action Button */}
              <div>
                <a
                  id={`btn-pacote-${pkg.id}`}
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full inline-flex items-center justify-center py-2.5 px-4 rounded-lg font-semibold text-xs sm:text-sm transition-colors ${
                    isFeatured
                      ? "bg-[#ea580c] hover:bg-[#c2410c] text-white shadow-sm"
                      : "bg-zinc-800 hover:bg-zinc-700 text-zinc-200 hover:text-white border border-zinc-700"
                  }`}
                >
                  {pkg.buttonText}
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
