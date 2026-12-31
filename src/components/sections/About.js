import React from 'react';
import Reveal from '../core/Reveal';

function About() {
  return (
    <section id='about' className='section'>
      <div className='container'>
        <Reveal className='section-header'>
          <span className='section-label'>About</span>
          <h2 className='section-title'>Building software that makes a difference</h2>
        </Reveal>

        <div className='about__grid'>
          <Reveal className='about__text' delay={80}>
            <p>
              I&apos;m a technical product and project leader who still writes code. As a Senior
              Analyst Programmer at Oregon State University Ecampus, I&apos;m the product owner and
              technical lead for Group Finder, and I lead a team of 6 developers from backlog
              through release.
            </p>
            <p>
              I work with instructors, instructional designers and stakeholders to turn their needs
              into clear priorities and working software. I&apos;m a certified Professional Scrum
              Product Owner (PSPO I) and AWS Certified Cloud Practitioner, and I&apos;m completing a
              Master of Engineering Management at Oregon State University.
            </p>
          </Reveal>

          <div className='about__highlights'>
            {[
              { value: '2,000+', label: 'Students per term using Group Finder, across 40+ courses' },
              { value: '20+', label: 'Interactive course applications delivered' },
              { value: '4.0', label: 'GPA, Master of Engineering Management' },
            ].map((stat, index) => (
              <Reveal key={stat.value} delay={120 + index * 80}>
                <div className='card about__stat'>
                  <div className='about__stat-value'>{stat.value}</div>
                  <div className='about__stat-label'>{stat.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
