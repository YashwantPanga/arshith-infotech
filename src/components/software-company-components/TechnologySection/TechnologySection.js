import React, { useState } from 'react';
import { TabContent, TabPane, Nav, NavItem, NavLink } from 'reactstrap';
import classnames from 'classnames';

import iJs from '../../../images/icons/icon_javascript.svg'
import iTs from '../../../images/icons/icon_typescript.svg'
import iReact from '../../../images/icons/icon_react_js.svg'
import iPython from '../../../images/icons/icon_python.svg'
import iJava from '../../../images/icons/icon_java.svg'
import iPostgres from '../../../images/case/icon_elephent.svg'
import Bg from '../../../images/shapes/shape_title_under_line.svg'

// Arshith Info-Tech technology stack, grouped by tab
const Tabs = [
    { name: 'Web Platform', items: [{ title: 'React', icon: iReact }, { title: 'JavaScript', icon: iJs }, { title: 'TypeScript', icon: iTs }, { title: 'Node.js', icon: iJs }] },
    { name: 'Backend', items: [{ title: 'Python', icon: iPython }, { title: 'Java', icon: iJava }, { title: 'Node.js', icon: iJs }, { title: 'REST / GraphQL', fa: 'fa-solid fa-diagram-project' }] },
    { name: 'Databases', items: [{ title: 'PostgreSQL', icon: iPostgres }, { title: 'SQL / NoSQL', fa: 'fa-solid fa-database' }, { title: 'Vector Databases', fa: 'fa-solid fa-cubes' }] },
    { name: 'Cloud & DevOps', items: [{ title: 'AWS', fa: 'fa-brands fa-aws' }, { title: 'Azure', fa: 'fa-brands fa-microsoft' }, { title: 'Google Cloud', fa: 'fa-brands fa-google' }, { title: 'Docker', fa: 'fa-brands fa-docker' }, { title: 'Kubernetes', fa: 'fa-solid fa-dharmachakra' }, { title: 'CI/CD', fa: 'fa-solid fa-infinity' }] },
    { name: 'AI & Data', items: [{ title: 'Python', icon: iPython }, { title: 'PyTorch / TensorFlow', fa: 'fa-solid fa-brain' }, { title: 'LLMs / RAG', fa: 'fa-solid fa-robot' }, { title: 'MLOps', fa: 'fa-solid fa-gears' }] },
]

const TechnologySection = (props) => {

    const [activeTab, setActiveTab] = useState('1');

    const toggle = tab => {
        if (activeTab !== tab) setActiveTab(tab);
    }

    return (
        <div className="section_space">
            <div className="heading_block text-center">
                <div className="heading_focus_text has_underline d-inline-flex" style={{ backgroundImage: `url(${Bg})` }}>
                    Our Technology Stack
                </div>
                <h2 className="heading_text mb-0">
                    Powered by Industry-Leading <mark>Tools</mark>
                </h2>
            </div>

            <div className="tab_block_wrapper">
                <Nav tabs className="nav justify-content-center">
                    {Tabs.map((t, i) => (
                        <NavItem key={i}>
                            <NavLink
                                className={classnames({ active: activeTab === `${i + 1}` })}
                                onClick={() => { toggle(`${i + 1}`); }}
                            >
                                {t.name}
                            </NavLink>
                        </NavItem>
                    ))}
                </Nav>

                <TabContent activeTab={activeTab}>
                    {Tabs.map((t, i) => (
                        <TabPane tabId={`${i + 1}`} key={i}>
                            <div className="web_development_technologies row justify-content-center">
                                {t.items.map((technology, cnt) => (
                                    <div className="col-lg-2 col-md-3 col-sm-4 col-6" key={cnt}>
                                        <div className="iconbox_block text-center p-0 shadow-none bg-transparent">
                                            <div className="iconbox_icon">
                                                {technology.icon
                                                    ? <img src={technology.icon} alt={technology.title} />
                                                    : <i className={technology.fa} style={{ fontSize: '48px', color: '#0044EB' }}></i>}
                                            </div>
                                            <div className="iconbox_content">
                                                <h3 className="iconbox_title mb-0">{technology.title}</h3>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </TabPane>
                    ))}
                </TabContent>
            </div>
        </div>
    )
}

export default TechnologySection;
