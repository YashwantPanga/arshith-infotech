import React from 'react';
import { Link } from 'react-router-dom'
import blogs from '../../api/blogs'
import Services from '../../api/service';
import icon1 from '../../images/icons/icon_calendar.svg'

const Topics = ['AI & Machine Learning', 'Cloud Computing', 'Cybersecurity', 'Digital Transformation', 'Industry 4.0', 'Emerging Technology']

const BlogSidebar = (props) => {

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    return (
        <div className="col-lg-4">
            <aside className="sidebar ps-lg-5">
                <div className="post_list_block">
                    <h3 className="sidebar_widget_title">Latest Insights</h3>
                    <ul className="unordered_list_block">
                        {blogs.slice(0, 4).map((blog, Bitem) => (
                            <li key={Bitem}>
                                <h3 className="post_title">
                                    <Link onClick={ClickHandler} to={`/insight/${blog.slug}`}>
                                        {blog.title}
                                    </Link>
                                </h3>
                                <ul className="post_meta unordered_list">
                                    <li>
                                        <Link onClick={ClickHandler} to={`/insight/${blog.slug}`}>
                                            <img src={icon1} alt="Icon Calendar" /> {blog.create_at}
                                        </Link>
                                    </li>
                                    <li>
                                        <Link onClick={ClickHandler} to={`/insight/${blog.slug}`}><i className="fa-regular fa-clock"></i> {blog.readTime}</Link>
                                    </li>
                                </ul>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="post_category_wrap">
                    <h3 className="sidebar_widget_title">Capabilities</h3>
                    <ul className="post_category_list unordered_list_block">
                        {Services.map((service, srv) => (
                            <li key={srv}>
                                <Link onClick={ClickHandler} to={`/service-single/${service.slug}`}>
                                    <i className="fa-solid fa-arrow-up-right"></i>
                                    <span>{service.title}</span>
                                    <span>(0{service.Id})</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="popular_tags">
                    <h3 className="sidebar_widget_title">Topics</h3>
                    <ul className="tags_list unordered_list">
                        {Topics.map((t, i) => (
                            <li key={i}><Link onClick={ClickHandler} to="/insights">{t}</Link></li>
                        ))}
                    </ul>
                </div>
            </aside>
        </div>
    )
}

export default BlogSidebar;
