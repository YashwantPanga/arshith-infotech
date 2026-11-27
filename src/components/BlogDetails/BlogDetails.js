import React from 'react';
import icon1 from '../../images/icons/icon_calendar.svg'
import icon2 from '../../images/icons/icon_user.svg'
import blogs from '../../api/blogs';
import { Link, useParams } from "react-router-dom";
import BlogSidebar from '../BlogSidebar';

const BlogSingle = (props) => {

    const { slug } = useParams()

    const BlogDetails = blogs.find(item => item.slug === slug) || blogs[0]

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    return (
        <section className="blog_details_section section_space bg-light">
            <div className="container">
                <div className="details_item_image">
                    <img src={BlogDetails.bSingle} alt={BlogDetails.title} style={{ width: '100%', maxHeight: '560px', objectFit: 'cover' }} />
                </div>
                <div className="post_meta_wrap mb-4">
                    <ul className="category_btns_group unordered_list">
                        <li><Link onClick={ClickHandler} to={'/insights'}>{BlogDetails.thumb}</Link></li>
                    </ul>
                    <ul className="post_meta unordered_list">
                        <li>
                            <Link onClick={ClickHandler} to={'/insights'}>
                                <img src={icon1} alt="Icon Calendar" /> {BlogDetails.create_at}
                            </Link>
                        </li>
                        <li>
                            <Link onClick={ClickHandler} to={'/insights'}>
                                <i className="fa-regular fa-clock"></i> {BlogDetails.readTime}
                            </Link>
                        </li>
                        <li>
                            <Link onClick={ClickHandler} to={'/insights'}>
                                <img src={icon2} alt="Icon User" /> {BlogDetails.author}
                            </Link>
                        </li>
                    </ul>
                </div>
                <h2 className="details_item_title">
                    {BlogDetails.title}
                </h2>
                <p>{BlogDetails.intro}</p>
                <hr className="mb-0" />
                <div className="section_space pb-0">
                    <div className="row">
                        <div className="col-lg-8">
                            <h3 className="details_item_info_title">{BlogDetails.h1}</h3>
                            <p className="mb-4">{BlogDetails.p1}</p>

                            <h3 className="details_item_info_title">Key Strategic Takeaways</h3>
                            <ul className="icon_list unordered_list_block mb-5">
                                {BlogDetails.takeaways.map((t, i) => (
                                    <li key={i}>
                                        <span className="icon_list_icon">
                                            <i className="fa-solid fa-circle fa-fw"></i>
                                        </span>
                                        <span className="icon_list_text">
                                            <strong className="text-dark">{t.title}:</strong> {t.text}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            <h3 className="details_item_info_title">{BlogDetails.h2}</h3>
                            <p className="mb-5">{BlogDetails.p2}</p>

                            <ul className="btns_group unordered_list p-0 justify-content-start">
                                <li>
                                    <Link onClick={ClickHandler} to="/contact" className="btn">
                                        <span className="btn_label" data-text="Discuss This Perspective">Discuss This Perspective</span>
                                        <span className="btn_icon">
                                            <i className="fa-solid fa-arrow-up-right"></i>
                                        </span>
                                    </Link>
                                </li>
                                <li>
                                    <Link onClick={ClickHandler} to="/insights" className="btn btn-outline-light">
                                        <span className="btn_label" data-text="Back to Insights">Back to Insights</span>
                                        <span className="btn_icon">
                                            <i className="fa-solid fa-arrow-up-right"></i>
                                        </span>
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <BlogSidebar />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default BlogSingle;
