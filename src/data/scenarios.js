// Pre-scripted demo scenarios for SpeakEU
// These simulate AI responses without requiring actual API calls

export const scenarios = {
  environmental: {
    id: 'environmental',
    triggers: ['pesticide', 'bee', 'bees', 'pollinator', 'farm', 'environment', 'pollution', 'climate', 'biodiversity', 'nature', 'wildlife'],
    analysis: {
      concern: 'Pesticide impact on agriculture and biodiversity',
      level: 'EU environmental policy',
      areas: ['Common Agricultural Policy', 'Biodiversity protection', 'Environmental standards'],
      goal: 'Policy change at EU level'
    },
    primaryPathway: {
      type: 'European Citizens\' Initiative',
      name: 'Save Bees and Farmers',
      description: 'This initiative calls for EU action to protect pollinators and support sustainable farming. It directly addresses your concern about pesticides.',
      signatures: 847234,
      threshold: 1000000,
      daysRemaining: 127,
      url: 'https://europa.eu/citizens-initiative'
    },
    alternativePathways: [
      {
        type: 'Petition to European Parliament',
        description: 'Share your concern directly with elected officials',
        icon: 'parliament'
      },
      {
        type: 'Contact Your MEP',
        description: 'Send a personalised message to your representative',
        icon: 'email'
      },
      {
        type: 'Public Consultation',
        description: 'Participate in ongoing EU policy consultations',
        icon: 'consultation'
      }
    ],
    connectedUsers: [
      {
        name: 'Maria G.',
        country: 'Spain',
        flag: '🇪🇸',
        region: 'Andalusia',
        story: 'Pesticides destroyed half my olive grove. I signed the Save Bees initiative and now I\'m organising locally with other farmers.',
        action: 'Supported Save Bees initiative'
      },
      {
        name: 'Klaus M.',
        country: 'Germany',
        flag: '🇩🇪',
        region: 'Bavaria',
        story: 'I\'m a beekeeper. We\'ve lost 40% of our colonies in the last 5 years. I contacted my MEP and they\'re now asking questions in Parliament.',
        action: 'Contacted MEP'
      },
      {
        name: 'Amélie D.',
        country: 'France',
        flag: '🇫🇷',
        region: 'Provence',
        story: 'I\'m a teacher. My students and I ran a project on local bee populations and we all signed together.',
        action: 'Signed ECI with class'
      }
    ],
    mepDraft: {
      subject: 'Concern about pesticide impact on agriculture and biodiversity',
      body: `Dear [MEP Name],

As your constituent in [Your region], I am writing to express my concern about the impact of pesticides on agriculture and biodiversity in our region.

I farm near [Your location] and have witnessed significant decline in bee populations, which directly affects my crops and livelihood.

I urge you to:
• Support stronger EU pesticide regulations
• Back the "Save Bees and Farmers" initiative
• Advocate for sustainable agriculture funding

Thank you for representing our interests in Brussels.

Sincerely,
[Your name]`
    },
    localCount: 23
  },

  consumer: {
    id: 'consumer',
    triggers: ['flight', 'airline', 'refund', 'cancel', 'compensation', 'passenger', 'travel', 'delayed', 'luggage', 'baggage', 'booking'],
    analysis: {
      concern: 'Airline compensation and passenger rights',
      level: 'EU consumer protection',
      areas: ['Passenger Rights Regulation (EC 261/2004)', 'Consumer protection', 'Cross-border services'],
      goal: 'Individual rights enforcement'
    },
    primaryPathway: {
      type: 'EU Passenger Rights Complaint',
      name: 'Claim under EC 261/2004',
      description: 'EU law guarantees compensation of €250-600 for cancelled flights, depending on distance. You may be entitled to immediate compensation.',
      compensation: '€250 - €600',
      timeframe: '6-8 weeks typical resolution',
      url: 'https://europa.eu/youreurope/citizens/travel/passenger-rights/air/index_en.htm'
    },
    alternativePathways: [
      {
        type: 'SOLVIT',
        description: 'Free EU service for cross-border disputes with public authorities',
        icon: 'solvit'
      },
      {
        type: 'European Consumer Centre',
        description: 'Free advice for cross-border consumer issues',
        icon: 'consumer'
      },
      {
        type: 'National Enforcement Body',
        description: 'File complaint with your national aviation authority',
        icon: 'authority'
      }
    ],
    connectedUsers: [
      {
        name: 'Thomas B.',
        country: 'Belgium',
        flag: '🇧🇪',
        region: 'Brussels',
        story: 'My flight was cancelled last minute. Used the EU complaint form and got €400 compensation within 6 weeks.',
        action: 'Received €400 compensation'
      },
      {
        name: 'Sofia R.',
        country: 'Italy',
        flag: '🇮🇹',
        region: 'Milan',
        story: 'The airline ignored my emails for months. SOLVIT helped me get my refund when nothing else worked.',
        action: 'Resolved via SOLVIT'
      },
      {
        name: 'Henrik L.',
        country: 'Sweden',
        flag: '🇸🇪',
        region: 'Stockholm',
        story: 'Didn\'t know about my rights until I found this. EU regulations are powerful if you know how to use them.',
        action: 'Claimed full compensation'
      }
    ],
    mepDraft: null,
    localCount: 156
  },

  housing: {
    id: 'housing',
    triggers: ['housing', 'rent', 'apartment', 'flat', 'afford', 'landlord', 'tenant', 'home', 'accommodation', 'mortgage', 'eviction', 'young people'],
    analysis: {
      concern: 'Housing affordability and access',
      level: 'Primarily national competence (with EU coordination)',
      areas: ['Housing policy (national)', 'EU Social Fund', 'Youth policies', 'Regional development'],
      goal: 'Mixed - national and EU level engagement'
    },
    primaryPathway: {
      type: 'Petition to European Parliament',
      name: 'Housing Affordability Petition',
      description: 'While housing is primarily a national responsibility, the EU Parliament can address cross-border aspects and call for EU coordination on housing policy.',
      note: 'The EU has limited direct competence on housing, but can influence through funding and coordination.',
      url: 'https://www.europarl.europa.eu/petitions'
    },
    alternativePathways: [
      {
        type: 'National Housing Authorities',
        description: 'Housing policy is primarily decided at national level',
        icon: 'national'
      },
      {
        type: 'EU Social Fund Projects',
        description: 'Support affordable housing initiatives in your region',
        icon: 'fund'
      },
      {
        type: 'Join Housing Advocacy Groups',
        description: 'Connect with organisations working on housing rights',
        icon: 'group'
      }
    ],
    connectedUsers: [
      {
        name: 'Emma K.',
        country: 'Netherlands',
        flag: '🇳🇱',
        region: 'Amsterdam',
        story: 'Rent doubled in 5 years. I joined a tenant\'s union and we\'re now campaigning for rent controls.',
        action: 'Joined tenant union'
      },
      {
        name: 'Miguel S.',
        country: 'Portugal',
        flag: '🇵🇹',
        region: 'Lisbon',
        story: 'Started a petition about housing for young people. Got 10,000 signatures and met with our national housing minister.',
        action: 'Started national petition'
      },
      {
        name: 'Anna W.',
        country: 'Poland',
        flag: '🇵🇱',
        region: 'Warsaw',
        story: 'Connected with housing activists across Europe through EU networks. We\'re sharing strategies that work.',
        action: 'Cross-border networking'
      }
    ],
    honestNote: 'Housing policy is primarily a national competence. The EU\'s role is mainly through funding and soft coordination. For direct impact, we recommend also engaging with your national and local authorities.',
    mepDraft: {
      subject: 'Concern about housing affordability for young people',
      body: `Dear [MEP Name],

As a young person in [Your region], I am writing about the housing affordability crisis affecting our generation.

While I understand housing is primarily a national competence, I believe the EU can play a role through:
• Increased European Social Fund support for affordable housing
• Better coordination of housing policies across member states
• Addressing speculation in housing markets

I would appreciate knowing your position on EU action to support housing affordability.

Thank you for your time.

Sincerely,
[Your name]`
    },
    localCount: 89
  }
}

// Function to match user input to a scenario
export function matchScenario(input) {
  const lowercaseInput = input.toLowerCase()

  for (const [key, scenario] of Object.entries(scenarios)) {
    for (const trigger of scenario.triggers) {
      if (lowercaseInput.includes(trigger)) {
        return scenario
      }
    }
  }

  // Default to environmental if no match
  return scenarios.environmental
}

// Example concerns for the demo
export const exampleConcerns = [
  {
    icon: '🐝',
    text: 'Pesticides are killing bees near my farm',
    scenario: 'environmental'
  },
  {
    icon: '✈️',
    text: 'My flight was cancelled and I can\'t get a refund',
    scenario: 'consumer'
  },
  {
    icon: '🏠',
    text: 'Housing costs are impossible for young people',
    scenario: 'housing'
  }
]
