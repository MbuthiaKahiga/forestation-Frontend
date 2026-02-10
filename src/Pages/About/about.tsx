import React from "react";
import AboutHero from "./aboutHero";
import MissionSection from "./missionSection";
import DataSourcesSection from "./dataSourcesSection";
import MethodologySection from "./methodologySection";
import StakeholdersSection from "./stakeholdersSection";
import LimitationsSection from "./limitationsSection";
import ContactSection from "./contactSection";

const AboutPage: React.FC = () => {
  return (
    <main className="min-h-screen bg-slate-50 pt-24">
      <AboutHero />
      <MissionSection />
      <DataSourcesSection />
      <MethodologySection />
      <StakeholdersSection />
      <LimitationsSection />
      <ContactSection />
    </main>
  );
};

export default AboutPage;
