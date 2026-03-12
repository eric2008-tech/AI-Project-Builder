// ============================================================
// AI PROJECT BUILDER — Intelligence Engine
// Simulates AI-powered project generation, startup creation,
// and innovation scoring based on user input ideas.
// ============================================================

// --- SPELL CORRECTION ENGINE ---
const commonMisspellings: Record<string, string> = {
  'sclaire': 'scolaire', 'scolare': 'scolaire', 'scolair': 'scolaire',
  'geston': 'gestion', 'gestin': 'gestion', 'gestoin': 'gestion',
  'platfome': 'plateforme', 'plteforme': 'plateforme', 'plateform': 'plateforme',
  'aplicaton': 'application', 'aplication': 'application', 'applicaton': 'application',
  'developement': 'development', 'developpement': 'développement',
  'inteligence': 'intelligence', 'inteligent': 'intelligent',
  'artifical': 'artificial', 'artificel': 'artificiel',
  'managment': 'management', 'managemnt': 'management',
  'systeme': 'système', 'systme': 'système',
  'anlyse': 'analyse', 'analye': 'analyse', 'anlysis': 'analysis',
  'donne': 'donnée', 'donnes': 'données', 'donnee': 'donnée',
  'utlisateur': 'utilisateur', 'utilisatur': 'utilisateur',
  'automatisation': 'automatisation', 'automatisaton': 'automatisation',
  'reccomandation': 'recommandation', 'recommandaton': 'recommandation',
  'scolarite': 'scolarité', 'employe': 'employé', 'securite': 'sécurité',
  'reseau': 'réseau', 'reseaux': 'réseaux',
  'ecommerce': 'e-commerce', 'ecomerce': 'e-commerce',
  'helth': 'health', 'healt': 'health', 'healht': 'health',
  'finace': 'finance', 'financ': 'finance',
  'educaton': 'education', 'educatin': 'education',
  'environement': 'environment', 'environnement': 'environnement',
  'reconaissance': 'reconnaissance', 'reconaissanc': 'reconnaissance',
  'predicton': 'prediction', 'predictin': 'prediction', 'prédiction': 'prédiction',
  'chatbot': 'chatbot', 'chatbots': 'chatbots',
  'machin': 'machine', 'lerning': 'learning', 'learnig': 'learning',
  'detction': 'detection', 'detecton': 'détection',
  'optimisation': 'optimisation', 'optimisaton': 'optimisation',
  'visualisation': 'visualisation', 'visualisaton': 'visualisation',
  'notification': 'notification', 'notificaton': 'notification',
  'authentification': 'authentification', 'authentificaton': 'authentification',
  'note': 'notes', 'not': 'note',
};

export function correctIdea(idea: string): string {
  let corrected = idea;
  Object.entries(commonMisspellings).forEach(([wrong, right]) => {
    const regex = new RegExp(`\\b${wrong}\\b`, 'gi');
    corrected = corrected.replace(regex, right);
  });
  // Capitalize first letter
  corrected = corrected.charAt(0).toUpperCase() + corrected.slice(1);
  // Ensure period at end
  if (!corrected.endsWith('.') && !corrected.endsWith('!') && !corrected.endsWith('?')) {
    corrected += '.';
  }
  return corrected;
}

// --- KEYWORD EXTRACTION ---
interface DomainInfo {
  domain: string;
  keywords: string[];
  technologies: string[];
  features: string[];
  targetUsers: string[];
  businessModels: string[];
}

const domainDatabase: DomainInfo[] = [
  {
    domain: 'education',
    keywords: ['education', 'école', 'scolaire', 'école', 'étudiant', 'cours', 'apprentissage', 'learning', 'school', 'student', 'note', 'notes', 'scolarité', 'formation', 'enseignement', 'university', 'université', 'exam', 'training', 'teacher', 'bulletin', 'académique'],
    technologies: ['Python', 'Flask', 'PostgreSQL', 'Redis', 'Docker', 'React', 'TailwindCSS', 'Celery', 'SQLAlchemy', 'JWT Authentication'],
    features: ['User authentication & role management', 'Interactive dashboard with analytics', 'Real-time notifications system', 'Report generation & export (PDF/CSV)', 'RESTful API architecture', 'Data visualization charts', 'Search & filtering system', 'Multi-language support'],
    targetUsers: ['Students', 'Teachers', 'School administrators', 'Parents', 'Educational institutions'],
    businessModels: ['Freemium SaaS model', 'Per-seat licensing for institutions', 'Premium features subscription', 'White-label solutions for schools'],
  },
  {
    domain: 'health',
    keywords: ['health', 'santé', 'médical', 'medical', 'patient', 'doctor', 'hospital', 'hôpital', 'diagnostic', 'symptom', 'maladie', 'disease', 'pharma', 'clinic', 'clinique', 'soins', 'care', 'wellness', 'fitness', 'mental'],
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'TensorFlow', 'Docker', 'React', 'HIPAA Compliance Tools', 'HL7/FHIR Standards', 'Redis', 'Kubernetes'],
    features: ['Secure patient data management', 'AI-powered diagnostic assistance', 'Appointment scheduling system', 'Electronic health records (EHR)', 'Telemedicine video integration', 'Prescription management', 'Health analytics dashboard', 'HIPAA-compliant data encryption'],
    targetUsers: ['Healthcare professionals', 'Patients', 'Hospital administrators', 'Clinics', 'Pharmacies'],
    businessModels: ['B2B SaaS for healthcare providers', 'Per-patient pricing model', 'Enterprise licensing', 'Partnership with insurance companies'],
  },
  {
    domain: 'finance',
    keywords: ['finance', 'fintech', 'bank', 'banque', 'payment', 'paiement', 'money', 'argent', 'invest', 'trading', 'crypto', 'budget', 'comptabilité', 'accounting', 'facture', 'invoice', 'expense', 'dépense', 'portfolio'],
    technologies: ['Python', 'Django', 'PostgreSQL', 'Stripe API', 'Plaid API', 'Redis', 'Celery', 'React', 'Docker', 'AWS Lambda'],
    features: ['Secure payment processing', 'Real-time transaction tracking', 'Budget management tools', 'Financial reporting & analytics', 'Multi-currency support', 'Automated invoicing', 'Fraud detection system', 'Bank account integration'],
    targetUsers: ['Individual users', 'Small businesses', 'Accountants', 'Financial advisors', 'Freelancers'],
    businessModels: ['Transaction fee model', 'Freemium with premium analytics', 'Monthly subscription plans', 'Enterprise B2B contracts'],
  },
  {
    domain: 'ecommerce',
    keywords: ['ecommerce', 'e-commerce', 'shop', 'boutique', 'vente', 'sell', 'product', 'produit', 'marketplace', 'store', 'magasin', 'commande', 'order', 'panier', 'cart', 'livraison', 'delivery', 'catalogue'],
    technologies: ['Python', 'Django', 'PostgreSQL', 'Stripe', 'Elasticsearch', 'Redis', 'Celery', 'React', 'Docker', 'AWS S3'],
    features: ['Product catalog management', 'Shopping cart & checkout', 'Payment gateway integration', 'Inventory management system', 'Order tracking & shipping', 'Customer review system', 'Recommendation engine', 'Admin analytics dashboard'],
    targetUsers: ['Online shoppers', 'E-commerce businesses', 'Retailers', 'Marketplace vendors', 'Drop-shippers'],
    businessModels: ['Commission per transaction', 'Subscription for sellers', 'Premium store features', 'Advertising & promoted listings'],
  },
  {
    domain: 'ai',
    keywords: ['ai', 'ia', 'intelligence artificielle', 'artificial intelligence', 'machine learning', 'deep learning', 'neural', 'nlp', 'chatbot', 'automation', 'automatisation', 'prediction', 'prédiction', 'reconnaissance', 'recognition', 'model', 'modèle', 'gpt', 'llm'],
    technologies: ['Python', 'FastAPI', 'TensorFlow', 'PyTorch', 'Hugging Face Transformers', 'OpenAI API', 'LangChain', 'PostgreSQL', 'Docker', 'Kubernetes'],
    features: ['Natural language processing pipeline', 'Model training & fine-tuning', 'Real-time inference API', 'Data preprocessing pipeline', 'Model performance monitoring', 'A/B testing framework', 'User feedback integration', 'Automated retraining system'],
    targetUsers: ['Data scientists', 'ML engineers', 'Business analysts', 'Developers', 'Research teams'],
    businessModels: ['API usage-based pricing', 'Enterprise AI solutions', 'Freemium with compute limits', 'Consulting & custom model development'],
  },
  {
    domain: 'social',
    keywords: ['social', 'réseau', 'network', 'community', 'communauté', 'chat', 'message', 'forum', 'profil', 'profile', 'friend', 'ami', 'post', 'publication', 'partage', 'share', 'follow', 'like', 'comment'],
    technologies: ['Python', 'Django', 'PostgreSQL', 'Redis', 'WebSocket', 'React', 'Firebase', 'Docker', 'Elasticsearch', 'AWS'],
    features: ['User profiles & authentication', 'News feed algorithm', 'Real-time messaging', 'Content sharing & media upload', 'Notification system', 'Friend/follow system', 'Content moderation tools', 'Privacy & security settings'],
    targetUsers: ['General users', 'Content creators', 'Communities', 'Businesses', 'Influencers'],
    businessModels: ['Advertising revenue', 'Premium subscription features', 'In-app purchases', 'Data analytics services'],
  },
  {
    domain: 'environment',
    keywords: ['environment', 'environnement', 'green', 'vert', 'ecology', 'écologie', 'carbon', 'carbone', 'energy', 'énergie', 'renewable', 'sustainability', 'durable', 'climate', 'climat', 'pollution', 'recycling', 'recyclage', 'waste', 'déchet'],
    technologies: ['Python', 'Flask', 'PostgreSQL', 'Pandas', 'Scikit-learn', 'Plotly', 'Docker', 'React', 'Leaflet.js', 'IoT Sensors API'],
    features: ['Carbon footprint calculator', 'Environmental data visualization', 'IoT sensor data integration', 'Sustainability reporting', 'Predictive environmental analytics', 'Resource consumption tracking', 'Community engagement features', 'Regulatory compliance tools'],
    targetUsers: ['Environmental organizations', 'Government agencies', 'Businesses', 'Researchers', 'Eco-conscious individuals'],
    businessModels: ['B2B sustainability consulting', 'SaaS for compliance tracking', 'Government contracts', 'Carbon credit marketplace'],
  },
  {
    domain: 'hr',
    keywords: ['hr', 'rh', 'employé', 'employee', 'recrutement', 'recruitment', 'hiring', 'talent', 'salaire', 'salary', 'payroll', 'congé', 'leave', 'performance', 'onboarding', 'workforce', 'staff', 'personnel'],
    technologies: ['Python', 'Django', 'PostgreSQL', 'Redis', 'Celery', 'React', 'Docker', 'Elasticsearch', 'SendGrid API', 'Chart.js'],
    features: ['Employee management system', 'Recruitment pipeline tracker', 'Payroll processing', 'Leave management system', 'Performance review tools', 'Onboarding workflows', 'HR analytics dashboard', 'Document management'],
    targetUsers: ['HR managers', 'Recruiters', 'Company executives', 'Employees', 'Staffing agencies'],
    businessModels: ['Per-employee SaaS pricing', 'Enterprise licensing', 'Freemium for small teams', 'Add-on modules marketplace'],
  },
  {
    domain: 'logistics',
    keywords: ['logistics', 'logistique', 'transport', 'fleet', 'flotte', 'tracking', 'suivi', 'warehouse', 'entrepôt', 'supply', 'chain', 'chaîne', 'route', 'delivery', 'shipping', 'expédition', 'inventory', 'stock'],
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Celery', 'React', 'Leaflet.js', 'Docker', 'Google Maps API', 'RabbitMQ'],
    features: ['Real-time fleet tracking', 'Route optimization engine', 'Warehouse management system', 'Shipment tracking portal', 'Automated dispatch system', 'Inventory forecasting', 'Delivery scheduling', 'Performance analytics'],
    targetUsers: ['Logistics companies', 'Warehouse managers', 'Fleet operators', 'E-commerce businesses', 'Supply chain managers'],
    businessModels: ['Per-shipment pricing', 'Monthly SaaS subscription', 'Enterprise contracts', 'Integration marketplace'],
  },
  {
    domain: 'general',
    keywords: [],
    technologies: ['Python', 'Flask', 'PostgreSQL', 'Redis', 'Docker', 'React', 'TailwindCSS', 'Celery', 'SQLAlchemy', 'JWT Authentication'],
    features: ['User authentication & authorization', 'Interactive dashboard', 'RESTful API architecture', 'Data management system', 'Search & filtering', 'Notification system', 'Analytics & reporting', 'Admin panel'],
    targetUsers: ['End users', 'Administrators', 'Business owners', 'Developers', 'Teams'],
    businessModels: ['SaaS subscription model', 'Freemium with premium features', 'Enterprise licensing', 'Usage-based pricing'],
  },
];

function detectDomain(idea: string): DomainInfo {
  const lowerIdea = idea.toLowerCase();
  let bestMatch: DomainInfo | null = null;
  let bestScore = 0;

  for (const domain of domainDatabase) {
    if (domain.domain === 'general') continue;
    let score = 0;
    for (const keyword of domain.keywords) {
      if (lowerIdea.includes(keyword.toLowerCase())) {
        score += keyword.length; // Longer keyword matches are more specific
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = domain;
    }
  }

  return bestMatch || domainDatabase[domainDatabase.length - 1];
}

function generateProjectName(idea: string): string {
  const lower = idea.toLowerCase();
  const names: string[] = [];

  if (lower.includes('note') || lower.includes('scolaire') || lower.includes('école')) {
    names.push('EduTrack', 'SchoolNote Pro', 'AcademicHub', 'GradeFlow', 'EduManager');
  } else if (lower.includes('health') || lower.includes('santé') || lower.includes('médical')) {
    names.push('MedFlow', 'HealthPulse', 'CareConnect', 'VitalTrack', 'MedAssist AI');
  } else if (lower.includes('finance') || lower.includes('budget') || lower.includes('bank')) {
    names.push('FinTrack', 'BudgetWise', 'MoneyFlow', 'WealthPilot', 'FinanceHub');
  } else if (lower.includes('ecommerce') || lower.includes('e-commerce') || lower.includes('shop') || lower.includes('boutique')) {
    names.push('ShopEngine', 'MarketPulse', 'CartFlow', 'StoreFront AI', 'CommerceHub');
  } else if (lower.includes('ai') || lower.includes('intelligence') || lower.includes('machine') || lower.includes('chatbot')) {
    names.push('AIForge', 'IntelliEngine', 'SmartCore', 'NeuralHub', 'AI Catalyst');
  } else if (lower.includes('social') || lower.includes('réseau') || lower.includes('community') || lower.includes('chat')) {
    names.push('ConnectHub', 'SocialPulse', 'CommunityForge', 'LinkSphere', 'ChatFlow');
  } else if (lower.includes('environment') || lower.includes('écologie') || lower.includes('carbon') || lower.includes('green')) {
    names.push('EcoTrack', 'GreenPulse', 'CarbonWise', 'SustainHub', 'EcoSphere');
  } else if (lower.includes('hr') || lower.includes('employé') || lower.includes('recrutement') || lower.includes('talent')) {
    names.push('TalentFlow', 'HRPulse', 'RecruitHub', 'PeopleForge', 'StaffWise');
  } else if (lower.includes('logist') || lower.includes('transport') || lower.includes('livraison') || lower.includes('warehouse')) {
    names.push('LogiTrack', 'FleetPulse', 'SupplyFlow', 'RouteWise', 'ShipEngine');
  } else {
    names.push('ProjectForge', 'SmartBuilder', 'InnovatePro', 'AppCore', 'TechPulse');
  }

  return names[Math.floor(Math.random() * names.length)];
}

function improveIdea(idea: string): string {
  const corrected = correctIdea(idea);
  const lower = idea.toLowerCase();

  // Build improved version
  const improvements: string[] = [];

  if (lower.includes('gestion') || lower.includes('management') || lower.includes('manage')) {
    improvements.push('comprehensive management platform');
  }
  if (lower.includes('note') || lower.includes('scolaire') || lower.includes('école')) {
    improvements.push('enabling educational institutions to manage grades, report cards, and academic tracking for students with real-time analytics and parent access');
  }
  if (lower.includes('health') || lower.includes('santé')) {
    improvements.push('empowering healthcare professionals with intelligent tools for patient management, diagnostics, and care coordination');
  }
  if (lower.includes('finance') || lower.includes('budget')) {
    improvements.push('providing intelligent financial tracking, budgeting, and analytics tools for individuals and businesses');
  }
  if (lower.includes('ai') || lower.includes('intelligence')) {
    improvements.push('leveraging cutting-edge artificial intelligence to automate complex tasks and deliver intelligent insights');
  }

  if (improvements.length === 0) {
    return `A comprehensive digital platform that ${corrected.toLowerCase().replace(/\.$/, '')} with modern architecture, intuitive user interface, and scalable infrastructure designed for production deployment.`;
  }

  return `A ${improvements.join(', ')}, built with modern architecture and scalable infrastructure.`;
}

// --- PROJECT BUILDER ---
export interface ProjectResult {
  correctedIdea: string;
  improvedIdea: string;
  projectName: string;
  description: string;
  features: string[];
  technologies: string[];
  structure: string;
  readme: string;
}

export function generateProject(idea: string): ProjectResult {
  const domain = detectDomain(idea);
  const corrected = correctIdea(idea);
  const improved = improveIdea(idea);
  const projectName = generateProjectName(idea);
  const projectSlug = projectName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

  const description = `${projectName} is ${improved.charAt(0).toLowerCase() + improved.slice(1)} This project provides a robust, production-ready solution with clean architecture, comprehensive API, and modern user interface.`;

  const features = [
    ...domain.features.slice(0, 6),
    'Comprehensive error handling & logging',
    'Unit & integration test suite',
  ];

  const structure = `${projectSlug}/
│
├── app.py                    # Application entry point
├── config.py                 # Configuration management
├── requirements.txt          # Python dependencies
├── README.md                 # Project documentation
├── .env.example              # Environment variables template
├── .gitignore                # Git ignore rules
│
├── api/
│   ├── __init__.py
│   ├── routes.py             # API route definitions
│   ├── middleware.py          # Request middleware
│   └── validators.py         # Input validation
│
├── models/
│   ├── __init__.py
│   ├── user.py               # User model
│   ├── base.py               # Base model class
│   └── ${domain.domain}.py              # Domain-specific models
│
├── services/
│   ├── __init__.py
│   ├── auth_service.py       # Authentication logic
│   ├── ${domain.domain}_service.py     # Core business logic
│   └── notification.py       # Notification service
│
├── utils/
│   ├── __init__.py
│   ├── helpers.py            # Utility functions
│   ├── constants.py          # Application constants
│   └── decorators.py         # Custom decorators
│
├── templates/
│   ├── base.html             # Base template
│   ├── index.html            # Main page
│   └── dashboard.html        # Dashboard view
│
├── static/
│   ├── css/
│   │   └── style.css         # Stylesheet
│   └── js/
│       └── app.js            # Frontend logic
│
└── tests/
    ├── __init__.py
    ├── test_api.py            # API tests
    ├── test_models.py         # Model tests
    └── test_services.py       # Service tests`;

  const readme = `# ${projectName}

${description}

## 🚀 Features

${features.map(f => `- ${f}`).join('\n')}

## 🛠️ Technologies

${domain.technologies.map(t => `- ${t}`).join('\n')}

## 📦 Installation

\`\`\`bash
# Clone the repository
git clone https://github.com/username/${projectSlug}.git
cd ${projectSlug}

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\\Scripts\\activate

# Install dependencies
pip install -r requirements.txt

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration

# Run the application
python app.py
\`\`\`

## 🌐 Access

Open your browser and navigate to:
\`\`\`
http://localhost:5000
\`\`\`

## 📄 License

MIT License — feel free to use and modify.`;

  return {
    correctedIdea: corrected,
    improvedIdea: improved,
    projectName,
    description,
    features,
    technologies: domain.technologies,
    structure,
    readme,
  };
}

// --- STARTUP GENERATOR ---
export interface StartupResult {
  correctedIdea: string;
  improvedIdea: string;
  startupName: string;
  productDescription: string;
  mission: string;
  solution: string;
  features: string[];
  targetUsers: string[];
  technologies: string[];
  businessModel: string[];
}

export function generateStartup(idea: string): StartupResult {
  const domain = detectDomain(idea);
  const corrected = correctIdea(idea);
  const improved = improveIdea(idea);
  const projectName = generateProjectName(idea);

  const missionTemplates = [
    `To democratize access to ${domain.domain} technology by providing intelligent, user-friendly solutions that empower organizations and individuals to achieve their goals more efficiently.`,
    `To revolutionize the ${domain.domain} industry with innovative AI-powered tools that simplify complex processes and drive measurable results.`,
    `To build the future of ${domain.domain} by combining cutting-edge technology with human-centered design, making powerful tools accessible to everyone.`,
  ];

  const solutionTemplates = [
    `${projectName} provides an all-in-one platform that addresses the key challenges in ${domain.domain}. Our solution combines intelligent automation, intuitive design, and powerful analytics to transform how users interact with their data and workflows. By leveraging modern AI and cloud technologies, we deliver a scalable, reliable, and secure platform that grows with our users' needs.`,
    `${projectName} solves critical pain points in ${domain.domain} through a unified, intelligent platform. We eliminate manual processes, reduce errors, and provide actionable insights that drive better decision-making. Our solution is designed for ease of use while maintaining enterprise-grade security and scalability.`,
  ];

  return {
    correctedIdea: corrected,
    improvedIdea: improved,
    startupName: projectName,
    productDescription: `${projectName} is an innovative ${domain.domain} platform that ${improved.charAt(0).toLowerCase() + improved.slice(1)} Our product combines cutting-edge technology with intuitive design to deliver a seamless user experience that drives real results.`,
    mission: missionTemplates[Math.floor(Math.random() * missionTemplates.length)],
    solution: solutionTemplates[Math.floor(Math.random() * solutionTemplates.length)],
    features: domain.features,
    targetUsers: domain.targetUsers,
    technologies: domain.technologies,
    businessModel: domain.businessModels,
  };
}

// --- INNOVATION SCORER ---
export interface InnovationResult {
  correctedIdea: string;
  improvedIdea: string;
  originality: number;
  utility: number;
  impact: number;
  feasibility: number;
  overallScore: number;
  analysis: string;
  breakdown: {
    category: string;
    score: number;
    explanation: string;
  }[];
}

export function scoreInnovation(idea: string): InnovationResult {
  const corrected = correctIdea(idea);
  const improved = improveIdea(idea);
  const domain = detectDomain(idea);
  const lower = idea.toLowerCase();

  // Calculate scores based on idea characteristics
  let originality = 5;
  let utility = 6;
  let impact = 5;
  let feasibility = 7;

  // Boost originality for AI/innovative keywords
  const innovativeKeywords = ['ai', 'intelligence', 'machine learning', 'blockchain', 'quantum', 'vr', 'ar', 'iot', 'autonomous', 'neural', 'deep learning', 'nlp', 'generative'];
  innovativeKeywords.forEach(kw => {
    if (lower.includes(kw)) originality = Math.min(10, originality + 1.5);
  });

  // Boost utility for solving real problems
  const utilityKeywords = ['gestion', 'management', 'automatisation', 'automation', 'tracking', 'suivi', 'analyse', 'analysis', 'optimize', 'optimiser', 'monitor', 'alert'];
  utilityKeywords.forEach(kw => {
    if (lower.includes(kw)) utility = Math.min(10, utility + 0.8);
  });

  // Boost impact for large-scale domains
  const impactKeywords = ['santé', 'health', 'education', 'éducation', 'environment', 'environnement', 'finance', 'global', 'mondial', 'climate', 'energie', 'energy'];
  impactKeywords.forEach(kw => {
    if (lower.includes(kw)) impact = Math.min(10, impact + 1.2);
  });

  // Adjust feasibility based on complexity
  const complexKeywords = ['quantum', 'autonomous', 'blockchain', 'decentralized', 'real-time', 'distributed'];
  complexKeywords.forEach(kw => {
    if (lower.includes(kw)) feasibility = Math.max(3, feasibility - 1);
  });

  // Boost feasibility for well-known patterns
  const simpleKeywords = ['plateforme', 'platform', 'application', 'app', 'website', 'site', 'dashboard', 'tableau'];
  simpleKeywords.forEach(kw => {
    if (lower.includes(kw)) feasibility = Math.min(10, feasibility + 0.5);
  });

  // Add some controlled randomness
  originality = Math.round((originality + (Math.random() * 1.5 - 0.75)) * 10) / 10;
  utility = Math.round((utility + (Math.random() * 1 - 0.5)) * 10) / 10;
  impact = Math.round((impact + (Math.random() * 1.5 - 0.75)) * 10) / 10;
  feasibility = Math.round((feasibility + (Math.random() * 1 - 0.5)) * 10) / 10;

  // Clamp all values
  originality = Math.max(1, Math.min(10, originality));
  utility = Math.max(1, Math.min(10, utility));
  impact = Math.max(1, Math.min(10, impact));
  feasibility = Math.max(1, Math.min(10, feasibility));

  const overallScore = Math.round(((originality * 0.25 + utility * 0.3 + impact * 0.25 + feasibility * 0.2)) * 10) / 10;

  // Generate analysis
  let analysisLevel = '';
  if (overallScore >= 8) analysisLevel = 'Exceptional';
  else if (overallScore >= 6.5) analysisLevel = 'Strong';
  else if (overallScore >= 5) analysisLevel = 'Promising';
  else if (overallScore >= 3.5) analysisLevel = 'Moderate';
  else analysisLevel = 'Early-stage';

  const analysis = `This idea scores ${overallScore}/10 on our innovation scale, placing it in the "${analysisLevel}" category. ` +
    `The concept addresses the ${domain.domain} domain, which ${impact >= 7 ? 'has significant potential for large-scale impact' : 'offers solid opportunities for targeted solutions'}. ` +
    `${originality >= 7 ? 'The innovative approach brings fresh perspectives to the space.' : 'While the concept follows established patterns, there is room for differentiation through unique features and superior execution.'} ` +
    `${feasibility >= 7 ? 'The technical feasibility is high, with well-established technologies available for implementation.' : 'Some technical challenges exist, but they are manageable with the right team and architecture.'} ` +
    `${utility >= 7 ? 'The practical utility is excellent, addressing real pain points that users actively seek solutions for.' : 'The utility can be enhanced by focusing on specific user pain points and refining the value proposition.'}`;

  const breakdown = [
    {
      category: 'Originality',
      score: originality,
      explanation: originality >= 7
        ? 'The idea introduces novel concepts and approaches that differentiate it from existing solutions in the market.'
        : originality >= 5
        ? 'The idea builds on existing concepts but has room for more innovative features and unique value propositions.'
        : 'The concept is relatively common. Consider adding unique AI-powered features or a novel approach to stand out.',
    },
    {
      category: 'Utility',
      score: utility,
      explanation: utility >= 7
        ? 'High practical value — this solution addresses clear, well-defined user needs with measurable impact.'
        : utility >= 5
        ? 'Good practical value with identifiable use cases. Further user research could strengthen the value proposition.'
        : 'The utility needs clarification. Identify specific user pain points and validate the demand through user interviews.',
    },
    {
      category: 'Potential Impact',
      score: impact,
      explanation: impact >= 7
        ? 'This idea has the potential to create significant positive change across the industry and benefit a large user base.'
        : impact >= 5
        ? 'Moderate impact potential. The idea could grow by expanding to adjacent markets or broadening the scope.'
        : 'Limited impact scope currently. Consider how the solution could scale to reach broader audiences.',
    },
    {
      category: 'Technical Feasibility',
      score: feasibility,
      explanation: feasibility >= 7
        ? 'Highly feasible with current technology stack. The required tools and frameworks are mature and well-documented.'
        : feasibility >= 5
        ? 'Feasible but may require careful architecture decisions and potentially custom solutions for some components.'
        : 'Significant technical challenges ahead. Consider breaking the project into phases and validating core assumptions first.',
    },
  ];

  return {
    correctedIdea: corrected,
    improvedIdea: improved,
    originality,
    utility,
    impact,
    feasibility,
    overallScore,
    analysis,
    breakdown,
  };
}
