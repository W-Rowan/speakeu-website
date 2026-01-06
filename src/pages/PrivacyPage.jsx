import { motion } from 'framer-motion'

function PrivacyPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen"
    >
      {/* Hero */}
      <section className="section bg-gradient-to-br from-[var(--color-speaky-light)] to-white">
        <div className="container-narrow px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-lg text-gray-600">
              Last updated: 6 January 2026
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="section bg-white">
        <div className="container-narrow px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="prose prose-lg max-w-none"
            style={{ color: 'var(--color-speaky-dark)' }}
          >
            <div className="space-y-8">
              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>1. Introduction</h2>
                <p className="mb-4">
                  SpeakEU ("we", "our", or "us") is committed to protecting your privacy and ensuring the security of your personal data. This Privacy Policy explains how we collect, use, store, and protect your information when you use our website at speakeu.eu and our civic engagement platform.
                </p>
                <p className="mb-4">
                  We process personal data in accordance with the General Data Protection Regulation (GDPR) (EU) 2016/679 and other applicable data protection laws.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>2. Data Controller</h2>
                <p className="mb-4">
                  The data controller responsible for your personal data is:
                </p>
                <div className="bg-gray-50 p-4 rounded-lg mb-4">
                  <p className="mb-1"><strong>SpeakEU</strong></p>
                  <p className="mb-1">Email: privacy@speakeu.eu</p>
                </div>
                <p>
                  For any questions regarding this Privacy Policy or our data processing practices, please contact us at the email address above.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>3. Data We Collect</h2>

                <h3 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-speaky-blue)' }}>3.1 Information You Provide</h3>
                <p className="mb-4">When you use our demo or contact us, we may collect:</p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li>Contact information (email address, name) when you voluntarily provide it</li>
                  <li>Civic concerns and issues you describe when using our platform</li>
                  <li>Any other information you choose to provide to us</li>
                </ul>

                <h3 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-speaky-blue)' }}>3.2 Automatically Collected Information</h3>
                <p className="mb-4">When you visit our website, we may automatically collect:</p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li>Technical information such as browser type, operating system, and device type</li>
                  <li>Usage data including pages visited, time spent on pages, and navigation patterns</li>
                  <li>IP address (anonymised where possible)</li>
                </ul>

                <h3 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-speaky-blue)' }}>3.3 Demo Data</h3>
                <p className="mb-4">
                  Our current demo is a simulation and does not transmit your input to any external servers or AI systems. All processing occurs locally in your browser. When our full platform launches, any data processing will be clearly communicated and consent obtained.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>4. How We Use Your Data</h2>
                <p className="mb-4">We process your personal data for the following purposes:</p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li><strong>Service delivery:</strong> To provide our civic engagement assistance and match you with relevant democratic participation tools</li>
                  <li><strong>Communication:</strong> To respond to your enquiries and provide support</li>
                  <li><strong>Improvement:</strong> To analyse usage patterns and improve our services</li>
                  <li><strong>Legal compliance:</strong> To comply with applicable laws and regulations</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>5. Legal Basis for Processing</h2>
                <p className="mb-4">Under the GDPR, we process your personal data based on the following legal grounds:</p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li><strong>Consent (Article 6(1)(a)):</strong> Where you have given explicit consent for specific processing activities</li>
                  <li><strong>Contract performance (Article 6(1)(b)):</strong> Where processing is necessary to provide you with our services</li>
                  <li><strong>Legitimate interests (Article 6(1)(f)):</strong> Where processing is necessary for our legitimate interests, such as improving our services, provided these do not override your fundamental rights</li>
                  <li><strong>Legal obligation (Article 6(1)(c)):</strong> Where we are required to process data to comply with legal obligations</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>6. Data Sharing</h2>
                <p className="mb-4">We do not sell your personal data. We may share your data with:</p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li><strong>Service providers:</strong> Third-party providers who assist us in operating our platform (e.g., hosting providers), under strict data processing agreements</li>
                  <li><strong>Legal authorities:</strong> When required by law or to protect our legal rights</li>
                  <li><strong>EU institutions:</strong> Only when you explicitly choose to submit a complaint or petition through our platform, and with your informed consent</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>7. International Transfers</h2>
                <p className="mb-4">
                  We primarily store and process data within the European Economic Area (EEA). If any data is transferred outside the EEA, we ensure appropriate safeguards are in place, such as Standard Contractual Clauses approved by the European Commission.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>8. Data Retention</h2>
                <p className="mb-4">
                  We retain personal data only for as long as necessary to fulfil the purposes for which it was collected, unless a longer retention period is required by law. Specifically:
                </p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li>Account data: Retained while your account is active and for 12 months after deletion request</li>
                  <li>Usage analytics: Anonymised and aggregated after 26 months</li>
                  <li>Communication records: Retained for 3 years for legal compliance</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>9. Your Rights Under GDPR</h2>
                <p className="mb-4">You have the following rights regarding your personal data:</p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li><strong>Right of access:</strong> Request a copy of your personal data</li>
                  <li><strong>Right to rectification:</strong> Request correction of inaccurate data</li>
                  <li><strong>Right to erasure:</strong> Request deletion of your data ("right to be forgotten")</li>
                  <li><strong>Right to restrict processing:</strong> Request limitation of how we use your data</li>
                  <li><strong>Right to data portability:</strong> Receive your data in a structured, machine-readable format</li>
                  <li><strong>Right to object:</strong> Object to processing based on legitimate interests</li>
                  <li><strong>Right to withdraw consent:</strong> Withdraw consent at any time where processing is based on consent</li>
                </ul>
                <p className="mb-4">
                  To exercise any of these rights, please contact us at <a href="mailto:privacy@speakeu.eu" className="text-[var(--color-speaky-teal)] hover:underline">privacy@speakeu.eu</a>. We will respond within 30 days.
                </p>
                <p>
                  You also have the right to lodge a complaint with a supervisory authority. You can contact the data protection authority in your country of residence, or the authority in the country where the alleged infringement occurred.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>10. Cookies and Tracking</h2>
                <p className="mb-4">
                  Our website uses essential cookies necessary for the functioning of the site. We may also use:
                </p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li><strong>Essential cookies:</strong> Required for basic site functionality (no consent required)</li>
                  <li><strong>Analytics cookies:</strong> To understand how visitors use our site (with your consent)</li>
                </ul>
                <p className="mb-4">
                  You can control cookies through your browser settings. Disabling certain cookies may affect site functionality.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>11. Security Measures</h2>
                <p className="mb-4">
                  We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, alteration, disclosure, or destruction. These include:
                </p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li>Encryption of data in transit using TLS/SSL</li>
                  <li>Regular security assessments and updates</li>
                  <li>Access controls and authentication measures</li>
                  <li>Staff training on data protection</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>12. Children's Privacy</h2>
                <p className="mb-4">
                  Our services are not directed at children under the age of 16. We do not knowingly collect personal data from children. If you believe we have inadvertently collected data from a child, please contact us immediately.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>13. Changes to This Policy</h2>
                <p className="mb-4">
                  We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the "Last updated" date. We encourage you to review this policy periodically.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>14. Contact Us</h2>
                <p className="mb-4">
                  If you have any questions about this Privacy Policy or our data practices, please contact us:
                </p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="mb-1"><strong>Email:</strong> <a href="mailto:privacy@speakeu.eu" className="text-[var(--color-speaky-teal)] hover:underline">privacy@speakeu.eu</a></p>
                  <p><strong>Website:</strong> <a href="https://speakeu.eu" className="text-[var(--color-speaky-teal)] hover:underline">speakeu.eu</a></p>
                </div>
              </section>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  )
}

export default PrivacyPage
