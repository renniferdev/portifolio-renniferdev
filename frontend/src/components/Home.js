import React, { useState } from 'react';
import CVModal from './CVModal';
import { useLang } from '../i18n';

function Home() {
  const [isCVModalOpen, setIsCVModalOpen] = useState(false);
  const { lang, t } = useLang();

  const handleViewCV = () => {
    setIsCVModalOpen(true);
  };

  const stats = [
    {
      value: t({ pt: '1 ano e 4 meses', en: '1 year 4 months' }),
      label: t({ pt: 'como dev na Allcanci', en: 'as a developer at Allcanci' }),
    },
    {
      value: 'App Store + Google Play',
      label: t({ pt: 'app mobile publicado', en: 'mobile app published' }),
    },
    { value: '5', label: t({ pt: 'projetos no portfólio', en: 'projects in this portfolio' }) },
  ];

  return (
    <section className="home section" id="home">
      <div className="home__container container">
        <div className="home__content">
          <div className="home__data">
            <span className="home__eyebrow">
              {t({ pt: 'Disponível para novas oportunidades', en: 'Open to new opportunities' })}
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

            <h2 className="home__subtitle">
              {t({ pt: 'Sou', en: "I'm a" })}{' '}
              <span className="home__typed-text">
                {t({ pt: 'Desenvolvedor Full Stack', en: 'Full Stack Developer' })}
              </span>
              .{' '}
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
              <button
                type="button"
                onClick={handleViewCV}
                className="home__cta-button home__cta-button--secondary"
              >
                <span>{t({ pt: 'Currículo (PDF)', en: 'Résumé (PDF, in Portuguese)' })}</span>
                <i className="uil uil-file-download home__cta-icon"></i>
              </button>
            </div>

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
