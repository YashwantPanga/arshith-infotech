import React, { Fragment, useState } from 'react';
import List from "@mui/material/List";
import ListItem from "@mui/material/List";
import Collapse from "@mui/material/Collapse";
import { Link } from "react-router-dom";

import Services from '../../api/service';
import Project from '../../api/project';

const menus = [
    { id: 1, title: 'Home', link: '/' },
    {
        id: 2, title: 'About Us', link: '/about',
        submenu: [
            { id: 21, title: 'About Arshith Group', link: '/about' },
            { id: 22, title: 'Leadership', link: '/team' },
            { id: 23, title: 'CEO Office', link: '/team-single/Farook-N' },
        ]
    },
    {
        id: 3, title: 'Services', link: '/service',
        submenu: [{ id: 30, title: 'All Services', link: '/service' }].concat(
            Services.map((s) => ({ id: 300 + Number(s.Id), title: s.title, link: `/service-single/${s.slug}` })))
    },
    {
        id: 4, title: 'Industries', link: '/industries',
        submenu: [{ id: 40, title: 'All Industries', link: '/industries' }].concat(
            Project.map((p) => ({ id: 400 + Number(p.Id), title: p.title, link: `/industry/${p.slug}` })))
    },
    { id: 5, title: 'Insights', link: '/insights' },
    {
        id: 6, title: 'Careers', link: '/careers',
        submenu: [
            { id: 61, title: 'Full-Time Careers', link: '/careers' },
            { id: 62, title: 'Internships 2026', link: '/internships' },
        ]
    },
    { id: 7, title: 'Contact', link: '/contact' },
]

const MobileMenu = () => {

    const [openId, setOpenId] = useState(0);

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    return (
        <ul className="main_menu_list clearfix">
            {menus.map((item, mn) => {
                return (
                    <ListItem className={item.id === openId ? 'active' : null} key={mn}>
                        {item.submenu ?
                            <Fragment>
                                <p onClick={() => setOpenId(item.id === openId ? 0 : item.id)}>{item.title}
                                    <i className={item.id === openId ? 'fa fa-angle-up' : 'fa fa-angle-down'}></i>
                                </p>
                                <Collapse in={item.id === openId} timeout="auto" unmountOnExit>
                                    <List className="subMenu">
                                        <Fragment>
                                            {item.submenu.map((submenu, i) => {
                                                return (
                                                    <ListItem key={i}>
                                                        <Link onClick={ClickHandler} className="active"
                                                            to={submenu.link}>{submenu.title}</Link>
                                                    </ListItem>
                                                )
                                            })}
                                        </Fragment>
                                    </List>
                                </Collapse>
                            </Fragment>
                            : <Link className="active"
                                to={item.link}>{item.title}</Link>
                        }
                    </ListItem>
                )
            })}
        </ul>
    )
}

export default MobileMenu;