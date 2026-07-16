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
      <CinematicDivider />
      <WhatIsLitti />
      <CinematicDivider />
      <History />
      <CinematicDivider />
      <CulturalImportance />
      <CinematicDivider />
      <Ingredients />
      <CinematicDivider />
      <Preparation />
      <CinematicDivider />
      <TypesOfChokha />
      <CinematicDivider />
      <FoodShowcase />
      <CinematicDivider />
      <HealthBenefits />
      <CinematicDivider />
      <TasteOfBihar />
      <CinematicDivider />
      <FunFacts />
      <CinematicDivider />
      <Gallery />
    </>
  );
}
