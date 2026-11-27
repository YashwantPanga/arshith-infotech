import React, { Fragment, useState } from 'react';
import { Link } from 'react-router-dom'
import Header from '../../components/header/Header';
import PageTitle from '../../components/pagetitle/PageTitle'
import Scrollbar from '../../components/scrollbar/scrollbar'
import Footer from '../../components/footer/Footer';
import CtaSection from '../../components/CtaSection/CtaSection';
import Testimonial from '../../components/Testimonial/Testimonial';
import { Jobs } from '../../api/careers';
import heroImg from '../../images/arshith/careers-hero.jpg'
import life1 from '../../images/arshith/life-collab.png'
import life2 from '../../images/arshith/life-learning.jpg'
import life3 from '../../images/arshith/life-tech.jpg'

const WhyJoin = [
    { Title: '01. Grow', Des: 'Build your skills through continuous learning, mentorship, and exposure to modern technologies. Personalized development roadmaps, industry certification sponsorships, and senior executive mentorship.' },
    { Title: '02. Innovate', Des: 'Work on challenging problems and explore new ideas across AI, cloud, cybersecurity, engineering, and digital transformation. Hackathons and incubation labs, next-generation cloud architectures, and real-world AI implementation.' },
    { Title: '03. Collaborate', Des: 'Work with talented teams where different perspectives come together to create better solutions. Cross-functional agile squads, transparent open-door leadership, and an inclusive, supportive culture.' },
    { Title: '04. Make an Impact', Des: 'Contribute to technology solutions that solve real business problems and create measurable value. Mission-critical enterprise client projects at global digital transformation scale.' },
]

const Values = [
    { title: 'Curiosity', text: 'Stay curious, keep learning, and explore better ways to solve problems.', tag: 'Never stop exploring' },
    { title: 'Ownership', text: 'Take responsibility, follow through, and create meaningful results.', tag: 'Empowered accountability' },
    { title: 'Collaboration', text: 'Share knowledge, respect different perspectives, and succeed together.', tag: 'Win as one team' },
    { title: 'Continuous Improvement', text: 'Learn from every experience and keep raising the quality of our work.', tag: 'Excellence by design' },
]

const Life = [
    { img: life1, tag: 'Team Collaboration', title: 'Creative Problem Solving', text: 'Engineers and architects collaborating in open brainstorming sessions to architect scalable solutions.' },
    { img: life2, tag: 'Knowledge Sharing', title: 'Learning & Development', text: 'Regular tech talks, peer code reviews, and deep-dive technical workshops.' },
    { img: life3, tag: 'Innovation Culture', title: 'Technology Discussions', text: 'Exploring modern frameworks, cloud architectures, and emerging AI paradigms.' },
]

const CareersPage = () => {

    const [dept, setDept] = useState('All Opportunities');
    const depts = ['All Opportunities'].concat(Jobs.map(j => j.dept));
    const list = dept === 'All Opportunities' ? Jobs : Jobs.filter(j => j.dept === dept);

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    return (
        <Fragment>
            <Header />
            <main className="page_content about-page">
                <PageTitle pageTitle={'Build Your Future With Us'} pagesub={'Careers'} pageTop={'Join Arshith Info-Tech'} />
                <section className="about_section section_space bg-light">
                    <div className="container">
                        <div className="row align-items-center justify-content-lg-between">
                            <div className="col-lg-6 order-lg-last">
                                <div className="image_wrap">
                                    <img src={heroImg} alt="Technology Team Collaborating at Arshith Info-Tech" style={{ width: '100%', borderRadius: '10px' }} />
                                </div>
                            </div>
                            <div className="col-lg-5">
                                <div className="about_content">
                                    <div className="heading_block">
                                        <div className="heading_focus_text">
                                            Why Build Your
                                            <span className="badge bg-secondary text-white">Career</span>
                                        </div>
                                        <h2 className="heading_text">
                                            Why Build Your Career With Arshith Info-Tech?
                                        </h2>
                                        <p className="heading_description mb-0">
                                            Join a team of curious thinkers, technology enthusiasts, and problem solvers who are building solutions for the digital world. We believe great technology starts with great people.
                                        </p>
                                    </div>
                                    <ul className="icon_list unordered_list_block mb-5">
                                        {['100% Collaborative Spirit', 'Continuous Learning & Mentorship', 'Global Project Exposure', 'Modern Tech Stacks — AI, Cloud & Distributed Systems', 'Career Acceleration — Structured Growth Pathways'].map((t, i) => (
                                            <li key={i}>
                                                <span className="icon_list_icon"><i className="fa-solid fa-circle fa-fw"></i></span>
                                                <span className="icon_list_text">{t}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <ul className="btns_group unordered_list p-0 justify-content-start">
                                        <li>
                                            <a href="#openings" className="btn">
                                                <span className="btn_label" data-text="Explore Opportunities">Explore Opportunities</span>
                                                <span className="btn_icon"><i className="fa-solid fa-arrow-up-right"></i></span>
                                            </a>
                                        </li>
                                        <li>
                                            <Link onClick={ClickHandler} to="/internships" className="btn btn-outline-light">
                                                <span className="btn_label" data-text="Internship Programs">Internship Programs</span>
                                                <span className="btn_icon"><i className="fa-solid fa-arrow-up-right"></i></span>
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <Testimonial items={WhyJoin} badge="Why Join" label="Us" heading="Grow, Innovate, Collaborate & Make an Impact" description="We create an environment where individuals can learn, collaborate, experiment, and grow while working on meaningful technology challenges." />

                <section className="blog_section section_space">
                    <div className="container">
                        <div className="heading_block text-center">
                            <div className="heading_focus_text">
                                <span className="badge bg-secondary text-white">Workplace</span>
                                Culture
                            </div>
                            <h2 className="heading_text mb-0">Life at Arshith Info-Tech</h2>
                            <p className="heading_description mt-3 mb-0">More than projects and technology, we are building a workplace where people can learn, share ideas, and grow together.</p>
                        </div>
                        <div className="row">
                            {Life.map((l, i) => (
                                <div className="col-lg-4" key={i}>
                                    <div className="blog_post_block">
                                        <div className="blog_post_image">
                                            <span className="image_wrap"><img src={l.img} alt={l.title} style={{ width: '100%', height: '260px', objectFit: 'cover' }} /></span>
                                        </div>
                                        <div className="blog_post_content">
                                            <div className="post_meta_wrap">
                                                <ul className="category_btns_group unordered_list"><li><span>{l.tag}</span></li></ul>
                                            </div>
                                            <h3 className="blog_post_title">{l.title}</h3>
                                            <p className="mb-0">{l.text}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="policy_section bg-light section_space">
                    <div className="container">
                        <div className="heading_block text-center">
                            <div className="heading_focus_text">
                                <span className="badge bg-secondary text-white">Core</span>
                                Principles
                            </div>
                            <h2 className="heading_text mb-0">Grow With Us</h2>
                        </div>
                        <div className="row">
                            {Values.map((v, i) => (
                                <div className="col-lg-3 col-md-6" key={i}>
                                    <div className="iconbox_block h-100">
                                        <div className="iconbox_content">
                                            <h3 className="iconbox_title">{v.title}</h3>
                                            <p>{v.text}</p>
                                            <span className="badge bg-secondary-subtle text-dark">{v.tag}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="service_section section_space" id="openings">
                    <div className="container">
                        <div className="heading_block text-center">
                            <div className="heading_focus_text">
                                <span className="badge bg-secondary text-white">Career</span>
                                Opportunities
                            </div>
                            <h2 className="heading_text mb-0">Find Your Opportunity</h2>
                            <p className="heading_description mt-3 mb-0">Explore opportunities to work with our teams and build your career across technology, engineering, consulting, and business functions.</p>
                        </div>
                        <div className="filter_elements_nav">
                            <ul className="unordered_list justify-content-center">
                                {depts.map((d) => (
                                    <li key={d} className={dept === d ? 'active' : ''} onClick={() => setDept(d)}>{d}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="row">
                            {list.map((job, i) => (
                                <div className="col-lg-4 col-md-6 mb-4" key={i}>
                                    <div className="iconbox_block h-100">
                                        <div className="iconbox_content">
                                            <span className="badge bg-secondary text-white mb-3">{job.dept}</span>
                                            <h3 className="iconbox_title">{job.title}</h3>
                                            <p>{job.summary}</p>
                                            <ul className="icon_list unordered_list_block mb-3">
                                                <li><span className="icon_list_text"><strong>Location:</strong> India / Hybrid</span></li>
                                                <li><span className="icon_list_text"><strong>Type:</strong> Full Time · {job.exp}</span></li>
                                                <li><span className="icon_list_text"><strong>Team:</strong> {job.team}</span></li>
                                                <li><span className="icon_list_text"><strong>Skills:</strong> {job.skills.join(', ')}</span></li>
                                            </ul>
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
            </main>
            <CtaSection />
            <Footer />
            <Scrollbar />
        </Fragment>
    )
};
export default CareersPage;
