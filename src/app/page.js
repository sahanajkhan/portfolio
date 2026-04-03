"use client";

import { useState } from 'react';
import styles from './page.module.css';

export default function Home() {
  const [selectedInternship, setSelectedInternship] = useState(null);

  const internships = [
    {
      id: 1,
      date: 'Aug 2025 – Oct 2025',
      title: 'Backend Engineering Intern',
      company: 'Market Things',
      location: null,
      details: [
        'Led development of a high-performance IPO platform, driving a 30% increase in user engagement and 25% faster financial transactions.',
        'Optimized complex MySQL queries and indexing strategies, cutting data retrieval time by 50% under high-traffic market loads.',
        'Hardened platform security by implementing robust auth protocols, encryption, and adhering to financial compliance standards.'
      ]
    },
    {
      id: 2,
      date: 'Jun 2025 – Aug 2025',
      title: 'AI/ML Intern',
      company: 'SPIRE Lab, IISc Bangalore',
      location: 'Offline / Onsite at Main Building',
      details: [
        'Developed a 12-class phoneme classifier in PyTorch, successfully achieving an impressive 92% accuracy rate.',
        'Trained and validated deep learning models on a robust dataset containing 3,036 audio files sourced from 232 distinct subjects.'
      ],
      hasPhotos: true
    },
    {
      id: 3,
      date: 'Dec 2024 – Jan 2025',
      title: 'AI/ML Intern',
      company: 'Codru Education',
      location: null,
      details: [
        'Engineered an automated 2D cartoon avatar generation pipeline using OpenCV and TensorFlow, hitting 92% accuracy in feature mapping.',
        'Integrated DeepFace for precise modular facial landmark detection to generate highly personalized avatars from user photos.'
      ]
    }
  ];

  return (
    <main className={styles.main}>
      {/* Navigation */}
      <nav className={styles.navbar}>
        <div className={styles.logo}>
          Shahanaj <span>Khan</span>
        </div>
        <div className={styles.navLinks}>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#achievements">Achievements</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className={styles.hero}>
        <div className={styles.greeting}>Hello, World. I am</div>
        <h1 className={styles.title}>Shahanaj Khan.</h1>
        <p className={styles.subtitle}>
          I'm a <strong>Software Engineer</strong> and a <strong>Competitive Programming (CP) Student</strong> at RTU Kota. 
          I specialize in building high-performance scalable backends, full-stack applications (MERN), and 
          integrating powerful AI/ML models using PyTorch & OpenCV.
        </p>
        <div className={styles.ctaContainer}>
          <a href="#projects" className={styles.primaryBtn}>
            View My Projects
          </a>
          <a href="#contact" className={styles.secondaryBtn}>
            Get In Touch
          </a>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className={styles.section}>
        <h2 className={styles.sectionTitle}>Technical Portfolio</h2>
        <div className={styles.skillsGrid}>
          <div className={`${styles.skillCategory} ${styles['glass-panel']}`}>
            <h3 className={styles.skillHeader}>Languages</h3>
            <div className={styles.tags}>
              <span className={styles.tag}>Python</span>
              <span className={styles.tag}>C++</span>
              <span className={styles.tag}>JavaScript (ES6+)</span>
              <span className={styles.tag}>SQL</span>
              <span className={styles.tag}>HTML/CSS</span>
            </div>
          </div>
          <div className={`${styles.skillCategory} ${styles['glass-panel']}`}>
            <h3 className={styles.skillHeader}>Backend & Frameworks</h3>
            <div className={styles.tags}>
              <span className={styles.tag}>Node.js</span>
              <span className={styles.tag}>Express.js</span>
              <span className={styles.tag}>MERN Stack</span>
              <span className={styles.tag}>RESTful APIs</span>
              <span className={styles.tag}>Redux</span>
              <span className={styles.tag}>JWT Auth</span>
            </div>
          </div>
          <div className={`${styles.skillCategory} ${styles['glass-panel']}`}>
            <h3 className={styles.skillHeader}>AI/ML & Vision</h3>
            <div className={styles.tags}>
              <span className={styles.tag}>PyTorch</span>
              <span className={styles.tag}>TensorFlow</span>
              <span className={styles.tag}>OpenCV</span>
              <span className={styles.tag}>DeepFace</span>
              <span className={styles.tag}>Librosa</span>
            </div>
          </div>
          <div className={`${styles.skillCategory} ${styles['glass-panel']}`}>
            <h3 className={styles.skillHeader}>Databases & Tools</h3>
            <div className={styles.tags}>
              <span className={styles.tag}>MongoDB</span>
              <span className={styles.tag}>MySQL</span>
              <span className={styles.tag}>Git/GitHub</span>
              <span className={styles.tag}>Linux</span>
              <span className={styles.tag}>Postman</span>
              <span className={styles.tag}>vs code</span>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className={styles.section}>
        <h2 className={styles.sectionTitle}>Where I've Worked</h2>
        <div className={styles.timeline}>
          {internships.map((internship) => (
            <div 
              key={internship.id} 
              className={`${styles.timelineItem} ${styles.clickableTimelineItem}`}
              onClick={() => setSelectedInternship(internship)}
              title="Click to view details and photos"
            >
              <div className={styles.timelineDate}>{internship.date}</div>
              <h3 className={styles.timelineTitle}>{internship.title}</h3>
              <div className={styles.timelineCompany}>{internship.company}</div>
              <ul className={styles.timelineList}>
                {internship.details.map((detail, idx) => (
                  <li key={idx}>{detail}</li>
                ))}
              </ul>
              {internship.hasPhotos && (
                <div style={{ color: 'var(--accent-color)', fontSize: '0.9rem', marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span>📷 View IISc Onsite Photos</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className={styles.section}>
        <h2 className={styles.sectionTitle}>Key Projects</h2>
        <div className={styles.projectsGrid}>
          
          <div className={`${styles.card} ${styles['glass-panel']}`}>
            <h3 className={styles.cardTitle}>Dr. Dost</h3>
            <p className={styles.cardDesc}>
              A 3-portal emergency healthcare management system built with the MERN stack. Features comprehensive JWT authentication, EHR management (reducing errors by 30%), and an integrated AI medical recommendation module for automated prescriptions based on inputted symptoms.
            </p>
            <div className={styles.tags}>
              <span className={styles.tag}>Node.js</span>
              <span className={styles.tag}>Express</span>
              <span className={styles.tag}>MongoDB</span>
              <span className={styles.tag}>Redux</span>
            </div>
          </div>

          <div className={`${styles.card} ${styles['glass-panel']}`}>
            <h3 className={styles.cardTitle}>Alumni Builder</h3>
            <p className={styles.cardDesc}>
              A targeted mentorship platform backend facilitating secure data exchange and networking between university alumni and current students. Utilizes highly optimized NoSQL database architecture to handle complex relational queries.
            </p>
            <div className={styles.tags}>
              <span className={styles.tag}>Node.js</span>
              <span className={styles.tag}>Express</span>
              <span className={styles.tag}>MongoDB</span>
            </div>
          </div>
          
          <div className={`${styles.card} ${styles['glass-panel']}`}>
            <h3 className={styles.cardTitle}>PurrPal</h3>
            <p className={styles.cardDesc}>
              A full-stack social connection platform enabling students to connect and converse seamlessly. Implements interactive MERN frontends, JWT protected paths, and direct peer-to-peer connection paradigms.
            </p>
            <div className={styles.tags}>
              <span className={styles.tag}>React</span>
              <span className={styles.tag}>Node.js</span>
              <span className={styles.tag}>MongoDB</span>
            </div>
          </div>

        </div>
      </section>

      {/* Achievements & Leadership */}
      <section id="achievements" className={styles.section}>
        <h2 className={styles.sectionTitle}>Achievements & Education</h2>
        <div className={styles.achievementGrid}>
           <div className={styles.achievementCard}>
            <div className={styles.achievementHeader}>Rajasthan Technical University (RTU)</div>
            <div className={styles.achievementText}>B.Tech in Computer Science and Engineering (2023–2027) | CGPA: 9.04/10</div>
          </div>
          <div className={styles.achievementCard}>
            <div className={styles.achievementHeader}>LeetCode Rating: 1669</div>
            <div className={styles.achievementText}>Top 3822 Rank | Solved 300+ Advanced DSA Problems.</div>
          </div>
          <div className={styles.achievementCard}>
            <div className={styles.achievementHeader}>CodeChef 1-Star Coder</div>
            <div className={styles.achievementText}>Rating: 1042 | Consistent participant with 110+ problems solved.</div>
          </div>
          <div className={styles.achievementCard}>
            <div className={styles.achievementHeader}>Data Science Certifications</div>
            <div className={styles.achievementText}>Professional credentials in analytics earned from IBM & HP.</div>
          </div>
          <div className={styles.achievementCard}>
            <div className={styles.achievementHeader}>Hackathon Leadership</div>
            <div className={styles.achievementText}>Secured 6th Position globally leading a development team at Innovision NSUT Delhi.</div>
          </div>
          <div className={styles.achievementCard}>
            <div className={styles.achievementHeader}>IIC event coordinator</div>
            <div className={styles.achievementText}>Spearheading technical initiatives and mentoring students at RTU Kota. also part of the senior development tech team.</div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`${styles.section} ${styles.contactSection}`}>
        <h2 className={styles.sectionTitle} style={{ justifyContent: 'center' }}>
          Get In Touch
        </h2>
        <div className={`${styles.contactContainer} ${styles['glass-panel']}`}>
          <p className={styles.contactText}>
            I'm currently looking for new internships, SWE roles, and exciting software 
            collaborations. Whether you have a question, an opportunity, or just want to connect, 
            I'd love to hear from you.
          </p>
          <a href="mailto:Khanshahanaj621@gmail.com" className={styles.emailBtn}>
            Send Email
          </a>
          <div className={styles.socials}>
            <a href="https://leetcode.com/u/sk051223/" className={styles.socialLink}>LeetCode</a>
            <a href="https://www.codechef.com/users/eager_sun_10" className={styles.socialLink}>CodeChef</a>
            <a href="https://github.com/sahanajkhan" className={styles.socialLink}>GitHub</a>
            <a href="https://www.linkedin.com/in/shahanaj-khan/" className={styles.socialLink}>LinkedIn</a>
          </div>
        </div>
      </section>

      {/* INTERNSHIP MODAL */}
      {selectedInternship && (
        <div className={styles.modalOverlay} onClick={() => setSelectedInternship(null)}>
          <div className={`${styles.modalContent} ${styles['glass-panel']}`} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeBtn} onClick={() => setSelectedInternship(null)}>
              ×
            </button>
            
            <div className={styles.modalHeader}>
              <div className={styles.modalCompany}>{selectedInternship.company}</div>
              <h2>{selectedInternship.title}</h2>
              {selectedInternship.location && (
                <div className={styles.modalLocation}>{selectedInternship.location}</div>
              )}
            </div>

            <ul className={styles.timelineList}>
              {selectedInternship.details.map((detail, idx) => (
                <li key={idx} style={{ color: 'white' }}>{detail}</li>
              ))}
            </ul>

            {selectedInternship.hasPhotos && (
              <div className={styles.modalPhotoGrid}>
                <h4>Onsite Memories & Highlights</h4>
                <div className={styles.modalPhotoPlaceholder}>
                  <span style={{ fontSize: '1.5rem' }}>📸</span>
                  <p>Photo 1</p>
                  <em style={{ fontSize: '0.7rem' }}>Replace in /public folder</em>
                </div>
                <div className={styles.modalPhotoPlaceholder}>
                  <span style={{ fontSize: '1.5rem' }}>📸</span>
                  <p>Photo 2</p>
                  <em style={{ fontSize: '0.7rem' }}>Replace in /public folder</em>
                </div>
                <div className={styles.modalPhotoPlaceholder}>
                  <span style={{ fontSize: '1.5rem' }}>📸</span>
                  <p>Main Building</p>
                  <em style={{ fontSize: '0.7rem' }}>Replace in /public folder</em>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </main>
  );
}
