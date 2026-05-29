/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { Award, Briefcase, GraduationCap, Building, FileText, CheckCircle, Flame, Users, ArrowUpRight, CheckSquare } from "lucide-react";

export default function CareerExcellence() {
  const [selectedIndustry, setSelectedIndustry] = useState<string>("all");
  const [skillsChecked, setSkillsChecked] = useState<Record<string, boolean>>({
    gpa: false,
    internship: false,
    aptitude: false,
    resume: false,
    mockInterview: false,
  });

  const recruiters = [
    { name: "Dr. Reddy's Laboratories", sector: "Pharma", location: "Hyderabad", tier: "Core Recruiter" },
    { name: "Tata Consultancy Services (TCS)", sector: "Tech", location: "Guntur / Vijayawada", tier: "Mass Recruiter" },
    { name: "Divi's Laboratories", sector: "Pharma", location: "Vizag", tier: "Core Recruiter" },
    { name: "Infosys", sector: "Tech", location: "Bangalore", tier: "Principal Partner" },
    { name: "Hetero Drugs", sector: "Pharma", location: "Hyderabad", tier: "Core Recruiter" },
    { name: "Cognizant (CTS)", sector: "Tech", location: "Chennai", tier: "Principal Partner" },
    { name: "Aurobindo Pharma", sector: "Pharma", location: "Hyderabad", tier: "Core Recruiter" },
    { name: "Accenture", sector: "Tech", location: "Hyderabad", tier: "Elite Partner" },
    { name: "ICICI Bank", sector: "Finance", location: "Vijayawada", tier: "Banking Partner" },
    { name: "Wipro", sector: "Tech", location: "Bangalore", tier: "Mass Recruiter" },
  ];

  const statistics = [
    { title: "Overall Placements", value: "96%", detail: "In major professional fields", accentColor: "text-anu-blue" },
    { title: "Highest Package Offered", value: "₹18.5 LPA", detail: "By Multi-national Silicon Valley firm", accentColor: "text-anu-gold" },
    { title: "Average CTC", value: "₹5.2 LPA", detail: "Across Engineering & Management", accentColor: "text-anu-blue-light" },
    { title: "Pharma & Biotech Placements", value: "100%", detail: "NIRF ranking advantage outcomes", accentColor: "text-[#2e7d32]" },
  ];

  const careerResources = [
    {
      icon: Briefcase,
      title: "Placement Training Cell",
      desc: "Daily training modules covering quantitative aptitude, advanced data structures, and interpersonal mock challenges starting from the 3rd year.",
    },
    {
      icon: Users,
      title: "Global Alumni Mentorship",
      desc: "Connect directly with 12,000+ ANU graduates currently working in elite roles across USA, Europe, and leading metro cities in India.",
    },
    {
      icon: Building,
      title: "Nagarjuna Startup Incubator (NSC)",
      desc: "Got a business concept? Receive up to ₹5,00,000 in early-stage seed grants, free cloud infrastructure, and deep counseling from startup legal cells.",
    },
    {
      icon: FileText,
      title: "Resume Audit Desk",
      desc: "Get your profile rated or reviewed by HR professionals to align your CV with dynamic tech keywords and pharmacopeia compliance rules.",
    },
  ];

  const filteredRecruiters = selectedIndustry === "all" 
    ? recruiters 
    : recruiters.filter(r => r.sector.toLowerCase() === selectedIndustry.toLowerCase());

  // Industry Readiness Score calculator
  const checkedCount = Object.values(skillsChecked).filter(Boolean).length;
  const scorePercentage = (checkedCount / 5) * 100;

  const handleCheckboxChange = (key: string) => {
    setSkillsChecked(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section className="bg-bg-cream py-16 md:py-24 border-t border-ink/5" id="career-excellence-portal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="mb-16 grid gap-6 lg:grid-cols-[0.75fr_1fr] lg:items-end">
          <div>
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-[4px] text-anu-gold-dark block mb-3">
              03 - Corporate Alliances
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-anu-blue font-bold tracking-tight">
              Career Excellence & Placements Hub
            </h2>
          </div>
          <p className="text-ink/70 leading-relaxed text-sm md:text-base lg:border-l lg:border-anu-gold/45 lg:pl-6">
            Acharya Nagarjuna University connects top scholars directly with leading global conglomerates, state pharmaceutical giants, and digital technology corporations.
          </p>
        </div>

        {/* Dynamic Placement Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {statistics.map((stat, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="anu-lux-card bg-white p-6 border-b-4 border-l border-r border-t border-ink/8 border-b-anu-gold shadow-sm hover:shadow-md transition-shadow duration-300 rounded-sm"
            >
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-ink/50 mb-2">
                {stat.title}
              </h4>
              <div className={`font-serif text-3xl md:text-4xl font-extrabold ${stat.accentColor}`}>
                {stat.value}
              </div>
              <p className="text-xs text-ink/75 mt-2 leading-relaxed">
                {stat.detail}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Recruiter Showcase & Filter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
          
          {/* Column Left: Recruiter directory (8 cols) */}
          <div className="lg:col-span-8 bg-white p-6 md:p-8 border border-ink/8 shadow-sm rounded-sm">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div>
                <h3 className="font-serif text-lg text-anu-blue font-bold">
                  Recruitment Partners Directory
                </h3>
                <p className="text-xs text-ink/60 mt-0.5">
                  Over 150+ national corporations visit the Guntur campus annually.
                </p>
              </div>

              {/* Sector selector buttons */}
              <div className="flex flex-wrap gap-1 bg-bg-cream p-1 border border-ink/5 rounded-sm">
                {["all", "Pharma", "Tech", "Finance"].map((sect) => (
                  <button
                    key={sect}
                    onClick={() => setSelectedIndustry(sect)}
                    className={`px-3 py-1.5 text-[9px] uppercase tracking-wider font-extrabold rounded-sm transition-all focus:outline-none cursor-pointer ${
                      selectedIndustry === sect
                        ? "bg-anu-blue text-white shadow-sm"
                        : "text-ink/65 hover:text-ink hover:bg-white"
                    }`}
                  >
                    {sect}
                  </button>
                ))}
              </div>
            </div>

            {/* Rekruiter table list */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-ink border-collapse">
                <thead>
                  <tr className="border-b border-ink/10 bg-bg-cream text-ink/60 text-[9px] uppercase tracking-wider font-extrabold">
                    <th className="py-5 px-6">Company Name</th>
                    <th className="py-5 px-6">Core Sector</th>
                    <th className="py-5 px-6">Location</th>
                    <th className="py-5 px-6 text-right">Placement Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRecruiters.map((rec, i) => (
                    <tr key={i} className="border-b border-ink/6 hover:bg-bg-cream/30 transition-colors">
                      <td className="py-5 px-6 font-serif text-sm text-anu-blue font-bold">
                        {rec.name}
                      </td>
                      <td className="py-5 px-6">
                        <span className={`px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded-full ${
                          rec.sector === "Pharma" 
                            ? "bg-cyan-50 text-cyan-800" 
                            : rec.sector === "Tech" 
                            ? "bg-indigo-50 text-indigo-800"
                            : "bg-amber-50 text-amber-800"
                        }`}>
                          {rec.sector}
                        </span>
                      </td>
                      <td className="py-5 px-6 text-ink/70">
                        {rec.location}
                      </td>
                      <td className="py-5 px-6 text-right">
                        <span className="text-[10px] text-anu-gold font-bold uppercase tracking-widest">
                          {rec.tier}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Column Right: Interactive Readiness Check (4 cols) */}
          <div className="lg:col-span-4 bg-anu-blue text-white p-6 md:p-8 border border-anu-gold/30 rounded-sm shadow-md">
            <div className="flex items-center gap-2 mb-4">
              <Flame className="w-5 h-5 text-anu-gold animate-bounce" />
              <h3 className="font-serif text-base font-bold text-white">
                Career Readiness Audit
              </h3>
            </div>
            
            <p className="text-xs text-white/80 leading-relaxed mb-6">
              Establish your corporate benchmark quotient! Ticket the checklist eligibility to calculate your real-time recruitment probability rating at ANU.
            </p>

            {/* Checklist elements */}
            <div className="space-y-4 mb-8">
              <label className="flex items-start gap-3 cursor-pointer select-none group">
                <input 
                  type="checkbox" 
                  checked={skillsChecked.gpa}
                  onChange={() => handleCheckboxChange("gpa")}
                  className="mt-0.5 rounded border-white/20 text-anu-gold focus:ring-anu-gold bg-transparent"
                />
                <span className="text-xs text-white/90 leading-tight">
                  Academic consistency (CGPA &gt; 7.5 threshold)
                </span>
              </label>

              <label className="flex items-start gap-3 cursor-pointer select-none group">
                <input 
                  type="checkbox" 
                  checked={skillsChecked.internship}
                  onChange={() => handleCheckboxChange("internship")}
                  className="mt-0.5 rounded border-white/20 text-anu-gold focus:ring-anu-gold bg-transparent"
                />
                <span className="text-xs text-white/90 leading-tight">
                  100+ Hours Industrial internship completed
                </span>
              </label>

              <label className="flex items-start gap-3 cursor-pointer select-none group">
                <input 
                  type="checkbox" 
                  checked={skillsChecked.aptitude}
                  onChange={() => handleCheckboxChange("aptitude")}
                  className="mt-0.5 rounded border-white/20 text-anu-gold focus:ring-anu-gold bg-transparent"
                />
                <span className="text-xs text-white/90 leading-tight">
                  Aptitude & Logical reasoning training passed
                </span>
              </label>

              <label className="flex items-start gap-3 cursor-pointer select-none group">
                <input 
                  type="checkbox" 
                  checked={skillsChecked.resume}
                  onChange={() => handleCheckboxChange("resume")}
                  className="mt-0.5 rounded border-white/20 text-anu-gold focus:ring-anu-gold bg-transparent"
                />
                <span className="text-xs text-white/90 leading-tight">
                  Resume uploaded & vetted by dynamic HR tools
                </span>
              </label>

              <label className="flex items-start gap-3 cursor-pointer select-none group">
                <input 
                  type="checkbox" 
                  checked={skillsChecked.mockInterview}
                  onChange={() => handleCheckboxChange("mockInterview")}
                  className="mt-0.5 rounded border-white/20 text-anu-gold focus:ring-anu-gold bg-transparent"
                />
                <span className="text-xs text-white/90 leading-tight">
                  2 core mock interviews on tech/pharma passed
                </span>
              </label>
            </div>

            {/* Calculated Output Display */}
            <div className="bg-white/5 border border-white/10 p-4 rounded-sm text-center">
              <span className="text-[9px] uppercase tracking-[2px] text-anu-gold font-bold">
                Your Readiness Index
              </span>
              <div className="text-4xl font-serif font-extrabold text-white mt-1.5 mb-1.5">
                {scorePercentage}%
              </div>
              <div className={`w-full h-1.5 rounded-full overflow-hidden mb-3 ${scorePercentage === 0 ? "bg-transparent border border-dashed border-white/35" : "bg-white/20"}`}>
                <div 
                  className="h-full bg-anu-gold transition-all duration-500 ease-out"
                  style={{ width: `${scorePercentage}%` }}
                />
              </div>

              {scorePercentage === 100 ? (
                <p className="text-[10px] text-green-300 font-bold uppercase tracking-wider">
                  🎉 Premier Elite Placement Ready!
                </p>
              ) : scorePercentage >= 60 ? (
                <p className="text-[10px] text-amber-200 font-bold uppercase tracking-wider">
                  👍 Highly Placement Proactive
                </p>
              ) : (
                scorePercentage === 0 ? (
                  <p className="text-[10px] text-white/75 italic">
                    Log in to calculate your readiness and unlock your benchmark.
                  </p>
                ) : (
                  <p className="text-[10px] text-white/60 italic">
                    Keep checking milestones to boost your score...
                  </p>
                )
              )}
            </div>
          </div>
        </div>



      </div>
    </section>
  );
}
