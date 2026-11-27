import React, { Fragment } from 'react';
import Services from '../../api/service'
import { useParams, Link } from 'react-router-dom'
import Header from '../../components/header/Header';
import PageTitle from '../../components/pagetitle/PageTitle'
import Scrollbar from '../../components/scrollbar/scrollbar'
import Footer from '../../components/footer/Footer';
import CtaSection from '../../components/CtaSection/CtaSection';
import ProcessTechnology from '../../components/software-company-components/ProcessTechnology/ProcessTechnology';
import srImg from '../../images/arshith/corporate-innovation-boardroom.jpg'
import srImg2 from '../../images/arshith/enterprise-software.jpg'
import srImg3 from '../../images/arshith/infrastructure-mgmt.jpg'
import srImg4 from '../../images/arshith/engineering-rd.jpg'
import icon from '../../images/icons/icon_check_3.svg'


const ServiceSinglePage = (props) => {

    const { slug } = useParams()

    const ServiceDetails = Services.find(item => item.slug === slug) || Services[0]
    const index = Services.indexOf(ServiceDetails)
    const half = Math.ceil(ServiceDetails.deliverables.length / 2)

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    return (
        <Fragment>
            <Header />
            <main className="page_content service-single-page">
                <PageTitle pageTitle={ServiceDetails.title} pagesub={ServiceDetails.tag} pageTop={`Service 0${index + 1}`} />
                <section className="service_details_section section_space bg-light">
                    <div className="container">
                        <div className="details_item_image position-relative">
                            <img src={srImg} alt={ServiceDetails.title} />
                        </div>
                        <h2 className="details_item_title">{ServiceDetails.title}</h2>
                        <p>
                            {ServiceDetails.description}
                        </p>
                        <p>
                            {ServiceDetails.overview}
                        </p>

                        <h3 className="details_item_info_title pt-4">Core Capabilities</h3>
                        <div className="row mb-4">
                            {ServiceDetails.capabilities.map((cap, i) => (
                                <div className="col-lg-6 mb-4" key={i}>
                                    <div className="iconbox_block layout_icon_left h-100">
                                        <div className="iconbox_icon">
                                            <img src={icon} alt="Check SVG Icon" />
                                        </div>
                                        <div className="iconbox_content">
                                            <h3 className="iconbox_title">{cap.title}</h3>
                                            <p className="mb-0">{cap.text}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
                <ProcessTechnology />
                <section className="service_details_section section_space bg-light pt-0">
                    <div className="container">
                        <h3 className="details_item_info_title">Key Capabilities & Deliverables</h3>
                        <p className="mb-4">
                            What we deliver as part of our {ServiceDetails.title} practice:
                        </p>
                        <div className="row mb-4">
                            {[ServiceDetails.deliverables.slice(0, half), ServiceDetails.deliverables.slice(half)].map((col, c) => (
                                <div className="col-lg-6" key={c}>
                                    <ul className="icon_list unordered_list_block">
                                        {col.map((item, i) => (
                                            <li key={i}>
                                                <span className="icon_list_icon">
                                                    <img src={icon} alt="Check SVG Icon" />
                                                </span>
                                                <span className="icon_list_text">
                                                    {item}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                        <ul className="btns_group unordered_list p-0 justify-content-start mb-5">
                            <li>
                                <Link onClick={ClickHandler} to="/contact" className="btn">
                                    <span className="btn_label" data-text="Consult With Our Experts">Consult With Our Experts</span>
                                    <span className="btn_icon">
                                        <i className="fa-solid fa-arrow-up-right"></i>
                                    </span>
                                </Link>
                            </li>
                            <li>
                                <Link onClick={ClickHandler} to="/service" className="btn btn-outline-light">
                                    <span className="btn_label" data-text="Back to Services">Back to Services</span>
                                    <span className="btn_icon">
                                        <i className="fa-solid fa-arrow-up-right"></i>
                                    </span>
                                </Link>
                            </li>
                        </ul>
                        <div className="row">
                            <div className="col-lg-4 col-md-6 col-sm-6">
                                <div className="details_item_image m-0">
                                    <img src={srImg2} alt="Service Details" />
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-6">
                                <div className="details_item_image m-0">
                                    <img src={srImg3} alt="Service Details" />
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-6">
                                <div className="details_item_image m-0">
                                    <img src={srImg4} alt="Service Details" />
                                </div>
                            </div>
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
export default ServiceSinglePage;
