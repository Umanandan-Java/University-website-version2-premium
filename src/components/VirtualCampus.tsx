/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { FACILITIES } from "../data";
import { CampusFacility } from "../types";
import { Compass, Sparkles, Building2, MapPin, Eye, CheckCircle2 } from "lucide-react";

export default function VirtualCampus() {
  const [selectedFacilityId, setSelectedFacilityId] = useState<string>(FACILITIES[0].id);
  const [mapHoveredPoint, setMapHoveredPoint] = useState<string | null>(null);

  // Find active facility structure
  const activeFacility = FACILITIES.find((f) => f.id === selectedFacilityId) || FACILITIES[0];

  // Map POIs representation
  const pointsOfInterest = [
    { id: "admin", name: "ANU Administrative Tower", x: "42%", y: "45%", desc: "The brain-hub hosting the Vice Chancellor's chamber and Senate conference quarters." },
    { id: "library", name: "Ambedkar Central Library", x: "65%", y: "30%", desc: "Premium RFID center loaded with 2,50,000+ publications and individual research pods." },
    { id: "pharmacy", name: "Pharmaceutical Sciences block", x: "24%", y: "55%", desc: "Highly ranked NIRF division hosting pharmaceutical assays and pharmacology cells." },
    { id: "sports", name: "Sports Synthetic Track", x: "80%", y: "60%", desc: "Olympic physical zone that trained national athletes with synthetic 8-lane corridor track." },
    { id: "yoga", name: "International Wellness Pond", x: "52%", y: "75%", desc: "Zen meditation zone hosting ancient yoga clinics and serene stone bridges." }
  ];

  return (
    <section className="bg-bg-cream py-16 md:py-24" id="campus-virtual-guide-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-[10px] md:text-xs font-bold uppercase tracking-[4px] text-anu-gold-dark block mb-3">
            Elite Environments
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-anu-blue font-bold tracking-tight mb-4">
            Campus Life & Virtual Estate Guide
          </h2>
          <div className="w-16 h-0.5 bg-anu-gold mx-auto" />
          <p className="mt-6 max-w-2xl mx-auto text-ink/70 leading-relaxed text-sm md:text-base">
            Take an automated crawl through Acharya Nagarjuna University’s physical assets, including international halls, massive libraries, and local stadiums.
          </p>
        </div>

        {/* Master layout panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-20">
          
          {/* Facilities Selector and description (Left 5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-serif text-xs font-bold uppercase tracking-[3px] text-anu-gold mb-4">
              Select Luxury Amenities
            </h3>

            {/* Flat Picker layout list */}
            <div className="space-y-2.5">
              {FACILITIES.map((fac) => {
                const isSelected = selectedFacilityId === fac.id;
                return (
                  <button
                    key={fac.id}
                    id={`facility-btn-${fac.id}`}
                    onClick={() => setSelectedFacilityId(fac.id)}
                    className={`w-full text-left p-4 border rounded-sm transition-all duration-350 flex items-center justify-between group ${
                      isSelected
                        ? "bg-anu-blue text-white border-anu-gold shadow-md"
                        : "bg-white text-ink border-ink/8 hover:border-anu-gold/40 hover:bg-bg-cream/40"
                    }`}
                  >
                    <div>
                      <div className="font-serif text-xs font-bold">{fac.name}</div>
                      <span className={`text-[9px] font-mono tracking-widest uppercase mt-1 block ${isSelected ? "text-anu-gold" : "text-ink/50"}`}>
                        {fac.category} Arena
                      </span>
                    </div>
                    <Eye className={`w-4 h-4 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity ${isSelected ? "text-anu-gold opacity-100" : "text-ink/30"}`} />
                  </button>
                );
              })}
            </div>

            {/* Dynamic Card showcasing specific detailed info */}
            <div className="bg-white p-6 border border-ink/8 rounded-sm shadow-sm">
              <span className="text-[9px] font-bold uppercase tracking-widest text-anu-gold bg-anu-gold/10 px-2.5 py-1 rounded-sm">
                Facility Specifications
              </span>
              <h4 className="font-serif text-base text-anu-blue font-bold mt-4 mb-2.5">
                {activeFacility.name}
              </h4>
              <p className="text-xs text-ink/75 leading-relaxed mb-6">
                {activeFacility.description}
              </p>

              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-anu-gold block">
                  Exemplary features:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeFacility.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-xs text-ink/85">
                      <CheckCircle2 className="w-3.5 h-3.5 text-anu-gold shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Luxury visual display container load (Right 7 Col) */}
          <div className="lg:col-span-7 bg-white p-3 border border-ink/8 shadow-md rounded-sm select-none">
            <div className="aspect-[4/3] w-full relative overflow-hidden bg-anu-blue-dark">
              <img
                src={activeFacility.imageUrl}
                alt={activeFacility.name}
                className="absolute inset-0 w-full h-full object-cover transition-all duration-700 hover:scale-103"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-anu-blue-dark/50 via-transparent to-transparent pointer-events-none" />
              
              {/* Badge Overlay */}
              <div className="absolute bottom-4 left-4 bg-white/95 px-3 py-1.5 border-l-[3px] border-anu-gold rounded-sm shadow-md">
                <span className="text-[8px] tracking-wider uppercase font-extrabold text-ink/50 leading-none block">
                  Interactive Preview
                </span>
                <span className="font-serif text-xs font-bold text-anu-blue mt-0.5 block">
                  {activeFacility.name}
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Dynamic Mock Campus Map - Namburu NH16 highway representation */}
        <div className="bg-anu-blue-dark text-white p-8 md:p-12 shadow-xl rounded-sm relative overflow-hidden border border-anu-gold/30">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Guide left layout description */}
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-1.5 bg-white/10 text-anu-gold px-3 py-1 text-[9px] font-bold uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5" /> Guntur-Vijayawada Corridor
              </div>
              <h3 className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-white mb-2">
                NH-16 Campus Blueprint
              </h3>
              <p className="text-white/80 leading-relaxed text-xs">
                Hover or click on campus coordinates to preview the spatial design of ANU. Spanning 450+ acres of flat lands along National Highway 16, our layout is designed for supreme navigability.
              </p>

              {/* Dynamic point highlight display */}
              <div className="mt-8 p-4 bg-white/5 border border-white/10 rounded-sm min-h-[105px]">
                {mapHoveredPoint ? (
                  <div>
                    <div className="font-serif text-xs font-bold text-anu-gold leading-none">
                      {pointsOfInterest.find(p => p.id === mapHoveredPoint)?.name}
                    </div>
                    <p className="text-[11px] text-white/70 mt-2 leading-relaxed">
                      {pointsOfInterest.find(p => p.id === mapHoveredPoint)?.desc}
                    </p>
                  </div>
                ) : (
                  <p className="text-[11px] text-white/50 italic leading-relaxed">
                    Hover over any pinpoint on the blueprint to reveal spatial parameters.
                  </p>
                )}
              </div>
            </div>

            {/* Interactive Vector layout representation (Right 7 Col) */}
            <div className="lg:col-span-7 bg-[#001733] border border-white/10 rounded-sm relative aspect-[16/9] w-full shadow-inner overflow-hidden flex flex-col justify-between">
              
              {/* Fake NH-16 highway representation */}
              <div className="absolute top-0 bottom-0 left-0 w-8 bg-neutral-800 flex flex-col justify-around select-none">
                <span className="text-[7px] text-white/50 transform -rotate-90 block tracking-widest font-mono">NATIONAL_HIGHWAY_16_GUNTUR</span>
                <span className="w-1.5 h-8 bg-yellow-400 mx-auto border border-dashed border-yellow-400 opacity-60" />
                <span className="w-1.5 h-8 bg-yellow-400 mx-auto border border-dashed border-yellow-400 opacity-60" />
                <span className="text-[7px] text-white/50 transform -rotate-90 block tracking-widest font-mono">VIJAYAWADA_FLIGHT</span>
              </div>

              {/* Point of interest Pins */}
              {pointsOfInterest.map((point) => (
                <button
                  key={point.id}
                  onMouseEnter={() => setMapHoveredPoint(point.id)}
                  onMouseLeave={() => setMapHoveredPoint(null)}
                  className="absolute cursor-pointer group"
                  style={{ left: point.x, top: point.y }}
                >
                  <div className="relative flex items-center justify-center">
                    <span className="absolute animate-ping inline-flex h-4 w-4 rounded-full bg-anu-gold opacity-30" />
                    <div className="w-3.5 h-3.5 bg-anu-gold rounded-full border border-white shrink-0 group-hover:scale-125 transition-transform" />
                    
                    {/* Floating label node indicators */}
                    <div className="absolute left-5 bg-anu-blue/95 border border-anu-gold text-[9px] font-semibold text-white uppercase tracking-wider px-2 py-0.5 whitespace-nowrap opacity-55 group-hover:opacity-100 pointer-events-none transition-opacity shadow-lg">
                      {point.name.replace("Acharya ", "").replace("University ", "")}
                    </div>
                  </div>
                </button>
              ))}

              {/* Compass symbol watermark decoration */}
              <div className="absolute bottom-4 right-4 text-white/10 select-none pointer-events-none">
                <Compass className="w-24 h-24 stroke-[1px]" />
              </div>

              {/* Map Title corner flag */}
              <div className="p-3 bg-white/5 border-b border-l border-white/5 absolute top-0 right-0 rounded-bl text-[8px] uppercase tracking-widest font-bold text-anu-gold">
                Scale Map: 450 Acres
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
