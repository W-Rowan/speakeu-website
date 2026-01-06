import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import SpeakyMascot from '../components/SpeakyMascot'
import { matchScenario, exampleConcerns } from '../data/scenarios'

// Typing effect hook
function useTypingEffect(text, speed = 20, enabled = true) {
  const [displayedText, setDisplayedText] = useState('')
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    if (!enabled) {
      setDisplayedText(text)
      setIsComplete(true)
      return
    }

    setDisplayedText('')
    setIsComplete(false)
    let index = 0

    const timer = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1))
        index++
      } else {
        setIsComplete(true)
        clearInterval(timer)
      }
    }, speed)

    return () => clearInterval(timer)
  }, [text, speed, enabled])

  return { displayedText, isComplete }
}

// Progress bar component
function ProgressBar({ current, total, className = '' }) {
  const percentage = (current / total) * 100
  return (
    <div className={`progress-bar ${className}`}>
      <motion.div
        className="progress-bar-fill"
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 1, ease: 'easeOut' }}
      />
    </div>
  )
}

// Step indicator
function StepIndicator({ currentStep, totalSteps }) {
  return (
    <div className="flex items-center gap-2 mb-6">
      {Array.from({ length: totalSteps }).map((_, index) => (
        <div
          key={index}
          className={`h-2 rounded-full transition-all duration-300 ${
            index <= currentStep
              ? 'bg-[var(--speaky-teal)] w-8'
              : 'bg-gray-200 w-2'
          }`}
        />
      ))}
    </div>
  )
}

function DemoPage() {
  const [step, setStep] = useState(0) // 0: input, 1: analyzing, 2: results, 3: details, 4: action, 5: complete
  const [concern, setConcern] = useState('')
  const [scenario, setScenario] = useState(null)
  const [selectedActions, setSelectedActions] = useState(['eci', 'mep'])
  const [showConnections, setShowConnections] = useState(false)
  const inputRef = useRef(null)

  const handleSubmit = (e) => {
    e?.preventDefault()
    if (!concern.trim()) return

    const matched = matchScenario(concern)
    setScenario(matched)
    setStep(1) // analyzing

    // Simulate AI processing
    setTimeout(() => setStep(2), 2500)
  }

  const handleExampleClick = (example) => {
    setConcern(example.text)
    const matched = matchScenario(example.text)
    setScenario(matched)
    setStep(1)
    setTimeout(() => setStep(2), 2500)
  }

  const resetDemo = () => {
    setStep(0)
    setConcern('')
    setScenario(null)
    setSelectedActions(['eci', 'mep'])
    setShowConnections(false)
  }

  const toggleAction = (action) => {
    setSelectedActions(prev =>
      prev.includes(action)
        ? prev.filter(a => a !== action)
        : [...prev, action]
    )
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background decoration */}
      <div className="organic-blob organic-blob-teal w-[600px] h-[600px] -top-40 -right-40 animate-pulse-soft opacity-30" />
      <div className="organic-blob organic-blob-gold w-[400px] h-[400px] bottom-0 -left-40 animate-pulse-soft opacity-20" />

      <div className="container-narrow px-4 py-12 relative z-10">
        {/* Alpha Disclaimer */}
        <motion.div
          className="mb-8 p-4 rounded-xl border-2 border-[var(--speaky-gold)]/30 bg-[var(--speaky-gold)]/5"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-start gap-3">
            <span className="text-2xl">🧪</span>
            <div>
              <p className="font-semibold text-[var(--speaky-gold-dark)]">Alpha Demo</p>
              <p className="text-sm text-gray-600">
                This is a mock-up demonstration of SpeakEU as part of our alpha version.
                Responses are pre-scripted to showcase the platform's potential.
                The full AI-powered experience is coming soon.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex justify-center mb-4">
            <SpeakyMascot size={64} mood={step === 1 ? 'thinking' : step >= 4 ? 'excited' : 'happy'} animate />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            SpeakEU Demo
          </h1>
          <p className="text-gray-600">
            Turn your concerns into democratic action
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {/* Step 0: Input */}
          {step === 0 && (
            <motion.div
              key="input"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-2xl mx-auto"
            >
              <div className="card p-8">
                <h2 className="text-xl font-semibold mb-4 text-center">
                  What issue would you like to address?
                </h2>

                <form onSubmit={handleSubmit}>
                  <textarea
                    ref={inputRef}
                    value={concern}
                    onChange={(e) => setConcern(e.target.value)}
                    placeholder="Describe your concern in your own words..."
                    className="input-field min-h-[120px] resize-none mb-4"
                    autoFocus
                  />

                  <button
                    type="submit"
                    disabled={!concern.trim()}
                    className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Get Guidance
                    <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                </form>

                <div className="mt-8">
                  <p className="text-sm text-gray-500 text-center mb-4">Or try an example:</p>
                  <div className="grid gap-3">
                    {exampleConcerns.map((example) => (
                      <button
                        key={example.scenario}
                        onClick={() => handleExampleClick(example)}
                        className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 hover:bg-[var(--speaky-teal)]/5 border border-transparent hover:border-[var(--speaky-teal)]/20 transition-all text-left group"
                      >
                        <span className="text-2xl">{example.icon}</span>
                        <span className="text-gray-700 group-hover:text-[var(--speaky-blue)]">
                          {example.text}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 1: Analyzing */}
          {step === 1 && (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-2xl mx-auto"
            >
              <div className="card p-8 text-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="w-16 h-16 mx-auto mb-6"
                >
                  <SpeakyMascot size={64} mood="thinking" />
                </motion.div>

                <h2 className="text-xl font-semibold mb-4">
                  Understanding your concern...
                </h2>

                <div className="space-y-3 text-left max-w-md mx-auto">
                  <motion.div
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <div className="w-5 h-5 rounded-full bg-[var(--speaky-teal)] flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-600">Analysing your concern</span>
                  </motion.div>

                  <motion.div
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 }}
                  >
                    <div className="w-5 h-5 rounded-full bg-[var(--speaky-gold)] flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-600">Identifying relevant policy areas</span>
                  </motion.div>

                  <motion.div
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.3 }}
                  >
                    <motion.div
                      className="w-5 h-5 rounded-full bg-[var(--speaky-blue)] flex items-center justify-center"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                    >
                      <div className="w-2 h-2 bg-white rounded-full" />
                    </motion.div>
                    <span className="text-gray-600">Finding the best pathways...</span>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 2: Results */}
          {step === 2 && scenario && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-3xl mx-auto"
            >
              <StepIndicator currentStep={0} totalSteps={4} />

              {/* Analysis Summary */}
              <div className="card p-6 mb-6">
                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <SpeakyMascot size={32} mood="happy" />
                  We identified your concern as:
                </h2>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-[var(--speaky-teal)]/5 rounded-lg p-4">
                    <span className="text-xs text-[var(--speaky-teal)] font-medium uppercase tracking-wide">Issue</span>
                    <p className="font-semibold text-[var(--speaky-blue)] mt-1">{scenario.analysis.concern}</p>
                  </div>
                  <div className="bg-[var(--speaky-gold)]/5 rounded-lg p-4">
                    <span className="text-xs text-[var(--speaky-gold-dark)] font-medium uppercase tracking-wide">Level</span>
                    <p className="font-semibold text-[var(--speaky-blue)] mt-1">{scenario.analysis.level}</p>
                  </div>
                  <div className="bg-[var(--speaky-blue)]/5 rounded-lg p-4">
                    <span className="text-xs text-[var(--speaky-blue)] font-medium uppercase tracking-wide">Goal</span>
                    <p className="font-semibold text-[var(--speaky-blue)] mt-1">{scenario.analysis.goal}</p>
                  </div>
                </div>

                {scenario.honestNote && (
                  <div className="mt-4 p-4 bg-[var(--speaky-gold)]/10 rounded-lg border border-[var(--speaky-gold)]/20">
                    <p className="text-sm text-[var(--speaky-gold-dark)]">
                      <strong>Honest expectation:</strong> {scenario.honestNote}
                    </p>
                  </div>
                )}
              </div>

              {/* Primary Recommendation */}
              <div className="card card-highlight p-6 mb-6">
                <div className="flex items-start justify-between mb-4">
                  <span className="badge badge-teal">Recommended Action</span>
                  {scenario.primaryPathway.daysRemaining && (
                    <span className="text-sm text-gray-500">
                      ⏰ {scenario.primaryPathway.daysRemaining} days remaining
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-bold text-[var(--speaky-blue)] mb-2">
                  {scenario.primaryPathway.name || scenario.primaryPathway.type}
                </h3>
                <p className="text-gray-600 mb-4">{scenario.primaryPathway.description}</p>

                {scenario.primaryPathway.signatures && (
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium">{scenario.primaryPathway.signatures.toLocaleString()} signatures</span>
                      <span className="text-gray-500">{scenario.primaryPathway.threshold.toLocaleString()} needed</span>
                    </div>
                    <ProgressBar current={scenario.primaryPathway.signatures} total={scenario.primaryPathway.threshold} />
                  </div>
                )}

                {scenario.primaryPathway.compensation && (
                  <div className="flex items-center gap-4 mb-4">
                    <div className="px-4 py-2 bg-[var(--speaky-teal)]/10 rounded-lg">
                      <span className="text-sm text-gray-500">Potential compensation</span>
                      <p className="font-bold text-[var(--speaky-teal)]">{scenario.primaryPathway.compensation}</p>
                    </div>
                    <div className="px-4 py-2 bg-[var(--speaky-gold)]/10 rounded-lg">
                      <span className="text-sm text-gray-500">Typical timeframe</span>
                      <p className="font-bold text-[var(--speaky-gold-dark)]">{scenario.primaryPathway.timeframe}</p>
                    </div>
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(3)}
                    className="btn-primary"
                  >
                    Learn More
                  </button>
                  <button
                    onClick={() => setStep(4)}
                    className="btn-secondary"
                  >
                    Take Action
                  </button>
                </div>
              </div>

              {/* Alternative Pathways */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-500 mb-3">Other options you might consider:</h4>
                <div className="grid md:grid-cols-3 gap-3">
                  {scenario.alternativePathways.map((pathway, index) => (
                    <div
                      key={index}
                      className="card p-4 cursor-pointer hover:border-[var(--speaky-teal)]"
                      onClick={() => setStep(3)}
                    >
                      <h5 className="font-medium text-[var(--speaky-blue)] mb-1">{pathway.type}</h5>
                      <p className="text-sm text-gray-500">{pathway.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Connected Users Preview */}
              <button
                onClick={() => setShowConnections(true)}
                className="w-full card p-4 text-left hover:border-[var(--speaky-teal)] transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {scenario.connectedUsers.slice(0, 3).map((user, i) => (
                        <div
                          key={i}
                          className="w-8 h-8 rounded-full bg-white border-2 border-white flex items-center justify-center text-sm shadow-sm"
                        >
                          {user.flag}
                        </div>
                      ))}
                    </div>
                    <span className="text-gray-600">
                      <strong className="text-[var(--speaky-blue)]">{scenario.localCount}</strong> people near you share this concern
                    </span>
                  </div>
                  <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </button>
            </motion.div>
          )}

          {/* Step 3: Details/Education */}
          {step === 3 && scenario && (
            <motion.div
              key="details"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-3xl mx-auto"
            >
              <StepIndicator currentStep={1} totalSteps={4} />

              <button
                onClick={() => setStep(2)}
                className="btn-ghost mb-4"
              >
                <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to recommendations
              </button>

              <div className="card p-8">
                <h2 className="text-2xl font-bold mb-6">
                  What is a {scenario.primaryPathway.type}?
                </h2>

                {scenario.id === 'environmental' && (
                  <div className="space-y-6">
                    <p className="text-lg text-gray-600">
                      Think of it as a <strong>petition with real power</strong>.
                    </p>

                    <p className="text-gray-600">
                      When 1 million EU citizens from at least 7 countries sign an ECI,
                      the European Commission <strong>must officially respond</strong>.
                      They have to consider proposing a new law.
                    </p>

                    <div className="flex items-center justify-around py-6 bg-gray-50 rounded-xl">
                      <div className="text-center">
                        <div className="text-3xl mb-2">📝</div>
                        <span className="text-sm text-gray-500">You sign</span>
                        <p className="font-medium">(5 min)</p>
                      </div>
                      <svg className="w-6 h-6 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                      <div className="text-center">
                        <div className="text-3xl mb-2">📊</div>
                        <span className="text-sm text-gray-500">1M signatures</span>
                        <p className="font-medium">collected</p>
                      </div>
                      <svg className="w-6 h-6 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                      <div className="text-center">
                        <div className="text-3xl mb-2">🏛️</div>
                        <span className="text-sm text-gray-500">Commission</span>
                        <p className="font-medium">responds</p>
                      </div>
                    </div>

                    <div className="p-4 bg-[var(--speaky-teal)]/5 rounded-lg border-l-4 border-[var(--speaky-teal)]">
                      <p className="font-medium text-[var(--speaky-blue)] mb-1">✅ Real impact</p>
                      <p className="text-sm text-gray-600">
                        The ECI on water rights led to the EU committing to universal access to clean water.
                      </p>
                    </div>

                    <div className="p-4 bg-[var(--speaky-gold)]/5 rounded-lg border-l-4 border-[var(--speaky-gold)]">
                      <p className="font-medium text-[var(--speaky-gold-dark)] mb-1">⚠️ Honest expectation</p>
                      <p className="text-sm text-gray-600">
                        The Commission can choose not to propose legislation, but they must explain why publicly.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <span className="text-sm text-gray-500">⏱️ Time to sign</span>
                        <p className="font-semibold">About 5 minutes</p>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <span className="text-sm text-gray-500">📋 What you need</span>
                        <p className="font-semibold">Name, address, ID number</p>
                      </div>
                    </div>
                  </div>
                )}

                {scenario.id === 'consumer' && (
                  <div className="space-y-6">
                    <p className="text-lg text-gray-600">
                      EU Regulation <strong>EC 261/2004</strong> protects airline passengers' rights.
                    </p>

                    <p className="text-gray-600">
                      If your flight is cancelled, you may be entitled to <strong>€250-600 compensation</strong>,
                      depending on the flight distance, plus a refund or re-routing.
                    </p>

                    <div className="p-4 bg-[var(--speaky-teal)]/5 rounded-lg">
                      <p className="font-medium text-[var(--speaky-blue)] mb-3">Compensation amounts:</p>
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <p className="text-2xl font-bold text-[var(--speaky-teal)]">€250</p>
                          <p className="text-sm text-gray-500">Up to 1,500km</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-[var(--speaky-gold)]">€400</p>
                          <p className="text-sm text-gray-500">1,500-3,500km</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-[var(--speaky-blue)]">€600</p>
                          <p className="text-sm text-gray-500">Over 3,500km</p>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-[var(--speaky-gold)]/5 rounded-lg border-l-4 border-[var(--speaky-gold)]">
                      <p className="font-medium text-[var(--speaky-gold-dark)] mb-1">⚠️ Exception</p>
                      <p className="text-sm text-gray-600">
                        Airlines don't have to pay if the cancellation was due to "extraordinary circumstances"
                        (severe weather, strikes, etc.) — but they must still offer a refund.
                      </p>
                    </div>
                  </div>
                )}

                {scenario.id === 'housing' && (
                  <div className="space-y-6">
                    <p className="text-lg text-gray-600">
                      The European Parliament can receive petitions from EU citizens on matters within the EU's fields of activity.
                    </p>

                    <div className="p-4 bg-[var(--speaky-gold)]/5 rounded-lg border-l-4 border-[var(--speaky-gold)]">
                      <p className="font-medium text-[var(--speaky-gold-dark)] mb-1">Important to know</p>
                      <p className="text-sm text-gray-600">
                        Housing policy is primarily a <strong>national competence</strong>. The EU's role is mainly through
                        funding programmes and soft coordination between member states.
                      </p>
                    </div>

                    <p className="text-gray-600">
                      However, petitions can raise awareness, prompt parliamentary questions, and influence
                      how EU funds are directed towards affordable housing.
                    </p>

                    <div className="p-4 bg-[var(--speaky-teal)]/5 rounded-lg">
                      <p className="font-medium text-[var(--speaky-blue)] mb-2">The EU can help through:</p>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• European Social Fund support for housing projects</li>
                        <li>• Regional development funding</li>
                        <li>• Coordination of best practices between countries</li>
                        <li>• Research and policy recommendations</li>
                      </ul>
                    </div>
                  </div>
                )}

                <div className="flex gap-3 mt-8">
                  <button onClick={() => setStep(2)} className="btn-ghost">
                    ← Back
                  </button>
                  <button onClick={() => setStep(4)} className="btn-primary">
                    Ready to Take Action
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 4: Action */}
          {step === 4 && scenario && (
            <motion.div
              key="action"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-3xl mx-auto"
            >
              <StepIndicator currentStep={2} totalSteps={4} />

              <div className="card p-8">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <span className="text-3xl">⚡</span>
                  Take Action
                </h2>

                <p className="text-gray-600 mb-6">
                  We've prepared multiple ways for you to make your voice heard. Select what you'd like to do:
                </p>

                <div className="space-y-3 mb-8">
                  {scenario.primaryPathway.signatures && (
                    <label className="flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all hover:border-[var(--speaky-teal)] has-[:checked]:border-[var(--speaky-teal)] has-[:checked]:bg-[var(--speaky-teal)]/5">
                      <input
                        type="checkbox"
                        checked={selectedActions.includes('eci')}
                        onChange={() => toggleAction('eci')}
                        className="mt-1 w-5 h-5 rounded accent-[var(--speaky-teal)]"
                      />
                      <div>
                        <p className="font-medium">Support "{scenario.primaryPathway.name}"</p>
                        <p className="text-sm text-gray-500">Opens official signature page</p>
                      </div>
                    </label>
                  )}

                  {scenario.mepDraft && (
                    <label className="flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all hover:border-[var(--speaky-teal)] has-[:checked]:border-[var(--speaky-teal)] has-[:checked]:bg-[var(--speaky-teal)]/5">
                      <input
                        type="checkbox"
                        checked={selectedActions.includes('mep')}
                        onChange={() => toggleAction('mep')}
                        className="mt-1 w-5 h-5 rounded accent-[var(--speaky-teal)]"
                      />
                      <div>
                        <p className="font-medium">Send prepared message to your MEP</p>
                        <p className="text-sm text-gray-500">Personalised letter ready to send</p>
                      </div>
                    </label>
                  )}

                  <label className="flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all hover:border-[var(--speaky-teal)] has-[:checked]:border-[var(--speaky-teal)] has-[:checked]:bg-[var(--speaky-teal)]/5">
                    <input
                      type="checkbox"
                      checked={selectedActions.includes('updates')}
                      onChange={() => toggleAction('updates')}
                      className="mt-1 w-5 h-5 rounded accent-[var(--speaky-teal)]"
                    />
                    <div>
                      <p className="font-medium">Subscribe to updates</p>
                      <p className="text-sm text-gray-500">Get notified of progress</p>
                    </div>
                  </label>

                  <label className="flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all hover:border-[var(--speaky-teal)] has-[:checked]:border-[var(--speaky-teal)] has-[:checked]:bg-[var(--speaky-teal)]/5">
                    <input
                      type="checkbox"
                      checked={selectedActions.includes('share')}
                      onChange={() => toggleAction('share')}
                      className="mt-1 w-5 h-5 rounded accent-[var(--speaky-teal)]"
                    />
                    <div>
                      <p className="font-medium">Share on social media</p>
                      <p className="text-sm text-gray-500">Help spread awareness</p>
                    </div>
                  </label>
                </div>

                {/* MEP Message Preview */}
                {selectedActions.includes('mep') && scenario.mepDraft && (
                  <div className="mb-8">
                    <h4 className="font-medium text-gray-700 mb-3">📧 Preview: Message to your MEP</h4>
                    <div className="bg-gray-50 rounded-xl p-4 text-sm">
                      <pre className="whitespace-pre-wrap font-sans text-gray-600">
                        {scenario.mepDraft.body}
                      </pre>
                      <button className="mt-3 text-[var(--speaky-teal)] text-sm font-medium hover:underline">
                        ✏️ Edit message
                      </button>
                    </div>
                  </div>
                )}

                <button
                  onClick={() => setStep(5)}
                  disabled={selectedActions.length === 0}
                  className="btn-primary w-full text-lg py-4 disabled:opacity-50"
                >
                  🚀 Take {selectedActions.length > 1 ? 'All Selected Actions' : 'Action'}
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 5: Complete */}
          {step === 5 && scenario && (
            <motion.div
              key="complete"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-3xl mx-auto"
            >
              <StepIndicator currentStep={3} totalSteps={4} />

              <div className="card p-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className="w-24 h-24 mx-auto mb-6 rounded-full bg-[var(--speaky-teal)] flex items-center justify-center"
                >
                  <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </motion.div>

                <h2 className="text-3xl font-bold mb-4">🎉 You're making a difference!</h2>

                <div className="bg-gray-50 rounded-xl p-6 mb-8 text-left">
                  <p className="font-medium mb-4">Today you:</p>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-3">
                      <span className="text-[var(--speaky-teal)]">✅</span>
                      <span>Learned about {scenario.primaryPathway.type}</span>
                    </li>
                    {selectedActions.includes('eci') && (
                      <li className="flex items-center gap-3">
                        <span className="text-[var(--speaky-teal)]">✅</span>
                        <span>Supported "{scenario.primaryPathway.name}"</span>
                      </li>
                    )}
                    {selectedActions.includes('mep') && (
                      <li className="flex items-center gap-3">
                        <span className="text-[var(--speaky-teal)]">✅</span>
                        <span>Contacted your MEP</span>
                      </li>
                    )}
                    <li className="flex items-center gap-3">
                      <span className="text-[var(--speaky-teal)]">✅</span>
                      <span>Connected with {scenario.localCount} concerned citizens</span>
                    </li>
                  </ul>
                </div>

                <div className="border-t pt-8">
                  <p className="text-gray-600 mb-4">
                    <strong>This is a demo</strong> of what SpeakEU can become.
                  </p>
                  <p className="text-gray-600 mb-8">
                    With support from the Stanford Create+AI Challenge, we'll build the full platform
                    to help millions of Europeans turn their concerns into democratic action.
                  </p>

                  <div className="flex flex-wrap justify-center gap-4 mb-8">
                    <button onClick={resetDemo} className="btn-primary">
                      Try Another Scenario
                    </button>
                    <Link to="/about" className="btn-secondary">
                      Learn About Our Team
                    </Link>
                  </div>

                  <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
                    <span className="flex items-center gap-2">
                      🏆 SpeakEU is part of Alpbach IDEAS 2025-2026
                    </span>
                    <span className="flex items-center gap-2">
                      👥 Mentored by Prof. Alberto Alemanno
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Connections Modal */}
        <AnimatePresence>
          {showConnections && scenario && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
              onClick={() => setShowConnections(false)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                className="card max-w-2xl w-full max-h-[80vh] overflow-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold">🤝 You're not alone</h3>
                  <button
                    onClick={() => setShowConnections(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <p className="text-gray-600 mb-6">
                  {scenario.primaryPathway.signatures?.toLocaleString() || 'Thousands of'} Europeans share your concern.
                  Here are some of them:
                </p>

                <div className="space-y-4">
                  {scenario.connectedUsers.map((user, index) => (
                    <div key={index} className="p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">{user.flag}</span>
                        <div>
                          <span className="font-medium">{user.name}</span>
                          <span className="text-gray-500 text-sm ml-2">{user.region}, {user.country}</span>
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm mb-2">"{user.story}"</p>
                      <span className="badge badge-teal text-xs">{user.action}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-[var(--speaky-teal)]/5 rounded-xl text-center">
                  <p className="font-medium text-[var(--speaky-blue)]">
                    📍 {scenario.localCount} people within 50km of you care about this issue
                  </p>
                </div>

                <button
                  onClick={() => setShowConnections(false)}
                  className="btn-primary w-full mt-6"
                >
                  Continue
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default DemoPage
