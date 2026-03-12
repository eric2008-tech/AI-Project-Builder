export type Lang = 'en' | 'fr';

const translations = {
  // Header
  'header.title': { en: 'AI Project Builder', fr: 'AI Project Builder' },
  'header.subtitle.turn': { en: 'Turn any idea into a', fr: 'Transformez une idée en' },
  'header.subtitle.project': { en: 'project', fr: 'projet' },
  'header.subtitle.startup': { en: 'startup', fr: 'startup' },
  'header.subtitle.or': { en: ', or', fr: ', ou en' },
  'header.subtitle.innovation': { en: 'innovation analysis', fr: 'analyse d\'innovation' },
  'header.subtitle.using': { en: 'using AI.', fr: 'grâce à l\'IA.' },
  'header.badge.ai': { en: 'AI-Powered', fr: 'Propulsé par l\'IA' },
  'header.badge.modes': { en: '3 Intelligent Modes', fr: '3 Modes Intelligents' },
  'header.badge.instant': { en: 'Instant Results', fr: 'Résultats Instantanés' },

  // Mode Selector
  'mode.project.label': { en: 'Project Builder', fr: 'Générateur de Projet' },
  'mode.project.desc': { en: 'Generate a complete Python project', fr: 'Générer un projet Python complet' },
  'mode.startup.label': { en: 'Startup Generator', fr: 'Générateur de Startup' },
  'mode.startup.desc': { en: 'Create a startup concept', fr: 'Créer un concept de startup' },
  'mode.innovation.label': { en: 'Innovation Scorer', fr: 'Score d\'Innovation' },
  'mode.innovation.desc': { en: 'Analyze innovation potential', fr: 'Analyser le potentiel d\'innovation' },

  // Idea Input
  'input.placeholder.project': { en: 'e.g., school grade management platform', fr: 'ex. plateforme de gestion de notes scolaires' },
  'input.placeholder.startup': { en: 'e.g., healthy meal delivery app', fr: 'ex. application de livraison de repas sains' },
  'input.placeholder.innovation': { en: 'e.g., AI-powered tool for detecting plant diseases', fr: 'ex. outil IA pour détecter les maladies des plantes' },
  'input.try': { en: 'Try:', fr: 'Essayez :' },
  'input.generate': { en: 'Generate', fr: 'Générer' },
  'input.generating': { en: 'AI is generating...', fr: 'L\'IA génère...' },

  // Examples
  'examples.project.1': { en: 'school grade management platform', fr: 'plateforme de gestion de notes scolaires' },
  'examples.project.2': { en: 'intelligent customer service chatbot', fr: 'chatbot intelligent pour le service client' },
  'examples.project.3': { en: 'real-time delivery tracking system', fr: 'système de suivi de livraison en temps réel' },
  'examples.project.4': { en: 'personal budget management app', fr: 'application de gestion de budget personnel' },
  'examples.startup.1': { en: 'marketplace for local artisans', fr: 'marketplace pour artisans locaux' },
  'examples.startup.2': { en: 'mental health app with AI', fr: 'application de santé mentale avec IA' },
  'examples.startup.3': { en: 'community recycling platform', fr: 'plateforme de recyclage communautaire' },
  'examples.startup.4': { en: 'AI-based recruitment tool', fr: 'outil de recrutement basé sur l\'IA' },
  'examples.innovation.1': { en: 'plant recognition by photo', fr: 'reconnaissance de plantes par photo' },
  'examples.innovation.2': { en: 'energy consumption prediction', fr: 'prédiction de consommation d\'énergie' },
  'examples.innovation.3': { en: 'blockchain for food traceability', fr: 'blockchain pour traçabilité alimentaire' },
  'examples.innovation.4': { en: 'AI assistant for elderly people', fr: 'assistant IA pour personnes âgées' },

  // Corrected Idea
  'corrected.title': { en: 'Idea Correction & Improvement', fr: 'Correction & Amélioration de l\'idée' },
  'corrected.corrected': { en: '✅ Corrected Idea', fr: '✅ Idée Corrigée' },
  'corrected.improved': { en: '🚀 Improved Idea', fr: '🚀 Idée Améliorée' },

  // Loading
  'loading.title': { en: 'AI is analyzing your idea...', fr: 'L\'IA analyse votre idée...' },
  'loading.project': { en: 'Generating project structure, features, and documentation', fr: 'Génération de la structure du projet, des fonctionnalités et de la documentation' },
  'loading.startup': { en: 'Creating startup concept, business model, and strategy', fr: 'Création du concept de startup, du modèle économique et de la stratégie' },
  'loading.innovation': { en: 'Calculating innovation scores and analysis', fr: 'Calcul des scores d\'innovation et analyse' },

  // Results
  'results.title': { en: 'Generated Results', fr: 'Résultats Générés' },

  // Project Result
  'project.features': { en: 'Key Features', fr: 'Fonctionnalités Clés' },
  'project.technologies': { en: 'Suggested Technologies', fr: 'Technologies Suggérées' },
  'project.structure': { en: 'Project Structure', fr: 'Structure du Projet' },
  'project.readme': { en: 'README Template', fr: 'Modèle README' },
  'project.copy': { en: 'Copy', fr: 'Copier' },
  'project.copied': { en: 'Copied!', fr: 'Copié !' },

  // Startup Result
  'startup.concept': { en: 'Startup Concept', fr: 'Concept de Startup' },
  'startup.mission': { en: 'Mission', fr: 'Mission' },
  'startup.solution': { en: 'Solution', fr: 'Solution' },
  'startup.features': { en: 'Key Features', fr: 'Fonctionnalités Clés' },
  'startup.target': { en: 'Target Users', fr: 'Utilisateurs Cibles' },
  'startup.technologies': { en: 'Recommended Technologies', fr: 'Technologies Recommandées' },
  'startup.business': { en: 'Business Model', fr: 'Modèle Économique' },

  // Innovation Result
  'innovation.score': { en: 'Innovation Score', fr: 'Score d\'Innovation' },
  'innovation.breakdown': { en: 'Score Breakdown', fr: 'Détail des Scores' },
  'innovation.analysis': { en: 'AI Analysis', fr: 'Analyse IA' },
  'innovation.exceptional': { en: 'Exceptional', fr: 'Exceptionnel' },
  'innovation.strong': { en: 'Strong', fr: 'Fort' },
  'innovation.promising': { en: 'Promising', fr: 'Prometteur' },
  'innovation.moderate': { en: 'Moderate', fr: 'Modéré' },
  'innovation.early': { en: 'Early-stage', fr: 'Stade Précoce' },
  'innovation.suffix': { en: 'Innovation', fr: 'Innovation' },
  'innovation.originality': { en: '🎨 Originality', fr: '🎨 Originalité' },
  'innovation.utility': { en: '🔧 Utility', fr: '🔧 Utilité' },
  'innovation.impact': { en: '🌍 Potential Impact', fr: '🌍 Impact Potentiel' },
  'innovation.feasibility': { en: '⚙️ Technical Feasibility', fr: '⚙️ Faisabilité Technique' },

  // Footer
  'footer.built': { en: 'Built with', fr: 'Créé avec' },
  'footer.by': { en: 'by AI Project Builder', fr: 'par AI Project Builder' },

  // Theme
  'theme.dark': { en: 'Dark', fr: 'Sombre' },
  'theme.light': { en: 'Light', fr: 'Clair' },
} as const;

export type TranslationKey = keyof typeof translations;

export function t(key: TranslationKey, lang: Lang): string {
  const entry = translations[key];
  if (!entry) return key;
  return entry[lang] || entry['en'];
}

export default translations;
