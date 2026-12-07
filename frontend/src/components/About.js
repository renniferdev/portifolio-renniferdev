import React from 'react';
import { useLang } from '../i18n';

function About() {
  const { t } = useLang();

  const education = [
    {
      status: t({ pt: 'Concluído', en: 'Completed' }),
      statusModifier: 'done',
      degree: t({
        pt: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
        en: "Associate's Degree in Systems Analysis and Development",
      }),
      institution: 'Instituto Estácio de Sá',
      period: t({ pt: 'Jan/2023 – Jul/2025', en: 'Jan 2023 – Jul 2025' }),
    },
    {
      status: t({ pt: 'Concluído', en: 'Completed' }),
      statusModifier: 'done',
      degree: t({
        pt: 'Pós-Graduação em Engenharia de Software',
        en: 'Postgraduate Degree in Software Engineering',
      }),
      institution: 'Instituto Estácio de Sá',
      period: t({ pt: 'Jan/2026 – Dez/2026', en: 'Jan 2026 – Dec 2026' }),
    },
  ];

  return (
    <section className="about section" id="about">
      <div className="section__header">
        <span className="section__eyebrow">{t({ pt: 'sobre_mim', en: 'about_me' })}</span>
        <h2 className="section__title">{t({ pt: 'Sobre mim', en: 'About me' })}</h2>
      </div>

      <div className="about__container container">
        <div className="about__data">
          <p className="about__description">
            {t({
              pt: 'Gosto de resolver problemas reais de negócio com código — não só "fazer funcionar", mas fazer funcionar rápido, de forma confiável e escalável. Como Desenvolvedor Full Stack, já automatizei processos manuais que tomavam horas, integrei sistemas via APIs e webhooks, e otimizei sistemas críticos em produção.',
              en: 'I like solving real business problems with code — not just "making it work", but making it work fast, reliably and at scale. As a Full Stack Developer, I have automated manual processes that used to take hours, integrated systems through APIs and webhooks, and optimized critical systems in production.',
            })}
          </p>
          <p className="about__description">
            {t({
              pt: 'No dia a dia, trabalho com JavaScript, TypeScript, React, React Native e Node.js, unindo back-end, front-end, bancos de dados (relacionais e não relacionais) e infraestrutura em nuvem (AWS) para entregar produtos completos — do banco de dados à tela do usuário.',
              en: 'Day to day, I work with JavaScript, TypeScript, React, React Native and Node.js, bringing together back-end, front-end, databases (relational and non-relational) and cloud infrastructure (AWS) to deliver complete products — from the database to the user’s screen.',
            })}
          </p>
        </div>

        <div className="about__education">
          <h3 className="about__education-heading">{t({ pt: 'Formação', en: 'Education' })}</h3>

          <div className="about__education-list">
            {education.map((item, index) => (
              <div key={index} className="about__education-card">
                <div className="about__education-top">
                  <span
                    className={`about__education-status about__education-status--${item.statusModifier}`}
                  >
                    <i
                      className={
                        item.statusModifier === 'done'
                          ? 'uil uil-check-circle'
                          : 'uil uil-clock-nine'
                      }
                    ></i>
                    {item.status}
                  </span>
                </div>
                <h4 className="about__education-degree">{item.degree}</h4>
                <p className="about__education-institution">{item.institution}</p>
                {item.period && (
                  <p className="about__education-period">{item.period}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
