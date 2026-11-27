import React, { Fragment } from 'react';
import Header from '../../components/header/Header';
import PageTitle from '../../components/pagetitle/PageTitle'
import Scrollbar from '../../components/scrollbar/scrollbar'
import Footer from '../../components/footer/Footer';
import aImg from '../../images/arshith/about-team.jpg'
import aImg2 from '../../images/arshith/corporate-engineering-hub-2026.jpg'
import PolicySection from './Policy';
import WhyUs from './WhyUs';
import FeaturesSection from '../../components/FeaturesSection/FeaturesSection';
import TeamSection from '../../components/TeamSection/TeamSection';
import CtaSection from '../../components/CtaSection/CtaSection';


const AboutUsPage = (props) => {

    return (
        <Fragment>
            <Header />
            <main className="page_content about-page">
                <PageTitle pageTitle={'About Arshith Group'} pagesub={'3 Core Pillars'} pageTop={'Architecting Growth Across'} />
                <section className="intro_about_section section_space bg-light">
                    <div className="intro_about_content">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-8">
                                    <div className="image_wrap">
                                        <img src={aImg} alt="Arshith Group Corporate Team" style={{ width: '100%', height: '460px', objectFit: 'cover' }} />
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className="image_wrap position-relative">
                                        <img src={aImg2} alt="Arshith Info-Tech Innovation & Engineering Team" style={{ width: '100%', height: '460px', objectFit: 'cover' }} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="container">
                        <div className="heading_block mb-0">
                            <div className="row justify-content-lg-between">
                                <div className="col-lg-4">
                                    <div className="heading_focus_text">
                                        Our
                                        <span className="badge bg-secondary text-white">Journey</span>
                                    </div>
                                    <h2 className="heading_text mb-0">
                                        The Arshith Story
                                    </h2>
                                    <p className="heading_description mt-3 mb-0">
                                        Arshith Group is a high-growth corporate ecosystem built on innovation, digital transformation, and sustainable business solutions. Through our three key entities, we empower enterprises to scale, innovate, and succeed across global markets.
                                    </p>
                                </div>
                                <div className="col-lg-7">
                                    <p className="heading_description">
                                        Founded in <b>2019</b> with the inception of <b>SunTech Solutions</b>, Arshith Group began as an ambitious enterprise dedicated to corporate consulting, operations management, and business scaling. By delivering backend operational support and strategic consulting, SunTech built a strong foundation of trust and client satisfaction.
                                    </p>
                                    <p className="heading_description">
                                        As service operations expanded into digital consulting and technical infrastructure, all business divisions were consolidated under the unified corporate identity of <b>Arshith Group in 2023</b> — establishing a multi-sector conglomerate engineered for sustainable innovation.
                                    </p>
                                    <p className="heading_description">
                                        In <b>2025</b>, the group incorporated <b>Arshith Fresh India Pvt Ltd</b>, pioneering a direct-to-consumer e-commerce platform that connects farmers directly with consumers. By delivering 100% natural, farm-sourced products, Arshith Fresh empowers local agricultural communities while guaranteeing uncompromised purity to households.
                                    </p>
                                    <p className="heading_description mb-0">
                                        Today, through <b>Arshith InfoTech</b> (scaled globally in 2025), the organization engineers cutting-edge software solutions, cloud architectures, and digital transformations for enterprises worldwide. By uniting technology, sustainability, and trust, Arshith Group is building a future where innovation benefits everyone.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <PolicySection />
                <FeaturesSection />
                <TeamSection />
                <WhyUs />
                <CtaSection />
            </main>
            <Footer />
            <Scrollbar />
        </Fragment>
    )
};
export default AboutUsPage;
