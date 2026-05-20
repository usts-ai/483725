export const COLORS = {
  primary: "#002D62",
  dark: "#333333",
  white: "#FFFFFF",
  accent: "#00AEEF",
  success: "#2E7D32",
  gradient: "linear-gradient(135deg, #002D62 0%, #00AEEF 50%, #007BFF 100%)",
};

export const navLinks = [
  { label: "Vision", href: "#vision" },
  { label: "Applications", href: "#applications" },
  { label: "Migration", href: "#migration" },
  { label: "Architecture", href: "#architecture" },
  { label: "Parcours", href: "#workflow" },
];

export const stats = [
  { value: "6", label: "Applications interconnectees", suffix: "" },
  { value: "4", label: "Profils utilisateurs", suffix: "" },
  { value: "100", label: "Couverture nationale", suffix: "%" },
  { value: "MVC", label: "Cible technique", suffix: " 10" },
];

export const applications = [
  {
    id: 1,
    title: "Gestion de scolarite",
    description:
      "Inscriptions, suivi des eleves et planning des cours pour les administrateurs.",
    icon: "school",
    image:
      "https://images.unsplash.com/photo-1427504493123-79e984014da4?w=800&q=80",
    color: "#002D62",
  },
  {
    id: 2,
    title: "Portail eleve",
    description:
      "Informations personnelles, resultats scolaires et services d inscription.",
    icon: "student",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80",
    color: "#00AEEF",
  },
  {
    id: 3,
    title: "Portail enseignant",
    description:
      "Gestion des cours, communication et suivi des evaluations.",
    icon: "teacher",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da085a82?w=800&q=80",
    color: "#007BFF",
  },
  {
    id: 4,
    title: "Inscription en ligne",
    description:
      "Processus simplifie pour les nouveaux eleves et leurs familles.",
    icon: "register",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
    color: "#2E7D32",
  },
  {
    id: 5,
    title: "Signatures electroniques",
    description:
      "Suivi et validation des documents administratifs en toute securite.",
    icon: "signature",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80",
    color: "#7B1FA2",
  },
  {
    id: 6,
    title: "API d integration",
    description:
      "Services externes et communication entre les applications du ecosysteme.",
    icon: "api",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80",
    color: "#40E0D0",
  },
];

export const migrationPhases = [
  {
    step: 1,
    title: "Analyse",
    description: "Audit des applications WebForms et identification des ecarts.",
    progress: 100,
  },
  {
    step: 2,
    title: "Architecture",
    description: "Conception MVC Core, flux de donnees et modeles EF Core.",
    progress: 85,
  },
  {
    step: 3,
    title: "Developpement",
    description: "Iterations agiles avec integration continue et tests.",
    progress: 62,
  },
  {
    step: 4,
    title: "Formation",
    description: "Accompagnement des utilisateurs nationaux vers la nouvelle plateforme.",
    progress: 35,
  },
  {
    step: 5,
    title: "Production",
    description: "Deploiement progressif et maintenance continue.",
    progress: 15,
  },
];

export const workflowSteps = [
  {
    num: "01",
    title: "Analyse existant",
    text: "Cartographie des fonctionnalites a migrer et a ameliorer.",
  },
  {
    num: "02",
    title: "Conception",
    text: "Architecture applicative et schemas de donnees SQL Server.",
  },
  {
    num: "03",
    title: "Developpement",
    text: "Livraisons iteratives avec tests unitaires et d acceptation.",
  },
  {
    num: "04",
    title: "Formation",
    text: "Montee en competence des administrateurs, enseignants et tuteurs.",
  },
  {
    num: "05",
    title: "Mise en production",
    text: "Deploiement national et amelioration continue.",
  },
];

export const techStack = [
  { name: "ASP.NET Core MVC 10", category: "Backend" },
  { name: "Entity Framework Core", category: "ORM" },
  { name: "SQL Server", category: "Base de donnees" },
  { name: "Razor Pages", category: "Frontend" },
  { name: "RESTful APIs", category: "Integration" },
  { name: "OAuth / JWT", category: "Securite" },
];

export const chartData = [
  { month: "Jan", legacy: 92, modern: 8 },
  { month: "Fev", legacy: 78, modern: 22 },
  { month: "Mar", legacy: 65, modern: 35 },
  { month: "Avr", legacy: 48, modern: 52 },
  { month: "Mai", legacy: 30, modern: 70 },
  { month: "Jun", legacy: 18, modern: 82 },
];

export const footerLinks = {
  produit: ["Applications", "Migration", "Securite", "API"],
  ressources: ["Documentation", "Formation", "Support", "FAQ"],
  legal: ["Mentions legales", "Confidentialite", "Accessibilite"],
};

export const socialLinks = [
  { name: "LinkedIn", url: "#" },
  { name: "Twitter", url: "#" },
  { name: "GitHub", url: "#" },
];
