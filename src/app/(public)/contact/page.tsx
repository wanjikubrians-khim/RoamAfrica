import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/public/ContactForm";
import { getSiteSettings } from "@/lib/data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with RoamAfrica via phone, email, WhatsApp, or our online enquiry form to plan your next trip.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const whatsappUrl = buildWhatsAppUrl(
    "Hello RoamAfrica, I would like to speak with a travel consultant.",
    settings.whatsapp_number
  );

  const socials = Object.entries(settings.social_links || {}).filter(
    ([, url]) => Boolean(url)
  );

  return (
    <div>
      <section className="bg-savannah px-4 py-16 text-ivory sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Get In Touch
          </p>
          <h1 className="mt-2 font-display text-5xl font-semibold">
            Contact RoamAfrica
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory-muted sm:text-base">
            Have questions about a package, travel dates, visas, or group
            discounts? Reach out directly and our team will be glad to assist.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="space-y-6">
            <div className="rounded-2xl border border-border-light bg-alabaster p-6">
              <h2 className="font-display text-2xl font-semibold text-savannah">
                Direct Contact
              </h2>
              <ul className="mt-5 space-y-4 text-sm text-ink-muted">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" />
                  <div>
                    <p className="text-xs text-slate-warm">Phone</p>
                    <p className="font-medium">{settings.phone}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" />
                  <div>
                    <p className="text-xs text-slate-warm">Email</p>
                    <p className="font-medium">{settings.email}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" />
                  <div>
                    <p className="text-xs text-slate-warm">Office Location</p>
                    <p className="font-medium">{settings.address}</p>
                  </div>
                </li>
              </ul>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1fb858]"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>

              {socials.length > 0 && (
                <div className="mt-6 border-t border-border-light pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-warm">
                    Follow Us
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {socials.map(([platform, url]) => (
                      <a
                        key={platform}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-border-light px-3 py-1 text-xs font-medium capitalize text-savannah hover:bg-sand"
                      >
                        {platform}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-2">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
