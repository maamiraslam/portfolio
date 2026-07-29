import type {
  Achievement,
  Certification,
  EducationItem,
  Experience,
  NavItem,
  Project,
  SkillCategory,
  SocialLink,
  StatItem,
  Testimonial,
} from "@/types";

export const profile = {
  name: "M. Aamir Shehzad",
  firstName: "Aamir",
  initials: "AS",
  title: "DevOps Engineer",
  roles: [
    "DevOps Engineer",
    "Cloud Engineer",
    "AWS Enthusiast",
    "Automation Engineer",
    "Infrastructure Engineer",
    "CI/CD Specialist",
    "Cloud Native Practitioner",
    "Platform Engineer",
  ],
  location: "Karachi, Pakistan",
  email: "engraamir157@gmail.com",
  phone: "+92 323 8889685",
  github: "https://github.com/maamiraslam",
  githubUsername: "maamiraslam",
  linkedin: "https://linkedin.com/in/muhammad-aamir-shehzad-14a",
  resumeUrl: "/Aamir-Shehzad-Resume.pdf",
  tagline:
    "I design and automate the infrastructure that keeps software shipping reliably.",
  intro:
    "DevOps Engineer with hands-on experience across CI/CD pipeline implementation, cloud infrastructure, and automation. I build automated workflows, containerized deployments, and monitoring solutions that turn manual, error-prone releases into fast, repeatable pipelines. Comfortable across Linux and Windows environments, AWS and Azure, and everything in between the two.",
  aboutParagraphs: [
    "My work centers on removing friction between writing code and running it reliably in production. That means designing CI/CD pipelines with Jenkins, GitHub Actions, and SonarQube, containerizing applications with Docker, and orchestrating them on Kubernetes.",
    "I care about observability as much as automation - integrating Prometheus and Grafana so teams can see what their systems are actually doing, not just hope they are healthy. On the infrastructure side, I manage AWS and Azure environments end to end: compute, networking, IAM, and cost optimization.",
    "I have a systems administration background across Linux and Windows, which shapes how I approach DevOps - I think about the operating system and network layer as much as the pipeline. I am continuously learning, currently working toward the CKA certification, and I enjoy simulating production-like environments to stress-test ideas before they reach real users.",
  ],
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Achievements", href: "#achievements" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: profile.github, icon: "github" },
  { label: "LinkedIn", href: profile.linkedin, icon: "linkedin" },
  { label: "Email", href: `mailto:${profile.email}`, icon: "mail" },
];

export const stats: StatItem[] = [
  { label: "Years of Experience", value: 5, suffix: "+" },
  { label: "Repositories Migrated", value: 100, suffix: "+" },
  { label: "Certifications", value: 4, suffix: "" },
  { label: "Cloud Platforms", value: 3, suffix: "" },
];

export const strengths = [
  {
    title: "Automation-First Mindset",
    description:
      "Every manual, repeatable task is a pipeline waiting to be written. I default to automating builds, tests, and deployments end to end.",
    icon: "workflow",
  },
  {
    title: "Full-Stack Infrastructure",
    description:
      "Comfortable moving between Linux and Windows, on-prem virtualization and AWS/Azure/GCP cloud, without losing context.",
    icon: "layers",
  },
  {
    title: "Observability by Default",
    description:
      "I treat monitoring and alerting as part of the deployment, not an afterthought, using Prometheus, Grafana, Zabbix, and the ELK stack.",
    icon: "activity",
  },
  {
    title: "Continuous Learner",
    description:
      "Currently pursuing CKA certification and Google Cloud Digital Leader training, building on an AWS Solutions Architect Associate foundation.",
    icon: "graduation",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Cloud Platforms",
    icon: "cloud",
    description: "Designing and running infrastructure across major clouds",
    skills: [
      { name: "AWS", icon: "aws", level: 90 },
      { name: "Microsoft Azure", icon: "azure", level: 75 },
      { name: "Google Cloud", icon: "gcp", level: 65 },
    ],
  },
  {
    title: "CI/CD & Automation",
    icon: "gitBranch",
    description: "Building pipelines that ship code safely and fast",
    skills: [
      { name: "Jenkins", icon: "jenkins", level: 90 },
      { name: "GitHub Actions", icon: "githubActions", level: 80 },
      { name: "SonarQube", icon: "sonarqube", level: 80 },
      { name: "Ansible", icon: "ansible", level: 70 },
      { name: "Terraform", icon: "terraform", level: 65 },
    ],
  },
  {
    title: "Containers & Orchestration",
    icon: "container",
    description: "Packaging and running workloads at scale",
    skills: [
      { name: "Docker", icon: "docker", level: 90 },
      { name: "Kubernetes", icon: "kubernetes", level: 80 },
    ],
  },
  {
    title: "Monitoring & Observability",
    icon: "activity",
    description: "Making system health visible before it becomes an incident",
    skills: [
      { name: "Prometheus", icon: "prometheus", level: 80 },
      { name: "Grafana", icon: "grafana", level: 80 },
      { name: "Zabbix", icon: "zabbix", level: 75 },
      { name: "ELK Stack", icon: "elastic", level: 70 },
    ],
  },
  {
    title: "Systems & Networking",
    icon: "server",
    description: "The foundation every deployment ultimately runs on",
    skills: [
      { name: "Linux Administration", icon: "linux", level: 90 },
      { name: "Windows Server", icon: "windows", level: 85 },
      { name: "Networking & Troubleshooting", icon: "network", level: 85 },
      { name: "Nginx", icon: "nginx", level: 80 },
      { name: "IIS", icon: "iis", level: 80 },
    ],
  },
  {
    title: "Databases & Version Control",
    icon: "database",
    description: "Data platforms and collaborative source control",
    skills: [
      { name: "MS SQL Server", icon: "mssql", level: 80 },
      { name: "Git", icon: "git", level: 90 },
      { name: "GitHub", icon: "github", level: 90 },
    ],
  },
];

export const floatingTechIcons = [
  "docker",
  "kubernetes",
  "aws",
  "terraform",
  "ansible",
  "jenkins",
  "git",
  "github",
  "linux",
  "prometheus",
  "grafana",
  "nginx",
  "azure",
  "gcp",
  "sonarqube",
];

export const projects: Project[] = [
  {
    slug: "end-to-end-cicd-pipeline",
    title: "End-to-End DevOps CI/CD Pipeline",
    summary:
      "A complete CI/CD pipeline built from source control to production-like deployment, with quality gates and full observability.",
    description: [
      "Designed and implemented a complete CI/CD pipeline using Jenkins, GitHub, and SonarQube to take code from commit to a running, monitored deployment.",
      "Containerized the target application with Docker and deployed it onto a Kubernetes cluster, replacing manual deployment steps with a repeatable pipeline.",
      "Integrated Prometheus and Grafana so the pipeline's output was not just 'deployed', but observable in real time.",
    ],
    stack: [
      "Jenkins",
      "GitHub",
      "SonarQube",
      "Docker",
      "Kubernetes",
      "Prometheus",
      "Grafana",
    ],
    achievements: [
      "Automated the full build, test, and deployment workflow end to end",
      "Reduced manual intervention across the release process",
      "Simulated a production-like environment in a lab setup to validate the pipeline safely",
    ],
    features: [
      "Automated build and unit test execution on every commit",
      "Static code quality analysis gate via SonarQube before deployment",
      "Containerized build artifacts deployed to Kubernetes",
      "Live monitoring dashboards for deployed workloads",
    ],
    challenges: [
      {
        challenge:
          "Coordinating build, quality-gate, and deployment stages so a failed check anywhere stopped the pipeline instead of shipping broken code.",
        solution:
          "Structured the Jenkins pipeline into discrete, fail-fast stages with SonarQube quality gates wired in as a blocking step before the Kubernetes deploy stage.",
      },
      {
        challenge:
          "Getting visibility into containerized workloads once they moved off a single server and onto a cluster.",
        solution:
          "Instrumented the cluster with Prometheus for metrics collection and built Grafana dashboards to track deployment health at a glance.",
      },
    ],
    timeline: "Lab-based implementation, end-to-end pipeline build",
    results: [
      "A fully automated path from commit to monitored deployment",
      "A reusable pipeline pattern applicable to future projects",
    ],
    lessons: [
      "Quality gates are only useful if they can actually block a bad deployment",
      "Observability has to be designed in from the start, not bolted on afterward",
    ],
    githubUrl: profile.github,
    accent: "cyan",
  },
  {
    slug: "cicd-devops-pipeline-innovative",
    title: "CI/CD & DevOps Pipeline Implementation",
    summary:
      "Production CI/CD pipelines integrating GitHub, Jenkins, and SonarQube to automate delivery at Innovative Pvt Ltd.",
    description: [
      "Designed and implemented CI/CD pipelines integrating GitHub, Jenkins, and SonarQube for live projects at Innovative Pvt Ltd.",
      "Automated build, testing, and deployment workflows that previously relied on manual steps.",
      "Worked alongside infrastructure covering virtualization, networking, and web servers (Nginx and IIS) to make sure pipelines matched the real deployment targets.",
    ],
    stack: ["Jenkins", "GitHub", "SonarQube", "Nginx", "IIS", "Git"],
    achievements: [
      "Improved code quality and reduced deployment errors through automation",
      "Improved deployment efficiency across the delivery lifecycle",
      "Reduced manual effort required to ship a release",
    ],
    features: [
      "Automated build and test triggers on every push",
      "SonarQube integration for continuous code quality checks",
      "Deployment targets across both Nginx and IIS web servers",
    ],
    challenges: [
      {
        challenge:
          "Standardizing a single pipeline approach across environments running both Nginx and IIS.",
        solution:
          "Abstracted the deployment stage so the pipeline logic stayed the same while environment-specific steps were parameterized per target server.",
      },
    ],
    timeline: "Dec 2024 - Present",
    results: [
      "Faster, more consistent releases across live projects",
      "Fewer deployment errors reaching production",
    ],
    lessons: [
      "A pipeline is only as reliable as the environment parity behind it",
    ],
    githubUrl: profile.github,
    accent: "purple",
  },
  {
    slug: "github-repository-migration",
    title: "GitHub & Repository Migration",
    summary:
      "Migrated 100+ repositories to GitHub with structured version control practices and trained teams on the new workflow.",
    description: [
      "Led the migration of over 100 repositories to GitHub, establishing structured version control practices as part of the move.",
      "Trained development teams on Git workflows and branching strategies so the new structure was actually adopted, not just installed.",
    ],
    stack: ["Git", "GitHub"],
    achievements: [
      "Migrated 100+ repositories with structured branching conventions",
      "Trained development teams on Git workflows post-migration",
    ],
    features: [
      "Consistent branching strategy applied across all migrated repositories",
      "Team onboarding sessions covering day-to-day Git workflow",
    ],
    challenges: [
      {
        challenge:
          "Getting teams used to informal or ad-hoc version control to adopt a consistent branching strategy.",
        solution:
          "Ran hands-on training sessions focused on the team's actual day-to-day workflow rather than abstract Git theory.",
      },
    ],
    timeline: "Dec 2024 - Present",
    results: [
      "Consistent, structured version control across all migrated repositories",
      "Development teams operating confidently on the new workflow",
    ],
    lessons: [
      "Migrating the tooling is the easy part - migrating the team habits is what makes it stick",
    ],
    githubUrl: profile.github,
    accent: "emerald",
  },
  {
    slug: "lamp-stack-deployment",
    title: "LAMP Stack Deployment",
    summary:
      "Deployed and configured a LAMP stack across virtual machines and cloud environments for application hosting.",
    description: [
      "Deployed a LAMP server (Linux, Apache, MySQL, PHP) across both virtual machines and cloud environments.",
      "Configured Apache, MySQL, and PHP services to reliably host applications in a repeatable way.",
    ],
    stack: ["Linux", "Apache", "MySQL", "PHP"],
    achievements: [
      "Repeatable LAMP deployment across both VM and cloud targets",
      "Configured and tuned Apache, MySQL, and PHP for application hosting",
    ],
    features: [
      "Consistent server configuration across virtualized and cloud hosts",
      "Database and web server tuning for application workloads",
    ],
    challenges: [
      {
        challenge:
          "Keeping configuration consistent when the same stack needed to run on both local virtual machines and cloud instances.",
        solution:
          "Documented and standardized the Apache, MySQL, and PHP configuration so the same setup could be reproduced on either target.",
      },
    ],
    timeline: "Foundational infrastructure project",
    results: ["A reliable, repeatable LAMP hosting environment"],
    lessons: [
      "Standardized configuration is what makes 'deploy anywhere' actually true",
    ],
    githubUrl: profile.github,
    accent: "cyan",
  },
];

export const experiences: Experience[] = [
  {
    company: "Innovative Pvt Ltd",
    role: "DevOps & Solution Implementation Engineer",
    duration: "Dec 2024 - Current",
    location: "Karachi, Pakistan",
    current: true,
    responsibilities: [
      "Manage infrastructure including virtualization, networking, and web servers (Nginx and IIS)",
      "Build CI/CD pipelines using Jenkins and Git to improve deployment efficiency",
      "Automate the software delivery lifecycle to enhance system reliability and consistency",
    ],
    achievements: [
      "Designed and implemented CI/CD pipelines integrating GitHub, Jenkins, and SonarQube",
      "Improved code quality and reduced deployment errors through automation",
      "Migrated 100+ repositories to GitHub with structured version control practices",
      "Trained development teams on Git workflows and branching strategies",
    ],
    technologies: ["Jenkins", "Git", "GitHub", "SonarQube", "Nginx", "IIS"],
  },
  {
    company: "Pie-Technologies",
    role: "Cloud & System Engineer",
    duration: "Jan 2024 - Dec 2024",
    location: "Rawalpindi, Pakistan",
    responsibilities: [
      "Deployed and managed AWS cloud infrastructure (EC2, RDS, S3, VPC)",
      "Administered Linux/Windows servers and optimized system performance",
      "Managed AWS IAM roles, policies, and security groups for compliance",
      "Configured networking solutions including VPC, Route 53, and load balancers",
    ],
    achievements: [
      "Implemented scalable, high-availability architectures using AWS best practices",
      "Optimized cloud costs by selecting appropriate instance types and storage solutions",
      "Troubleshot system and network issues, ensuring minimal downtime and high availability",
    ],
    technologies: ["AWS EC2", "AWS RDS", "AWS S3", "AWS VPC", "IAM", "Route 53"],
  },
  {
    company: "Pakistan Tobacco Company",
    role: "L2 Support Officer (Regional Team Lead)",
    duration: "Mar 2020 - Dec 2023",
    location: "Sindh, Pakistan",
    responsibilities: [
      "Supported the Sindh and Balochistan regions, contributing to team development and growth",
      "Conducted data processing tasks including visualization, analysis, and insight extraction as part of ETL processes",
      "Delivered training sessions and implemented automation solutions in remote areas of Sindh and Balochistan",
    ],
    achievements: [
      "Built dashboards and managed devices across the regional footprint",
      "Oversaw releases while ensuring data redundancy, scalability, and version control",
      "Conducted user acceptance testing (UAT) and performance optimization",
      "Delivered training for trade marketing teams across the region",
    ],
    technologies: ["ETL", "Dashboards", "UAT", "Version Control"],
  },
];

export const education: EducationItem[] = [
  {
    institution: "University of Sindh",
    degree: "Bachelor of Science, Information Technology",
    duration: "2012 - 2015",
    location: "Sindh, Pakistan",
    coursework: [
      "Networking Fundamentals",
      "Systems Administration",
      "Database Systems",
      "Software Engineering",
    ],
    achievements: ["Graduated with a GPA of 3.5"],
  },
];

export const certifications: Certification[] = [
  {
    title: "CKA - Certified Kubernetes Administrator Training",
    issuer: "Cloud Native Computing Foundation",
    issuerUrl: "https://www.cncf.io/",
    status: "In Progress",
    date: "Continue",
    icon: "kubernetes",
    inProgress: true,
  },
  {
    title: "Google Cloud Digital Leader Training",
    issuer: "Google Cloud",
    issuerUrl: "https://cloud.google.com/",
    status: "Completed",
    date: "Dec 2025",
    icon: "gcp",
  },
  {
    title: "AWS Certified Solutions Architect Associate",
    issuer: "Amazon Web Services",
    issuerUrl: "https://aws.amazon.com/certification/",
    status: "Achieved",
    date: "Jun 2022",
    icon: "aws",
  },
  {
    title: "Cloud Native Computing Bootcamp",
    issuer: "MOITT",
    issuerUrl: "https://moitt.gov.pk/",
    status: "Achieved",
    date: "Jul 2021",
    icon: "cloud",
  },
  {
    title: "Cisco Certified Network Associate (CCNA) R&S 200-125",
    issuer: "Cisco",
    issuerUrl: "https://www.cisco.com/site/us/en/learn/training-certifications/index.html",
    status: "Completed",
    date: "Apr 2019",
    icon: "network",
  },
];

export const achievements: Achievement[] = [
  {
    title: "100+ Repository Migration",
    category: "Leadership",
    description:
      "Led the migration of over 100 repositories to GitHub and established structured version control practices adopted across development teams.",
    icon: "gitBranch",
  },
  {
    title: "Regional Team Lead",
    category: "Leadership",
    description:
      "Served as Regional Team Lead supporting the Sindh and Balochistan regions at Pakistan Tobacco Company, guiding team development and delivery.",
    icon: "users",
  },
  {
    title: "Cross-Region Training Delivery",
    category: "Public Speaking",
    description:
      "Delivered hands-on Git, automation, and trade marketing training sessions across remote areas of Sindh and Balochistan.",
    icon: "presentation",
  },
  {
    title: "Continuous Certification Growth",
    category: "Continuous Learning",
    description:
      "Progressed from CCNA training through AWS Solutions Architect Associate to an in-progress CKA certification, consistently building on core infrastructure knowledge.",
    icon: "graduation",
  },
  {
    title: "Production-Grade Pipeline Simulation",
    category: "Open Source & Labs",
    description:
      "Built full CI/CD lab environments simulating production deployment pipelines end to end, from commit to monitored release.",
    icon: "workflow",
  },
  {
    title: "Cloud Cost Optimization",
    category: "Impact",
    description:
      "Optimized AWS cloud costs by right-sizing instance types and storage solutions while maintaining high availability.",
    icon: "trendingUp",
  },
];

export const testimonials: Testimonial[] = [];
