import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

function TermsPage() {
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
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms of Service</h1>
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
                  Welcome to SpeakEU. These Terms of Service ("Terms") govern your access to and use of the SpeakEU website at speakeu.eu and our civic engagement platform ("Service"). By accessing or using our Service, you agree to be bound by these Terms.
                </p>
                <p className="mb-4">
                  Please read these Terms carefully. If you do not agree with any part of these Terms, you may not use our Service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>2. About SpeakEU</h2>
                <p className="mb-4">
                  SpeakEU is an AI-powered civic assistant platform designed to help EU citizens understand and access democratic participation tools. Our Service provides:
                </p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li>Information about EU participation mechanisms</li>
                  <li>Guidance on relevant democratic tools for specific concerns</li>
                  <li>Educational resources about EU institutions and processes</li>
                  <li>Connection to official EU participation channels</li>
                </ul>
                <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg mb-4">
                  <p className="text-amber-800">
                    <strong>Important:</strong> SpeakEU is currently in alpha development. Features shown in our demo are simulations and may not reflect the final product functionality.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>3. User Eligibility</h2>
                <p className="mb-4">
                  To use our Service, you must:
                </p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li>Be at least 16 years of age</li>
                  <li>Have the legal capacity to enter into these Terms</li>
                  <li>Not be prohibited from using the Service under applicable laws</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>4. Acceptable Use</h2>
                <p className="mb-4">
                  You agree to use our Service only for lawful purposes and in accordance with these Terms. You must not:
                </p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li>Use the Service for any illegal or unauthorised purpose</li>
                  <li>Attempt to gain unauthorised access to any part of the Service</li>
                  <li>Interfere with or disrupt the Service or servers</li>
                  <li>Submit false, misleading, or fraudulent information</li>
                  <li>Use the Service to harass, abuse, or harm others</li>
                  <li>Impersonate any person or entity</li>
                  <li>Use automated systems or software to extract data from the Service</li>
                  <li>Circumvent any security measures or access controls</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>5. Intellectual Property</h2>
                <p className="mb-4">
                  All content, features, and functionality of the Service, including but not limited to text, graphics, logos, icons, images, software, and the SpeakEU and Speaky branding, are owned by SpeakEU or our licensors and are protected by intellectual property laws.
                </p>
                <p className="mb-4">
                  You are granted a limited, non-exclusive, non-transferable licence to access and use the Service for personal, non-commercial purposes. You may not:
                </p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li>Copy, modify, or distribute any part of the Service</li>
                  <li>Use our trademarks or branding without written permission</li>
                  <li>Create derivative works based on the Service</li>
                  <li>Reverse engineer or attempt to extract source code</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>6. User Content</h2>
                <p className="mb-4">
                  When you submit content to our Service (such as civic concerns or feedback), you:
                </p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li>Retain ownership of your original content</li>
                  <li>Grant us a non-exclusive licence to use, process, and display such content to provide the Service</li>
                  <li>Represent that you have the right to submit such content</li>
                  <li>Agree that we may anonymise and aggregate your content for research and improvement purposes</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>7. Information Accuracy and Limitations</h2>
                <div className="bg-gray-50 border border-gray-200 p-4 rounded-lg mb-4">
                  <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--color-speaky-blue)' }}>Not Legal Advice</h3>
                  <p>
                    SpeakEU provides general information about EU democratic participation tools. This information does not constitute legal advice. For specific legal matters, please consult a qualified legal professional.
                  </p>
                </div>

                <div className="bg-gray-50 border border-gray-200 p-4 rounded-lg mb-4">
                  <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--color-speaky-blue)' }}>AI-Generated Content</h3>
                  <p>
                    Our Service uses artificial intelligence to analyse concerns and provide guidance. While we strive for accuracy, AI-generated recommendations may contain errors or may not be suitable for your specific situation. Always verify information with official EU sources.
                  </p>
                </div>

                <div className="bg-gray-50 border border-gray-200 p-4 rounded-lg mb-4">
                  <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--color-speaky-blue)' }}>Third-Party Links</h3>
                  <p>
                    Our Service contains links to third-party websites, including official EU institution websites. We are not responsible for the content or practices of these external sites.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>8. Disclaimer of Warranties</h2>
                <p className="mb-4">
                  THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO:
                </p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li>Merchantability or fitness for a particular purpose</li>
                  <li>Accuracy, reliability, or completeness of information</li>
                  <li>Uninterrupted, error-free, or secure operation</li>
                  <li>Correction of defects or errors</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>9. Limitation of Liability</h2>
                <p className="mb-4">
                  To the maximum extent permitted by applicable law, SpeakEU and its team members shall not be liable for:
                </p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li>Any indirect, incidental, special, consequential, or punitive damages</li>
                  <li>Loss of profits, data, use, goodwill, or other intangible losses</li>
                  <li>Any damages arising from your use of or inability to use the Service</li>
                  <li>Any outcomes from democratic participation actions taken based on our guidance</li>
                </ul>
                <p className="mb-4">
                  Nothing in these Terms excludes or limits liability for death or personal injury caused by negligence, fraud, or any other liability that cannot be excluded by law.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>10. Indemnification</h2>
                <p className="mb-4">
                  You agree to indemnify, defend, and hold harmless SpeakEU and its team members from any claims, damages, losses, liabilities, and expenses (including reasonable legal fees) arising from:
                </p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li>Your use of the Service</li>
                  <li>Your violation of these Terms</li>
                  <li>Your violation of any third-party rights</li>
                  <li>Any content you submit to the Service</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>11. Service Modifications</h2>
                <p className="mb-4">
                  We reserve the right to modify, suspend, or discontinue any part of the Service at any time, with or without notice. We shall not be liable to you or any third party for any modification, suspension, or discontinuation of the Service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>12. Changes to Terms</h2>
                <p className="mb-4">
                  We may update these Terms from time to time. We will notify you of material changes by posting the updated Terms on this page and updating the "Last updated" date. Your continued use of the Service after such changes constitutes acceptance of the new Terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>13. Governing Law and Jurisdiction</h2>
                <p className="mb-4">
                  These Terms shall be governed by and construed in accordance with the laws of the European Union and the Member State in which SpeakEU is established, without regard to conflict of law provisions.
                </p>
                <p className="mb-4">
                  Any disputes arising from these Terms or your use of the Service shall be subject to the exclusive jurisdiction of the courts in the relevant Member State, without prejudice to your rights under applicable consumer protection laws to bring proceedings in your country of residence.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>14. Severability</h2>
                <p className="mb-4">
                  If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions shall continue in full force and effect. The invalid or unenforceable provision shall be modified to the minimum extent necessary to make it valid and enforceable.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>15. Entire Agreement</h2>
                <p className="mb-4">
                  These Terms, together with our <Link to="/privacy" className="text-[var(--color-speaky-teal)] hover:underline">Privacy Policy</Link>, constitute the entire agreement between you and SpeakEU regarding the Service and supersede all prior agreements and understandings.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-speaky-blue)' }}>16. Contact Us</h2>
                <p className="mb-4">
                  If you have any questions about these Terms, please contact us:
                </p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="mb-1"><strong>Email:</strong> <a href="mailto:hello@speakeu.eu" className="text-[var(--color-speaky-teal)] hover:underline">hello@speakeu.eu</a></p>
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

export default TermsPage
