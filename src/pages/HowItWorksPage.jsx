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
      staggerChildren: 0.15
    }
  }
}

const euTools = [
  {
    name: 'European Citizens\' Initiative (ECI)',
    description: 'A petition with real power. When 1 million citizens from at least 7 EU countries sign an ECI, the European Commission must officially respond and consider proposing new legislation.',
    impact: 'Can lead to new EU laws',
    timeframe: '12 months to collect signatures',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m6.75 12H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
    color: 'teal'
  },
  {
    name: 'European Parliament Petitions',
    description: 'Submit concerns directly to the European Parliament\'s Committee on Petitions. Any EU citizen can petition on matters within the EU\'s fields of activity.',
    impact: 'Direct parliamentary attention',
    timeframe: 'Ongoing process',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
      </svg>
    ),
    color: 'blue'
  },
  {
    name: 'European Ombudsman',
    description: 'Report maladministration by EU institutions. The Ombudsman investigates complaints about poor administration — unfairness, discrimination, abuse of power, or failure to reply.',
    impact: 'Administrative accountability',
    timeframe: 'Investigation within 1 year',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-2.031.352 5.988 5.988 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.97zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 01-2.031.352 5.989 5.989 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.97z" />
      </svg>
    ),
    color: 'gold'
  },
  {
    name: 'SOLVIT',
    description: 'Free service helping citizens resolve cross-border problems caused by misapplication of EU law by national authorities. Perfect for issues like recognising qualifications or social security.',
    impact: 'Practical problem resolution',
    timeframe: '10-week target resolution',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    color: 'teal'
  }
]

const journeySteps = [
  {
    step: 1,
    title: 'Share Your Concern',
    description: 'Tell us what\'s bothering you in plain language. No need to know the legal jargon or which institution to contact.',
    example: '"Pesticides are killing bees near my farm and I\'m worried about my crops and the environment."',
    speakyMood: 'happy'
  },
  {
    step: 2,
    title: 'AI Analysis',
    description: 'Our AI understands your concern, identifies the relevant policy areas, and determines whether it\'s an EU or national matter.',
    features: ['Issue classification', 'Competence mapping', 'Policy domain identification'],
    speakyMood: 'thinking'
  },
  {
    step: 3,
    title: 'Pathway Recommendations',
    description: 'Receive personalised guidance on the most effective democratic channels for your specific concern.',
    features: ['Ranked options', 'Clear explanations', 'Success likelihood'],
    speakyMood: 'happy'
  },
  {
    step: 4,
    title: 'Step-by-Step Guidance',
    description: 'Follow clear, jargon-free instructions tailored to your chosen pathway. We explain what to expect and how long it takes.',
    features: ['Plain language', 'Time estimates', 'Required documents'],
    speakyMood: 'happy'
  },
  {
    step: 5,
    title: 'Connect & Act',
    description: 'Join others who share your concern. Sign existing initiatives, contact MEPs with pre-drafted messages, or start collective action.',
    features: ['Community connection', 'Pre-drafted messages', 'Progress tracking'],
    speakyMood: 'excited'
  }
]

function HowItWorksPage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="section relative">
        <div className="organic-blob organic-blob-gold w-[400px] h-[400px] -top-20 -left-40 animate-pulse-soft" />

        <div className="container-wide px-4">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="badge badge-gold mb-4">How It Works</span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              From frustration to{' '}
              <span className="gradient-text">democratic action</span>
            </h1>
            <p className="text-xl text-gray-600">
              SpeakEU guides you through the EU's participation tools using AI that understands
              your concerns and speaks your language.
            </p>
          </motion.div>
        </div>
      </section>

      {/* User Journey Section */}
      <section className="section bg-white">
        <div className="container-wide px-4">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Your Journey</h2>
            <p className="text-lg text-gray-600">
              Five simple steps from describing your concern to taking meaningful action
            </p>
          </motion.div>

          <div className="relative max-w-4xl mx-auto">
            {/* Connecting line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[var(--speaky-teal)] via-[var(--speaky-gold)] to-[var(--speaky-blue)] hidden md:block" style={{ transform: 'translateX(-50%)' }} />

            {journeySteps.map((item, index) => (
              <motion.div
                key={item.step}
                className={`relative flex items-start gap-6 mb-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                {/* Step number (mobile) / Center point (desktop) */}
                <div className="flex-shrink-0 md:absolute md:left-1/2 md:transform md:-translate-x-1/2 z-10">
                  <div className="w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center border-4 border-[var(--speaky-teal)]">
                    <SpeakyMascot size={40} mood={item.speakyMood} />
                  </div>
                </div>

                {/* Content card */}
                <div className={`flex-grow md:w-[calc(50%-4rem)] ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                  <div className="card md:mt-4">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="badge badge-teal">Step {item.step}</span>
                      <h3 className="text-xl font-semibold">{item.title}</h3>
                    </div>
                    <p className="text-gray-600 mb-4">{item.description}</p>

                    {item.example && (
                      <div className="bg-gray-50 rounded-lg p-4 italic text-gray-500 text-sm">
                        {item.example}
                      </div>
                    )}

                    {item.features && (
                      <div className="flex flex-wrap gap-2">
                        {item.features.map(feature => (
                          <span key={feature} className="badge badge-blue">{feature}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-[calc(50%-4rem)]" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EU Tools Section */}
      <section className="section">
        <div className="container-wide px-4">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              EU Participation Tools
            </h2>
            <p className="text-lg text-gray-600">
              The European Union has created powerful tools for citizens to participate in democracy.
              SpeakEU helps you find and use the right one for your concern.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 gap-8"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {euTools.map((tool) => (
              <motion.div
                key={tool.name}
                variants={fadeInUp}
                className="card group"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 text-white`}
                    style={{
                      background: tool.color === 'teal' ? 'var(--speaky-teal)' :
                        tool.color === 'gold' ? 'var(--speaky-gold)' : 'var(--speaky-blue)'
                    }}
                  >
                    {tool.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{tool.name}</h3>
                    <p className="text-gray-600 text-sm mb-4">{tool.description}</p>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-[var(--speaky-teal)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        <span className="text-gray-500">{tool.impact}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-[var(--speaky-gold)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-gray-500">{tool.timeframe}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* AI Approach Section */}
      <section className="section bg-white">
        <div className="container-wide px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="badge badge-blue mb-4">Our AI Approach</span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Human-centred AI for democratic participation
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                We use Generative AI responsibly to make democracy more accessible, not to replace
                human judgment or decision-making.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[var(--speaky-teal)]/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[var(--speaky-teal)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Multilingual Understanding</h4>
                    <p className="text-gray-600 text-sm">Understand concerns in all 24 EU official languages, including colloquial expressions.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[var(--speaky-gold)]/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[var(--speaky-gold)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Transparent Reasoning</h4>
                    <p className="text-gray-600 text-sm">Users always understand why we recommend specific pathways — no black box decisions.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[var(--speaky-blue)]/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[var(--speaky-blue)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">User Agency</h4>
                    <p className="text-gray-600 text-sm">AI recommends, users decide. You're always in control of your democratic participation.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[var(--speaky-teal)]/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[var(--speaky-teal)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Privacy First</h4>
                    <p className="text-gray-600 text-sm">Your concerns are yours. We don't share personal data with third parties.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Decorative card showing AI analysis */}
              <div className="card bg-gradient-to-br from-gray-50 to-white p-8">
                <div className="flex items-center gap-3 mb-6">
                  <SpeakyMascot size={40} mood="thinking" />
                  <span className="text-lg font-semibold text-[var(--speaky-blue)]">AI Analysis</span>
                </div>

                <div className="space-y-4">
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <span className="text-xs text-gray-400 uppercase tracking-wide">Your concern</span>
                    <p className="text-gray-600 mt-1 italic">"My flight was cancelled and I can't get a refund"</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="h-0.5 flex-grow bg-gradient-to-r from-[var(--speaky-teal)] to-transparent rounded"></div>
                    <span className="text-xs text-gray-400">Processing</span>
                    <div className="h-0.5 flex-grow bg-gradient-to-l from-[var(--speaky-gold)] to-transparent rounded"></div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-[var(--speaky-teal)]/5 rounded-lg p-3">
                      <span className="text-xs text-[var(--speaky-teal)] font-medium">Issue Type</span>
                      <p className="text-sm font-semibold text-[var(--speaky-blue)]">Consumer Rights</p>
                    </div>
                    <div className="bg-[var(--speaky-gold)]/5 rounded-lg p-3">
                      <span className="text-xs text-[var(--speaky-gold-dark)] font-medium">Competence</span>
                      <p className="text-sm font-semibold text-[var(--speaky-blue)]">EU Level</p>
                    </div>
                  </div>

                  <div className="bg-[var(--speaky-blue)]/5 rounded-lg p-4">
                    <span className="text-xs text-[var(--speaky-blue)] font-medium">Recommended Pathway</span>
                    <p className="text-sm font-semibold text-[var(--speaky-blue)] mt-1">EU Passenger Rights + SOLVIT</p>
                    <p className="text-xs text-gray-500 mt-2">EC 261/2004 guarantees compensation for cancellations</p>
                  </div>
                </div>
              </div>

              {/* Floating decorative elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-[var(--speaky-gold)]/20 blur-xl" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-[var(--speaky-teal)]/20 blur-xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* What We're Not Section */}
      <section className="section">
        <div className="container-narrow px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Honest Expectations</h2>
            <p className="text-lg text-gray-600">We believe in transparency about what SpeakEU can and cannot do</p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 gap-6"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[
              { label: 'Not a legal advice service', desc: 'We provide information and guidance, not legal counsel' },
              { label: 'Not a lobbying organisation', desc: 'We enable citizen action, we don\'t advocate positions' },
              { label: 'Not a petition platform', desc: 'We guide you to existing platforms, not replace them' },
              { label: 'Not political', desc: 'We don\'t take sides on policy debates' },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                variants={fadeInUp}
                className="flex items-start gap-4 p-4 rounded-xl bg-white"
              >
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-[var(--speaky-blue)]">{item.label}</h4>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </motion.div>
            ))}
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
              Ready to see it in action?
            </h2>
            <p className="text-xl text-white/80 mb-10 max-w-xl mx-auto">
              Try our interactive demo and experience how SpeakEU transforms concerns into democratic action.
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

export default HowItWorksPage
