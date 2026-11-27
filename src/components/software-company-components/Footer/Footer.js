import React from 'react'
import { Link } from 'react-router-dom'
import Bg from '../../../images/shapes/bg_pattern_3.svg'
import Bg2 from '../../../images/shapes/shape_space_6.svg'
import icon1 from '../../../images/shapes/shape_space_2.svg'
import icon2 from '../../../images/icons/icon_mail_2.svg'
import Slider from "react-slick";

const ClickHandler = () => {
  window.scrollTo(10, 0);
}

const SubmitHandler = (e) => {
  e.preventDefault()
}

var settings = {
  dots: false,
  infinite: true,
  speed: 3000,
  slidesToShow: 5,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 0,
  cssEase: "linear",
  arrows: false,

  responsive: [
    {
      breakpoint: 1025,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 1,
      }
    },
    {
      breakpoint: 991,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1
      }
    },
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1
      }
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1
      }
    },
    {
      breakpoint: 450,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1
      }
    },
    {
      breakpoint: 350,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    }
  ]
};

const Footer = (props) => {
  return (
    <footer className="site_footer footer_layout_2 section_decoration" style={{ backgroundImage: `url(${Bg})` }}>
      <div className="decoration_item shape_image_1">
        <img src={icon1} alt="Shape" />
      </div>
      <div className="container">
        <div className="service_pill_carousel swiper">
          <Slider {...settings}>
            <div className="swiper-slide">
              <a className="service_pill_block" href="/service-single/Digital-Transformation">
                <i className="fa-solid fa-check"></i>
                <span>Digital Transformation</span>
              </a>
            </div>
            <div className="swiper-slide">
              <a className="service_pill_block" href="/service-single/Cloud-Computing">
                <i className="fa-solid fa-check"></i>
                <span>Cloud Computing</span>
              </a>
            </div>
            <div className="swiper-slide">
              <a className="service_pill_block" href="/service-single/Engineering-and-RD">
                <i className="fa-solid fa-check"></i>
                <span>Engineering & R&D</span>
              </a>
            </div>
            <div className="swiper-slide">
              <a className="service_pill_block" href="/service-single/AI-and-Intelligent-Solutions">
                <i className="fa-solid fa-check"></i>
                <span>AI & Intelligent Solutions</span>
              </a>
            </div>
            <div className="swiper-slide">
              <a className="service_pill_block" href="/service-single/Cybersecurity">
                <i className="fa-solid fa-check"></i>
                <span>Cybersecurity</span>
              </a>
            </div>
            <div className="swiper-slide">
              <a className="service_pill_block" href="/service">
                <i className="fa-solid fa-check"></i>
                <span>Enterprise Software</span>
              </a>
            </div>
            <div className="swiper-slide">
              <a className="service_pill_block" href="/service-single/Digital-Transformation">
                <i className="fa-solid fa-check"></i>
                <span>Digital Transformation</span>
              </a>
            </div>
            <div className="swiper-slide">
              <a className="service_pill_block" href="/service-single/Cloud-Computing">
                <i className="fa-solid fa-check"></i>
                <span>Cloud Computing</span>
              </a>
            </div>
            <div className="swiper-slide">
              <a className="service_pill_block" href="/service-single/Engineering-and-RD">
                <i className="fa-solid fa-check"></i>
                <span>Engineering & R&D</span>
              </a>
            </div>
            <div className="swiper-slide">
              <a className="service_pill_block" href="/service-single/AI-and-Intelligent-Solutions">
                <i className="fa-solid fa-check"></i>
                <span>AI & Intelligent Solutions</span>
              </a>
            </div>
            <div className="swiper-slide">
              <a className="service_pill_block" href="/service-single/Cybersecurity">
                <i className="fa-solid fa-check"></i>
                <span>Cybersecurity</span>
              </a>
            </div>
            <div className="swiper-slide">
              <a className="service_pill_block" href="/service">
                <i className="fa-solid fa-check"></i>
                <span>Enterprise Software</span>
              </a>
            </div>
          </Slider>
        </div>
        <div className="footer_main_content">
          <div className="row justify-content-lg-between">
            <div className="col-lg-2 col-md-6">
              <div className="footer_widget">
                <h3 className="footer_info_title">Company</h3>
                <ul className="icon_list unordered_list_block">
                  <li>
                    <Link onClick={ClickHandler} to="/about">
                      <span className="icon_list_text">
                        About Arshith Group
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link onClick={ClickHandler} to="/team">
                      <span className="icon_list_text">
                        Leadership
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link onClick={ClickHandler} to="/insights">
                      <span className="icon_list_text">
                        Insights
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link onClick={ClickHandler} to="/careers">
                      <span className="icon_list_text">
                        Careers
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link onClick={ClickHandler} to="/internships">
                      <span className="icon_list_text">
                        Internships
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link onClick={ClickHandler} to="/contact">
                      <span className="icon_list_text">
                        Contact Us
                      </span>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-2 col-md-6">
              <div className="footer_widget">
                <h3 className="footer_info_title">Expertise</h3>
                <ul className="icon_list unordered_list_block">
                  <li>
                    <Link onClick={ClickHandler} to="/service-single/Cloud-Computing">
                      <span className="icon_list_text">
                        Cloud Migration
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link onClick={ClickHandler} to="/service-single/AI-and-Intelligent-Solutions">
                      <span className="icon_list_text">
                        Applied AI & Data
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link onClick={ClickHandler} to="/service-single/Cybersecurity">
                      <span className="icon_list_text">
                        Cybersecurity
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link onClick={ClickHandler} to="/service-single/Engineering-and-RD">
                      <span className="icon_list_text">
                        Digital Engineering
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link onClick={ClickHandler} to="/service-single/Digital-Transformation">
                      <span className="icon_list_text">
                        Legacy Modernization
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link onClick={ClickHandler} to="/service-single/AI-and-Intelligent-Solutions">
                      <span className="icon_list_text">
                        Predictive Analytics
                      </span>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-2 col-md-6">
              <div className="footer_widget">
                <h3 className="footer_info_title">Industries</h3>
                <ul className="icon_list unordered_list_block">
                  <li>
                    <Link onClick={ClickHandler} to="/industry/Banking-and-FinTech">
                      <span className="icon_list_text">
                        Banking
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link onClick={ClickHandler} to="/industry/Banking-and-FinTech">
                      <span className="icon_list_text">
                        FinTech
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link onClick={ClickHandler} to="/industry/Healthcare">
                      <span className="icon_list_text">
                        Healthcare
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link onClick={ClickHandler} to="/industry/Manufacturing">
                      <span className="icon_list_text">
                        Manufacturing
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link onClick={ClickHandler} to="/industry/Retail-and-CPG">
                      <span className="icon_list_text">
                        Retail & CPG
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link onClick={ClickHandler} to="/industries">
                      <span className="icon_list_text">
                        All Industries
                      </span>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="footer_widget pe-lg-3">
                <h2 className="footer_info_title">Newsletter</h2>
                <p>
                  Get the latest insights on AI, Cloud, and Digital Transformation delivered to your inbox. Bengaluru, Karnataka, India · +91 8618471424 · info@arshithinfotech.com
                </p>
                <form className="footer_newslatter_2" onSubmit={SubmitHandler}>
                  <label htmlFor="footer_mail_input">
                    <img src={icon2} alt="Mail SVG Icon" />
                  </label>
                  <input id="footer_mail_input" type="email" name="email" placeholder="Enter your email" />
                  <button type="submit">Send</button>
                </form>



                <ul className="social_icons_block unordered_list">
                  <li>
                    <Link onClick={ClickHandler} to="/contact">
                      <i className="fa-brands fa-facebook-f"></i>
                    </Link>
                  </li>
                  <li>
                    <Link onClick={ClickHandler} to="/contact">
                      <i className="fa-brands fa-twitter"></i>
                    </Link>
                  </li>
                  <li>
                    <Link onClick={ClickHandler} to="/contact">
                      <i className="fa-brands fa-linkedin-in"></i>
                    </Link>
                  </li>
                  <li>
                    <Link onClick={ClickHandler} to="/contact">
                      <i className="fa-brands fa-youtube"></i>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer_bottom" style={{ backgroundImage: `url(${Bg2})` }}>
        <div className="container d-md-flex align-items-md-center justify-content-md-between">
          <p className="copyright_text m-0">
            © 2026 Arshith Info-Tech. All rights reserved.
          </p>
          <ul className="icon_list unordered_list">
            <li>
              <Link onClick={ClickHandler} to="/contact">
                <span className="icon_list_icon">
                  <i className="fa-solid fa-circle"></i>
                </span>
                <span className="icon_list_text">
                  Terms of Service
                </span>
              </Link>
            </li>
            <li>
              <Link onClick={ClickHandler} to="/contact">
                <span className="icon_list_icon">
                  <i className="fa-solid fa-circle"></i>
                </span>
                <span className="icon_list_text">
                  Privacy Policy
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

export default Footer;