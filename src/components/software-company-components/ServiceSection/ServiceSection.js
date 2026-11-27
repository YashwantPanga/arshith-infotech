import React from 'react';
import Services from '../../../api/service'
import Project from '../../../api/project'
import { Link } from "react-router-dom";
import Bg from '../../../images/shapes/shape_title_under_line.svg'
import shape1 from '../../../images/shapes/shape_line_5.svg'
import shape2 from '../../../images/shapes/shape_line_6.svg'
import shape3 from '../../../images/shapes/shape_space_1.svg'
import shape4 from '../../../images/shapes/shape_angle_1.webp'
import shape5 from '../../../images/shapes/shape_angle_2.webp'
import icon1 from '../../../images/icons/icon_code.svg'
import icon2 from '../../../images/icons/icon_programming_tree.svg'
import icon3 from '../../../images/icons/icon_monitor_2.svg'
import icon4 from '../../../images/icons/icon_phone.svg'
import icon5 from '../../../images/icons/icon_bug.svg'
import icon6 from '../../../images/icons/icon_programming.svg'

const icons = [icon1, icon2, icon3, icon4, icon5]

// 5 core capabilities + 1 card for the industries we serve (keeps the template's 6-card grid)
const Cards = Services.map((s, i) => ({
    icon: icons[i],
    title: s.title,
    link: `/service-single/${s.slug}`,
    features: s.capabilities.map(c => c.title),
})).concat([{
    icon: icon6,
    title: 'Industries We Serve',
    link: '/industries',
    features: Project.map(p => p.title),
}])

const ServiceSection = (props) => {
    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    return (
        <section className="service_section pt-175 pb-80 bg-light section_decoration xb-hidden">
            <div className="container">
                <div className="heading_block text-center">
                    <div className="heading_focus_text has_underline d-inline-flex" style={{ backgroundImage: `url(${Bg})` }}>
                        Core Capabilities
                    </div>
                    <h2 className="heading_text mb-0">
                        How We Can <mark>Help</mark> You
                    </h2>
                </div>

                <div className="row">
                    {Cards.map((service, srv) => (
                        <div className="col-lg-4" key={srv}>
                            <div className="service_block_2">
                                <div className="service_icon">
                                    <img src={service.icon} alt={`${service.title} icon`} />
                                </div>
                                <h3 className="service_title">
                                    <Link onClick={ClickHandler} to={service.link}>
                                        {service.title}
                                    </Link>
                                </h3>
                                <ul className="icon_list unordered_list_block">
                                    {service.features.map((feature, featureitem) => (
                                        <li key={featureitem}>
                                            <span className="icon_list_icon">
                                                <i className="fa-regular fa-circle-dot"></i>
                                            </span>
                                            <span className="icon_list_text">
                                                {feature}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="decoration_item shape_image_1">
                <img src={shape1} alt="Shape" />
            </div>
            <div className="decoration_item shape_image_2">
                <img src={shape2} alt="Shape" />
            </div>
            <div className="decoration_item shape_image_3">
                <img src={shape3} alt="Shape" />
            </div>
            <div className="decoration_item shape_image_4">
                <img src={shape4} alt="Shape Angle" />
            </div>
            <div className="decoration_item shape_image_5">
                <img src={shape5} alt="Shape Angle" />
            </div>
        </section>
    );
}

export default ServiceSection;
