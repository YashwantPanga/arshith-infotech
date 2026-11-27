import React, { useState } from 'react';
import Bg from '../../../images/shapes/shape_title_under_line.svg'
import shape1 from '../../../images/shapes/shape_space_4.svg'
import shape2 from '../../../images/shapes/shape_angle_3.webp'

import {
    Accordion,
    AccordionBody,
    AccordionHeader,
    AccordionItem,
} from 'reactstrap';

// FAQ answers are drawn from Arshith Info-Tech's own site content
const Faqs = [
    {
        q: 'What services does Arshith Info-Tech offer?',
        a: 'We architect, modernize, and secure mission-critical digital systems through five core capabilities, delivered across the full technology lifecycle:',
        list: ['Digital Transformation', 'Cloud Computing', 'Engineering & R&D', 'AI & Intelligent Solutions', 'Cybersecurity', 'Legacy Application Modernization', 'Cloud Migration & Optimization', 'Predictive Analytics'],
    },
    {
        q: 'Which industries do you serve?',
        a: 'We deliver tailored technology solutions across major global industries, combining technology expertise with industry knowledge:',
        list: ['Banking & FinTech', 'Healthcare', 'Manufacturing', 'Retail & CPG', 'Digital Banking & Payments', 'Digital Health Platforms', 'Smart Factory & IIoT', 'Omnichannel Commerce'],
    },
    {
        q: 'How do you work with clients?',
        a: 'We follow a structured, transparent engagement model designed to deliver results at every stage — from understanding your goals to continuous improvement after launch:',
        list: ['01. Discover', '02. Design', '03. Build', '04. Scale & Support', 'Outcome-first approach', 'Agile delivery', 'Security by design', '24/7 support'],
    },
    {
        q: 'Which technologies do you work with?',
        a: "We leverage the world's most trusted platforms and frameworks to build solutions that scale:",
        list: ['AWS', 'Azure', 'Google Cloud', 'Docker & Kubernetes', 'React', 'Node.js', 'Python', 'PostgreSQL & DevOps CI/CD'],
    },
    {
        q: 'Where are you located and how can we reach you?',
        a: 'Our office is in Bengaluru, Karnataka, India - 560076. Connect with our enterprise technology experts for a personalized strategy session — our team will contact you within 1 business day.',
        list: ['Phone: +91 8618471424', 'Email: info@arshithinfotech.com', 'Mon – Fri, 10:00 AM – 6:00 PM EST', 'Free consultation, zero obligation'],
    },
]

const FaqSection = (props) => {

    const [open, setOpen] = useState('1');
    const toggle = (id) => {
        if (open === id) {
            setOpen();
        } else {
            setOpen(id);
        }
    };

    return (
        <section className="faq_section section_decoration">
            <div className="container">
                <div className="heading_block text-center">
                    <div className="heading_focus_text has_underline d-inline-flex" style={{ backgroundImage: `url(${Bg})` }}>
                        F.A.Q.
                    </div>
                    <h2 className="heading_text mb-0">
                        Need a <mark>Support?</mark>
                    </h2>
                </div>

                <div className="faq_accordion accordion" id="faq_accordion">
                    <Accordion open={open} toggle={toggle} className="accordion" id="service_process_faq">
                        {Faqs.map((f, i) => {
                            const half = Math.ceil(f.list.length / 2)
                            return (
                                <AccordionItem className="accordion-item" key={i}>
                                    <AccordionHeader targetId={`${i + 1}`}>
                                        Q. {f.q}
                                    </AccordionHeader>
                                    <AccordionBody accordionId={`${i + 1}`} className='acc_body'>
                                        <div className="text_a">A.</div>
                                        <p>{f.a}</p>
                                        <div className="row">
                                            {[f.list.slice(0, half), f.list.slice(half)].map((col, c) => (
                                                <div className="col-md-6" key={c}>
                                                    <ul className="icon_list unordered_list_block">
                                                        {col.map((item, k) => (
                                                            <li key={k}>
                                                                <span className="icon_list_icon">
                                                                    <i className="fa-solid fa-circle fa-fw"></i>
                                                                </span>
                                                                <span className="icon_list_text">{item}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            ))}
                                        </div>
                                    </AccordionBody>
                                </AccordionItem>
                            )
                        })}
                    </Accordion>
                </div>
            </div>
            <div className="decoration_item shape_image_1">
                <img src={shape1} alt="Shape" />
            </div>
            <div className="decoration_item shape_image_2">
                <img src={shape2} alt="Shape Angle" />
            </div>
        </section>
    )
};
export default FaqSection;
