import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SpeakyMascot from '../components/SpeakyMascot'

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

const teamMembers = [
  {
    name: 'Laura Llussà',
    role: 'Project Lead & Financial Sustainability',
    bio: 'Economist with MA in EU Trade from LUISS Guido Carli University. Currently at DG Research and Innovation, European Commission. Leads overall coordination and EU institutional navigation.',
    badges: ['EU Policy Expert', 'Project Lead'],
    color: 'teal'
  },
  {
    name: 'Lorena Martín',
    role: 'NLP & AI Interaction Design Lead',
    bio: 'PhD in Computational Linguistics from Stanford University. Former European Parliament staff. Expert in language processing and multilingual systems.',
    badges: ['Stanford PhD', 'NLP Expert'],
    color: 'gold'
  },
  {
    name: 'Dr Will Rowan',
    role: 'Technical Lead & Advisory',
    bio: 'PhD in Computer Vision and AI from the University of York, where he continues as a Postdoctoral Research Fellow. Specialist in machine learning, neural networks, and scalable AI systems. Leads technical architecture, Gen-AI integration, and platform development.',
    badges: ['PhD AI/ML', 'Technical Lead'],
    color: 'blue'
  },
  {
    name: 'Sam Goodger',
    role: 'Policy & Outreach Lead',
    bio: 'Graduate in International Relations with MSc in International Social and Public Policy from LSE. Policy Analyst at the European Policy Centre focusing on AI regulation and social policy.',
    badges: ['LSE Graduate', 'Policy Analyst'],
    color: 'teal'
  }
]

function AboutPage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="section relative">
        <div className="organic-blob organic-blob-teal w-[400px] h-[400px] -top-20 -right-40 animate-pulse-soft" />

        <div className="container-wide px-4">
          <motion.div
            className="max-w-3xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="badge badge-teal mb-4">About Us</span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Empowering citizens to shape{' '}
              <span className="gradient-text">European democracy</span>
            </h1>
            <p className="text-xl text-gray-600">
              We believe every European should be able to participate in democracy,
              regardless of their political literacy or institutional knowledge.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section bg-white">
        <div className="container-wide px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6">
                SpeakEU empowers EU citizens to turn complaints into action by:
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[var(--speaky-teal)] flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <strong className="text-[var(--speaky-blue)]">Guiding</strong>
                    <span className="text-gray-600"> citizens to the right democratic channels and institutions</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[var(--speaky-gold)] flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <strong className="text-[var(--speaky-blue)]">Explaining</strong>
                    <span className="text-gray-600"> participation tools in plain language across all EU official languages</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[var(--speaky-blue)] flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <strong className="text-[var(--speaky-blue)]">Connecting</strong>
                    <span className="text-gray-600"> people facing similar issues for collective impact</span>
                  </div>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="rounded-2xl p-8 shadow-lg" style={{ background: 'linear-gradient(135deg, var(--color-speaky-blue) 0%, var(--color-speaky-blue-dark) 100%)' }}>
                <div className="flex items-center gap-3 mb-6">
                  <SpeakyMascot size={48} variant="light" />
                  <span className="text-2xl font-bold text-white" style={{ fontFamily: 'Fraunces, serif' }}>The Power of Complaining</span>
                </div>
                <p className="text-white/90 text-lg mb-6">
                  We embrace complaining as a legitimate and powerful democratic act.
                  When citizens complain together, across borders, they can achieve change
                  that individual voices cannot.
                </p>
                <blockquote className="border-l-4 border-[var(--speaky-gold)] pl-4 italic text-white/80">
                  "Lobbying works — also for civic purposes."
                  <cite className="block mt-2 not-italic text-sm text-white/70">— The Good Lobby</cite>
                </blockquote>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="section">
        <div className="container-narrow px-4">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Vision</h2>
            <p className="text-2xl text-gray-600 leading-relaxed">
              A Europe where <span className="text-[var(--speaky-teal)] font-semibold">every citizen</span> can
              effectively participate in democracy, regardless of their political literacy
              or institutional knowledge.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section bg-white">
        <div className="container-wide px-4">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet the Team</h2>
            <p className="text-lg text-gray-600">
              An interdisciplinary team united by our concern about the democratic gap in Europe.
              We came together at European Forum Alpbach.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 gap-8"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                variants={fadeInUp}
                className="card group"
              >
                <div className="flex items-start gap-4">
                  {/* Avatar placeholder */}
                  <div
                    className={`w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-bold text-white flex-shrink-0`}
                    style={{
                      background: member.color === 'teal' ? 'var(--speaky-teal)' :
                        member.color === 'gold' ? 'var(--speaky-gold)' : 'var(--speaky-blue)'
                    }}
                  >
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                    <p className="text-[var(--speaky-teal)] font-medium text-sm mb-3">{member.role}</p>
                    <p className="text-gray-600 text-sm mb-3">{member.bio}</p>
                    <div className="flex flex-wrap gap-2">
                      {member.badges.map(badge => (
                        <span
                          key={badge}
                          className={`badge ${
                            member.color === 'teal' ? 'badge-teal' :
                            member.color === 'gold' ? 'badge-gold' : 'badge-blue'
                          }`}
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="section">
        <div className="container-wide px-4">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Partners & Supporters</h2>
            <p className="text-lg text-gray-600">
              We're building with guidance from Europe's leading voices in civic participation
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Alpbach IDEAS */}
            <motion.div
              className="card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[var(--speaky-blue)] to-[var(--speaky-blue-dark)] flex items-center justify-center">
                  <span className="text-white font-bold text-lg">EFA</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Alpbach IDEAS 2025-2026</h3>
                  <span className="badge badge-blue">Selected Programme</span>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                SpeakEU is one of <strong>four selected projects</strong> for the Alpbach IDEAS 2025-2026 cohort.
                This yearlong development programme by the European Forum Alpbach supports aspiring changemakers
                in tackling pressing European challenges.
              </p>
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-sm text-[var(--speaky-blue)] mb-2">What Alpbach Provides:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Collaborative workshops and bootcamps</li>
                  <li>• Access to policymakers, academics, and business leaders</li>
                  <li>• Ongoing mentorship throughout the year</li>
                  <li>• Platform at the annual European Forum Alpbach</li>
                </ul>
              </div>
            </motion.div>

            {/* Prof. Alemanno */}
            <motion.div
              className="card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[var(--speaky-gold)] to-[var(--speaky-gold-dark)] flex items-center justify-center">
                  <span className="text-white font-bold text-lg">AA</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Prof. Alberto Alemanno</h3>
                  <span className="badge badge-gold">Primary Mentor</span>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                Our primary mentor and advisor, Prof. Alemanno is the <strong>founder of The Good Lobby</strong> and
                Jean Monnet Professor of EU Law at HEC Paris and College of Europe. He brings unparalleled
                expertise in EU citizen participation and civic technology.
              </p>
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-sm text-[var(--speaky-gold-dark)] mb-2">Recognition:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Young Global Leader, World Economic Forum</li>
                  <li>• Ashoka Fellow</li>
                  <li>• Social Innovator of the Year, Schwab Foundation</li>
                  <li>• LL.M., Harvard Law School</li>
                </ul>
              </div>
            </motion.div>
          </div>

          {/* The Good Lobby */}
          <motion.div
            className="max-w-3xl mx-auto mt-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="card bg-[var(--speaky-light)] border-2 border-[var(--speaky-teal)]/20">
              <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
                <div className="w-20 h-20 rounded-full bg-[var(--speaky-teal)] flex items-center justify-center flex-shrink-0">
                  <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">The Good Lobby Network</h3>
                  <p className="text-gray-600">
                    Through Prof. Alemanno, we're connected to <strong>The Good Lobby</strong> — a social enterprise
                    that empowers citizens to become citizen lobbyists. Their network provides visibility opportunities
                    and connections to civil society organisations across Europe.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section section-dark">
        <div className="container-narrow px-4">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Join us in bridging the democratic gap
            </h2>
            <p className="text-xl text-white/80 mb-10 max-w-xl mx-auto">
              See how SpeakEU can help transform citizen complaints into collective action.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/demo" className="inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold transition-all duration-300 bg-white text-[var(--speaky-blue)] hover:bg-[var(--speaky-gold)] hover:text-white shadow-xl">
                Try the Demo
                <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link to="/how-it-works" className="inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold transition-all duration-300 bg-transparent text-white border-2 border-white/50 hover:bg-white/10">
                Learn How It Works
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
