"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { MapPin, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function CoveragePage() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background via-background to-accent/5 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">Coverage Network</h1>
            <p className="text-xl text-muted-foreground">Connected across Pakistan and beyond</p>
          </div>
        </div>
      </section>

      {/* Coverage Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">National Coverage</h2>
            <p className="text-lg text-muted-foreground">
              Active in 30+ cities across Pakistan with continuous expansion
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {[
              { region: "Punjab", cities: "Lahore, Islamabad, Multan, Faisalabad, Gujranwala, Sialkot" },
              { region: "Sindh", cities: "Karachi, Hyderabad, Sukkur, Mirpur Khas, Nawabshah" },
              { region: "KPK", cities: "Peshawar, Abbottabad, Mardan, Kohat, Bannu" },
              { region: "Balochistan", cities: "Quetta, Gwadar, Zhob, Turbat" },
              { region: "Gilgit-Baltistan", cities: "Gilgit, Skardu, Khaplu" },
              { region: "AJK", cities: "Muzaffarabad, Mirpur, Rawalakot" },
            ].map((location, idx) => (
              <div key={idx} className="p-6 border border-border rounded-lg hover:shadow-lg transition">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin size={20} className="text-primary" />
                  <h3 className="text-lg font-bold text-foreground">{location.region}</h3>
                </div>
                <p className="text-sm text-muted-foreground">{location.cities}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Major Routes */}
      <section className="py-20 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Popular Routes</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { name: "Lahore - Karachi", distance: "1,286 km", frequency: "Multiple daily" },
              { name: "Islamabad - Peshawar", distance: "180 km", frequency: "Multiple daily" },
              { name: "Karachi - Quetta", distance: "700 km", frequency: "Regular" },
              { name: "Lahore - Multan", distance: "326 km", frequency: "Multiple daily" },
              { name: "Peshawar - Islamabad", distance: "180 km", frequency: "Multiple daily" },
              { name: "Karachi - Hyderabad", distance: "160 km", frequency: "Multiple daily" },
            ].map((route, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg border border-border">
                <h3 className="text-lg font-bold text-foreground mb-3">{route.name}</h3>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-muted-foreground">Distance:</span>{" "}
                    <span className="font-semibold text-foreground">{route.distance}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Frequency:</span>{" "}
                    <span className="font-semibold text-foreground">{route.frequency}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Why Our Network Matters</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Nationwide Reach",
                desc: "Find loads heading to virtually any destination in Pakistan from your current location.",
              },
              {
                title: "Reduced Empty Trips",
                desc: "Our extensive network ensures you can find return loads for optimized routes and earnings.",
              },
              {
                title: "More Opportunities",
                desc: "Access thousands of loads across multiple routes daily for consistent income.",
              },
              {
                title: "Local Knowledge",
                desc: "Our network includes local insights and connections in every major city.",
              },
              {
                title: "Faster Deliveries",
                desc: "Optimize your routes with our intelligent load matching system for efficiency.",
              },
              {
                title: "Expansion Potential",
                desc: "Continuously growing coverage means more opportunities as we expand to new areas.",
              },
            ].map((benefit, idx) => (
              <div key={idx} className="p-8 bg-muted/20 rounded-lg border border-border">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <span className="text-lg font-bold text-primary">{idx + 1}</span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expansion Plans */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Expanding Soon</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { city: "Gwadar", status: "Coming Soon", desc: "Strategic port city with growing cargo volumes" },
              { city: "Jhelum", status: "Coming Soon", desc: "Key junction for northern routes" },
              { city: "Loralai", status: "Coming Soon", desc: "Balochistan's commercial hub" },
            ].map((expansion, idx) => (
              <div key={idx} className="bg-white border border-primary/20 rounded-lg p-8 text-center">
                <h3 className="text-2xl font-bold text-foreground mb-2">{expansion.city}</h3>
                <div className="inline-block bg-primary/10 text-primary text-sm font-semibold px-3 py-1 rounded-full mb-4">
                  {expansion.status}
                </div>
                <p className="text-muted-foreground">{expansion.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Start Earning Across Pakistan</h2>
          <p className="text-xl mb-8">With coverage spanning major cities, you're always close to your next load.</p>
          <Link href="/contact">
            <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
              Join Now <ArrowRight className="ml-2" size={20} />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}
