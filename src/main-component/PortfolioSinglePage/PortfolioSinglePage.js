import React, { Fragment } from 'react';
import Header from '../../components/header/Header';
import Project from '../../api/project';
import { Link } from "react-router-dom";
import { useParams } from 'react-router-dom';
import PageTitle from '../../components/pagetitle/PageTitle'
import Scrollbar from '../../components/scrollbar/scrollbar'
import Footer from '../../components/footer/Footer';
import CtaSection from '../../components/CtaSection/CtaSection';
import icon from '../../images/icons/icon_check_3.svg'


const PortfolioSinglePage = (props) => {
    const { slug } = useParams()
    const PortfolioDetails = Project.find(item => item.slug === slug) || Project[0]
    const index = Project.indexOf(PortfolioDetails)
    const others = Project.filter(p => p.slug !== PortfolioDetails.slug).slice(0, 2)

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    return (
        <Fragment>
            <Header />
            <main className="page_content about-page">
                <PageTitle pageTitle={PortfolioDetails.title} pagesub={PortfolioDetails.sub} pageTop={`Industry 0${index + 1}`} />
                <section className="portfolio_details_section section_space bg-light">
                    <div className="container">
                        <div className="details_item_image">
                            <img src={PortfolioDetails.pImg} alt={PortfolioDetails.title} style={{ width: '100%', maxHeight: '560px', objectFit: 'cover' }} />
                        </div>
                        <h2 className="details_item_title">{PortfolioDetails.title}</h2>
                        <p>
                            {PortfolioDetails.description}
                        </p>
                        <p className="mb-0">
                            {PortfolioDetails.intro}
                        </p>
                        <hr />
                        <ul className="portfolio_details_info_list icon_list unordered_list justify-content-lg-between mb-5">
                            {PortfolioDetails.highlights.map((h, i) => (
                                <li key={i}>
                                    <span className="icon_list_text">
                                        <strong className="text-dark text-uppercase">{h}</strong>
                                    </span>
                                </li>
                            ))}
                        </ul>

                        <h3 className="details_item_info_title pt-4">Core Focus Areas</h3>
                        <div className="row mb-4">
                            {PortfolioDetails.focus.map((f, i) => (
                                <div className="col-lg-6 mb-4" key={i}>
                                    <div className="iconbox_block layout_icon_left h-100">
                                        <div className="iconbox_icon">
                                            <img src={icon} alt="Check SVG Icon" />
                                        </div>
                                        <div className="iconbox_content">
                                            <h3 className="iconbox_title">{f.title}</h3>
                                            <p className="mb-0">{f.text}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <h3 className="details_item_info_title pt-4">Overview</h3>
                        <p>
                            {PortfolioDetails.overview}
                        </p>

                        <h3 className="details_item_info_title pt-4">Key Solutions</h3>
                        <ul className="icon_list unordered_list_block mb-5">
                            {PortfolioDetails.solutions.map((sol, i) => (
                                <li key={i}>
                                    <span className="icon_list_icon">
                                        <img src={icon} alt="Check SVG Icon" />
                                    </span>
                                    <span className="icon_list_text">
                                        <strong className="text-dark">{sol.title}:</strong> {sol.text}
                                    </span>
                                </li>
                            ))}
                        </ul>

                        <ul className="btns_group unordered_list p-0 justify-content-start">
                            <li>
                                <Link onClick={ClickHandler} to="/contact" className="btn">
                                    <span className="btn_label" data-text="Talk to Our Experts">Talk to Our Experts</span>
                                    <span className="btn_icon">
                                        <i className="fa-solid fa-arrow-up-right"></i>
                                    </span>
                                </Link>
                            </li>
                            <li>
                                <Link onClick={ClickHandler} to="/industries" className="btn btn-outline-light">
                                    <span className="btn_label" data-text="Back to Industries">Back to Industries</span>
                                    <span className="btn_icon">
                                        <i className="fa-solid fa-arrow-up-right"></i>
                                    </span>
                                </Link>
                            </li>
                        </ul>

                        <h3 className="details_item_info_title pt-5 mb-4">Explore Other Industries</h3>
                        <div className="row">
                            {others.map((project, prj) => (
                                <div className="col-lg-6" key={prj}>
                                    <div className="portfolio_block portfolio_layout_2">
                                        <div className="portfolio_image">
                                            <Link onClick={ClickHandler} className="portfolio_image_wrap bg-light" to={`/industry/${project.slug}`}>
                                                <img src={project.pImg} alt={project.title} />
                                            </Link>
                                        </div>
                                        <div className="portfolio_content">
                                            <h3 className="portfolio_title">
                                                <Link onClick={ClickHandler} to={`/industry/${project.slug}`}>
                                                    {project.title}
                                                </Link>
                                            </h3>
                                            <ul className="category_list unordered_list">
                                                <li><Link onClick={ClickHandler} to={`/industry/${project.slug}`}><i className="fa-solid fa-tags"></i> {project.thumb1}</Link></li>
                                                <li><Link onClick={ClickHandler} to={`/industry/${project.slug}`}><i className="fa-solid fa-building"></i> {project.thumb2}</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
                <CtaSection />
            </main>
            <Footer />
            <Scrollbar />
        </Fragment>
    )
};
export default PortfolioSinglePage;
