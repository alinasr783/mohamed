import React from 'react';
import ProfileCard from '../components/ProfileCard'
import Header from '../components/Header';
import './About.css';

const About = () => {
  return (
    <>
      <Header />
    <div className="about-page">
      <div className="about-container">
        {/* Profile Section */}
        <div className="profile-section">
          <ProfileCard
            name="Mohammed Qotb"
            title="Media Buyer"
            handle="qotb"
            status="Online"
            contactText="Contact Me"
            avatarUrl="https://i.ibb.co/1trHLRWv/original.png"
            showUserInfo={true}
            enableTilt={true}
            enableMobileTilt={false}
            onContactClick={() => console.log('Contact clicked')}
          />
          <div className="profile-info">
            <h1 className="profile-name">Mohammed Qotb</h1>
            <p className="profile-role">Media Buyer</p>
            <p className="profile-description">
              I'm a media buyer with a passion for helping businesses grow. I specialize in creating and managing effective media campaigns that deliver results. My approach is
              data-driven and client-focused, ensuring that every campaign is tailored to meet specific goals and objectives.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="divider"></div>

        {/* About Section */}
        <div className="content-section">
          <h2 className="section-title">About Me</h2>
          <p className="section-text">
            I'm a seasoned media buyer with over 5 years of experience in the industry. I've worked with a diverse range of clients, from startups to large corporations,
            helping them achieve their marketing goals through strategic media planning and execution. My expertise spans across various platforms, including social media, search
            engines, and display advertising. I'm committed to staying ahead of industry trends and continuously refining my skills to provide the best possible service to my
            clients.
          </p>
        </div>

        {/* Divider */}
        <div className="divider"></div>

        {/* Contact Section */}
        <div className="content-section">
          <h2 className="section-title">Contact</h2>
          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-label">Email</span>
              <a href="mailto:mohammed.qotb@email.com" className="contact-value">
                mohammed.qotb@email.com
              </a>
            </div>
            <div className="contact-item">
              <span className="contact-label">LinkedIn</span>
              <a href="#" className="contact-value">
                linkedin.com/in/mohammedqotb
              </a>
            </div>
            <div className="contact-item">
              <span className="contact-label">Phone</span>
              <a href="tel:+15551234567" className="contact-value">
                +1 (555) 123-4567
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
      </>
  );
};

export default About;