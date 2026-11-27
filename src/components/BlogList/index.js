import React from 'react';
import { Link } from 'react-router-dom'
import blogs from '../../api/blogs'
import BlogSidebar from '../BlogSidebar';

const BlogList = (props) => {

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    const featured = blogs[0];

    return (
        <section className="blog_section section_space bg-light">
            <div className="container">
                <div className="blog_post_block content_over_layout">
                    <div className="blog_post_image">
                        <Link onClick={ClickHandler} to={`/insight/${featured.slug}`} className="image_wrap">
                            <img src={featured.screens} alt={featured.title} style={{ width: '100%', height: '520px', objectFit: 'cover' }} />
                        </Link>
                    </div>
                    <div className="blog_post_content">
                        <div className="post_meta_wrap">
                            <ul className="category_btns_group unordered_list">
                                <li><Link onClick={ClickHandler} to={`/insight/${featured.slug}`}>Trending Topic</Link></li>
                            </ul>
                        </div>
                        <h3 className="blog_post_title">
                            <Link onClick={ClickHandler} to={`/insight/${featured.slug}`}>
                                The Enterprise AI Paradigm Shift
                            </Link>
                        </h3>
                        <p className="mb-0">
                            How generative AI, intelligent agents, and automated data pipelines are transforming corporate decision-making in 2026.
                        </p>
                    </div>
                </div>

                <div className="section_space pb-0">
                    <div className="row">
                        <div className="col-lg-8">
                            {blogs.map((blog, Bitem) => (
                                <div className="blog_post_block image_left_layout" key={Bitem}>
                                    <div className="blog_post_image">
                                        <Link onClick={ClickHandler} to={`/insight/${blog.slug}`} className="image_wrap">
                                            <img src={blog.screens} alt={blog.title} style={{ width: '100%', height: '240px', objectFit: 'cover' }} />
                                        </Link>
                                    </div>
                                    <div className="blog_post_content">
                                        <div className="post_meta_wrap">
                                            <ul className="category_btns_group unordered_list">
                                                <li><Link onClick={ClickHandler} to={`/insight/${blog.slug}`}>{blog.thumb}</Link></li>
                                            </ul>
                                            <ul className="post_meta unordered_list">
                                                <li>
                                                    <Link onClick={ClickHandler} to={`/insight/${blog.slug}`}>
                                                        <i className="fa-regular fa-calendar-days"></i> {blog.create_at}
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link onClick={ClickHandler} to={`/insight/${blog.slug}`}><i className="fa-regular fa-clock"></i> {blog.readTime}</Link>
                                                </li>
                                            </ul>
                                        </div>
                                        <h3 className="blog_post_title">
                                            <Link onClick={ClickHandler} to={`/insight/${blog.slug}`}>
                                                {blog.title}
                                            </Link>
                                        </h3>
                                        <p>{blog.description}</p>
                                        <Link onClick={ClickHandler} to={`/insight/${blog.slug}`} className="btn_unfill">
                                            <span className="btn_icon">
                                                <i className="fa-solid fa-arrow-up-right"></i>
                                            </span>
                                            <span className="btn_label">Read Insight</span>
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <BlogSidebar />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default BlogList;
