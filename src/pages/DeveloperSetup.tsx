import React from 'react';

const setup = [
  {
    icon: '💻',
    title: 'Visual Studio Code',
    description: 'My primary code editor for developing, debugging and managing web applications.',
  },
  {
    icon: '⌨️',
    title: 'WSL Debian Terminal',
    description:
      'I use Bash commands to manage files, install packages, run applications and work with Git.',
  },
  {
    icon: '🔤',
    title: 'Consolas',
    description: 'A readable monospace font that makes source code easier to understand.',
  },
  {
    icon: '🐳',
    title: 'Docker Desktop',
    description:
      'Used to containerize applications and create consistent development environments.',
  },
  {
    icon: '🌐',
    title: 'Google Chrome',
    description: 'Used for testing web applications and debugging with Chrome Developer Tools.',
  },
  {
    icon: '⚙️',
    title: 'Git and GitHub',
    description: 'Used for version control, source code management and automated workflows.',
  },
];

export default function DeveloperSetup() {
  return (
    <section className="setup-page">
      <p className="eyebrow">MY DEVELOPMENT ENVIRONMENT</p>
      <h1>Developer Setup</h1>
      <p>The tools and technologies I use in my daily development workflow.</p>

      <div className="setup-grid">
        {setup.map((item) => (
          <article className="skill-card" key={item.title}>
            <div className="resource-icon" aria-hidden="true">
              {item.icon}
            </div>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
