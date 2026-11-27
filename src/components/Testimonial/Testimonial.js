import React from 'react';
import Bg from '../../images/shapes/bg_pattern_2.svg'
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry"

// "What Sets Info-tech Apart" — Why choose Arshith Info-Tech
export const WhyChoose = [
    { Title: 'Outcome-First Approach', Des: 'We focus on measurable business outcomes, designing every solution around the goals, priorities, and long-term success of our clients.' },
    { Title: 'Dedicated Expert Teams', Des: 'Our skilled professionals bring specialized technical and industry knowledge to every project, ensuring focused execution and high-quality results.' },
    { Title: 'Security by Design', Des: 'Security is built into every stage of our solutions, from architecture and development to deployment, helping protect systems and business data.' },
    { Title: 'Agile Delivery', Des: 'We use flexible development practices to deliver solutions faster, adapt to changing requirements, and continuously improve through client feedback.' },
    { Title: '24/7 Support', Des: 'Our support team helps keep critical systems reliable and available with continuous monitoring, proactive assistance, and timely issue resolution.' },
    { Title: 'Sustainable Tech', Des: 'We build efficient technology solutions that balance performance and scalability with responsible use of resources and sustainable digital practices.' },
]

// "From Interns to Full-Time Leaders"
export const InternVoices = [
    { Title: 'AI / ML Engineer', Des: 'During my 6 months as an AI intern, I contributed directly to a production document intelligence model. My mentor helped me understand enterprise architectures that you never learn in textbooks. Receiving my PPO was the easiest career decision.', Name: 'Ananya Sharma', initials: 'AS', sub: "AI / ML Engineer (Former Intern '24) · B.Tech Computer Science" },
    { Title: 'Cloud DevOps Specialist', Des: 'The hands-on cloud exposure was unbelievable. We built automated Kubernetes clusters from week three. The team treated me as a full engineer, not just a temporary helper. It set an unbeatable foundation for my software engineering journey.', Name: 'Vikram Krishnan', initials: 'VK', sub: "Cloud DevOps Specialist (Former Intern '25) · M.Tech Distributed Systems" },
    { Title: 'Senior UI/UX Designer', Des: 'I loved the collaborative design sprints. Working with product managers and developers in real-time helped me elevate my UI/UX portfolio to a global standard. Today I lead design systems for two of our enterprise clients.', Name: 'Pooja Nair', initials: 'PN', sub: "Senior UI/UX Designer (Former Intern '24) · Bachelor of Design" },
]

const Testimonial = ({ items = WhyChoose, badge = 'Why Choose', heading = 'What Sets Info-tech Apart', label = 'Us', description = "We don't just deliver technology — we deliver outcomes that transform how businesses compete and grow." }) => {

    return (
        <section className="review_section section_space bg-light" style={{ backgroundImage: `url(${Bg})` }}>
            <div className="container">
                <div className="heading_block text-center">
                    <div className="heading_focus_text">
                        <span className="badge bg-secondary text-white">{badge}</span>
                        {label}
                    </div>
                    <h2 className="heading_text mb-0">
                        {heading}
                    </h2>
                    {description ? <p className="heading_description mt-3 mb-0">{description}</p> : null}
                </div>

                <div className="row">
                    <ResponsiveMasonry columnsCountBreakPoints={{ 350: 1, 750: 2, 991: 3 }}>
                        <Masonry gutter="30px">
                            {items.map((item, tsm) => (
                                <div className={`review_block ${item.Name ? 'pb-0' : ''}`} key={tsm}>
                                    <h3 className="review_title">{item.Name ? `“${item.Title}”` : item.Title}</h3>
                                    <p className="review_commtent">
                                        {item.Des}
                                    </p>
                                    {item.Name ?
                                        <div className="review_admin">
                                            <div className="review_admin_image d-flex align-items-center justify-content-center bg-primary text-white fw-bold">
                                                {item.initials}
                                            </div>
                                            <div className="review_admin_info">
                                                <h4 className="review_admin_name">{item.Name}</h4>
                                                <span className="review_admin_designation">{item.sub}</span>
                                            </div>
                                        </div>
                                        : null}
                                </div>
                            ))}
                        </Masonry>
                    </ResponsiveMasonry>
                </div>
            </div>
        </section>
    );
}

export default Testimonial;
