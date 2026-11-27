import pImg1 from '../images/arshith/fintech-banking.jpg'
import pImg2 from '../images/arshith/healthcare-tech.jpg'
import pImg3 from '../images/arshith/smart-manufacturing.png'
import pImg4 from '../images/arshith/retail-commerce.jpg'

// Industries served by Arshith Info-Tech
const Project = [
    {
        Id: '1',
        pImg: pImg1,
        title: 'Banking & FinTech',
        slug: 'Banking-and-FinTech',
        sub: 'Financial Services',
        thumb1: 'Banking & FinTech',
        thumb2: 'Financial Services',
        description: 'Helping financial organizations modernize banking experiences, strengthen security, and build intelligent financial platforms.',
        intro: 'We empower financial institutions, neo-banks, and wealth managers to navigate regulatory complexity, eliminate legacy core bottlenecks, and deliver hyper-personalized digital transactions.',
        overview: 'We help financial institutions modernize their technology landscape with secure, scalable, and intelligent solutions that improve digital banking, financial operations, and customer experiences.',
        highlights: ['FinTech Engine 4.0', '99.999% Transaction Reliability', 'Zero-Trust Banking', 'Real-Time Fraud Prevention'],
        focus: [
            { title: 'Digital Banking', text: 'Next-gen mobile banking and frictionless client journeys' },
            { title: 'Payments & Financial Platforms', text: 'Instant payment rails, ISO 20022, and smart settlements' },
            { title: 'Risk & Fraud Management', text: 'AI anomaly detection, automated AML, and compliance' },
            { title: 'Financial Analytics', text: 'Predictive credit scoring and portfolio intelligence' },
        ],
        solutions: [
            { title: 'Digital banking platforms', text: 'Omnichannel mobile and web banking infrastructures with sub-second responsiveness.' },
            { title: 'Payment solutions', text: 'High-throughput real-time payment gateways, ISO 20022 rails, and distributed ledger settlements.' },
            { title: 'Fraud and risk analytics', text: 'Machine learning behavioral analytics for instant anomaly detection and automated compliance.' },
            { title: 'Financial data solutions', text: 'Centralized real-time ledger intelligence, data mesh architecture, and regulatory reporting.' },
            { title: 'Customer experience platforms', text: 'AI financial assistants, tailored wealth advisory tools, and automated onboarding.' },
        ],
    },
    {
        Id: '2',
        pImg: pImg2,
        title: 'Healthcare',
        slug: 'Healthcare',
        sub: 'Life Sciences & Clinical Care',
        thumb1: 'Digital Health',
        thumb2: 'Life Sciences',
        description: 'Enabling healthcare organizations with secure digital platforms, connected patient experiences, intelligent data solutions, and efficient workflows.',
        intro: 'From HIPAA-compliant clinical cloud platforms to AI-assisted diagnostic pipelines, we engineer resilient software architectures that protect sensitive health data and enhance patient care.',
        overview: 'We deliver secure, HIPAA-compliant digital health ecosystems, telehealth architectures, and predictive analytics that modernize clinical workflows and elevate patient outcomes.',
        highlights: ['HIPAA / HITECH Compliant', 'End-to-End Clinical Encryption', 'Diagnostic AI Network', 'Real-Time Clinical Telemetry'],
        focus: [
            { title: 'Digital Health Platforms', text: 'Interoperable EHR/EMR architectures and FHIR data pipelines' },
            { title: 'Patient Experience', text: 'Connected telehealth, mobile health portals, and triage bots' },
            { title: 'Healthcare Analytics', text: 'Predictive diagnostic models and population health telemetry' },
            { title: 'Workflow Automation', text: 'Automated clinical documentation and claim validation' },
        ],
        solutions: [
            { title: 'Digital health platforms', text: 'Scalable cloud clinical management platforms with seamless EHR/EMR interoperability.' },
            { title: 'Patient experience', text: 'Unified telehealth consults, self-service portals, and remote physiological monitoring.' },
            { title: 'Healthcare analytics', text: 'AI-powered clinical decision support systems and epidemiological trend forecasting.' },
            { title: 'Workflow automation', text: 'Intelligent medical billing, claim adjudication automation, and digital prescription routing.' },
            { title: 'Data protection & compliance', text: 'End-to-end encryption complying with HIPAA, HITECH, and global health data standards.' },
        ],
    },
    {
        Id: '3',
        pImg: pImg3,
        title: 'Manufacturing',
        slug: 'Manufacturing',
        sub: 'Industry 4.0 & Operations',
        thumb1: 'Industry 4.0',
        thumb2: 'Smart Factories & IIoT',
        description: 'Helping manufacturers connect operations, automate processes, and use real-time intelligence to create smarter and more efficient industrial environments.',
        intro: 'We bridge operational technology (OT) with enterprise IT to unlock holistic industrial IoT telemetry, automated quality assurance, digital twin simulation, and resilient supply chain networks.',
        overview: 'We empower industrial enterprises with smart factory transformation, real-time IoT observability, predictive asset maintenance, and autonomous supply chains.',
        highlights: ['Industry 4.0 Telemetry', 'Active Shopfloor Synchronization', 'Predictive Maintenance', 'Zero Unplanned Machine Downtime'],
        focus: [
            { title: 'Smart Manufacturing', text: 'Digital twin production lines and real-time shopfloor MES' },
            { title: 'Industrial Automation', text: 'Robotic process automation and PLC/SCADA cloud telemetry' },
            { title: 'IoT & Connected Operations', text: 'Industrial edge sensor fabrics and asset tracking systems' },
            { title: 'Predictive Maintenance', text: 'Vibration/thermal anomaly detection and automated work orders' },
        ],
        solutions: [
            { title: 'Smart manufacturing', text: 'Shopfloor telemetry, automated Manufacturing Execution Systems (MES), and digital twins.' },
            { title: 'Industrial automation', text: 'Edge robotic process control, automated assembly lines, and PLC integration.' },
            { title: 'IoT & connected operations', text: 'High-density sensor fabrics, equipment health tracking, and edge analytics.' },
            { title: 'Predictive maintenance', text: 'Machine-learning anomaly detection algorithms that eliminate unplanned plant downtime.' },
            { title: 'Supply chain visibility', text: 'End-to-end logistics tracking, automated inventory buffering, and raw material demand forecasting.' },
        ],
    },
    {
        Id: '4',
        pImg: pImg4,
        title: 'Retail & CPG',
        slug: 'Retail-and-CPG',
        sub: 'Commerce & Consumer Goods',
        thumb1: 'Commerce & CPG',
        thumb2: 'Modern Commerce',
        description: 'Creating connected commerce experiences that help retailers and consumer brands understand customers, optimize operations, and grow through digital innovation.',
        intro: 'We engineer headless e-commerce architectures, AI recommendation engines, dynamic pricing frameworks, and real-time omnichannel inventory engines to maximize lifetime customer value.',
        overview: 'We accelerate retail transformation through hyper-personalized omnichannel commerce, AI-driven inventory forecasting, and frictionless customer journey orchestrations.',
        highlights: ['Omnichannel Cloud', 'Real-Time Inventory Routing', 'Personalization Engine', 'AI Predictive Merchandising'],
        focus: [
            { title: 'Digital Commerce', text: 'Composable, headless e-commerce and microservices storefronts' },
            { title: 'Customer Experience', text: 'Hyper-personalized recommendation systems and loyalty hubs' },
            { title: 'Retail Analytics', text: 'Consumer sentiment analysis and dynamic basket intelligence' },
            { title: 'Omnichannel Solutions', text: 'Unified POS, automated fulfillment, and smart inventory' },
        ],
        solutions: [
            { title: 'Digital commerce', text: 'Composable, API-first headless commerce storefronts engineered for high peak traffic.' },
            { title: 'Customer experience', text: 'Context-aware AI recommendation engines, dynamic search, and loyalty personalization.' },
            { title: 'Retail analytics', text: 'Real-time consumer behavior analytics, basket affinity analysis, and dynamic pricing engines.' },
            { title: 'Omnichannel solutions', text: 'Unified point-of-sale (POS), smart order routing, and automated micro-fulfillment.' },
            { title: 'Inventory optimization', text: 'Predictive demand forecasting that minimizes stockouts and reduces holding costs.' },
        ],
    },
]

export default Project;
