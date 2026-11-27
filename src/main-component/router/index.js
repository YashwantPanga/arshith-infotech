import React from 'react';
import { BrowserRouter, Routes, Route, } from "react-router-dom";
import Homepage from '../HomePage/HomePage'
import HomePage2 from '../HomePage2/HomePage2';
import AboutUsPage from '../AboutUsPage/AboutUsPage';
import PortfolioPage from '../PortfolioPage/PortfolioPage';
import PortfolioSinglePage from '../PortfolioSinglePage/PortfolioSinglePage';
import TeamPage from '../TeamPage/TeamPage';
import TeamSinglePage from '../TeamSinglePage/TeamSinglePage';
import ServicePage from '../ServicePage/ServicePage';
import ServiceSinglePage from '../ServiceSinglePage/ServiceSinglePage';
import BlogPage from '../BlogPage/BlogPage';
import BlogDetails from '../BlogDetails/BlogDetails';
import ContactPage from '../ContactPage/ContactPage';
import CareersPage from '../CareersPage/CareersPage';
import InternshipsPage from '../InternshipsPage/InternshipsPage';

const AllRoute = () => {

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage2 />} />
          <Route path="home_it_solution" element={<Homepage />} />
          <Route path="home" element={<HomePage2 />} />
          <Route path="about" element={<AboutUsPage />} />
          <Route path="industries" element={<PortfolioPage />} />
          <Route path="industry/:slug" element={<PortfolioSinglePage />} />
          <Route path="team" element={<TeamPage />} />
          <Route path="team-single/:slug" element={<TeamSinglePage />} />
          <Route path="service" element={<ServicePage />} />
          <Route path="service-single/:slug" element={<ServiceSinglePage />} />
          <Route path="insights" element={<BlogPage />} />
          <Route path="insight/:slug" element={<BlogDetails />} />
          <Route path="careers" element={<CareersPage />} />
          <Route path="internships" element={<InternshipsPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage2 />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default AllRoute;
