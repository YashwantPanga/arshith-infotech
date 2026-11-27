import sImg1 from '../images/services/service_image_1.webp'
import sImg2 from '../images/services/service_image_2.webp'
import sImg3 from '../images/services/service_image_3.webp'
import sImg4 from '../images/services/service_image_4.webp'
import sImg5 from '../images/services/service_image_5.webp'

// Arshith Info-Tech core capabilities
const Services = [
    {
        Id: '1',
        sImg: sImg1,
        title: 'Digital Transformation',
        slug: 'Digital-Transformation',
        tag: 'Modernize',
        thumb1: 'Modernization',
        thumb2: 'Automation',
        col: 'col-lg-6',
        description: 'Modernize business operations with connected digital experiences, intelligent automation, and technology solutions designed to improve efficiency and accelerate growth.',
        overview: 'We help organizations modernize the way they operate by replacing outdated processes with intelligent, connected, and scalable digital solutions. From legacy modernization to workflow automation, we create technology environments that improve productivity, customer experience, and business agility. We help organizations rethink business models, eliminate legacy technical debt, and unlock continuous innovation across departments.',
        capabilities: [
            { title: 'Legacy Application Modernization', text: 'Refactor legacy monoliths into agile, API-first microservices without disrupting operational continuity.' },
            { title: 'Business Process Automation', text: 'Automate repetitive workflows, reduce operational overhead, and speed up turnaround times.' },
            { title: 'Enterprise Application Development', text: 'Architect robust, scalable web and mobile software systems tailored to specific business demands.' },
            { title: 'Digital Experience Transformation', text: 'Elevate client and employee engagement through frictionless, omni-channel user experiences.' },
        ],
        deliverables: ['Digital strategy and transformation consulting', 'Legacy application modernization', 'Workflow and process automation', 'Enterprise application development', 'Data-driven business solutions', 'Customer experience modernization'],
    },
    {
        Id: '2',
        sImg: sImg2,
        title: 'Cloud Computing',
        slug: 'Cloud-Computing',
        tag: 'Cloud Native',
        thumb1: 'Multi-Cloud',
        thumb2: 'Kubernetes',
        col: 'col-lg-6',
        description: 'Build flexible and scalable cloud environments that improve performance, simplify infrastructure, and help businesses adapt to changing demands.',
        overview: 'We enable businesses to move beyond traditional infrastructure with cloud solutions designed for flexibility and scale. Our approach helps organizations migrate workloads, modernize applications, and build cloud environments that can adapt as business requirements evolve. From enterprise multi-cloud migrations to resilient microservice deployments, we deliver high-availability cloud architecture tailored for rapid growth.',
        capabilities: [
            { title: 'Cloud Migration', text: 'Zero-downtime workload migration across AWS, Microsoft Azure, and Google Cloud platforms.' },
            { title: 'Cloud-Native Development', text: 'Deploy scalable containerized applications with Docker, Kubernetes, and serverless compute.' },
            { title: 'Infrastructure Modernization', text: 'Implement Infrastructure as Code (IaC), automated CI/CD pipelines, and hybrid cloud topologies.' },
            { title: 'Cloud Optimization & Management', text: 'Continuous cost telemetry, auto-scaling policy governance, and multi-region disaster recovery.' },
        ],
        deliverables: ['Cloud migration planning and execution', 'Cloud-native application development', 'Infrastructure modernization (IaC / DevOps)', 'Cloud monitoring and cost optimization', 'Backup and disaster recovery', 'Multi-region cloud security solutions'],
    },
    {
        Id: '3',
        sImg: sImg3,
        title: 'Engineering & R&D',
        slug: 'Engineering-and-RD',
        tag: 'Innovation',
        thumb1: 'Platform Dev',
        thumb2: 'Embedded',
        col: 'col-lg-4',
        description: 'Turn ideas into reliable technology products through product engineering, research, prototyping, and continuous innovation.',
        overview: 'We combine software engineering, technology research, and product thinking to help businesses turn ideas into practical solutions. From early-stage concepts and prototypes to production-ready systems, we focus on building technology that solves real-world challenges. Our specialized engineers combine rigorous software architecture principles with agile rapid prototyping to build high-performance products that lead their markets.',
        capabilities: [
            { title: 'Product Engineering', text: 'Full-lifecycle development from user research and design to production-ready enterprise software.' },
            { title: 'Software Architecture', text: 'High-throughput, distributed system design resilient to enterprise peak loads and concurrent users.' },
            { title: 'Rapid Prototyping', text: 'Accelerate proof-of-concept validation with agile MVP creation and quick feedback loops.' },
            { title: 'Technology Research & Innovation', text: 'Investigative research into emerging technology stacks, quantum-safe encryption, and IoT devices.' },
        ],
        deliverables: ['Product engineering & design', 'Distributed software architecture', 'Rapid prototyping & MVP development', 'Technology research & emerging tech', 'Systems integration & scalability testing', 'Continuous innovation sprints'],
    },
    {
        Id: '4',
        sImg: sImg4,
        title: 'AI & Intelligent Solutions',
        slug: 'AI-and-Intelligent-Solutions',
        tag: 'Applied AI',
        thumb1: 'LLMs',
        thumb2: 'Predictive AI',
        col: 'col-lg-4',
        description: 'Apply artificial intelligence and machine learning to automate processes, uncover valuable insights, and enable smarter business decisions.',
        overview: 'We help organizations integrate AI into practical business processes rather than treating it as just an emerging technology. Our solutions can analyze information, automate repetitive tasks, identify patterns, and support faster, data-driven decision-making. We design production AI ecosystems that transform enterprise workflows through generative AI models, deep analytics, and real-time intelligent automation.',
        capabilities: [
            { title: 'Artificial Intelligence', text: 'Generative AI integration, enterprise knowledge search, and conversational intelligence agents.' },
            { title: 'Machine Learning', text: 'Custom supervised and reinforcement ML model training, evaluation, and production MLOps deployment.' },
            { title: 'Intelligent Automation', text: 'Cognitive RPA pipelines and automated decision-making engines for complex enterprise operations.' },
            { title: 'Predictive Analytics', text: 'Real-time telemetry forecasting, customer behavior insights, and predictive churn prevention models.' },
        ],
        deliverables: ['Artificial intelligence & LLM integration', 'Custom machine learning models', 'Intelligent automation pipelines', 'Predictive analytics & forecasting', 'Natural language solutions', 'Data-driven decision support'],
    },
    {
        Id: '5',
        sImg: sImg5,
        title: 'Cybersecurity',
        slug: 'Cybersecurity',
        tag: 'Zero-Trust',
        thumb1: 'SecOps',
        thumb2: 'Governance',
        col: 'col-lg-4',
        description: 'Protect applications, infrastructure, and business data with proactive security solutions designed to reduce risk and strengthen digital resilience.',
        overview: 'As businesses become increasingly digital, protecting critical systems and information becomes essential. We help organizations identify vulnerabilities, strengthen security controls, monitor potential threats, and build a stronger security foundation across their digital environment. We engineer comprehensive defense architectures using zero-trust models, continuous threat intelligence, and automated vulnerability remediation.',
        capabilities: [
            { title: 'Security Assessment', text: 'Rigorous vulnerability assessments, penetration testing, and regulatory compliance audits (SOC2/ISO).' },
            { title: 'Application Security', text: 'DevSecOps integration with automated static/dynamic code scans (SAST/DAST) in CI/CD pipelines.' },
            { title: 'Threat Monitoring', text: '24/7 Security Operations Center (SOC) threat detection, SIEM intelligence, and incident mitigation.' },
            { title: 'Data Protection', text: 'End-to-end cryptographic key encryption, identity access management (IAM), and data privacy controls.' },
        ],
        deliverables: ['Comprehensive security assessment', 'DevSecOps & application security', '24/7 threat monitoring & SOC response', 'Advanced data protection & IAM', 'Zero-trust network defense architecture', 'Cloud & infrastructure hardening'],
    },
]

export default Services;
