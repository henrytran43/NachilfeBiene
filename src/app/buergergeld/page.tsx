"use client";

import { motion } from "framer-motion";
import { ShieldCheck, HeartHandshake, FileText, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Buergergeld() {
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className="bg-brand-offwhite min-h-screen pt-12 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl mx-auto">
          {/* Main Info Box */}
          <motion.div 
            initial="hidden" animate="visible" variants={fadeIn}
            className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-brand-creme relative overflow-hidden"
          >
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-honig/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-brand-beige/20 rounded-full blur-2xl -ml-10 -mb-10"></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-brand-honig text-brand-dunkelbraun rounded-2xl flex items-center justify-center shadow-inner">
                  <ShieldCheck size={32} />
                </div>
                <div>
                  <span className="text-brand-cappuccino font-medium text-sm">Finanzielle Unterstützung</span>
                  <h1 className="text-3xl md:text-4xl font-serif font-bold text-brand-dunkelbraun">
                    Kostenfreie Nachhilfe
                  </h1>
                </div>
              </div>

              <div className="prose prose-lg text-brand-dunkelbraun/80 max-w-none mb-10">
                <p className="text-xl leading-relaxed font-medium">
                  Für Bürgergeldbezieher ist die Nachhilfe bei uns <strong>komplett kostenfrei</strong>. 
                  Wir wissen, wie anstrengend Bürokratie sein kann – deshalb übernehmen wir die Kommunikation mit dem Sozialamt für Sie.
                </p>
                <p>
                  So kann sich Ihr Kind voll und ganz auf das Lernen konzentrieren, ohne dass Sie sich Sorgen um die Finanzierung machen müssen.
                </p>
              </div>

              {/* Simple Process */}
              <div className="bg-brand-creme/30 rounded-2xl p-6 md:p-8 mb-10 border border-brand-beige/30">
                <h3 className="font-serif font-bold text-xl text-brand-dunkelbraun mb-6 text-center">
                  So einfach funktioniert es:
                </h3>
                
                <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
                  {[
                    { icon: HeartHandshake, text: "Sie melden sich bei uns für ein erstes Kennenlernen." },
                    { icon: CheckCircle2, text: "Sie stimmen der Kostenübernahme durch das Amt formlos zu." },
                    { icon: FileText, text: "Wir klären alle weiteren Details direkt mit dem Sozialamt." }
                  ].map((step, i) => (
                    <motion.div key={i} variants={fadeIn} className="flex items-center gap-4">
                      <div className="w-10 h-10 shrink-0 bg-white border border-brand-beige text-brand-cappuccino rounded-full flex items-center justify-center shadow-sm">
                        <step.icon size={20} />
                      </div>
                      <p className="text-brand-dunkelbraun/90 font-medium">{step.text}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                <Link 
                  href="/kontakt"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-dunkelbraun text-brand-offwhite rounded-full font-medium hover:bg-brand-cappuccino transition-colors shadow-md"
                >
                  Jetzt Kontakt aufnehmen <ArrowRight size={18} />
                </Link>
                <span className="text-sm text-brand-dunkelbraun/60 text-center sm:text-left">
                  Wir beraten Sie gerne unverbindlich am Telefon.
                </span>
              </div>

            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
