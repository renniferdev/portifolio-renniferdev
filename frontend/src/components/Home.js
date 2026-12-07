import React, { useEffect, useState } from 'react';
import Typed from 'typed.js';
import CVModal from './CVModal';
import { useLang } from '../i18n';

function Home() {
  const [isCVModalOpen, setIsCVModalOpen] = useState(false);
  const { lang, t } = useLang();

  useEffect(() => {
    const typed = new Typed('.home__typed-text', {
      strings: [lang === 'pt' ? 'Desenvolvedor Full Stack' : 'Full Stack Developer'],
      typeSpeed: 50,
      backSpeed: 30,
      typeDelay: 1000,
      backDelay: 5000,
      loop: true,
    });

    return () => typed.destroy();
  }, [lang]);

  const handleViewCV = () => {
    setIsCVModalOpen(true);
  };

  const technologies = [
    'React.js',
    'React Native',
    'Node.js',
    'PostgreSQL',
    'TypeScript',
    'AWS',
    'Docker',
  ];

  const stats = [
    { value: '1+', label: t({ pt: 'app publicado na Google Play', en: 'app published on Google Play' }) },
    { value: '5+', label: t({ pt: 'projetos entregues', en: 'projects delivered' }) },
    { value: 'Full Stack', label: t({ pt: 'do banco à interface', en: 'from database to UI' }) },
  ];

  return (
    <section className="home section" id="home">
      <div className="home__container container">
        <div className="home__content">
          <div className="home__data">
            <span className="home__eyebrow">
              {t({ pt: 'desenvolvedor_full_stack', en: 'full_stack_developer' })}
            </span>

            <h1 className="home__title">
              {lang === 'pt' ? (
                <>
                  Rennifer Teixeira constrói produtos{' '}
                  <span className="home__title-highlight">completos</span>, do banco de dados à
                  interface.
                </>
              ) : (
                <>
                  Rennifer Teixeira builds <span className="home__title-highlight">complete</span>{' '}
                  products, from the database to the interface.
                </>
              )}
            </h1>

            <h2 className="home__subtitle" key={lang}>
              {t({ pt: 'Sou', en: "I'm a" })} <span className="home__typed-text"></span>.{' '}
              {t({
                pt: 'Crio aplicações web e mobile escaláveis com React, Node.js e AWS — do primeiro commit à publicação nas lojas.',
                en: 'I build scalable web and mobile apps with React, Node.js and AWS — from the first commit to the app stores.',
              })}
            </h2>

            <div className="home__stats">
              {stats.map((stat, index) => (
                <div key={index} className="home__stat">
                  <span className="home__stat-value">{stat.value}</span>
                  <span className="home__stat-label">{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="home__technologies">
              {technologies.map((tech, index) => (
                <span key={index} className="home__tech-chip">
                  {tech}
                </span>
              ))}
            </div>

            <div className="home__actions">
              <a href="#portfolio" className="home__cta-button">
                <span>{t({ pt: 'Ver Projetos', en: 'View Projects' })}</span>
                <i className="uil uil-arrow-right home__cta-icon"></i>
              </a>
              <a
                href="https://wa.me/5531984163357"
                target="_blank"
                rel="noopener noreferrer"
                className="home__cta-button home__cta-button--secondary"
              >
                <span>{t({ pt: 'Falar comigo', en: 'Contact me' })}</span>
                <i className="uil uil-whatsapp home__cta-icon"></i>
              </a>
            </div>

            <button onClick={handleViewCV} className="home__cv-link">
              <i className="uil uil-file-pdf"></i>
              {t({ pt: 'Baixar currículo em PDF', en: 'Download résumé (PDF, in Portuguese)' })}
            </button>

            <CVModal isOpen={isCVModalOpen} onClose={() => setIsCVModalOpen(false)} />

            <div className="home__social">
              <a
                href="https://www.linkedin.com/in/rennifer-amilton-teixeira-08983219a/"
                target="_blank"
                rel="noopener noreferrer"
                className="home__social-link"
                aria-label="LinkedIn"
              >
                <i className="uil uil-linkedin-alt"></i>
              </a>
              <a
                href="https://github.com/renniferdev"
                target="_blank"
                rel="noopener noreferrer"
                className="home__social-link"
                aria-label="GitHub"
              >
                <i className="uil uil-github-alt"></i>
              </a>
            </div>
          </div>

          <div className="home__profile-wrapper">
            <div className="home__profile-frame"></div>
            <img
              src="/img/perfil.webp"
              alt={t({ pt: 'Rennifer - Desenvolvedor Full Stack', en: 'Rennifer - Full Stack Developer' })}
              className="home__profile-img"
              width="640"
              height="640"
              fetchpriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
