"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useState } from "react"
import { ChevronDown } from "lucide-react"

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      category: "Getting Started",
      items: [
        {
          q: "How do I sign up on TruckAdda?",
          a: "Visit our website, click 'Get Started', and fill in your basic information. Upload your vehicle registration, insurance, and driving license. Our verification team will review and approve within 24 hours.",
        },
        {
          q: "What documents do I need to register?",
          a: "You'll need: Vehicle registration, Insurance certificate, Valid driving license, Clear photo of your truck, and CNIC/Identity proof. All documents must be clear and currently valid.",
        },
        {
          q: "Is there a registration fee?",
          a: "No! Registration is completely free. We only take a small commission when you complete a load, starting at just 5% for basic members.",
        },
        {
          q: "How long does verification take?",
          a: "Usually 24 hours. We verify your documents and background quickly so you can start earning immediately. Urgent cases may be prioritized.",
        },
      ],
    },
    {
      category: "Finding and Accepting Loads",
      items: [
        {
          q: "How do I find loads on TruckAdda?",
          a: "Once approved, log into your dashboard and browse the live marketplace. Filter by route, cargo type, weight, and payment. You can also set preferences for automatic matching.",
        },
        {
          q: "Can I negotiate prices on loads?",
          a: "Yes! You can contact shippers directly to discuss rates. Our platform shows all offers transparently so you can make the best decision for your business.",
        },
        {
          q: "What happens if I can't complete a load?",
          a: "Contact TruckAdda support immediately if something goes wrong. Your reputation is protected if circumstances are beyond your control. However, cancellations affect your rating.",
        },
        {
          q: "Can I book multiple loads?",
          a: "Many truck owners manage multiple trucks or partner with others. You can accept loads based on your capacity and schedule.",
        },
      ],
    },
    {
      category: "Payments & Earnings",
      items: [
        {
          q: "When do I get paid?",
          a: "You get paid within 24 hours of successful delivery. The shipper confirms delivery in the app, and funds are transferred to your registered bank account.",
        },
        {
          q: "What payment methods are available?",
          a: "We support direct bank transfer, mobile wallets (JazzCash, Easypaisa), and other digital payment methods for your convenience.",
        },
        {
          q: "Are there any hidden charges?",
          a: "No! We believe in complete transparency. Our commission is clearly shown when you accept a load. No surprise fees or deductions.",
        },
        {
          q: "Can I withdraw partial earnings?",
          a: "Yes, you can withdraw your earned balance anytime. There's no minimum withdrawal amount, and transfers are processed within 24 hours.",
        },
      ],
    },
    {
      category: "Safety & Trust",
      items: [
        {
          q: "How are loads verified?",
          a: "All shippers on TruckAdda go through a verification process. Loads are cross-checked for legitimacy, and we monitor for any suspicious activity.",
        },
        {
          q: "What if I have a problem with a shipper?",
          a: "Contact our support team immediately with details. We investigate thoroughly and can block untrustworthy shippers. Your safety is our priority.",
        },
        {
          q: "Is my personal information secure?",
          a: "Yes! We use enterprise-grade encryption and security measures. Your data is never shared with third parties without permission.",
        },
        {
          q: "Can I track my shipments?",
          a: "Yes! Real-time GPS tracking is available for all loads. Both you and the shipper can see the location and estimated delivery time.",
        },
      ],
    },
    {
      category: "Ratings & Reputation",
      items: [
        {
          q: "How are ratings calculated?",
          a: "Shippers rate you on punctuality, professionalism, vehicle condition, and care. Your rating is visible to all and affects your eligibility for premium loads.",
        },
        {
          q: "What if I get a bad rating?",
          a: "One bad rating doesn't hurt permanently. Maintain good service and your overall rating will improve. We support you in building a strong reputation.",
        },
        {
          q: "Can I see shipper ratings too?",
          a: "Yes! You can see average shipper ratings and reviews from other truck owners before accepting loads.",
        },
      ],
    },
    {
      category: "Support & Help",
      items: [
        {
          q: "How can I contact customer support?",
          a: "You can reach us via phone, live chat, email, or WhatsApp. Our 24/7 support team is ready to help anytime.",
        },
        {
          q: "What if the app crashes during a load?",
          a: "Don't worry! We have backup systems. Contact support immediately and we'll help resolve any technical issues and protect your load.",
        },
        {
          q: "Can I upgrade my membership?",
          a: "Yes! Premium memberships offer better load access, priority support, and higher earnings. You can upgrade anytime from your settings.",
        },
      ],
    },
  ]

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background via-background to-accent/5 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-muted-foreground">Find answers to common questions about TruckAdda</p>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqs.map((section, sIdx) => (
            <div key={sIdx} className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-6">{section.category}</h2>
              <div className="space-y-4">
                {section.items.map((faq, fIdx) => (
                  <div key={fIdx} className="border border-border rounded-lg overflow-hidden">
                    <button
                      onClick={() => setOpenIndex(openIndex === `${sIdx}-${fIdx}` ? null : `${sIdx}-${fIdx}`)}
                      className="w-full px-6 py-4 flex justify-between items-center hover:bg-muted/20 transition"
                    >
                      <h3 className="text-lg font-semibold text-foreground text-left">{faq.q}</h3>
                      <ChevronDown
                        size={20}
                        className={`text-primary flex-shrink-0 transition-transform ${openIndex === `${sIdx}-${fIdx}` ? "rotate-180" : ""}`}
                      />
                    </button>
                    {openIndex === `${sIdx}-${fIdx}` && (
                      <div className="px-6 py-4 bg-muted/10 border-t border-border">
                        <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  )
}
