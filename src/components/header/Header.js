import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'
import logo from '../../images/site_logo/arshith_logo_dark.svg'
import MobileMenu from '../MobileMenu/MobileMenu'
import Services from '../../api/service'
import Project from '../../api/project'

const Header = (props) => {

    const [mobailActive, setMobailState] = useState(false);

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    const [isSticky, setSticky] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setSticky(window.scrollY > 80);
        };
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <header className="site_header site_header_1">
            <div className="header_top text-center">
                <div className="container">
                    <p className="m-0">Next-Generation Enterprise Technology — <b>Bengaluru, India</b> · +91 8618471424 · info@arshithinfotech.com <Link onClick={ClickHandler} to="/contact"><u>Request a Consultation</u> <i className="fa-solid fa-angle-right"></i></Link></p>
                </div>
            </div>
            <div className={`header_bottom stricky  ${isSticky ? 'stricked-menu stricky-fixed' : ''}`}>
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-xl-3 col-lg-2 col-5">
                            <div className="site_logo">
                                <Link onClick={ClickHandler} className="site_link" to="/" style={{ maxWidth: '185px' }}>
                                    <img src={logo} alt="Arshith Info-Tech" />
                                </Link>
                                <Link onClick={ClickHandler} to="/careers" className="badge bg-danger-subtle text-danger">We’re Hiring</Link>
                            </div>
                        </div>
                        <div className="col-xl-6 col-lg-7 col-2">
                            <nav className="main_menu navbar navbar-expand-lg">
                                <div className="main_menu_inner collapse navbar-collapse justify-content-lg-center" id="main_menu_dropdown">
                                    <ul className="main_menu_list unordered_list justify-content-center">
                                        <li><Link onClick={ClickHandler} to="/">Home</Link></li>
                                        <li className="dropdown">
                                            <Link onClick={ClickHandler} className="nav-link" to="/about" id="company_submenu" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                About Us
                                            </Link>
                                            <ul className="dropdown-menu" aria-labelledby="company_submenu">
                                                <li><Link onClick={ClickHandler} to="/about">About Arshith Group</Link></li>
                                                <li><Link onClick={ClickHandler} to="/team">Leadership</Link></li>
                                                <li><Link onClick={ClickHandler} to="/team-single/Farook-N">CEO Office</Link></li>
                                            </ul>
                                        </li>
                                        <li className="dropdown">
                                            <Link onClick={ClickHandler} className="nav-link" to="/service" id="services_submenu" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                Services
                                            </Link>
                                            <ul className="dropdown-menu" aria-labelledby="services_submenu">
                                                <li><Link onClick={ClickHandler} to="/service">All Services</Link></li>
                                                {Services.map((s) => (
                                                    <li key={s.Id}><Link onClick={ClickHandler} to={`/service-single/${s.slug}`}>{s.title}</Link></li>
                                                ))}
                                            </ul>
                                        </li>
                                        <li className="dropdown">
                                            <Link onClick={ClickHandler} className="nav-link" to="/industries" id="industries_submenu" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                Industries
                                            </Link>
                                            <ul className="dropdown-menu" aria-labelledby="industries_submenu">
                                                <li><Link onClick={ClickHandler} to="/industries">All Industries</Link></li>
                                                {Project.map((p) => (
                                                    <li key={p.Id}><Link onClick={ClickHandler} to={`/industry/${p.slug}`}>{p.title}</Link></li>
                                                ))}
                                            </ul>
                                        </li>
                                        <li><Link onClick={ClickHandler} to="/insights">Insights</Link></li>
                                        <li className="dropdown">
                                            <Link onClick={ClickHandler} className="nav-link" to="/careers" id="careers_submenu" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                Careers
                                            </Link>
                                            <ul className="dropdown-menu" aria-labelledby="careers_submenu">
                                                <li><Link onClick={ClickHandler} to="/careers">Full-Time Careers</Link></li>
                                                <li><Link onClick={ClickHandler} to="/internships">Internships 2026</Link></li>
                                            </ul>
                                        </li>
                                        <li><Link onClick={ClickHandler} to="/contact">Contact</Link></li>
                                    </ul>
                                </div>
                            </nav>
                        </div>
                        <div className="col-xl-3 col-lg-3 col-5">
                            <ul className="header_btns_group unordered_list justify-content-end">
                                <li>
                                    <button className="mobile_menu_btn" onClick={() => setMobailState(!mobailActive)} type="button" data-bs-toggle="collapse" data-bs-target="#main_menu_dropdown" aria-expanded="false" aria-label="Toggle navigation">
                                        <i className="far fa-bars"></i>
                                    </button>
                                </li>
                                <li>
                                    <Link onClick={ClickHandler} className="btn btn-outline-light" to="/contact">
                                        <span className="btn_label" data-text="Let's Talk">Let's Talk</span>
                                        <span className="btn_icon">
                                            <i className="fa-solid fa-arrow-up-right"></i>
                                        </span>
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="mobail-wrap">
                    <div className={`mobail-menu ${mobailActive ? "active" : ""}`}>
                        <div className="xb-header-menu-scroll">
                            <div className="xb-menu-close xb-hide-xl xb-close" onClick={() => setMobailState(!mobailActive)}></div>
                            <nav className="xb-header-nav">
                                <MobileMenu />
                            </nav>
                        </div>
                    </div>
                    <div className="xb-header-menu-backdrop" onClick={() => setMobailState(false)}></div>
                </div>
            </div>
        </header>
    )
}

export default Header;
