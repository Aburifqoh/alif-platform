import React from "react";
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from "lucide-react";
import { Metadata } from "next";
import { ORG, orgAddressText } from "@/lib/org";
import { PageHero } from "@/components/layout/PageHero";
import { Placeholder } from "@/components/layout/Placeholder";

export const metadata: Metadata = {
  title: "Contact Us | ALIF",
  description: "Get in touch with Al-Ibaanah Islamic Foundation. Contact us for inquiries, registration details, or feedback.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#F3F8FC] text-[#252525] pb-20">
      <PageHero
        eyebrow="Get in touch"
        title="Contact Us"
        description="Questions about programmes, the hostel, or how to support ALIF can be sent to the office in Ilorin."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Info Column */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white dark:bg-[#161b22] border border-[#D5E8F4] rounded-3xl p-8 shadow-sm space-y-8">
            <h2 className="text-xl font-bold font-heading border-b pb-3 border-[#D5E8F4]">Contact Info</h2>
            
            <div className="space-y-6">
              <ContactInfoRow 
                icon={<Phone className="w-5 h-5 text-[#C4471C]" />}
                title="Phone" 
                detail={ORG.phones.join(" · ")}
              />
              <ContactInfoRow 
                icon={<Mail className="w-5 h-5 text-[#C4471C]" />}
                title="Email" 
                detail={ORG.email}
              />
              <ContactInfoRow 
                icon={<MapPin className="w-5 h-5 text-[#C4471C]" />}
                title="Head office"
                detail={orgAddressText()}
              />
              {ORG.publishRegistration ? (
                <ContactInfoRow
                  icon={<Clock className="w-5 h-5 text-[#C4471C]" />}
                  title="Registration"
                  detail={ORG.registrationNumber}
                />
              ) : null}
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-[#161b22] border border-[#D5E8F4] rounded-3xl p-8 sm:p-10 shadow-sm space-y-6">
            <h2 className="text-2xl font-bold font-heading border-b pb-3 border-[#D5E8F4]">Send a Message</h2>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">First Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent focus:ring-2 focus:ring-[#C4471C] focus:border-transparent outline-none" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Last Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent focus:ring-2 focus:ring-[#C4471C] focus:border-transparent outline-none" required />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email Address</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent focus:ring-2 focus:ring-[#C4471C] focus:border-transparent outline-none" required />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Subject</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent focus:ring-2 focus:ring-[#C4471C] focus:border-transparent outline-none" required />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Message</label>
                <textarea rows={5} className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-transparent focus:ring-2 focus:ring-[#C4471C] focus:border-transparent outline-none resize-none" required></textarea>
              </div>

              <button 
                type="submit" 
                className="flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-[#C4471C] to-[#8E2E10] text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all font-heading text-sm"
              >
                Send Message <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <Placeholder
          title="Map pin"
          detail="A map will mark No. 17, Orisunbare Street, Off Egbejila Road, Asa Dam, Ilorin, after coordinates are checked. This box is not a map."
        />
      </div>
    </div>
  );
}

function ContactInfoRow({ icon, title, detail }: { icon: React.ReactNode; title: string; detail: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="p-3 bg-gray-50 dark:bg-white/5 border border-gray-100/50 dark:border-white/5 rounded-2xl shrink-0">
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-sm font-heading text-gray-900 dark:text-white leading-none mb-1">{title}</h4>
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{detail}</p>
      </div>
    </div>
  );
}
