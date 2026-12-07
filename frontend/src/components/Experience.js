import React from 'react';
import { useLang } from '../i18n';

function Experience() {
  const { t } = useLang();

  const jobs = [
    {
      role: { pt: 'Desenvolvedor Júnior', en: 'Junior Developer' },
      company: 'Allcanci Tecnologia',
      period: { pt: 'Jul/2025 – Out/2026', en: 'Jul 2025 – Oct 2026' },
      highlights: [
        {
          pt: 'Aplicativo mobile em React Native publicado na App Store e na Google Play, com backend e banco de dados na AWS.',
          en: 'React Native mobile app published on the App Store and Google Play, with backend and database on AWS.',
        },
        {
          pt: 'Mapa comercial web e mobile integrado ao Bitrix24, com carregamento por área visível, cache e rotas comerciais.',
          en: 'Web and mobile sales map integrated with Bitrix24, with viewport-based loading, caching and sales routes.',
        },
        {
          pt: 'Automações em Python entre Bitrix24, Bling e sistemas internos: contatos, negócios, pedidos de venda e rastreamento de entregas.',
          en: 'Python automations between Bitrix24, Bling and internal systems: contacts, deals, sales orders and delivery tracking.',
        },
        {
          pt: 'Microsserviços com Docker e AWS (EC2, ECR, S3, CloudFront, SQS, DynamoDB) e PostgreSQL.',
          en: 'Microservices with Docker and AWS (EC2, ECR, S3, CloudFront, SQS, DynamoDB) and PostgreSQL.',
        },
      ],
      tags: ['React Native', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'AWS', 'Docker'],
    },
    {
      role: { pt: 'Instrutor de Informática', en: 'Computer Instructor' },
      company: { pt: 'Cni / Instituição de Ensino', en: 'Cni / Educational Institution' },
      period: { pt: 'Jun/2017 – Nov/2022', en: 'Jun 2017 – Nov 2022' },
      highlights: [
        {
          pt: 'Planos de aula e materiais didáticos para ensino de informática.',
          en: 'Lesson plans and teaching materials for computer classes.',
        },
        {
          pt: 'Acompanhamento individual dos alunos, explicando conteúdos técnicos de forma simples.',
          en: 'One-on-one support for students, explaining technical topics in simple terms.',
        },
      ],
    },
  ];

  return (
    <section className="experience section" id="experience">
      <div className="section__header">
        <span className="section__eyebrow">{t({ pt: 'experiencia', en: 'experience' })}</span>
        <h2 className="section__title">{t({ pt: 'Experiência', en: 'Experience' })}</h2>
        <span className="section__subtitle">
          {t({ pt: 'Onde já trabalhei', en: 'Where I have worked' })}
        </span>
      </div>

      <ol className="experience__list container">
        {jobs.map((job) => (
          <li key={t(job.period)} className="experience__item">
            <span
              className={`experience__dot ${job.current ? 'experience__dot--current' : ''}`}
              aria-hidden="true"
            ></span>
            <div className="experience__card">
              <div className="experience__top">
                <div>
                  <h3 className="experience__role">{t(job.role)}</h3>
                  <p className="experience__company">{t(job.company)}</p>
                </div>
                <span className="experience__period">{t(job.period)}</span>
              </div>
              <ul className="experience__highlights">
                {job.highlights.map((h) => (
                  <li key={h.pt}>{t(h)}</li>
                ))}
              </ul>
              {job.tags && (
                <div className="portfolio__tags">
                  {job.tags.map((tag) => (
                    <span key={tag} className="portfolio__tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default Experience;
