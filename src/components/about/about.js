import React from 'react'
import { Link } from 'react-router-dom'
import about1 from '../../images/arshith/corporate-engineering-hub-2026.jpg'
import about2 from '../../images/arshith/about-team.jpg'
import about3 from '../../images/arshith/life-tech.jpg'

const About = (props) => {


    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    return (
        <section className="about_section section_space">
            <div className="container">
                <div className="row align-items-center justify-content-lg-between">
                    <div className="col-lg-6">
                        <div className="about_image_1">
                            <img src={about1} alt="Arshith Info-Tech - About" />
                            <img src={about2} data-parallax='{"y" : 80, "smoothness": 6}' alt="Arshith Info-Tech - About" />
                            <img src={about3} data-parallax='{"y" : -80, "smoothness": 6}' alt="Arshith Info-Tech - About" />
                        </div>
                    </div>
                    <div className="col-lg-5">
                        <div className="about_content">
                            <div className="heading_block">
                                <div className="heading_focus_text">
                                    Who We
                                    <span className="badge bg-secondary text-white">Are</span>
                                </div>
                                <h2 className="heading_text">
                                    Supercharging Progress
                                </h2>
                                <p className="heading_description mb-0">
                                    At Arshith Info-Tech, we turn technology into meaningful business outcomes. We help organizations modernize their operations, strengthen digital capabilities, and build secure, scalable solutions for a rapidly changing world. Through AI, cloud, cybersecurity, digital engineering, and enterprise technologies, we help our clients move from ideas to impact with confidence.
                                </p>
                            </div>
                            <ul className="icon_list unordered_list_block mb-5">
                                <li>
                                    <span className="icon_list_icon">
                                        <i className="fa-solid fa-circle fa-fw"></i>
                                    </span>
                                    <span className="icon_list_text">
                                        Innovation & Technology — building smarter solutions with AI, cloud, and emerging technologies.
                                    </span>
                                </li>
                                <li>
                                    <span className="icon_list_icon">
                                        <i className="fa-solid fa-circle fa-fw"></i>
                                    </span>
                                    <span className="icon_list_text">
                                        Business-Focused Solutions — delivering practical technology solutions designed around real business needs.
                                    </span>
                                </li>
                                <li>
                                    <span className="icon_list_icon">
                                        <i className="fa-solid fa-circle fa-fw"></i>
                                    </span>
                                    <span className="icon_list_text">
                                        Secure & Scalable — creating reliable, secure, and scalable digital solutions that grow with your business.
                                    </span>
                                </li>
                            </ul>
                            <ul className="btns_group unordered_list p-0 justify-content-start">
                                <li>
                                    <Link onClick={ClickHandler} to="/about" className="btn">
                                        <span className="btn_label" data-text="Learn More About Us">Learn More About Us</span>
                                        <span className="btn_icon">
                                            <i className="fa-solid fa-arrow-up-right"></i>
                                        </span>
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About;