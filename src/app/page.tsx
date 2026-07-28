import { Hero } from "@/components/sections/Hero";
import { WhatIsLitti } from "@/components/sections/WhatIsLitti";
import { History } from "@/components/sections/History";
import { CulturalImportance } from "@/components/sections/CulturalImportance";
import { Ingredients } from "@/components/sections/Ingredients";
import { Preparation } from "@/components/sections/Preparation";
import { TypesOfChokha } from "@/components/sections/TypesOfChokha";
import { HealthBenefits } from "@/components/sections/HealthBenefits";
import { TasteOfBihar } from "@/components/sections/TasteOfBihar";
import { FunFacts } from "@/components/sections/FunFacts";
import { FoodShowcase } from "@/components/sections/FoodShowcase";
import { Gallery } from "@/components/sections/Gallery";
import { CinematicDivider } from "@/components/ui/CinematicDivider";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Content scrolls OVER fixed hero — translucent glass layers */}
      <div className="relative z-10">
        {/* Soft fade so first section blends over the video */}
        <div className="h-24 w-full bg-gradient-to-b from-transparent via-[#0B0B0B]/20 to-[#0B0B0B]/40 pointer-events-none" />

        <div className="bg-[#0B0B0B]/45 backdrop-blur-[2px]">
          <WhatIsLitti />
        </div>
        <CinematicDivider />
        <div className="bg-[#0B0B0B]/50 backdrop-blur-[2px]">
          <History />
        </div>
        <CinematicDivider />
        <div className="bg-[#0B0B0B]/45 backdrop-blur-[2px]">
          <CulturalImportance />
        </div>
        <CinematicDivider />
        <div className="bg-[#0B0B0B]/50 backdrop-blur-[2px]">
          <Ingredients />
        </div>
        <CinematicDivider />
        <div className="bg-[#0B0B0B]/45 backdrop-blur-[2px]">
          <Preparation />
        </div>
        <CinematicDivider />
        <div className="bg-[#0B0B0B]/50 backdrop-blur-[2px]">
          <TypesOfChokha />
        </div>
        <CinematicDivider />
        <div className="bg-[#0B0B0B]/45 backdrop-blur-[2px]">
          <FoodShowcase />
        </div>
        <CinematicDivider />
        <div className="bg-[#0B0B0B]/50 backdrop-blur-[2px]">
          <HealthBenefits />
        </div>
        <CinematicDivider />
        <div className="bg-[#0B0B0B]/45 backdrop-blur-[2px]">
          <TasteOfBihar />
        </div>
        <CinematicDivider />
        <div className="bg-[#0B0B0B]/50 backdrop-blur-[2px]">
          <FunFacts />
        </div>
        <CinematicDivider />
        <div className="bg-[#0B0B0B]/55 backdrop-blur-[2px]">
          <Gallery />
        </div>
      </div>
    </>
  );
}
