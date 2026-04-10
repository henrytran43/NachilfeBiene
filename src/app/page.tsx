"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, BookOpen, Users, MapPin, Info } from "lucide-react";

export default function Startseite() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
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
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-brand-creme py-20 lg:py-32">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand-beige rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
        <div className="absolute top-0 right-40 w-72 h-72 bg-brand-honig rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div initial="hidden" animate="visible" variants={fadeIn}>
              <span className="inline-block py-1 px-3 rounded-full bg-brand-beige/50 text-brand-cappuccino font-medium text-sm mb-6 border border-brand-cappuccino/20">
                Nachhilfeinstitut Biene
              </span>
            </motion.div>
            
            <motion.h1 
              initial="hidden" animate="visible" variants={fadeIn}
              className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-brand-dunkelbraun leading-tight mb-6"
            >
              Deutsch-Nachhilfe mit <span className="text-brand-honig">Herz</span>, <span className="text-brand-cappuccino">Struktur</span> und Erfolg
            </motion.h1>
            
            <motion.p 
              initial="hidden" animate="visible" variants={fadeIn}
              className="text-lg md:text-xl text-brand-dunkelbraun/80 mb-10 max-w-2xl mx-auto"
            >
              Individuelle Unterstützung für Schülerinnen und Schüler – gezielt, verständlich und nah am Unterricht.
            </motion.p>
            
            <motion.div 
              initial="hidden" animate="visible" variants={fadeIn}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link 
                href="/kontakt" 
                className="w-full sm:w-auto px-8 py-4 bg-brand-dunkelbraun text-brand-offwhite rounded-full font-medium hover:bg-brand-cappuccino transition-colors shadow-lg shadow-brand-dunkelbraun/20 flex items-center justify-center gap-2"
              >
                Jetzt Kontakt aufnehmen <ArrowRight size={18} />
              </Link>
              <Link 
                href="/leistungen-preise" 
                className="w-full sm:w-auto px-8 py-4 bg-white text-brand-dunkelbraun rounded-full font-medium hover:bg-brand-creme transition-colors border border-brand-beige shadow-sm"
              >
                Preise ansehen
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Trust Signals */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-16 lg:mt-24">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          >
            {[
              { icon: BookOpen, text: "Bildungsplanorientiert" },
              { icon: Users, text: "Individuelle Förderung" },
              { icon: MapPin, text: "Online & vor Ort" },
              { icon: CheckCircle2, text: "Transparent & persönlich" }
            ].map((item, i) => (
              <motion.div key={i} variants={fadeIn} className="flex flex-col items-center text-center p-4 bg-white/50 backdrop-blur-sm rounded-2xl border border-brand-beige/50 shadow-sm">
                <div className="w-12 h-12 bg-brand-honig/20 text-brand-cappuccino rounded-full flex items-center justify-center mb-3">
                  <item.icon size={24} />
                </div>
                <span className="font-medium text-brand-dunkelbraun text-sm">{item.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Bürgergeld Banner */}
      <section className="bg-brand-honig py-8 relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white/90 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-xl border border-white/20">
            <div className="flex items-start gap-4">
              <div className="mt-1 bg-brand-honig/20 text-brand-cappuccino p-2 rounded-full">
                <Info size={24} />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-brand-dunkelbraun mb-2">Kostenübernahme durch Bürgergeld</h3>
                <p className="text-brand-dunkelbraun/80">
                  Für Bürgergeldbezieher ist die Nachhilfe komplett kostenfrei, da wir das mit dem Sozialamt klären. Sie müssen lediglich zustimmen.
                </p>
              </div>
            </div>
            <Link 
              href="/buergergeld" 
              className="shrink-0 px-6 py-3 bg-brand-dunkelbraun text-brand-offwhite rounded-full font-medium hover:bg-brand-cappuccino transition-colors shadow-md whitespace-nowrap"
            >
              Mehr erfahren
            </Link>
          </div>
        </div>
      </section>

      {/* Teaser: Über mich */}
      <section className="py-20 bg-brand-offwhite">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12 max-w-5xl mx-auto">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn}
              className="w-full md:w-1/2"
            >
              <div className="relative aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden bg-brand-beige border-8 border-white shadow-xl flex items-center justify-center group">
                <img 
                  src="/portrait.jpg" 
                  alt="Melis Ince" 
                  className="w-full h-full object-cover object-top scale-[1.08] relative z-20 group-hover:scale-[1.15] transition-transform duration-700" 
                />
                {/* Honeycomb decoration */}
                <svg className="absolute -top-10 -right-10 w-32 h-32 text-brand-honig opacity-20 z-10" viewBox="0 0 100 100" fill="currentColor">
                  <polygon points="50 3, 93 28, 93 72, 50 97, 7 72, 7 28"></polygon>
                </svg>
              </div>
            </motion.div>
            
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn}
              className="w-full md:w-1/2 space-y-6"
            >
              <div className="inline-block py-1 px-3 rounded-full bg-brand-beige/50 text-brand-cappuccino font-medium text-sm border border-brand-cappuccino/20">
                Lerne mich kennen
              </div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-dunkelbraun">
                Deutschunterricht auf Augenhöhe
              </h2>
              <p className="text-lg text-brand-dunkelbraun/80">
                Mein Name ist Melis Ince und ich unterrichte Deutsch am Gymnasium. Durch meine langjährige Erfahrung orientiert sich meine Nachhilfe eng am schulischen Unterricht.
              </p>
              <p className="text-brand-dunkelbraun/70">
                Gemeinsam schauen wir, wo du stehst, und holen das Beste für dich heraus – mit Struktur, Empathie und klaren Zielen.
              </p>
              <div className="pt-4">
                <Link 
                  href="/ueber-mich" 
                  className="inline-flex items-center gap-2 text-brand-cappuccino font-medium hover:text-brand-honig transition-colors group"
                >
                  Ganze Vorstellung lesen <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
