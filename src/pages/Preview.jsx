import React from "react";

import HeroSection from "../components/Hero";
import BotStackBuilder from "../components/BotStackBuilder";
import ReadinessAssessment from "../components/Readiness";
import BotComparison from "../components/Comparison";
import BotAssistant from "../components/BotAssistant";
import ResourcesSection from "../components/Resource";
import Navigation from "../components/Navbar";

const Preview = () => {
  return (
    <div>
      <Navigation />
      <HeroSection />
      <BotStackBuilder />
      <ReadinessAssessment />
      <BotComparison />
      <BotAssistant />
      <ResourcesSection />
      <footer className="border-t border-border py-8 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-xs ">
          <span className="font-mono">
            <span className="text-blue-700">BOT</span>GARAGE.AI
          </span>
          <span>Plan. Compare. Deploy.</span>
        </div>
      </footer>
    </div>
  );
};

export default Preview;
