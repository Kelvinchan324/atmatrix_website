import React from 'react';
import ContactUs from '../ContactUs/ContactUs';
import AboutUs from '../AboutUs/AboutUs';
import './ContactAbout.css';

const ContactAbout = () => (
  <main className="contact-about-page">
    <ContactUs showFooter={false} showScrollTopButton={false} />
    <AboutUs />
  </main>
);

export default ContactAbout;
