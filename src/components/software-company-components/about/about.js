import React from 'react';
import { Link } from 'react-router-dom'
import Project from '../../../api/project'
import Bg from '../../../images/backgrounds/bg_image_2.webp'
import Bg2 from '../../../images/shapes/shape_bg_1.webp'
import Bg3 from '../../../images/shapes/shape_title_under_line.svg'
import about1 from '../../../images/about/about_image_6.webp'
import aIcon1 from '../../../images/avatar/avatar_1.webp'
import aIcon2 from '../../../images/avatar/avatar_2.webp'
import aIcon3 from '../../../images/avatar/avatar_3.webp'
import aIcon4 from '../../../images/icons/icon_global.svg'
import aIcon5 from '../../../images/shapes/shape_line.webp'
import shape1 from '../../../images/shapes/shape_space_2.svg'
import case1 from '../../../images/case/case_image_1.webp'
import case2 from '../../../images/case/case_image_2.webp'
import case3 from '../../../images/case/case_image_3.webp'
import case4 from '../../../images/case/case_image_4.webp'
import tPython from '../../../images/case/icon_python.svg'
import tPostgres from '../../../images/case/icon_elephent.svg'
import tNet from '../../../images/case/icon_netcore.svg'
import tAngular from '../../../images/case/icon_angular.svg'
import tVue from '../../../images/case/vuejs.svg'
import tReact from '../../../images/icons/icon_react_js.svg'

// Case-study cards show our industries, using the template's case images
const caseImgs = [case1, case2, case3, case4]
const caseTech = [[tPython, tPostgres], [tNet, tAngular], [tPython, tVue], [tReact, tPostgres]]

const About = (props) => {

  const ClickHandler = () => {
    window.scrollTo(10, 0);
  }

  return (
    <section className="about_and_case_section section_space section_decoration bg-dark" style={{ backgroundImage: `url(${Bg})` }}>
      <div className="container">
        <div className="row align-items-center justify-content-lg-between">
          <div className="col-lg-7 order-lg-last">
            <div className="about_image_2">
              <div className="image_wrap">
                <img src={about1} alt="Arshith Info-Tech - About" />
              </div>
              <div className="about_funfact_info" style={{ backgroundImage: `url(${Bg2})` }}>
                <div className="customer_count">
                  <ul className="unordered_list">
                    <li>
                      <img src={aIcon1} alt="Customer Avatar" />
                    </li>
                    <li>
                      <img src={aIcon2} alt="Customer Avatar" />
                    </li>
                    <li>
                      <img src={aIcon3} alt="Customer Avatar" />
                    </li>
                    <li>
                      <span>20+</span>
                    </li>
                  </ul>
                  <p className="mb-0">
                    Global Clients
                  </p>
                </div>
                <div className="about_funfact_counter">
                  <div className="funfact_item">
                    <div className="counter_value">
                      <span className="odometer">100</span>
                      <span>+</span>
                    </div>
                    <h3 className="funfact_title mb-0">IT Professionals</h3>
                  </div>
                  <div className="funfact_item">
                    <div className="counter_value">
                      <span className="odometer">8</span>
                      <span>+</span>
                    </div>
                    <h3 className="funfact_title mb-0">Years of Excellence</h3>
                  </div>
                </div>
                <Link onClick={ClickHandler} className="btn btn-primary" to="/about">
                  <span className="btn_label" data-text="Learn More">Learn More</span>
                  <span className="btn_icon">
                    <i className="fa-solid fa-arrow-up-right"></i>
                  </span>
                </Link>
                <div className="icon_globe">
                  <img src={aIcon4} alt="Icon Globe" />
                </div>
              </div>
              <div className="space_line">
                <img src={aIcon5} alt="Shape Line" />
              </div>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="about_content">
              <div className="heading_block mb-0 text-white">
                <div className="heading_focus_text has_underline d-inline-flex" style={{ backgroundImage: `url(${Bg3})` }}>
                  Who We Are
                </div>
                <h2 className="heading_text">
                  Supercharging <mark>Progress</mark>
                </h2>
                <p className="heading_description mb-0">
                  At Arshith Info-Tech, we turn technology into meaningful business outcomes. We help organizations modernize their operations, strengthen digital capabilities, and build secure, scalable solutions for a rapidly changing world — moving from ideas to impact with confidence.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-170">
          <div className="heading_block text-center text-white">
            <div className="heading_focus_text has_underline d-inline-flex" style={{ backgroundImage: `url(${Bg3})` }}>
              Industries We Serve
            </div>
            <h2 className="heading_text mb-0">
              Our Domain <mark>Expertise</mark>
            </h2>
          </div>

          <div className="case_studies_wrapper">
            {Project.map((project, prj) => (
              <div className="case_study_block" key={prj}>
                <div className="case_study_image">
                  <img src={caseImgs[prj]} alt={project.title} />
                </div>
                <div className="case_study_content">
                  <ul className="category_list unordered_list text-uppercase">
                    <li><Link onClick={ClickHandler} to="/industries">{project.sub}</Link></li>
                  </ul>
                  <h3 className="case_title">
                    <Link onClick={ClickHandler} to={`/industry/${project.slug}`}>{project.title}</Link>
                  </h3>
                  <p>
                    {project.description}
                  </p>
                  <ul className="icon_list unordered_list">
                    <li>
                      <span className="icon_list_text">
                        <strong className="text-dark">Focus:</strong> {project.focus[0].title}
                      </span>
                    </li>
                    <li>
                      <span className="icon_list_text">
                        <strong className="text-dark">Highlight:</strong> {project.highlights[0]}
                      </span>
                    </li>
                  </ul>
                  <ul className="case_technologies unordered_list" data-text="Core Technologies:">
                    {caseTech[prj].map((t, i) => (
                      <li key={i}>
                        <img src={t} alt="Technology" />
                      </li>
                    ))}
                  </ul>
                  <Link onClick={ClickHandler} to={`/industry/${project.slug}`} className="btn btn-primary">
                    <span className="btn_label" data-text="Explore Solutions">Explore Solutions</span>
                    <span className="btn_icon">
                      <i className="fa-solid fa-arrow-up-right"></i>
                    </span>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="btns_group pb-0">
            <Link onClick={ClickHandler} to="/industries" className="btn btn-primary">
              <span className="btn_label" data-text="View All Industries">View All Industries</span>
              <span className="btn_icon">
                <i className="fa-solid fa-arrow-up-right"></i>
              </span>
            </Link>
          </div>
        </div>
      </div>
      <div className="decoration_item shape_image_1">
        <img src={shape1} alt="Shape" />
      </div>
    </section>
  )
}

export default About;
