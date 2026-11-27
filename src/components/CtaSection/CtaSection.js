import React from 'react';
import Bg from '../../images/arshith/financial-district.jpg'
import { Link } from "react-router-dom";

const CtaSection = (props) => {

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    return (
        <section className="calltoaction_section parallaxie" style={{ backgroundImage: `url(${Bg})` }}>
            <div className="container text-center">
                <div className="heading_block text-white">
                    <h2 className="heading_text">
                        Let's Build Something Great Together
                    </h2>
                    <p className="heading_description mb-0">
                        Whether you're looking to modernize your IT infrastructure, launch a new digital product, or explore AI-driven solutions — we're ready to help you get there.
                    </p>
                </div>
                <Link onClick={ClickHandler} to="/contact" className="btn btn-primary">
                    <span className="btn_label" data-text="Request a Consultation">Request a Consultation</span>
                    <span className="btn_icon">
                        <i className="fa-solid fa-arrow-up-right"></i>
                    </span>
                </Link>
            </div>
        </section>
    );
}

export default CtaSection;