import { useRef, useEffect } from 'react';
import { Navigation } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import clogo from '../../../images/arshith/logo-official.png'

// "From Interns to Full-Time Leaders" — voices from the Arshith Info-Tech internship program
const testimonial = [
    {
        Title: 'Receiving my PPO was the easiest career decision',
        Des: "During my 6 months as an AI intern, I contributed directly to a production document intelligence model. My mentor helped me understand enterprise architectures that you never learn in textbooks. Receiving my PPO was the easiest career decision.",
        Name: 'Ananya Sharma',
        initials: 'AS',
        sub: "AI / ML Engineer (Former Intern '24)",
        country: 'B.Tech Computer Science',
    },
    {
        Title: 'The hands-on cloud exposure was unbelievable',
        Des: "The hands-on cloud exposure was unbelievable. We built automated Kubernetes clusters from week three. The team treated me as a full engineer, not just a temporary helper. It set an unbeatable foundation for my software engineering journey.",
        Name: 'Vikram Krishnan',
        initials: 'VK',
        sub: "Cloud DevOps Specialist (Former Intern '25)",
        country: 'M.Tech Distributed Systems',
    },
    {
        Title: 'I loved the collaborative design sprints',
        Des: "I loved the collaborative design sprints. Working with product managers and developers in real-time helped me elevate my UI/UX portfolio to a global standard. Today I lead design systems for two of our enterprise clients.",
        Name: 'Pooja Nair',
        initials: 'PN',
        sub: "Senior UI/UX Designer (Former Intern '24)",
        country: 'Bachelor of Design',
    },
]

const Testimonial = () => {
    const prevRef = useRef(null);
    const nextRef = useRef(null);
    const swiperRef = useRef(null);

    useEffect(() => {
        if (swiperRef.current && prevRef.current && nextRef.current) {
            swiperRef.current.params.navigation.prevEl = prevRef.current;
            swiperRef.current.params.navigation.nextEl = nextRef.current;
            swiperRef.current.navigation.init();
            swiperRef.current.navigation.update();
        }
    }, []);

    return (
        <div className="row">
            <div className="col-lg-4">
                <div className="deals_winner_customers">
                    <h3 className="title_text">
                        <mark>100+</mark> interns mentored at Arshith
                    </h3>
                    <div className="row">
                        <div className="col-6">
                            <div className="review_short_info">
                                <div className="icon">
                                    <i className="fa-solid fa-user-graduate" style={{ fontSize: '32px', color: '#0044EB' }}></i>
                                </div>
                                <div className="review_counter"><b>85%</b> PPO Conversion Rate</div>
                            </div>
                        </div>
                        <div className="col-6">
                            <div className="review_short_info">
                                <div className="icon">
                                    <i className="fa-solid fa-chalkboard-user" style={{ fontSize: '32px', color: '#0044EB' }}></i>
                                </div>
                                <div className="review_counter"><b>1-on-1</b> Senior Mentorship</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-lg-8">
                <div className="review_onecol_wrapper">
                    <div className="review_onecol_carousel">
                        <Swiper
                            modules={[Navigation]}
                            spaceBetween={50}
                            slidesPerView={1}
                            loop={true}
                            speed={1800}
                            parallax={true}
                            ref={swiperRef}
                            onBeforeInit={(swiper) => {
                                swiperRef.current = swiper;
                            }}
                        >
                            {testimonial.map((testimonial, tsm) => (
                                <SwiperSlide key={tsm}>
                                    <div className="review_block_2">
                                        <h3 className="review_title">“{testimonial.Title}”</h3>
                                        <p className="review_commtent">
                                            {testimonial.Des}
                                        </p>
                                        <div className="d-md-flex justify-content-md-between">
                                            <div className="review_admin">
                                                <div className="review_admin_image d-flex align-items-center justify-content-center bg-primary text-white fw-bold" style={{ fontSize: '20px' }}>
                                                    {testimonial.initials}
                                                </div>
                                                <div className="review_admin_info">
                                                    <h4 className="review_admin_name">{testimonial.Name}</h4>
                                                    <span className="review_admin_designation">{testimonial.sub}</span>
                                                    <div className="review_admin_country">
                                                        <span className="country_text">{testimonial.country}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="review_admin_logo">
                                                <img src={clogo} alt="Arshith Info-Tech" />
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        <div className="carousel_arrows_nav">
                            <button ref={prevRef} type="button" className="r1cc-swiper-button-prev">
                                <i className="fa-solid fa-arrow-left"></i>
                            </button>
                            <button ref={nextRef} type="button" className="r1cc-swiper-button-next">
                                <i className="fa-solid fa-arrow-right"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Testimonial;
