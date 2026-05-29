/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, ChevronDown, HelpCircle, BookOpen, GraduationCap, Home, Send, CheckCircle2, LifeBuoy } from "lucide-react";

interface FAQItem {
  id: string;
  category: "admissions" | "hostels" | "eligibility";
  question: string;
  answer: string;
}

const FAQ_DATA: FAQItem[] = [
  {
    id: "faq-1",
    category: "admissions",
    question: "How do I apply for professional Engineering or Management programs at ANU?",
    answer: "Admissions to professional streams (B.Tech, MBA, MCA) are primarily conducted based on State-level entrance examinations (AP EAPCET, AP ICET). Candidates must participate in the respective counseling cycles and opt for Acharya Nagarjuna University (ANU) campus colleges. A percentage of seats is also allocated under NRI and Management quotas directly through University administrative offices."
  },
  {
    id: "faq-2",
    category: "admissions",
    question: "What documents are required during the physical certificate verification process?",
    answer: "You will need to submit: original rank card and hall ticket of the qualifying entrance test (EAPCET/ICET/PGCET), SSC (Class 10) marks memo, Intermediate (Class 12) cumulative memo, TC (Transfer Certificate), Study certificates from Class 6 to Graduation, Caste or Income certificate (for reservation/reimbursement), migration certificate (for non-local board students), and 4 passport-size photographs."
  },
  {
    id: "faq-3",
    category: "admissions",
    question: "Does the university offer Fee Reimbursement or merit-based scholarships?",
    answer: "Yes, eligible students from Andhra Pradesh receive full or partial tuition fee reimbursement through the Jagananna Vidya Deevena (JVD) state program. In addition, ANU provides research fellowships for PhD scholars, and endowment awards based on academic toppers in annual department examinations."
  },
  {
    id: "faq-4",
    category: "hostels",
    question: "Do you guarantee hostel accommodation for all outstation students?",
    answer: "Yes, Acharya Nagarjuna University offers extensive on-campus hostel facilities for both male and female scholars. There are separate, secure hostel blocks managed with modern kitchen units, constant mineral water supply, and high-speed Wi-Fi, accessible to all enrolled regular students from other districts."
  },
  {
    id: "faq-5",
    category: "hostels",
    question: "How is the monthly hostel mess bill calculated, and what is the deposit fee?",
    answer: "The hostel operates on a non-profit dividing system basis, meaning the total monthly operational kitchen costs are divided equally among active residents. At admission, a caution deposit is collected, which is fully refundable upon vacating the premises, along with an annual maintenance charge."
  },
  {
    id: "faq-6",
    category: "hostels",
    question: "Are there customized accommodation facilities for international students?",
    answer: "Yes, there is a dedicated International Students Hostel located near the campus administrative building. It provides single/double occupancy air-conditioned rooms, a laundry room, custom cuisine tailored to non-Spicy international palates, and 24/7 security surveillance."
  },
  {
    id: "faq-7",
    category: "eligibility",
    question: "What are the eligibility criteria for joining the postgraduate MCA and MBA programs?",
    answer: "Applicants must hold a recognized Bachelor's Degree of minimum 3 years duration (B.A., B.Sc., B.Com., B.Tech.) with at least 50% aggregate marks (45% for reserved categories). For the MCA program, having Mathematics or Statistics at the 10+2 level or as a primary graduation subject is a mandatory prerequisite."
  },
  {
    id: "faq-8",
    category: "eligibility",
    question: "Does the university allow credit transfers or dual degrees under the NEP guidelines?",
    answer: "In alignment with the National Education Policy (NEP) 2020 framework, ANU has implemented the Academic Bank of Credits (ABC) system. This facilitates seamless credit accumulation, transfer, and multiple entry/exit pathways. Students can also opt for specialized minor disciplines alongside their core major branches."
  },
  {
    id: "faq-9",
    category: "eligibility",
    question: "What is the qualifying criteria to secure admission into a PhD research program?",
    answer: "Candidates must hold a Master's degree in a correlated discipline with at least 55% marks (50% for SC/ST/OBC categories). Admission is given to candidates qualifying in national-level tests like UGC-NET, CSIR-NET, GATE, or the ANURCET (University Research Entrance Test), followed by a rigorous research committee colloquium interview."
  }
];

const highlightText = (text: string, query: string): React.ReactNode => {
  if (!query || !query.trim()) {
    return text;
  }

  const trimmed = query.trim();
  const escapedQuery = trimmed.replace(/[/\-\\^$*+?.()|[\]{}]/g, "\\$&");
  const regex = new RegExp(`(${escapedQuery})`, "gi");
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, index) =>
        regex.test(part) ? (
          <mark
            key={index}
            className="bg-anu-gold/30 text-anu-blue font-semibold rounded-[2px] px-0.5"
          >
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        )
      )}
    </>
  );
};

export default function FAQSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [expandedId, setExpandedId] = useState<string | null>("faq-1"); // Default open first

  // Direct custom query form state
  const [customEmail, setCustomEmail] = useState("");
  const [customQuestion, setCustomQuestion] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Filter FAQs dynamically based on category and search query
  const filteredFAQs = useMemo(() => {
    return FAQ_DATA.filter((item) => {
      const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
      const matchesSearch = 
        item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customEmail && customQuestion) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setCustomEmail("");
        setCustomQuestion("");
      }, 5000);
    }
  };

  return (
    <section className="bg-white py-16 md:py-24 border-t border-b border-ink/5" id="faq-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dynamic Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="text-[10px] md:text-xs font-bold uppercase tracking-[4px] text-anu-gold-dark block mb-3">
            Humble Assistance & Helpdesk
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-anu-blue font-bold tracking-tight mb-4">
            Frequently Asked Queries
          </h2>
          <div className="w-16 h-0.5 bg-anu-gold mx-auto" />
          <p className="mt-6 max-w-2xl mx-auto text-ink/75 leading-relaxed text-xs md:text-sm font-light">
            Find immediate answers regarding course eligibility rules, hostelry room allocations, and state counseling admission standards directly compiled from the university admissions cell.
          </p>
        </div>

        {/* Real-time Filter & Search Panel */}
        <div className="max-w-4xl mx-auto mb-10 flex flex-col md:flex-row gap-4 items-center justify-between" id="faq-controls">
          {/* Quick search input */}
          <div className="relative w-full md:max-w-md">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-ink-muted/50" />
            </span>
            <input
              type="text"
              placeholder="Search keyword (e.g., scholarship, Wi-Fi, MCA)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-bg-cream border border-ink/8 text-xs focus:ring-1 focus:ring-anu-gold focus:border-anu-gold outline-none transition-colors rounded-sm"
              id="faq-search-input"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1.5 justify-center md:justify-end w-full md:w-auto" id="faq-categories">
            {[
              { id: "all", label: "All Topics", icon: HelpCircle },
              { id: "admissions", label: "Admissions", icon: GraduationCap },
              { id: "hostels", label: "Hostels", icon: Home },
              { id: "eligibility", label: "Course Eligibility", icon: BookOpen },
            ].map((tab) => {
              const IconComp = tab.icon;
              const isActive = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setSelectedCategory(tab.id);
                    // Open the first matching faq in the new category filter
                    const matched = FAQ_DATA.find(f => tab.id === "all" || f.category === tab.id);
                    if (matched) setExpandedId(matched.id);
                  }}
                  className={`inline-flex items-center gap-2 px-3.5 py-2.5 text-[10px] font-bold uppercase tracking-widest transition-all rounded-sm leading-none border cursor-pointer ${
                    isActive
                      ? "bg-anu-blue text-[#fffdeb] border-anu-blue shadow-md"
                      : "bg-white text-ink-muted hover:text-ink/90 border-ink/8 hover:bg-bg-cream"
                  }`}
                >
                  <IconComp className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Grid: FAQ Accoridons + Assistant Ticket Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* FAQ Accordion Side (Left / 7 cols) */}
          <div className="lg:col-span-8 space-y-3" id="faq-accordion-list">
            <AnimatePresence mode="popLayout">
              {filteredFAQs.length > 0 ? (
                filteredFAQs.map((faq) => {
                  const isCurrentExpanded = expandedId === faq.id;
                  return (
                    <motion.div
                      key={faq.id}
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className={`border border-ink/8 overflow-hidden transition-all duration-300 rounded-sm bg-white ${
                        isCurrentExpanded 
                          ? "shadow-[0_8px_20px_rgba(0,0,0,0.03)] border-anu-gold/40" 
                          : "hover:border-ink/15 hover:shadow-sm"
                      }`}
                    >
                      {/* Accordion trigger header */}
                      <button
                        onClick={() => toggleExpand(faq.id)}
                        className="w-full text-left p-5 flex justify-between items-center gap-4 group cursor-pointer"
                        aria-expanded={isCurrentExpanded}
                      >
                        <div className="flex items-start gap-3">
                          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold mt-0.5 shrink-0 transition-all ${
                            isCurrentExpanded 
                              ? "bg-anu-blue text-[#fffdeb]" 
                              : "bg-bg-cream text-ink-muted/80 group-hover:bg-anu-blue/5"
                          }`}>
                            Q
                          </span>
                          <span className={`font-serif text-sm md:text-base font-semibold leading-snug tracking-tight transition-colors ${
                            isCurrentExpanded ? "text-anu-blue font-bold" : "text-ink/85 group-hover:text-anu-blue"
                          }`}>
                            {highlightText(faq.question, searchQuery)}
                          </span>
                        </div>
                        <span className={`p-1.5 rounded-full transition-transform duration-300 shrink-0 ${
                          isCurrentExpanded 
                            ? "bg-anu-gold text-white rotate-180" 
                            : "bg-bg-cream text-ink-muted group-hover:bg-anu-blue/5"
                        }`}>
                          <ChevronDown className="w-4 h-4" />
                        </span>
                      </button>

                      {/* Accordion content wrapper */}
                      <motion.div
                        style={{ overflow: "hidden" }}
                        initial={isCurrentExpanded ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={isCurrentExpanded ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                      >
                        <div className="pl-14 pr-6 pb-6 pt-1 border-t border-ink/4 bg-bg-cream/40">
                          <div className="space-y-3">
                            <p className="text-xs md:text-sm text-ink/80 leading-relaxed font-light">
                              {highlightText(faq.answer, searchQuery)}
                            </p>
                            
                            {/* Decorative quick metadata pill */}
                            <div className="flex items-center gap-2 pt-2 text-[9px] text-[#C5A059] font-bold uppercase tracking-wider">
                              <span className="w-1.5 h-1.5 rounded-full bg-anu-gold animate-pulse" />
                              <span>Verified admission node ({faq.category})</span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  );
                })
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-bg-cream/50 border border-dashed border-ink/8 p-12 text-center text-ink-muted/70 rounded-sm"
                >
                  <p className="text-sm font-sans italic">No matching queries found in our records.</p>
                  <button
                    onClick={() => { setSearchQuery(""); setSelectedCategory("all"); }}
                    className="mt-3 text-[10px] font-bold uppercase tracking-widest text-[#C5A059] underline hover:text-anu-blue"
                  >
                    Reset Filter Search
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Interactive Help Desk Sidebar Inquiry Form Widget (Right / 4 cols) */}
          <div className="lg:col-span-4 lg:sticky lg:top-20 self-start" id="faq-interactive-form">
            <div className="bg-bg-cream p-6 md:p-8 rounded-sm border border-ink/8 relative overflow-hidden shadow-sm">
              {/* Top luxury hair-lines */}
              <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-anu-blue via-anu-gold to-anu-blue" />
              
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-9 h-9 rounded-sm bg-white border border-anu-gold/20 flex items-center justify-center shadow-xs">
                  <LifeBuoy className="w-4 h-4 text-[#C5A059]" />
                </div>
                <div>
                  <h4 className="font-serif text-sm md:text-base text-anu-blue font-bold tracking-tight">
                    Submit Inquiry Ticket
                  </h4>
                  <span className="text-[9px] uppercase tracking-wider text-ink-muted/65 leading-none block">
                    Admissions help desk desk response
                  </span>
                </div>
              </div>

              <p className="text-[11px] text-ink/75 leading-relaxed font-light mb-6">
                Have a unique eligibility query or concern about seat allotment matrixes? File a formal request to receive a certified academic callback.
              </p>

              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white p-5 border border-emerald-500/20 text-emerald-800 text-center rounded-sm space-y-3"
                >
                  <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
                  <h5 className="font-serif font-bold text-xs uppercase tracking-wider text-emerald-900">Inquiry Logged</h5>
                  <p className="text-[10px] text-ink-muted leading-relaxed font-sans">
                    Your request has been filed under ID <strong className="font-mono text-emerald-700">#ANU-{Math.floor(Math.random() * 8888 + 1111)}</strong>. Admissions Counselor will dispatch a resolution soon.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleCustomSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-wider text-ink-muted mb-2">
                       Contact Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={customEmail}
                      onChange={(e) => setCustomEmail(e.target.value)}
                      placeholder="e.g. ward@domain.com"
                      className="w-full px-3 py-2.5 bg-white border border-ink/8 text-xs focus:ring-1 focus:focus:ring-anu-gold focus:border-anu-gold outline-none transition-all rounded-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-wider text-ink-muted mb-2">
                      Your Query or eligibility concern
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={customQuestion}
                      onChange={(e) => setCustomQuestion(e.target.value)}
                      placeholder="e.g., Am I eligible for direct MCA admission with a B.Com computer background?"
                      className="w-full px-3 py-2.5 bg-white border border-ink/8 text-xs focus:ring-1 focus:focus:ring-anu-gold focus:border-anu-gold outline-none transition-all rounded-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-anu-blue hover:bg-anu-blue-light text-white text-[10px] font-bold uppercase tracking-widest py-3.5 px-4 transition-all duration-150 flex items-center justify-center gap-2 rounded-sm cursor-pointer shadow-sm hover:shadow-md"
                  >
                    <span>Dispatch Query Voucher</span>
                    <Send className="w-3 h-3 text-anu-gold" />
                  </button>
                </form>
              )}

              {/* Verified Badge footnote */}
              <div className="mt-6 pt-4 border-t border-ink/8 flex items-center justify-between text-[8px] text-ink-muted/50 uppercase tracking-widest">
                <span>Response Frame: ~24 Hrs</span>
                <span>Security Protected</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
