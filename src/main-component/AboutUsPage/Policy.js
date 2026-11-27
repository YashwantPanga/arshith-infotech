import React from 'react';
import sIcon1 from '../../images/icons/icon_clock.svg'
import sIcon2 from '../../images/icons/icon_dart_board_2.svg'
import sIcon3 from '../../images/icons/icon_target.svg'

const Policy = [
    {
        title: 'Arshith InfoTech',
        subTitle: 'IT & Software Solutions — Tech Pillar. Engineering cutting-edge software solutions, cloud architectures, and digital transformations for enterprises worldwide.',
        icon: sIcon1,
    },
    {
        title: 'Arshith Fresh',
        subTitle: 'Sustainable Agri & E-Commerce — Agri Pillar. A direct-to-consumer platform connecting farmers directly with consumers through 100% natural, farm-sourced products.',
        icon: sIcon2,
    },
    {
        title: 'SunTech Solutions',
        subTitle: 'Business Consulting & Services — Services Pillar. Corporate consulting, operations management, backend operational support, and business scaling since 2019.',
        icon: sIcon3,
    },
]


const PolicySection = (props) => {

    return (
        <section className="policy_section bg-light">
            <div className="container">
                <div className="row">
                    {Policy.map((policy, pitem) => (
                        <div className="col-lg-4" key={pitem}>
                            <div className="iconbox_block">
                                <div className="iconbox_icon">
                                    <img src={policy.icon} alt="Dollar SVG Icon" />
                                </div>
                                <div className="iconbox_content">
                                    <h3 className="iconbox_title">{policy.title}</h3>
                                    <p className="mb-0">
                                        {policy.subTitle}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default PolicySection;