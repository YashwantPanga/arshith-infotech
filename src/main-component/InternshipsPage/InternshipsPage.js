import React, { Fragment, useState } from 'react';
import { Link } from 'react-router-dom'
import { Accordion, AccordionBody, AccordionHeader, AccordionItem } from 'reactstrap';
import Header from '../../components/header/Header';
import PageTitle from '../../components/pagetitle/PageTitle'
import Scrollbar from '../../components/scrollbar/scrollbar'
import Footer from '../../components/footer/Footer';
import CtaSection from '../../components/CtaSection/CtaSection';
import Testimonial, { InternVoices } from '../../components/Testimonial/Testimonial';
import { Internships, InternFaq } from '../../api/careers';
import heroImg from '../../images/arshith/internships-hero.jpg'

const WhyIntern = [
    { Title: '01. Live Production Work', Des: 'Work on active client engagements, cloud infrastructure, AI models, and real microservices architectures with modern CI/CD pipelines. Real-world codebase access, code reviews & best practices, and deploying software to production.' },
    { Title: '02. 1-on-1 Tech Mentorship', Des: 'Every intern is paired with a designated senior tech lead who provides daily guidance, architecture reviews, and personalized career advice. Weekly 1-on-1 sprint reviews, tech stack deep-dives, and resume & interview coaching.' },
    { Title: '03. Paid & Verified Credentials', Des: 'Receive a competitive monthly stipend, official project completion certificate, recommendation letters, and college credit approval, with academic NOC compliance support.' },
    { Title: '04. PPO Fast-Track Pathway', Des: 'Exceptional performers receive direct Pre-Placement Offers (PPO) for full-time associate engineer and consultant positions upon graduation — 85%+ PPO conversion track record.' },
]

const Phases = [
    { phase: 'Phase 01', title: 'Foundation & System Onboarding', time: 'Weeks 1 – 2: Tooling & Architecture', text: "Get familiar with Arshith Info-Tech's technology ecosystem, code repositories, development environment setup, enterprise security hygiene, and agile workflows." },
    { phase: 'Phase 02', title: 'Agile Sprints & Live Project Building', time: 'Weeks 3 – 10: Production Implementation', text: 'Embed directly into an active project squad. Write unit-tested code, build microservices, train machine learning models, and participate in daily standups and sprint retrospectives.' },
    { phase: 'Phase 03', title: 'Capstone Demo Day & PPO Evaluation', time: 'Weeks 11 – 12+: Final Presentation', text: 'Present your capstone project outcomes to technical leaders and directors. Receive comprehensive performance reviews, certificates, and full-time PPO decisions.' },
]

const InternshipsPage = () => {

    const [open, setOpen] = useState('1');
    const toggle = (id) => setOpen(open === id ? undefined : id);

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    return (
        <Fragment>
            <Header />
            <main className="page_content about-page">
                <PageTitle pageTitle={'Launch Your Tech Career With Live Innovation'} pagesub={'Internships 2026'} pageTop={'Students & Graduate Programs'} />
                <section className="about_section section_space bg-light">
                    <div className="container">
                        <div className="row align-items-center justify-content-lg-between">
                            <div className="col-lg-6 order-lg-last">
                                <img src={heroImg} alt="Interns collaborating at Arshith Info-Tech" style={{ width: '100%', borderRadius: '10px' }} />
                            </div>
                            <div className="col-lg-5">
                                <div className="about_content">
                                    <div className="heading_block">
                                        <div className="heading_focus_text">
                                            Experience the
                                            <span className="badge bg-secondary text-white">Difference</span>
                                        </div>
                                        <h2 className="heading_text">Why Choose Arshith Info-Tech Internship?</h2>
                                        <p className="heading_description mb-0">
                                            Step into real-world technology challenges across AI, Cloud, Full-Stack Engineering, and Cybersecurity. Work directly with industry architects, build production-grade solutions, and fast-track your path to full-time career opportunities.
                                        </p>
                                    </div>
                                    <ul className="icon_list unordered_list_block mb-5">
                                        {['100+ Interns Mentored', '85% PPO Conversion Rate', '1-on-1 Senior Mentorship', 'Paid & Certified — Stipend + Industry Certificate', 'PPO Opportunities — Fast-Track to Full-Time Roles'].map((t, i) => (
                                            <li key={i}>
                                                <span className="icon_list_icon"><i className="fa-solid fa-circle fa-fw"></i></span>
                                                <span className="icon_list_text">{t}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <a href="#tracks" className="btn">
                                        <span className="btn_label" data-text="Explore Internship Roles">Explore Internship Roles</span>
                                        <span className="btn_icon"><i className="fa-solid fa-arrow-up-right"></i></span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <Testimonial items={WhyIntern} badge="Why" label="Intern With Us" heading="We Don't Believe in Coffee-Runs or Mock Tutorials" description="From day one, you are integrated into active engineering squads solving genuine technology problems for global enterprises." />

                <section className="policy_section section_space">
                    <div className="container">
                        <div className="heading_block text-center">
                            <div className="heading_focus_text">
                                <span className="badge bg-secondary text-white">Structured</span>
                                Learning
                            </div>
                            <h2 className="heading_text mb-0">The 3-Phase Internship Journey</h2>
                            <p className="heading_description mt-3 mb-0">A comprehensive, structured roadmap engineered to transform academic knowledge into enterprise-grade problem solving.</p>
                        </div>
                        <div className="row">
                            {Phases.map((p, i) => (
                                <div className="col-lg-4" key={i}>
                                    <div className="iconbox_block h-100">
                                        <div className="iconbox_content">
                                            <span className="badge bg-secondary text-white mb-3">{p.phase}</span>
                                            <h3 className="iconbox_title">{p.title}</h3>
                                            <p><strong>{p.time}</strong></p>
                                            <p className="mb-0">{p.text}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="service_section section_space bg-light" id="tracks">
                    <div className="container">
                        <div className="heading_block text-center">
                            <div className="heading_focus_text">
                                <span className="badge bg-secondary text-white">Open Positions</span>
                                2026
                            </div>
                            <h2 className="heading_text mb-0">Available Internship Tracks</h2>
                            <p className="heading_description mt-3 mb-0">Applications are open for 3-month and 6-month cohorts across engineering, AI, design, and cloud.</p>
                        </div>
                        <div className="row">
                            {Internships.map((job, i) => (
                                <div className="col-lg-4 col-md-6 mb-4" key={i}>
                                    <div className="iconbox_block h-100">
                                        <div className="iconbox_content">
                                            <span className="badge bg-secondary text-white mb-3">{job.track}</span>
                                            <h3 className="iconbox_title">{job.title}</h3>
                                            <p>{job.summary}</p>
                                            <p className="mb-3"><strong>3 – 6 Months · Bengaluru / Hybrid · Paid Stipend · PPO Eligible</strong></p>
                                            <Link onClick={ClickHandler} to="/contact" className="btn_unfill">
                                                <span className="btn_icon"><i className="fa-solid fa-arrow-up-right"></i></span>
                                                <span className="btn_label">Apply Now</span>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <Testimonial items={InternVoices} badge="Voices of" label="Experience" heading="From Interns to Full-Time Leaders" description="Hear from previous interns who transitioned into full-time engineering and consulting careers at Arshith Info-Tech." />

                <section className="faq_section section_space">
                    <div className="container">
                        <div className="heading_block text-center">
                            <div className="heading_focus_text">
                                <span className="badge bg-secondary text-white">Common</span>
                                Questions
                            </div>
                            <h2 className="heading_text mb-0">Frequently Asked Questions</h2>
                        </div>
                        <Accordion open={open} toggle={toggle} className="accordion" id="intern_faq">
                            {InternFaq.map((f, i) => (
                                <AccordionItem className="accordion-item" key={i}>
                                    <AccordionHeader targetId={`${i + 1}`}>{f.q}</AccordionHeader>
                                    <AccordionBody accordionId={`${i + 1}`} className='acc_body'>
                                        <p className="m-0">{f.a}</p>
                                    </AccordionBody>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                </section>
            </main>
            <CtaSection />
            <Footer />
            <Scrollbar />
        </Fragment>
    )
};
export default InternshipsPage;
