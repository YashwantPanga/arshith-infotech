import React, { useState } from 'react';
import Bg from '../../../images/shapes/shape_title_under_line.svg'
import shape1 from '../../../images/shapes/shape_line_2.svg'
import shape2 from '../../../images/shapes/shape_line_3.svg'
import shape3 from '../../../images/shapes/shape_line_4.svg'
import shape4 from '../../../images/shapes/shape_space_3.svg'

import {
    Accordion,
    AccordionBody,
    AccordionHeader,
    AccordionItem,
} from 'reactstrap';

// "How We Work" — Arshith Info-Tech engagement model
const Steps = [
    { title: 'Discover', text: 'Understand your business goals, challenges, users, and technical requirements through focused discussions and collaborative analysis.' },
    { title: 'Design', text: 'Translate business requirements into a clear solution blueprint, selecting the right technologies, architecture, and user experience for your needs.' },
    { title: 'Build', text: 'Develop and integrate the solution through an agile approach, with continuous testing, collaboration, and regular progress updates.' },
    { title: 'Scale & Support', text: 'Launch with confidence and continuously improve your solution through monitoring, optimization, maintenance, and ongoing technical support.' },
]

const ProcessTechnology = (props) => {

    const [open, setOpen] = useState('1');
    const toggle = (id) => {
        if (open === id) {
            setOpen();
        } else {
            setOpen(id);
        }
    };

    return (
        <section className="process_technology_review_section bg-light section_decoration">
            <div className="container">
                <div className="row align-items-center justify-content-lg-between">
                    <div className="col-lg-6">
                        <div className="heading_block">
                            <div className="heading_focus_text has_underline d-inline-flex" style={{ backgroundImage: `url(${Bg})` }}>
                                Our Process
                            </div>
                            <h2 className="heading_text mb-0">
                                How We <mark>Work</mark>
                            </h2>
                            <p className="heading_description mt-3 mb-0">
                                A structured, transparent engagement model designed to deliver results at every stage.
                            </p>
                        </div>
                        <Accordion open={open} toggle={toggle} className="accordion" id="service_process_faq">
                            {Steps.map((step, i) => (
                                <AccordionItem className="accordion-item" key={i}>
                                    <AccordionHeader targetId={`${i + 1}`}>
                                        {`0${i + 1}. ${step.title}`}
                                    </AccordionHeader>
                                    <AccordionBody accordionId={`${i + 1}`} className='acc_body'>
                                        <p className="m-0">{step.text}</p>
                                    </AccordionBody>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                    <div className="col-lg-5">
                        <Accordion open={open} toggle={toggle} className="accordion" id="service_process_faq_2">
                            <ul className="content_layer_group unordered_list_block text-center">
                                {Steps.map((step, i) => (
                                    <li key={i}><AccordionHeader targetId={`${i + 1}`}><span>{step.title}</span></AccordionHeader></li>
                                ))}
                            </ul>
                        </Accordion>
                    </div>
                </div>
            </div>
            <div className="pb-5"></div>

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
                <img src={shape4} alt="Shape" />
            </div>
        </section>
    )
};
export default ProcessTechnology;
