"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { CheckCircle, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function FleetPage() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background via-background to-accent/5 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">Our Fleet</h1>
            <p className="text-xl text-muted-foreground">Diverse, reliable, and always ready to deliver</p>
          </div>
        </div>
      </section>

      {/* Fleet Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">Meet Our Fleet</h2>
              <p className="text-lg text-muted-foreground mb-4">
                TruckAdda partners with thousands of professionally-maintained vehicles and experienced truck owners
                across Pakistan. Our diverse fleet is equipped to handle various cargo types and routes.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "10,000+ Registered Trucks",
                  "Verified Fleet Owners",
                  "Modern & Well-Maintained Vehicles",
                  "Coverage Across All Regions",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <CheckCircle size={20} className="text-primary flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg">
              <Image
                src="/images/img-2373.jpeg"
                alt="Beautiful decorated Pakistani truck"
                width={500}
                height={400}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>

        {/* Vehicle Types */}
        <div>
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Vehicle Types We Support</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                type: "Container Trucks",
                description:
                  "20-40 ft containers for large shipments. Ideal for long-distance and cross-border logistics.",
                capacity: "Up to 25 tons",
              },
              {
                type: "Flatbed Trucks",
                description: "Open loading beds for machinery, steel, and oversized cargo. Flexible capacity options.",
                capacity: "Up to 30 tons",
              },
              {
                type: "Tanker Trucks",
                description:
                  "Specialized for liquids including water, oil, and chemicals. Fully sealed and safe transport.",
                capacity: "Up to 20,000 liters",
              },
              {
                type: "Refrigerated Trucks",
                description:
                  "Temperature-controlled for perishables, dairy, and frozen goods. Maintains perfect conditions.",
                capacity: "Up to 15 tons",
              },
              {
                type: "General Cargo Trucks",
                description: "Perfect for retail goods, groceries, and general merchandise across Pakistan.",
                capacity: "Up to 25 tons",
              },
              {
                type: "Dump Trucks",
                description: "Built for construction materials, sand, gravel, and bulk goods. Heavy-duty construction.",
                capacity: "Up to 35 tons",
              },
            ].map((vehicle, idx) => (
              <div key={idx} className="border border-border rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-foreground mb-3">{vehicle.type}</h3>
                <p className="text-muted-foreground mb-4">{vehicle.description}</p>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-primary">Capacity:</span>
                  <span className="text-sm text-foreground">{vehicle.capacity}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet Statistics */}
      <section className="py-20 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Fleet Statistics</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { stat: "10,000+", label: "Active Trucks" },
              { stat: "50,000+", label: "Completed Loads" },
              { stat: "30+", label: "Cities Covered" },
              { stat: "4.8★", label: "Average Rating" },
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg text-center border border-border">
                <div className="text-4xl font-bold text-primary mb-2">{item.stat}</div>
                <p className="text-muted-foreground">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Standards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Our Quality Standards</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Vehicle Maintenance",
                items: [
                  "Regular inspections",
                  "Current registration & insurance",
                  "Safety equipment checks",
                  "Professional maintenance records",
                ],
              },
              {
                title: "Driver Standards",
                items: [
                  "Valid driving license",
                  "Background verification",
                  "Professional training",
                  "Safety certification",
                ],
              },
              {
                title: "Service Excellence",
                items: ["On-time delivery", "Professional conduct", "Secure handling", "Customer satisfaction focus"],
              },
            ].map((standard, idx) => (
              <div key={idx} className="p-8 bg-muted/20 rounded-lg border border-border">
                <h3 className="text-xl font-bold text-foreground mb-6">{standard.title}</h3>
                <ul className="space-y-3">
                  {standard.items.map((item, iidx) => (
                    <li key={iidx} className="flex items-start gap-3">
                      <span className="w-2 h-2 bg-primary rounded-full mt-2"></span>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Our Fleet */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Want to Join Our Fleet?</h2>
          <p className="text-xl mb-8">Become part of Pakistan's most trusted truck network.</p>
          <Link href="/contact">
            <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
              Register Your Truck <ArrowRight className="ml-2" size={20} />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}
