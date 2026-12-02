import React from 'react';
import { Img } from '../components/Img';
import { Label } from '../components/Label';

const projects = [
  {
    title: 'FoodieHub',
    description:
      'A recipe discovery application with recipe searching, category filtering, pagination and ingredient information.',
    technologies: ['Ruby on Rails', 'SQLite', 'HTML', 'CSS'],
    image: '/images/foodiehub.png',
    link: 'https://github.com/harmanpreet-10/foodiehub',
  },
  {
    title: 'UI Garden Component Library',
    description:
      'A reusable React component library featuring responsive components, Storybook documentation, automated testing and Docker deployment.',
    technologies: ['React', 'TypeScript', 'Storybook', 'Docker'],
    image: '/images/ui-garden.png',
    link: 'https://github.com/harmanpreet-10',
  },
];

export default function Work() {
  return (
    <section className="page-section">
      <p className="eyebrow">MY COURSEWORK</p>
      <h1>My Work</h1>
      <p className="page-description">
        Explore the applications and development projects I have completed during my Full Stack Web
        Development program.
      </p>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <Img src={project.image} text={project.title} />
            <h2>{project.title}</h2>
            <p>{project.description}</p>

            <div className="technology-list">
              {project.technologies.map((technology) => (
                <Label key={technology} text={technology} backgroundColor="#49316e" />
              ))}
            </div>

            <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
              View on GitHub
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
