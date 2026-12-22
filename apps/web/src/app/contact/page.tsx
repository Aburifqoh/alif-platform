import React from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Metadata } from "next";
import { ORG, orgAddressText } from "@/lib/org";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "./ContactForm";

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
            <ContactForm />
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-2xl overflow-hidden border border-[#D5E8F4] bg-white">
          <iframe
            title="ALIF location on the map"
            src="https://www.google.com/maps?q=No.+17,+Orisunbare+Street,+Off+Egbejila+Road,+Asa+Dam,+Ilorin&output=embed"
            className="w-full h-[320px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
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
