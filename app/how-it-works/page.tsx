"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export default function HowItWorksPage() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background via-background to-accent/5 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">How It Works</h1>
            <p className="text-xl text-muted-foreground">Get started in 4 simple steps</p>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {[
              {
                step: "1",
                title: "Create Your Account",
                description:
                  "Sign up on TruckAdda with your truck details including vehicle type, capacity, and preferred routes. Our verification team will review your information within 24 hours.",
                details: [
                  "Provide basic information",
                  "Upload documents and photos",
                  "Verify your identity",
                  "Get approved to start earning",
                ],
              },
              {
                step: "2",
                title: "Browse Available Loads",
                description:
                  "Access our live marketplace with thousands of available loads across Pakistan. Filter by route, cargo type, weight, and payment to find the best opportunities.",
                details: [
                  "View detailed load information",
                  "See pickup and delivery points",
                  "Check shipper ratings",
                  "Compare payment offers",
                ],
              },
              {
                step: "3",
                title: "Accept & Get Matched",
                description:
                  "Book loads that match your route and capacity. You can accept individual loads or let our AI algorithm automatically match you with suitable cargo.",
                details: [
                  "Accept loads instantly",
                  "Confirm payment terms",
                  "Get shipper contact details",
                  "Plan your route",
                ],
              },
              {
                step: "4",
                title: "Complete & Earn",
                description:
                  "Pick up the cargo, deliver it to the destination, and get payment directly to your account. Build your reputation with positive ratings from shippers.",
                details: [
                  "Real-time GPS tracking",
                  "Upload delivery proof",
                  "Receive instant payment",
                  "Build your rating",
                ],
              },
            ].map((item, idx) => (
              <div key={idx} className="grid md:grid-cols-2 gap-12 items-center">
                <div className={`${idx % 2 === 1 ? "md:order-2" : ""}`}>
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl font-bold">{item.step}</span>
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold text-foreground mb-4">{item.title}</h3>
                      <p className="text-lg text-muted-foreground mb-6">{item.description}</p>
                      <ul className="space-y-3">
                        {item.details.map((detail, didx) => (
                          <li key={didx} className="flex items-center gap-3">
                            <span className="w-2 h-2 bg-primary rounded-full"></span>
                            <span className="text-foreground">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                <div
                  className={`bg-muted/30 rounded-lg h-64 flex items-center justify-center ${idx % 2 === 1 ? "md:order-1" : ""}`}
                >
                  <div className="text-center">
                    <div className="text-6xl font-bold text-primary/20 mb-2">Step {item.step}</div>
                    <p className="text-muted-foreground">{item.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features of Platform */}
      <section className="py-20 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Why Choose TruckAdda?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Fast & Easy Registration",
                desc: "Get verified and start earning within 24 hours. Simple, straightforward process.",
              },
              {
                title: "Quality Loads Only",
                desc: "All loads are verified with genuine shippers. No spam or untrustworthy offers.",
              },
              {
                title: "Transparent Pricing",
                desc: "Know exactly what you'll earn before accepting. No hidden charges or surprises.",
              },
              {
                title: "Instant Payments",
                desc: "Get paid directly after delivery. Multiple payment methods available.",
              },
              {
                title: "Secure Platform",
                desc: "Your data and transactions are protected with enterprise-grade security.",
              },
              { title: "24/7 Support", desc: "Our team is always available to help with any questions or issues." },
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg border border-border">
                <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Quick Links */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Common Questions</h2>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                q: "How long does verification take?",
                a: "Typically 24 hours. We review your documents and verify your identity quickly.",
              },
              {
                q: "What documents do I need?",
                a: "Vehicle registration, insurance, driving license, and a clear photo of your truck.",
              },
              {
                q: "How do I get paid?",
                a: "Payments are transferred to your bank account within 24 hours of delivery confirmation.",
              },
            ].map((item, idx) => (
              <div key={idx} className="p-6 bg-muted/20 rounded-lg">
                <h4 className="font-semibold text-foreground mb-3">{item.q}</h4>
                <p className="text-muted-foreground text-sm">{item.a}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link href="/faq">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary/5 bg-transparent">
                View More FAQs <ArrowRight className="ml-2" size={16} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8">Join thousands of truck owners already earning with TruckAdda.</p>
          <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
            Create Account Now <ArrowRight className="ml-2" size={20} />
          </Button>
        </div>
      </section>

      <Footer />
    </>
  )
}
