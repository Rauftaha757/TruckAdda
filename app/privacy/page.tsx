"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function PrivacyPage() {
  return (
    <>
      <Header />

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-foreground mb-8">Privacy Policy</h1>

          <div className="prose prose-sm max-w-none text-muted-foreground space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-3">1. Information We Collect</h2>
              <p>
                TruckAdda collects information you provide directly, such as when you create an account, post a load, or
                contact us. This includes name, email, phone number, vehicle information, and banking details.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-3">2. How We Use Your Information</h2>
              <p>
                We use your information to provide, maintain, and improve our services, process transactions, send
                service updates, and detect fraud. Your data is never sold to third parties without your explicit
                consent.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-3">3. Data Security</h2>
              <p>
                We implement industry-standard encryption and security measures to protect your personal data. However,
                no method is 100% secure, and we encourage you to use strong passwords and protect your account
                information.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-3">4. Your Rights</h2>
              <p>
                You have the right to access, update, or delete your personal information at any time. Contact us to
                exercise these rights. You can also opt out of marketing communications.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-3">5. Cookies</h2>
              <p>
                We use cookies to enhance your browsing experience. You can manage cookie preferences through your
                browser settings. Disabling cookies may affect some platform features.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-3">6. Third-Party Links</h2>
              <p>
                Our website may contain links to third-party sites. We're not responsible for their privacy practices.
                Please review their policies before sharing information.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-3">7. Changes to This Policy</h2>
              <p>
                We may update this policy occasionally. We'll notify you of significant changes via email or a prominent
                notice on our website. Your continued use means acceptance of changes.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-3">8. Contact Us</h2>
              <p>For privacy concerns, contact us at privacy@truckadda.pk or call +92 (0) 300 PRIVACY.</p>
            </div>

            <p className="text-sm pt-6 text-muted-foreground">Last updated: November 2025</p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
