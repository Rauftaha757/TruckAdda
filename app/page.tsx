"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowRight, Truck, MapPin, Users, TrendingUp, Shield, Clock } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function HomePage() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight text-balance">
                Where Every Truck Finds Its Load
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Connect with reliable cargo opportunities. TruckAdda is Pakistan's leading platform linking truck owners
                with verified loads for seamless logistics.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
                  Get Started <ArrowRight className="ml-2" size={20} />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary/5 bg-transparent"
                >
                  Learn More
                </Button>
              </div>
              <div className="flex gap-6 pt-8">
                <div>
                  <div className="text-2xl font-bold text-primary">10K+</div>
                  <div className="text-sm text-muted-foreground">Active Trucks</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">50K+</div>
                  <div className="text-sm text-muted-foreground">Loads Posted</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">100%</div>
                  <div className="text-sm text-muted-foreground">Verified Loads</div>
                </div>
              </div>
            </div>

            <div className="hidden md:block">
              <div className="rounded-xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/img-1154.jpeg"
                  alt="TruckAdda team at work"
                  width={500}
                  height={500}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Why Choose TruckAdda?</h2>
            <p className="text-xl text-muted-foreground">Trusted by thousands of truck owners across Pakistan</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Truck className="w-8 h-8" />,
                title: "Verified Loads",
                description:
                  "Every load is verified and authenticated to ensure safe and profitable opportunities for our truck owners.",
              },
              {
                icon: <MapPin className="w-8 h-8" />,
                title: "Pan-Pakistan Coverage",
                description: "Access loads across all major routes in Pakistan from North to South, East to West.",
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Direct Connection",
                description:
                  "Connect directly with shippers and businesses without intermediaries. Build long-term relationships.",
              },
              {
                icon: <TrendingUp className="w-8 h-8" />,
                title: "Maximize Earnings",
                description:
                  "Eliminate empty return trips and idle time. Load your truck with optimal routes and maximize your income.",
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Secure Transactions",
                description:
                  "Safe payment system with protection for both truck owners and shippers. Transparent pricing.",
              },
              {
                icon: <Clock className="w-8 h-8" />,
                title: "Real-Time Updates",
                description:
                  "Get instant notifications for new loads, track shipments, and manage your schedule efficiently.",
              },
            ].map((feature, idx) => (
              <div key={idx} className="p-6 border border-border rounded-lg hover:shadow-lg transition">
                <div className="text-primary mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet Section */}
      <section className="py-20 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">Our Growing Fleet</h2>
              <p className="text-lg text-muted-foreground mb-4">
                TruckAdda connects with diverse vehicle types and owners across Pakistan, from independent operators to
                large logistics companies.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Container Trucks",
                  "Flatbed Trucks",
                  "Tanker Vehicles",
                  "Refrigerated Trucks",
                  "General Cargo Trucks",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/fleet">
                <Button className="bg-primary hover:bg-primary/90">
                  View Fleet Details <ArrowRight className="ml-2" size={16} />
                </Button>
              </Link>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg">
              <Image
                src="/images/img-1141.jpg"
                alt="Decorated Pakistani truck"
                width={500}
                height={400}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Grow Your Trucking Business?</h2>
          <p className="text-xl mb-8 text-primary-foreground/90">
            Join thousands of truck owners earning more with TruckAdda today.
          </p>
          <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
            Get Started Now <ArrowRight className="ml-2" size={20} />
          </Button>
        </div>
      </section>

      <Footer />
    </>
  )
}
