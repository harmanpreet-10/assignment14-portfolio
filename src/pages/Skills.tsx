import React from 'react';
import { Label } from '../components/Label';

const skillGroups = [
  {
    title: 'Programming Languages',
    description: 'Languages I use to develop web applications.',
    skills: ['JavaScript', 'TypeScript', 'Ruby', 'Python', 'SQL'],
  },
  {
    title: 'Frontend Development',
    description: 'Building responsive and accessible interfaces.',
    skills: ['HTML5', 'CSS3', 'React', 'Bootstrap', 'Storybook'],
  },
  {
    title: 'Backend Development',
    description: 'Developing server-side applications and databases.',
    skills: ['Ruby on Rails', 'Flask', 'SQLite', 'REST APIs'],
  },
  {
    title: 'Development Tools',
    description: 'Tools for coding and application deployment.',
    skills: ['VS Code', 'Git', 'GitHub', 'Docker', 'WSL'],
  },
  {
    title: 'Testing and DevOps',
    description: 'Maintaining code quality and reliable deployments.',
    skills: ['Jest', 'ESLint', 'Prettier', 'Husky', 'GitHub Actions'],
  },
];

export default function Skills() {
  return (
    <main className="page-container">
      <p className="eyebrow">MY TECHNICAL KNOWLEDGE</p>
      <h1>My Skills</h1>
      <p>My technical skills developed throughout my Full Stack Web Development program.</p>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <article className="skill-card" key={group.title}>
            <h2>{group.title}</h2>
            <p>{group.description}</p>
            <div className="technology-list">
              {group.skills.map((skill) => (
                <Label key={skill} text={skill} backgroundColor="#443064" />
              ))}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
