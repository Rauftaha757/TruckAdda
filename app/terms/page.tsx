"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function TermsPage() {
  return (
    <>
      <Header />

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-foreground mb-8">Terms & Conditions</h1>

          <div className="prose prose-sm max-w-none text-muted-foreground space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-3">1. Acceptance of Terms</h2>
              <p>
                By accessing and using TruckAdda, you accept and agree to be bound by these terms and conditions. If you
                disagree with any part, you may not use our service.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-3">2. User Responsibilities</h2>
              <p>
                Users must be at least 18 years old and provide accurate information. You're responsible for maintaining
                confidentiality of your account credentials and all activities under your account. You agree to comply
                with all applicable laws and regulations.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-3">3. Platform Rules</h2>
              <p>
                Users must not engage in illegal activities, harassment, fraud, or misrepresentation. TruckAdda reserves
                the right to suspend or terminate accounts violating these rules.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-3">4. Fees and Payment</h2>
              <p>
                TruckAdda charges a commission on completed loads. Payment terms and rates are displayed before
                accepting a load. By accepting, you agree to these terms.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-3">5. Limitation of Liability</h2>
              <p>
                TruckAdda is provided "as is". We're not liable for indirect, incidental, or consequential damages. Our
                liability is limited to the amount you've paid us in the past 12 months.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-3">6. Dispute Resolution</h2>
              <p>
                Disputes are resolved through our support team first. If unresolved, both parties agree to submit to
                arbitration under Pakistani law before pursuing legal action.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-3">7. Intellectual Property</h2>
              <p>
                TruckAdda owns all platform content, design, and functionality. You may not reproduce or distribute our
                content without permission.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-3">8. Changes to Terms</h2>
              <p>
                We may update these terms. Significant changes will be communicated to you. Continued use means
                acceptance of updated terms.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-3">9. Termination</h2>
              <p>
                We may terminate your account for violation of these terms or legal requirements. Termination doesn't
                release you from fees owed to TruckAdda.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-3">10. Contact</h2>
              <p>For questions about these terms, contact legal@truckadda.pk.</p>
            </div>

            <p className="text-sm pt-6 text-muted-foreground">Last updated: November 2025</p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
