import React, { Fragment } from 'react';
import Header from '../../components/header/Header';
import { Link } from "react-router-dom";
import Teams from '../../api/team'
import { useParams } from 'react-router-dom';
import PageTitle from '../../components/pagetitle/PageTitle'
import Scrollbar from '../../components/scrollbar/scrollbar'
import Footer from '../../components/footer/Footer';
import CtaSection from '../../components/CtaSection/CtaSection';

const TeamSinglePage = (props) => {
    const { slug } = useParams()

    const TeamDetails = Teams.find(item => item.slug === slug) || Teams[0]
    const others = Teams.filter(t => t.slug !== TeamDetails.slug)

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    return (
        <Fragment>
            <Header />
            <main className="page_content about-page">
                <PageTitle pageTitle={TeamDetails.name} pagesub={'Arshith Group'} pageTop={'Leadership'} />
                <section className="team_details_section section_space bg-light">
                    <div className="container">
                        <div className="team_member_details_card">
                            <div className="team_member_image">
                                <img src={TeamDetails.tImg} alt={TeamDetails.name} />
                            </div>
                            <div className="team_member_content">
                                <h2 className="team_member_name">{TeamDetails.name}</h2>
                                <ul className="icon_list unordered_list_block">
                                    <li>
                                        <span className="icon_list_text">
                                            <strong>Responsibility:</strong>
                                            {TeamDetails.title}
                                        </span>
                                    </li>
                                    {TeamDetails.experience ?
                                        <li>
                                            <span className="icon_list_text">
                                                <strong>Experience:</strong>
                                                {TeamDetails.experience}
                                            </span>
                                        </li> : null}
                                    <li>
                                        <span className="icon_list_text">
                                            <strong>Email:</strong>
                                            info@arshithinfotech.com
                                        </span>
                                    </li>
                                    <li>
                                        <span className="icon_list_text">
                                            <strong>Office:</strong>
                                            Bengaluru, Karnataka, India - 560076
                                        </span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <h3 className="details_item_info_title">{TeamDetails.experience ? 'Leadership Message' : 'About the Role'}</h3>
                        {TeamDetails.bio.map((para, i) => (
                            <p key={i}>{para}</p>
                        ))}

                        <h3 className="details_item_info_title pt-4">Leadership Philosophy</h3>
                        <ul className="icon_list unordered_list_block mb-5">
                            {['Integrity', 'Strategic thinking', 'Continuous innovation', 'Disciplined execution'].map((v, i) => (
                                <li key={i}>
                                    <span className="icon_list_icon">
                                        <i className="fa-solid fa-circle fa-fw"></i>
                                    </span>
                                    <span className="icon_list_text">{v}</span>
                                </li>
                            ))}
                        </ul>

                        <h3 className="details_item_info_title mb-4">Our Executive Team</h3>
                        <div className="row">
                            {others.map((team, tm) => (
                                <div className="col-lg-3 col-md-6 col-sm-6" key={tm}>
                                    <div className="team_block">
                                        <div className="team_member_image">
                                            <Link onClick={ClickHandler} className="image_wrap" aria-label="Team Details Button" to={`/team-single/${team.slug}`}>
                                                <img src={team.tImg} alt={team.name} style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover' }} />
                                                <i className="fa-solid fa-arrow-up-right"></i>
                                            </Link>
                                        </div>
                                        <div className="team_member_info">
                                            <h3 className="team_member_name">
                                                <Link onClick={ClickHandler} to={`/team-single/${team.slug}`}>{team.name}</Link>
                                            </h3>
                                            <h4 className="team_member_designation">{team.title}</h4>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
                <CtaSection />
            </main>
            <Footer />
            <Scrollbar />
        </Fragment>
    )
};
export default TeamSinglePage;
