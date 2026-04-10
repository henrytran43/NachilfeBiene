"use client";

import { motion } from "framer-motion";
import { GraduationCap, Heart, Target, Lightbulb } from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function UeberMich() {
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="bg-brand-offwhite min-h-screen pt-12 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial="hidden" animate="visible" variants={fadeIn}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-brand-beige/50 text-brand-cappuccino font-medium text-sm mb-4 border border-brand-cappuccino/20">
            Über mich
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dunkelbraun mb-6">
            Wer steckt hinter Biene?
          </h1>
          <p className="text-lg text-brand-dunkelbraun/80">
            Lerne mich und meine Philosophie für erfolgreiche und empathische Nachhilfe kennen.
          </p>
        </motion.div>

        {/* Content Split */}
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 items-start">
          
          {/* Main Text */}
          <motion.div 
            initial="hidden" animate="visible" variants={fadeIn}
            className="w-full lg:w-1/2 space-y-6 text-lg text-brand-dunkelbraun/90 leading-relaxed"
          >
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-brand-cappuccino mb-4">
              Hallo, ich bin Melis!
            </h2>
            <p>
              Mein Name ist <strong>Melis Ince</strong>, ich bin 27 Jahre alt und unterrichte Deutsch am Gymnasium. 
              Durch meine langjährige Erfahrung in der Nachhilfe und meine gezielte Ausrichtung am Bildungsplan 
              orientiert sich meine Nachhilfe eng am schulischen Unterricht.
            </p>
            <p>
              So können meine Schülerinnen und Schüler <span className="underline decoration-brand-honig decoration-2 underline-offset-4 font-medium">nahtlos an das anknüpfen</span>, was sie im Klassenzimmer 
              lernen, und gezielt an ihren individuellen Herausforderungen arbeiten.
            </p>
            <div className="p-6 bg-white rounded-2xl border border-brand-creme shadow-sm my-8 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-24 h-24 bg-brand-honig/10 rounded-full -mr-10 -mt-10 blur-xl"></div>
              <p className="italic text-brand-cappuccino font-medium relative z-10">
                „Die Arbeit mit jungen Menschen bereitet mir große Freude, denn ich erlebe täglich, 
                wie sie mit der richtigen Unterstützung Selbstvertrauen gewinnen und ihre Leistungen verbessern.“
              </p>
            </div>
            <p>
              Aus diesem Grund freue ich mich sehr, auch dich auf deinem Weg begleiten zu dürfen – 
              gemeinsam schauen wir, wo du stehst, und holen das Beste für dich heraus.
            </p>

            <div className="pt-8">
               <Link 
                  href="/kontakt" 
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-dunkelbraun text-brand-offwhite rounded-full font-medium hover:bg-brand-cappuccino transition-colors shadow-md"
                >
                  Kostenloses Erstgespräch <ArrowRight size={18} />
                </Link>
            </div>
          </motion.div>

          {/* Right Column: Image and Competencies */}
          <motion.div 
            initial="hidden" animate="visible" variants={fadeIn}
            className="w-full lg:w-1/2"
          >
            {/* Actual Image */}
            <div className="relative aspect-[4/5] md:aspect-auto md:h-[500px] w-full max-w-md mx-auto lg:mx-0 rounded-3xl overflow-hidden bg-brand-beige border-8 border-white shadow-xl flex items-center justify-center mb-12 group">
               <img 
                 src="/portrait.jpg" 
                 alt="Melis Ince" 
                 className="w-full h-full object-cover object-top scale-[1.08] relative z-20 group-hover:scale-[1.15] transition-transform duration-700" 
               />
               {/* Decorative honeycomb dots background (still acts as a skeleton underneath) */}
               <div className="absolute inset-0 opacity-20 pointer-events-none z-10" style={{ backgroundImage: "radial-gradient(#A67C52 2px, transparent 2px)", backgroundSize: "20px 20px" }}></div>
            </div>

            {/* Competency Boxes */}
            <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: GraduationCap, title: "Gymnasiallehrkraft", desc: "Unterrichtet Deutsch am Gymnasium." },
                { icon: Target, title: "Bildungsplan", desc: "Eng am aktuellen Schulstoff orientiert." },
                { icon: Heart, title: "Empathie", desc: "Fokus auf Aufbau von Selbstvertrauen." },
                { icon: Lightbulb, title: "Individuell", desc: "Gezielte Arbeit an Schwächen." }
              ].map((item, i) => (
                <motion.div key={i} variants={fadeIn} className="bg-white p-5 rounded-2xl border border-brand-creme shadow-sm hover:border-brand-honig hover:shadow-md transition-all">
                  <div className="w-10 h-10 bg-brand-honig/20 text-brand-cappuccino rounded-full flex items-center justify-center mb-3">
                    <item.icon size={20} />
                  </div>
                  <h3 className="font-serif font-bold text-brand-dunkelbraun mb-1">{item.title}</h3>
                  <p className="text-sm text-brand-dunkelbraun/70">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>

          </motion.div>
        </div>
      </div>
    </div>
  );
}
