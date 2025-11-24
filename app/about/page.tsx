"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function AboutPage() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background via-background to-accent/5 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">About TruckAdda</h1>
            <p className="text-xl text-muted-foreground">Revolutionizing logistics across Pakistan</p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">Our Story</h2>
              <p className="text-lg text-muted-foreground mb-4">
                TruckAdda was born from a simple observation: Pakistan's trucking industry was fragmented. Thousands of
                truck owners struggled to find consistent work, while businesses couldn't reliably connect with quality
                transportation providers.
              </p>
              <p className="text-lg text-muted-foreground mb-4">
                In 2020, our founding team decided to bridge this gap. We built TruckAdda as a transparent,
                technology-driven platform that connects truck owners directly with verified loads across Pakistan.
              </p>
              <p className="text-lg text-muted-foreground">
                Today, TruckAdda serves as Pakistan's trusted logistics marketplace, helping thousands of truck owners
                maximize their earnings and businesses find reliable transport solutions.
              </p>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg">
              <Image
                src="/images/img-3803.jpeg"
                alt="TruckAdda team meeting"
                width={500}
                height={400}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="p-8 bg-white rounded-lg border border-border">
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To empower Pakistan's trucking industry through technology, creating transparent marketplaces where
                truck owners can find reliable work and businesses can access dependable logistics solutions.
              </p>
            </div>
            <div className="p-8 bg-white rounded-lg border border-border">
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be South Asia's leading digital logistics platform, transforming how cargo moves across borders and
                connecting millions of business opportunities with reliable transportation providers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-16 text-center">Our Core Values</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { title: "Transparency", desc: "Clear pricing, no hidden charges. Everyone knows what they're getting." },
              { title: "Trust", desc: "Verified users, secure transactions. Safety is our foundation." },
              { title: "Excellence", desc: "Best-in-class service. We continuously improve for our users." },
              { title: "Community", desc: "Growing together. Your success is our success." },
            ].map((value, idx) => (
              <div key={idx} className="text-center p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl font-bold text-primary">{idx + 1}</span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Meet Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Muhammad Ali",
                role: "Founder & CEO",
                image: "/images/img-1141.jpg",
                bio: "With 15+ years in logistics, Muhammad founded TruckAdda to solve Pakistan's transportation challenges.",
              },
              {
                name: "Fatima Khan",
                role: "Operations Director",
                image: "/images/img-3804.jpeg",
                bio: "Leading our operations team to ensure every load is handled with excellence and care.",
              },
              {
                name: "Hassan Ahmed",
                role: "Head of Technology",
                image: "/images/img-0580.jpeg",
                bio: "Building the technology that powers Pakistan's most trusted logistics platform.",
              },
            ].map((member, idx) => (
              <div
                key={idx}
                className="bg-white rounded-lg overflow-hidden border border-border hover:shadow-lg transition"
              >
                <div className="h-48 overflow-hidden">
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    width={300}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-1">{member.name}</h3>
                  <p className="text-sm text-primary font-semibold mb-3">{member.role}</p>
                  <p className="text-muted-foreground text-sm">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: "10K+", label: "Active Trucks" },
              { number: "50K+", label: "Loads Completed" },
              { number: "4.8★", label: "Average Rating" },
              { number: "30+ Cities", label: "Coverage" },
            ].map((stat, idx) => (
              <div key={idx}>
                <div className="text-4xl font-bold mb-2">{stat.number}</div>
                <p className="text-white/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-foreground mb-4">Join Our Growing Community</h2>
          <p className="text-xl text-muted-foreground mb-8">Be part of Pakistan's logistics revolution.</p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Get In Touch <ArrowRight className="ml-2" size={20} />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}
