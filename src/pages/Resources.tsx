import React from 'react';

const resources = [
  {
    title: 'MDN Web Docs',
    icon: '🌐',
    description: 'Documentation for HTML, CSS and JavaScript development.',
    link: 'https://developer.mozilla.org/',
  },
  {
    title: 'React Documentation',
    icon: '⚛️',
    description: 'Learning React components, hooks and modern frontend development.',
    link: 'https://react.dev/',
  },
  {
    title: 'Ruby on Rails Guides',
    icon: '💎',
    description: 'Guides for building database-driven web applications.',
    link: 'https://guides.rubyonrails.org/',
  },
  {
    title: 'Storybook',
    icon: '📚',
    description: 'Building and documenting reusable UI components.',
    link: 'https://storybook.js.org/docs',
  },
  {
    title: 'Docker Documentation',
    icon: '🐳',
    description: 'Learning containerization and application deployment.',
    link: 'https://docs.docker.com/',
  },
  {
    title: 'GitHub Docs',
    icon: '💻',
    description: 'Version control, collaboration and automated workflows.',
    link: 'https://docs.github.com/',
  },
];

export default function Resources() {
  return (
    <section className="page-container">
      <p className="eyebrow">CONTINUOUS LEARNING</p>
      <h1>Developer Resources</h1>
      <p>Useful resources that support my learning and development journey.</p>

      <div className="skills-grid">
        {resources.map((resource) => (
          <article className="skill-card" key={resource.title}>
            <span className="resource-icon" aria-hidden="true">
              {resource.icon}
            </span>
            <h2>{resource.title}</h2>
            <p>{resource.description}</p>
            <a
              className="project-link"
              href={resource.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Resource
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
