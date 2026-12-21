import type { Metadata } from "next";
import Link from "next/link";
import { FLYER } from "@/lib/flyer";
import { ORG } from "@/lib/org";
import { PageHero } from "@/components/layout/PageHero";
import { FlyerCard } from "@/components/brand/FlyerCard";
import { CheckCircle, Users, BookOpen, Globe, Heart, Award, Target, Activity, Stethoscope, HandHeart, Book, GraduationCap, Mic, Building2, MapPin, Mail, Phone, Calendar, HeartHandshake } from "lucide-react";

export const metadata: Metadata = {
  title: "About Al-Ibaanah Islamic Foundation | ALIF",
  description: "Learn about Al-Ibaanah Islamic Foundation — our mission, vision, history, and leadership.",
};

export default function AboutPage() {
  const values = [
    { icon: BookOpen, title: "Authentic Knowledge", desc: "We base all our work on the Qur'an, authentic Sunnah, and understanding of the Salaf." },
    { icon: Users, title: "Community", desc: "Education, welfare, and organised community activities, published only where ALIF has confirmed them." },
    { icon: Globe, title: "Continuous Da'wah", desc: "Spreading the message of Islam through lectures, media, outreach, and community projects." },
    { icon: Heart, title: "Welfare & Compassion", desc: "Supporting those in need through emergency aid, scholarships, medical assistance, and more." },
    { icon: Award, title: "Excellence", desc: "Maintaining high standards in every area — from education quality to organizational management." },
    { icon: CheckCircle, title: "Accountability", desc: "Transparent governance with proper audit trails, public reporting, and member accountability." },
  ];

  const objectives = [
    { icon: HeartHandshake, title: "Promotion of Islamic Values", desc: "Teaching the Qur’an, Hadith, and Sunnah with adherence to Salafi methodology, and fostering moral reformation." },
    { icon: HandHeart, title: "Support for Vulnerable Populations", desc: "Supporting orphans, widows, the poor, and other vulnerable groups through sustained social welfare programs." },
    { icon: GraduationCap, title: "Educational Development", desc: "Organizing Arabic-medium Qur’an and Islamic studies classes both physically and online for comprehensive learning." },
    { icon: Building2, title: "Community Development", desc: "Promoting peaceful coexistence, organizing community services, public lectures, khutbahs, and outreach programs." },
    { icon: Globe, title: "Partnerships and Growth", desc: "Collaborating with lawful Islamic and humanitarian organizations for community upliftment and poverty reduction." },
  ];

  const activities = [
    { title: "Da'wah Enlightenment", desc: "Spreading the correct understanding of Islam through continuous lectures and talks.", icon: Mic },
    { title: "General Meeting", desc: "Regular gatherings to foster unity, plan activities, and strengthen community bonds.", icon: Users },
    { title: "Sisters' Circle", desc: "Dedicated educational and spiritual programs specifically designed for Muslim sisters.", icon: Book },
    { title: "Orientation Week", desc: "Welcoming and guiding freshers and new members into the ALIF community.", icon: MapPin },
    { title: "Madrasah", desc: "Structured Islamic education focusing on Arabic, Aqeedah, Fiqh, and more.", icon: BookOpen },
    { title: "Ramadan Programmes", desc: "Tafseer, Iftar gatherings, Qiyam, and special spiritual activities during the blessed month.", icon: Calendar },
    { title: "Public Lectures", desc: "Open lectures featuring scholars to educate the general public on vital Islamic topics.", icon: Mic },
    { title: "Rural Da'wah", desc: "Village outreach programs aimed at teaching Islam and supporting remote communities.", icon: Globe },
    { title: "Halqoh", desc: "Intensive study circles for deep and focused learning of classical Islamic texts.", icon: Book },
    { title: "Tutorial Classes", desc: "Academic support and tutorial classes for students in secular and Islamic studies.", icon: GraduationCap },
    { title: "Qur'an Competition", desc: "Annual quiz and Qur'an memorization competitions to encourage Hifdh and study.", icon: Award },
    { title: "Sec. Sch Da'wah", desc: "Outreach programs designed specifically for secondary school students to build early foundations.", icon: Target },
  ];

  return (
    <div className="min-h-screen bg-[#F3F8FC]">
      <PageHero
        eyebrow="About us"
        title="Al-Ibaanah Islamic Foundation"
        description={FLYER.mission}
        actions={
          <>
            <Link href="/programmes" className="px-5 py-2.5 rounded-full bg-[#C4471C] text-white text-sm font-semibold hover:bg-[#8E2E10]">
              Explore our programmes
            </Link>
            <Link href="/donate" className="px-5 py-2.5 rounded-full border border-[#C4471C] text-[#C4471C] text-sm font-semibold bg-white hover:bg-[#F3F8FC]">
              Support ALIF
            </Link>
          </>
        }
      />

      {/* Who We Are & History */}
      <section className="py-20 bg-white dark:bg-[#0d1117]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-brand-red dark:text-brand-red-light text-sm font-semibold uppercase tracking-widest">Who We Are</span>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white font-heading">History & Background</h2>
            <div className="mt-5 space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
              <p>
                {FLYER.mission}
              </p>
              <p>{FLYER.generation}</p>
              <p>
                A founding date, beneficiary totals, and a full institutional history are not published here until management
                confirms them from the Foundation&apos;s records.
              </p>
            </div>

            <div className="mt-8 rounded-2xl bg-[#F3F8FC] border border-[#D5E8F4] p-6">
              <h3 className="text-lg font-bold text-[#C4471C] font-heading mb-3">Core activities</h3>
              <ul className="space-y-2 text-sm text-[#333333]">
                {FLYER.activities.map((item) => (
                  <li key={item.title}>
                    <Link href={item.href} className="hover:text-[#C4471C]">{item.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <FlyerCard />
        </div>
      </section>

      {/* Aims & Objectives */}
      <section className="py-20 bg-[#F3F8FC] dark:bg-[#161b22]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-red dark:text-brand-red-light text-sm font-semibold uppercase tracking-widest">Our Focus</span>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white font-heading">Aims & Objectives</h2>
            <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              These themes come from earlier ALIF discussions. They are not a quotation of the Bye-Law. Management still needs to approve the formal wording of the five objectives.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {objectives.map((obj, i) => (
              <div key={i} className="bg-white dark:bg-[#0d1117] p-8 rounded-2xl border border-[#D5E8F4] hover:border-brand-red/30 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-brand-red-subtle dark:bg-brand-red-dark/30 text-brand-red flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <obj.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white font-heading mb-3">{obj.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{obj.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Foundation Activities */}
      <section className="py-20 bg-white dark:bg-[#0d1117]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-red dark:text-brand-red-light text-sm font-semibold uppercase tracking-widest">What We Do</span>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white font-heading">Foundation Activities</h2>
            <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Da&apos;wah and enlightenment, Ramadan programmes, and rural da&apos;wah were identified as established areas. The other items below are proposed or developing and should not be read as a confirmed annual programme.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {activities.map((act, i) => (
              <div key={i} className="p-5 bg-gray-50 dark:bg-[#161b22] rounded-xl border border-[#D5E8F4]">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-brand-red-subtle dark:bg-brand-red-dark/20 text-brand-red flex items-center justify-center shrink-0">
                    <act.icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white font-heading leading-tight">{act.title}</h3>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">{act.desc}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link href="/programmes" className="inline-flex items-center gap-2 px-6 py-3 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 font-medium rounded-full hover:bg-gray-50 dark:hover:bg-white/5 transition-all">
              View All Programmes →
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-y border-[#D5E8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[12px] tracking-[0.18em] uppercase text-[#C4471C] font-semibold">From the official flyer</p>
          <h2 className="mt-3 text-3xl font-heading font-bold text-[#C4471C]">Core activities</h2>
          <p className="mt-4 text-[#333333] max-w-2xl mx-auto">{FLYER.generation}</p>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-5 gap-4 text-left">
            {FLYER.activities.map((item) => (
              <Link key={item.title} href={item.href} className="rounded-2xl border border-[#D5E8F4] bg-[#F3F8FC] p-4 text-sm font-semibold text-[#C4471C]">
                {item.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Governance */}
      <section className="py-20 bg-[#F3F8FC] dark:bg-[#161b22]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-red dark:text-brand-red-light text-sm font-semibold uppercase tracking-widest">Leadership</span>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white font-heading">Governance Structure</h2>
            <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Our organization is structured to ensure accountability, transparency, and adherence to Islamic principles.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-[#0d1117] p-8 rounded-2xl border border-[#D5E8F4]">
              <h3 className="text-xl font-bold text-brand-red dark:text-brand-red-light font-heading mb-4">Board of Trustees</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                Provides legal oversight, strategic direction, and approval of major organizational decisions.
              </p>
              <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                <li>Individual trustees are not listed until the Bye-Law record is confirmed.</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-[#0d1117] p-8 rounded-2xl border border-[#D5E8F4]">
              <h3 className="text-xl font-bold text-brand-red dark:text-brand-red-light font-heading mb-4">Executive Council</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                Responsible for policy execution, day-to-day management, program coordination, and financial oversight.
              </p>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-brand-red" /> Director-General</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-brand-red" /> Secretary-General</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-brand-red" /> Financial Secretary</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-brand-red" /> Da’wah & Education Coordinators</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-[#0d1117] p-8 rounded-2xl border border-[#D5E8F4]">
              <h3 className="text-xl font-bold text-brand-red dark:text-brand-red-light font-heading mb-4">Advisory Council</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                Comprised of senior scholars and elders providing Shari’ah guidance and conflict resolution.
              </p>
              <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                <li>Patron: Sheikh Abdulqaffar Oniwiridi.</li>
                <li>Other advisory names are withheld until management confirms them.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Official Information & CTA */}
      <section className="py-20 bg-white dark:bg-[#0d1117]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F3F8FC] dark:bg-[#161b22] rounded-3xl p-8 md:p-12 border border-[#D5E8F4] text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white font-heading mb-6">Official Information</h2>
            
            <div className="grid sm:grid-cols-3 gap-6 mb-10 text-left">
              <div className="flex flex-col items-center text-center p-4">
                <Award className="w-8 h-8 text-brand-red mb-3" />
                <h4 className="font-bold text-gray-900 dark:text-white mb-1">Patron</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">{ORG.patron}</p>
              </div>
              <div className="flex flex-col items-center text-center p-4">
                <MapPin className="w-8 h-8 text-brand-red mb-3" />
                <h4 className="font-bold text-gray-900 dark:text-white mb-1">Headquarters</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">No. 17, Orisunbare St, Off Egbejila Rd, Asa Dam, Ilorin, Kwara State</p>
              </div>
              <div className="flex flex-col items-center text-center p-4">
                <Phone className="w-8 h-8 text-brand-red mb-3" />
                <h4 className="font-bold text-gray-900 dark:text-white mb-1">Contact</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">0810 001 5106<br/>0810 015 8195<br/>ibaanah.fdn@gmail.com</p>
              </div>
            </div>

            <div className="border-t border-gray-200 dark:border-white/10 pt-10">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white font-heading mb-4">Support Our Mission</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">{FLYER.join}</p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/donate" className="px-8 py-3.5 bg-gradient-to-r from-brand-red to-brand-red-dark text-white font-semibold rounded-full hover:shadow-lg transition-all font-heading">
                  Support ALIF
                </Link>
                <Link href="/contact" className="px-8 py-3.5 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 font-medium rounded-full hover:bg-gray-50 dark:hover:bg-white/5 transition-all">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
