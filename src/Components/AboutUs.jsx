import React from "react";
import Card from "../Components/Card";
import { features } from "../Utils/FeatureList";

const AboutUs = () => {

  return (
    <section className="bg-[#FDFBFF] py-16 lg:py-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-l border-t border-gray-200">
          {/* Header Block (Top Left) */}
          <div className="p-8 lg:p-12 border-r border-b border-gray-200 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-4">
              <span className="h-0.5 w-5 bg-[#9E2349]"></span>
              <span className="text-[#9E2349] font-bold text-sm uppercase tracking-wider">
                About Us
              </span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-[DM_Serif_Display] text-gray-900 leading-tight">
              Lillypad is the only Real Estate Investment tool you need for your
              business
            </h2>
          </div>

          {/* Feature Blocks */}
          {features.map((feature, index) => (
            <Card
              key={index}
              feature={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
