import type { Metadata } from "next";
import Link from "next/link";
import { Mic, BookOpen, Calendar, Globe, Stethoscope, HandHeart, Users, Award, Book, GraduationCap, MapPin, Target, CircleHelp, HeartPulse, Shield, Lightbulb, Users2 } from "lucide-react";
import { FLYER } from "@/lib/flyer";
import { PageHero } from "@/components/layout/PageHero";
import { FlyerCard } from "@/components/brand/FlyerCard";
import { Placeholder } from "@/components/layout/Placeholder";
import { createClient } from "@alif/database/server";

export const metadata: Metadata = {
  title: "Programmes & Activities | ALIF",
  description: "Explore the various Islamic, educational, and welfare programmes organized by Al-Ibaanah Islamic Foundation.",
};

// Whitelisted Icons map with a fallback
const ICON_MAP: Record<string, React.ElementType> = {
  Mic, Globe, Stethoscope, BookOpen, Calendar, HandHeart, Book, 
  GraduationCap, Award, Users, Target, HeartPulse, Shield, Lightbulb, Users2
};

// Next.js: opt out of static rendering if you want to pull fresh data
export const dynamic = "force-dynamic";

export default async function ProgrammesPage() {
  const supabase = await createClient();
  
  // Fetch only active programmes, ordered by sort_order
  const { data: programmes } = await supabase
    .from("alif_programmes")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  const activeProgrammes = programmes || [];

  return (
    <div className="min-h-screen bg-[#F3F8FC]">
      <PageHero
        eyebrow="Our activities"
        title="ALIF Programmes"
        description={FLYER.mission}
      />

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-start">
          <div className="grid sm:grid-cols-2 gap-4">
            {FLYER.activities.map((item) => (
              <Link key={item.title} href={item.href} className="rounded-2xl bg-white border border-[#D5E8F4] p-5 text-sm font-semibold text-[#C4471C] hover:border-[#C4471C]">
                {item.title}
              </Link>
            ))}
          </div>
          <FlyerCard />
        </div>
      </section>
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activeProgrammes.map((prog) => {
              const IconComp = ICON_MAP[prog.icon_name] || CircleHelp;

              return (
                <div key={prog.id} className="flex flex-col bg-white dark:bg-[#161b22] rounded-2xl border border-[#D5E8F4] overflow-hidden hover:shadow-xl transition-all group">
                  <div className="h-48 bg-gray-100 dark:bg-gray-800 relative overflow-hidden">
                    <div className="absolute inset-0 bg-brand-red/5 flex items-center justify-center">
                       <IconComp className="w-16 h-16 text-brand-red opacity-50 group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-white/90 dark:bg-black/70 backdrop-blur text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white rounded-full shadow-sm">
                        {prog.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white font-heading mb-3 group-hover:text-brand-red dark:group-hover:text-brand-red-light transition-colors">
                      {prog.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6 flex-1 text-sm leading-relaxed">
                      {prog.description}
                    </p>
                    <Link href={`/donate?cause=${prog.slug}`} className="text-sm font-semibold text-brand-red dark:text-brand-red-light flex items-center gap-1 hover:gap-2 transition-all">
                      Support this programme <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                </div>
              );
            })}
            
            {activeProgrammes.length === 0 && (
              <div className="col-span-full text-center py-20 text-gray-500">
                No programmes are currently active. Please check back later.
              </div>
            )}
          </div>
          
        </div>
      </section>

      <section className="pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-4">
          <Placeholder
            title="Programme editor"
            detail="Editors will create and update programme pages here. No editor is connected, and this box does not publish anything."
          />
          <Placeholder
            title="Approval workflow"
            detail="A draft, review, and publish sequence will sit here once the office defines who approves. Nothing is waiting in a queue."
          />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#F3F8FC] dark:bg-[#161b22] border-t border-[#D5E8F4]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-bold text-[#C4471C] font-heading mb-4">Want to participate?</h2>
          <p className="text-[#333333] mb-8">{FLYER.join}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/register" className="px-8 py-3.5 bg-gradient-to-r from-brand-red to-brand-red-dark text-white font-semibold rounded-full hover:shadow-lg transition-all font-heading">
              Become a Member
            </Link>
            <Link href="/gallery" className="px-8 py-3.5 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 font-medium rounded-full hover:bg-gray-50 dark:hover:bg-white/5 transition-all">
              View Gallery
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
