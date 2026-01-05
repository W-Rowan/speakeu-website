import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { SpeakyHero } from '../components/SpeakyMascot'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

function LandingPage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        {/* Background Blobs */}
        <div className="organic-blob organic-blob-teal w-[500px] h-[500px] -top-20 -right-20 animate-pulse-soft" />
        <div className="organic-blob organic-blob-gold w-[300px] h-[300px] top-1/2 -left-20 animate-pulse-soft" style={{ animationDelay: '2s' }} />

        <div className="container-wide px-4 py-20 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="badge badge-teal mb-6"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                Alpbach IDEAS 2025-2026
              </motion.div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
                Turn complaints into{' '}
                <span className="gradient-text">action</span>
              </h1>

              <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-lg">
                SpeakEU uses AI to help you participate in European democracy.
                Describe your concern — we'll show you how to make your voice heard.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/demo" className="btn-primary text-lg px-8 py-4">
                  Try the Demo
                  <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
                <Link to="/how-it-works" className="btn-secondary text-lg px-8 py-4">
                  Learn More
                </Link>
              </div>
            </motion.div>

            {/* Right - Speaky Mascot */}
            <motion.div
              className="flex justify-center lg:justify-end"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <SpeakyHero size={320} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="section bg-white relative">
        <div className="container-wide px-4">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              The Democratic Gap
            </h2>
            <p className="text-lg text-gray-600">
              The EU has powerful tools for citizen participation — but almost nobody knows they exist.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            {/* Stat Cards */}
            <motion.div variants={fadeInUp} className="card text-center group">
              <div className="text-5xl font-bold mb-3" style={{ color: 'var(--speaky-teal)', fontFamily: 'Fraunces, serif' }}>
                2.4%
              </div>
              <p className="text-gray-600 mb-2">
                of EU citizens know about the European Citizens' Initiative
              </p>
              <span className="text-sm text-gray-400">YouGov Survey, 2021</span>
            </motion.div>

            <motion.div variants={fadeInUp} className="card text-center group">
              <div className="text-5xl font-bold mb-3" style={{ color: 'var(--speaky-gold)', fontFamily: 'Fraunces, serif' }}>
                10
              </div>
              <p className="text-gray-600 mb-2">
                initiatives out of 133 have reached 1 million signatures since 2012
              </p>
              <span className="text-sm text-gray-400">European Commission</span>
            </motion.div>

            <motion.div variants={fadeInUp} className="card text-center group">
              <div className="text-5xl font-bold mb-3" style={{ color: 'var(--speaky-blue)', fontFamily: 'Fraunces, serif' }}>
                450M
              </div>
              <p className="text-gray-600 mb-2">
                EU citizens who could participate but don't know how
              </p>
              <span className="text-sm text-gray-400">Potential impact</span>
            </motion.div>
          </motion.div>

          {/* Quote */}
          <motion.blockquote
            className="max-w-2xl mx-auto mt-16 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-xl italic text-gray-600 mb-4">
              "Democratic tools exist but remain inaccessible. Citizens often don't know which institution is relevant or how to support existing initiatives."
            </p>
            <cite className="text-gray-500 not-italic">— The Good Lobby Research</cite>
          </motion.blockquote>
        </div>
      </section>

      {/* Solution Section */}
      <section className="section relative">
        <div className="organic-blob organic-blob-blue w-[400px] h-[400px] -bottom-40 right-0 animate-pulse-soft" />

        <div className="container-wide px-4">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How SpeakEU Works
            </h2>
            <p className="text-lg text-gray-600">
              Three simple steps to go from frustration to action
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8 relative"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            {/* Connecting line (desktop) */}
            <div className="hidden md:block absolute top-16 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-[var(--speaky-teal)] via-[var(--speaky-gold)] to-[var(--speaky-blue)]" />

            {/* Step 1 */}
            <motion.div variants={fadeInUp} className="card relative">
              <div className="w-12 h-12 rounded-full bg-[var(--speaky-teal)] text-white flex items-center justify-center text-xl font-bold mb-6 relative z-10">
                1
              </div>
              <h3 className="text-xl font-semibold mb-3">Describe Your Concern</h3>
              <p className="text-gray-600">
                Tell us what's bothering you in your own words, in any EU language. No jargon needed.
              </p>
              <div className="mt-4 p-3 bg-gray-50 rounded-lg text-sm italic text-gray-500">
                "Pesticides are killing bees near my farm..."
              </div>
            </motion.div>

            {/* Step 2 */}
            <motion.div variants={fadeInUp} className="card relative">
              <div className="w-12 h-12 rounded-full bg-[var(--speaky-gold)] text-white flex items-center justify-center text-xl font-bold mb-6 relative z-10">
                2
              </div>
              <h3 className="text-xl font-semibold mb-3">Get Personalised Guidance</h3>
              <p className="text-gray-600">
                Our AI analyses your concern and recommends the most effective democratic channels.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="badge badge-teal">Citizens' Initiative</span>
                <span className="badge badge-blue">Petition</span>
                <span className="badge badge-gold">MEP Contact</span>
              </div>
            </motion.div>

            {/* Step 3 */}
            <motion.div variants={fadeInUp} className="card relative">
              <div className="w-12 h-12 rounded-full bg-[var(--speaky-blue)] text-white flex items-center justify-center text-xl font-bold mb-6 relative z-10">
                3
              </div>
              <h3 className="text-xl font-semibold mb-3">Take Action & Connect</h3>
              <p className="text-gray-600">
                Follow step-by-step guidance and connect with others who share your concern.
              </p>
              <div className="mt-4 flex -space-x-2">
                {['🇪🇸', '🇩🇪', '🇫🇷', '🇮🇹', '🇵🇱'].map((flag, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-white border-2 border-white flex items-center justify-center text-sm shadow-md"
                  >
                    {flag}
                  </div>
                ))}
                <div className="w-8 h-8 rounded-full bg-[var(--speaky-teal)] text-white text-xs flex items-center justify-center border-2 border-white shadow-md">
                  +847K
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link to="/how-it-works" className="btn-ghost text-lg">
              Learn more about the process
              <svg className="w-5 h-5 ml-2 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Credibility Section */}
      <section className="section bg-white">
        <div className="container-wide px-4">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Backed by Experts
            </h2>
            <p className="text-lg text-gray-600">
              We're building with guidance from Europe's leading voices in civic participation
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            {/* Alpbach Card */}
            <motion.div variants={fadeInUp} className="card card-highlight">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-xl bg-[var(--speaky-blue)]/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-8 h-8" style={{ color: 'var(--speaky-blue)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Alpbach IDEAS 2025-2026</h3>
                  <p className="text-gray-600 mb-3">
                    Selected for the prestigious European Forum Alpbach yearlong programme supporting changemakers tackling Europe's challenges.
                  </p>
                  <span className="badge badge-blue">1 of 4 Projects Selected</span>
                </div>
              </div>
            </motion.div>

            {/* Alemanno Card */}
            <motion.div variants={fadeInUp} className="card card-highlight">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-xl bg-[var(--speaky-gold)]/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-8 h-8" style={{ color: 'var(--speaky-gold)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Prof. Alberto Alemanno</h3>
                  <p className="text-gray-600 mb-3">
                    Mentored by the founder of The Good Lobby and Jean Monnet Professor of EU Law at HEC Paris & College of Europe.
                  </p>
                  <span className="badge badge-gold">Primary Mentor & Advisor</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Team Preview */}
          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-600 mb-4">
              Built by an interdisciplinary team from Stanford, LSE, and EU institutions
            </p>
            <Link to="/about" className="btn-secondary">
              Meet the Team
              <svg className="w-4 h-4 ml-2 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section section-dark relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="container-narrow px-4 relative z-10">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Ready to make your voice heard?
            </h2>
            <p className="text-xl text-white/80 mb-10 max-w-xl mx-auto">
              Try our interactive demo and see how SpeakEU can help you turn your concerns into democratic action.
            </p>
            <Link to="/demo" className="inline-flex items-center justify-center px-10 py-5 rounded-full font-semibold text-lg transition-all duration-300 bg-white text-[var(--speaky-blue)] hover:bg-[var(--speaky-gold)] hover:text-white shadow-xl hover:shadow-2xl hover:-translate-y-1">
              Try the Demo
              <svg className="w-5 h-5 ml-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default LandingPage
