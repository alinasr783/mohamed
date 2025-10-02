import React from 'react';
import Header from '../components/Header';

import TargetCursor from '../components/TargetCursor';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Campaign for Tech Startup",
      description: "Increased brand awareness by 40% and generated 2000+ leads through targeted social media campaigns.",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
    },
    {
      id: 2,
      title: "E-commerce Sales Boost",
      description: "Achieved a 30% increase in online sales for a fashion retailer through strategic ad placements and audience segmentation.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
    },
    {
      id: 3,
      title: "Mobile App Downloads",
      description: "Drove over 10,000 downloads for a new mobile app using a multi-channel approach including influencer marketing and paid search.",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
    },
    {
      id: 4,
      title: "B2B Lead Generation",
      description: "Generated 500+ qualified leads for a software company through LinkedIn advertising and content marketing strategies.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1115&q=80"
    },
    {
      id: 1,
      title: "Campaign for Tech Startup",
      description: "Increased brand awareness by 40% and generated 2000+ leads through targeted social media campaigns.",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
    },
    {
      id: 2,
      title: "E-commerce Sales Boost",
      description: "Achieved a 30% increase in online sales for a fashion retailer through strategic ad placements and audience segmentation.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
    },
    {
      id: 3,
      title: "Mobile App Downloads",
      description: "Drove over 10,000 downloads for a new mobile app using a multi-channel approach including influencer marketing and paid search.",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
    },
    {
      id: 4,
      title: "B2B Lead Generation",
      description: "Generated 500+ qualified leads for a software company through LinkedIn advertising and content marketing strategies.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1115&q=80"
    }
  ];

  return (
    <>
      <Header />
      <TargetCursor
        spinDuration={2}
        hideDefaultCursor={true}
        />
      <div className="projects-container">
        <div className="projects-header">
          <h1 className="projects-title cursor-target">Key Projects</h1>
          <p className="projects-subtitle cursor-target">A showcase of successful campaigns and measurable results.</p>
        </div>

        <div className="projects-grid dark">
          {projects.map(project => (
            <div key={project.id} className="project-card dark cursor-target">
              <div className="project-image dark">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="project-content dark">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Projects;