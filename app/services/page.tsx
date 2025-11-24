"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { CheckCircle, ArrowRight } from "lucide-react"

export default function ServicesPage() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background via-background to-accent/5 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">Our Services</h1>
            <p className="text-xl text-muted-foreground">Complete logistics solutions for Pakistan</p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {[
              {
                title: "Load Posting",
                description:
                  "Businesses post their cargo requirements with detailed information including origin, destination, weight, and delivery timeline.",
                features: [
                  "Real-time posting",
                  "Detailed specifications",
                  "Instant notifications",
                  "Verified shippers",
                ],
              },
              {
                title: "Load Matching",
                description:
                  "Our intelligent algorithm matches available trucks with suitable loads based on route, capacity, and truck owner preferences.",
                features: ["Smart matching", "Route optimization", "Capacity matching", "Instant alerts"],
              },
              {
                title: "Real-Time Tracking",
                description:
                  "Track your shipments in real-time with GPS integration. Know exactly where your cargo is at every moment.",
                features: ["Live GPS tracking", "Route updates", "Delivery confirmation", "Photo proof"],
              },
              {
                title: "Secure Payments",
                description:
                  "Transparent pricing with multiple payment options. Funds are secured and released upon successful delivery.",
                features: [
                  "Multiple payment methods",
                  "Escrow protection",
                  "Transparent pricing",
                  "Instant settlements",
                ],
              },
              {
                title: "Ratings & Reviews",
                description:
                  "Build your reputation on the platform through verified ratings and reviews from shippers and truck owners.",
                features: ["5-star ratings", "Verified reviews", "Reputation building", "Quality assurance"],
              },
              {
                title: "24/7 Support",
                description:
                  "Our dedicated support team is available round the clock to help resolve any issues or answer your questions.",
                features: ["Phone support", "Live chat", "Email support", "Quick resolution"],
              },
            ].map((service, idx) => (
              <div key={idx} className="border border-border rounded-lg p-8 hover:shadow-lg transition">
                <h3 className="text-2xl font-bold text-foreground mb-4">{service.title}</h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>
                <ul className="space-y-3">
                  {service.features.map((feature, fidx) => (
                    <li key={fidx} className="flex items-center gap-3">
                      <CheckCircle size={20} className="text-primary flex-shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Benefits You */}
      <section className="py-20 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Benefits For Truck Owners</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Increased Earnings",
                desc: "Eliminate empty return trips. Load your truck with quality cargo and maximize your income potential.",
              },
              {
                title: "Time Efficiency",
                desc: "No more waiting at truck stands. Get instant load notifications and book directly from your phone.",
              },
              {
                title: "Business Growth",
                desc: "Scale your trucking business with consistent work and reliable relationships with quality shippers.",
              },
              {
                title: "Safety & Security",
                desc: "All transactions are secure with verified shippers. Know exactly what you're hauling and where.",
              },
              {
                title: "Lower Costs",
                desc: "Reduce fuel costs through optimized routes and eliminate broker commissions on direct loads.",
              },
              {
                title: "Professional Support",
                desc: "Dedicated customer support and valuable resources to help grow your business.",
              },
            ].map((benefit, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg border border-border">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold text-primary">{idx + 1}</span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-4 text-center">Simple & Transparent Pricing</h2>
          <p className="text-xl text-muted-foreground text-center mb-12">
            No hidden charges. Pay only for what you use.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Truck Owner",
                price: "Free",
                features: ["Free registration", "Browse all loads", "Real-time notifications", "Basic support"],
              },
              {
                title: "Premium Truck Owner",
                price: "₨500/month",
                features: ["Priority load access", "Advanced analytics", "Featured profile", "Premium support"],
                featured: true,
              },
              {
                title: "Fleet Owner",
                price: "Custom",
                features: ["Multiple vehicles", "Team management", "Dedicated support", "API access"],
              },
            ].map((plan, idx) => (
              <div
                key={idx}
                className={`rounded-lg border ${plan.featured ? "border-primary bg-primary/5 scale-105" : "border-border"} p-8`}
              >
                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.title}</h3>
                <div className="text-3xl font-bold text-primary mb-6">{plan.price}</div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fidx) => (
                    <li key={fidx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full ${plan.featured ? "bg-primary hover:bg-primary/90" : "border border-primary text-primary hover:bg-primary/5"}`}
                >
                  Get Started
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Business?</h2>
          <p className="text-xl mb-8">Start using TruckAdda today and see the difference.</p>
          <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
            Sign Up Now <ArrowRight className="ml-2" size={20} />
          </Button>
        </div>
      </section>

      <Footer />
    </>
  )
}
