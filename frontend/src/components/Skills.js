import React from 'react';
import { useLang } from '../i18n';

function Skills() {
  const { t } = useLang();

  const groupedCategories = [
    {
      name: t({ pt: 'Linguagens', en: 'Languages' }),
      icon: 'uil uil-brackets-curly',
      technologies: [
        { name: 'JavaScript', icon: 'devicon-javascript-plain colored' },
        { name: 'TypeScript', icon: 'devicon-typescript-plain colored' },
        { name: 'Python', icon: 'devicon-python-plain colored' },
        { name: 'HTML5', icon: 'devicon-html5-plain colored' },
        { name: 'CSS3', icon: 'devicon-css3-plain colored' },
      ],
    },
    {
      name: 'Front-end',
      icon: 'uil uil-monitor',
      technologies: [
        { name: 'React.js', icon: 'devicon-react-original colored' },
        { name: 'Next.js', icon: 'devicon-nextjs-original-wordmark colored' },
        { name: 'React Native', icon: 'devicon-react-original colored' },
        { name: 'Tailwind CSS', icon: 'devicon-tailwindcss-plain colored' },
        { name: 'SASS', icon: 'devicon-sass-plain colored' },
      ],
    },
    {
      name: 'Back-end',
      icon: 'uil uil-server',
      technologies: [
        { name: 'Node.js', icon: 'devicon-nodejs-plain colored' },
        { name: 'Express', icon: 'devicon-express-original colored' },
        { name: 'REST APIs', icon: 'uil uil-server-network' },
        { name: 'Webhook', icon: 'uil uil-exchange' },
      ],
    },
    {
      name: t({ pt: 'Banco de Dados', en: 'Databases' }),
      icon: 'uil uil-database',
      technologies: [
        { name: 'PostgreSQL', icon: 'devicon-postgresql-plain colored' },
        { name: 'MySQL', icon: 'devicon-mysql-plain colored' },
        { name: 'DynamoDB', icon: 'devicon-dynamodb-plain colored' },
        { name: 'Prisma ORM', icon: 'devicon-prisma-original colored' },
      ],
    },
    {
      name: 'DevOps & Cloud',
      icon: 'uil uil-cloud',
      technologies: [
        { name: 'AWS', image: '/img/aws.png' },
        { name: 'Docker', icon: 'devicon-docker-plain colored' },
        { name: 'Vercel', icon: 'devicon-vercel-original colored' },
        { name: 'Git', icon: 'devicon-git-plain colored' },
        { name: 'GitHub', icon: 'devicon-github-original colored' },
      ],
    },
    {
      name: t({ pt: 'Ferramentas & Integrações', en: 'Tools & Integrations' }),
      icon: 'uil uil-wrench',
      technologies: [
        { name: 'Bling', icon: 'uil uil-invoice' },
        { name: 'Bitrix24', icon: 'uil uil-puzzle-piece' },
      ],
    },
  ];

  return (
    <div className="technologies section" id="softskills">
      <span className="section__eyebrow" style={{ textAlign: 'center' }}>
        {t({ pt: 'minhas_tecnologias', en: 'my_tech_stack' })}
      </span>
      <h2 className="technologies__title">{t({ pt: 'Stack técnica', en: 'Tech stack' })}</h2>

      <div className="skills__groups">
        {groupedCategories.map((category) => (
          <div key={category.name} className="skills__group">
            <h3 className="skills__group-title">
              <i className={category.icon} aria-hidden="true"></i>
              {category.name}
            </h3>
            <ul className="skills__list">
              {category.technologies.map((tech) => (
                <li key={tech.name} className="skills__chip">
                  {tech.image ? (
                    <img src={tech.image} alt="" aria-hidden="true" />
                  ) : (
                    <i className={tech.icon} aria-hidden="true"></i>
                  )}
                  {tech.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;
