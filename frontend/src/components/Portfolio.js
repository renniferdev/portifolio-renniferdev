import React, { useState } from 'react';
import GalleryModal from './GalleryModal';
import CaseStudyModal from './CaseStudyModal';
import { useLang } from '../i18n';
import { localizeProject } from '../data/projects.en';

function Portfolio() {
  const { lang, t } = useLang();
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [galleryProject, setGalleryProject] = useState(null);
  const [isCaseOpen, setIsCaseOpen] = useState(false);
  const [caseProject, setCaseProject] = useState(null);

  const openCaseStudy = (project) => {
    setCaseProject(project);
    setIsCaseOpen(true);
  };

  const projects = [
    {
      id: 5,
      title: 'Sistema de Agendamento',
      description:
        'Agenda online para barbearias, salões e qualquer negócio que atende por horário marcado. Cada loja ganha uma página própria de agendamento, onde o cliente escolhe serviço, dia e horário livre pelo celular. O dono acompanha a agenda e os clientes em um painel, e o sistema não deixa o mesmo horário ser reservado duas vezes.',
      image: '/img/projetos/agendamento/agenda-do-dono.webp',
      imageSize: { width: 1280, height: 900 },
      imageAlt:
        'Painel do dono da loja com a lista de agendamentos do dia, mostrando cliente, serviço, status e botão para cancelar',
      tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
      badges: [{ icon: 'uil uil-user', text: 'Projeto pessoal' }],
      links: {
        demo: 'https://agendamento-rt.vercel.app/recrutador',
        github: 'https://github.com/renniferdev/agendamento',
      },
      demoNote:
        'A demo está em hospedagem gratuita: o primeiro acesso pode levar cerca de 1 minuto.',
      demoLogin: {
        title: 'Acesso para recrutadores',
        text: 'Entre no painel do dono da loja com este login de demonstração:',
        url: 'https://agendamento-rt.vercel.app/login',
        email: 'recrutadortest@gmail.com',
        password: 'Rr120505*',
      },
      images: [
        {
          src: '/img/projetos/agendamento/agenda-do-dono.webp',
          width: 1280,
          height: 900,
          alt: 'Painel do dono da loja com a lista de agendamentos do dia, mostrando cliente, serviço, status e botão para cancelar',
          caption: {
            title: 'Agenda do dono',
            paragraphs: [
              'Agendamentos por dia, com cliente, serviço, status e a opção de cancelar.',
            ],
          },
        },
        {
          src: '/img/projetos/agendamento/novo-agendamento.webp',
          width: 1280,
          height: 1250,
          alt: 'Formulário de novo agendamento no painel, com busca de cliente já cadastrado, serviço, dias e horários livres',
          caption: {
            title: 'Novo agendamento pelo dono',
            paragraphs: [
              'O dono marca o horário para quem ligou ou chegou, com busca do cliente por nome.',
            ],
          },
        },
        {
          src: '/img/projetos/agendamento/pagina-do-cliente-celular.webp',
          width: 780,
          height: 3094,
          alt: 'Página de agendamento no celular, com serviços, dias, horários livres e botão de confirmar agendamento',
          caption: {
            title: 'Página do cliente no celular',
            paragraphs: [
              'Serviço, dia e horário escolhidos na mesma tela, com as cores da loja e sem instalar nada.',
            ],
          },
        },
        {
          src: '/img/projetos/agendamento/clientes-da-loja.webp',
          width: 1280,
          height: 900,
          alt: 'Lista de clientes da loja com telefone, e-mail, busca e botão para copiar e-mails',
          caption: {
            title: 'Clientes da loja',
            paragraphs: ['Contato de cada cliente, busca e cópia dos e-mails.'],
          },
        },
        {
          src: '/img/projetos/agendamento/area-da-plataforma.webp',
          width: 1280,
          height: 900,
          alt: 'Área da plataforma com a lista de lojas, seus status e botões para liberar ou bloquear',
          caption: {
            title: 'Área da plataforma',
            paragraphs: [
              'O dono do sistema libera ou bloqueia cada loja e consulta os clientes dela.',
            ],
          },
        },
      ],
      problem:
        'Barbearias e salões ainda marcam horário por mensagem e caderno: o cliente espera resposta, o dono confere a agenda à mão e dois clientes acabam no mesmo horário.',
      solution:
        'Cada loja ganha um link (e um QR Code para imprimir). O cliente escolhe serviço, dia e horário livre pelo celular, e o dono acompanha agenda e clientes em um painel. Um mesmo sistema atende várias lojas, cada uma enxergando só os próprios dados.',
      features: [
        'Um horário nunca é reservado duas vezes, mesmo com vários clientes tentando ao mesmo tempo',
        'Sistema multi-loja: uma instalação atende várias lojas, com dados isolados entre elas',
        'Página pública por loja, com QR Code para imprimir',
        'Painel do dono com serviços, horários, agendamentos e clientes',
        '91 testes automatizados, com integração contínua no GitHub Actions',
      ],
      result:
        'Projeto de portfólio publicado em produção (Vercel, Render e Neon). Os dados da demonstração são fictícios.',
    },
    {
      id: 4,
      title: 'PósObra Hub',
      description:
        'Central de assistência técnica e vistorias pós-entrega, com SLA, painel gerencial e classificação automática de chamados. Cada chamado recebe um prazo calculado pela categoria e pela urgência, e o texto do cliente gera uma sugestão de categoria e prioridade. Os dados da demonstração são fictícios.',
      image: '/img/projetos/posobra/painel.webp',
      imageSize: { width: 1200, height: 1809 },
      imagePosition: 'top',
      imageAlt:
        'Painel gerencial do PósObra Hub com indicadores de chamados, gráficos por status, categoria e empreendimento e lista de chamados vencendo em 24 horas',
      tags: ['Laravel', 'Livewire', 'Tailwind CSS', 'SQL Server', 'PostgreSQL', 'Python', 'Docker'],
      badges: [{ icon: 'uil uil-user', text: 'Projeto pessoal' }],
      links: {
        demo: 'https://posobra-hub.onrender.com',
        github: 'https://github.com/renniferdev/posobra-hub',
      },
      demoNote:
        'A demo está em hospedagem gratuita: o primeiro acesso pode levar cerca de 1 minuto.',
      images: [
        {
          src: '/img/projetos/posobra/painel.webp',
          width: 1200,
          height: 1809,
          alt: 'Painel gerencial do PósObra Hub com indicadores de chamados, gráficos por status, categoria e empreendimento e lista de chamados vencendo em 24 horas',
          caption: {
            title: 'Painel gerencial',
            paragraphs: [
              'Indicadores, gráficos e a lista dos chamados que vencem nas próximas 24 horas.',
            ],
          },
        },
        {
          src: '/img/projetos/posobra/lista-chamados.webp',
          width: 1200,
          height: 760,
          alt: 'Lista de chamados com busca, filtros de status, prioridade, categoria e empreendimento, e situação do SLA em cada linha',
          caption: {
            title: 'Lista de chamados',
            paragraphs: ['Busca, filtros e situação do SLA em cada linha.'],
          },
        },
        {
          src: '/img/projetos/posobra/auditoria-usuarios.webp',
          width: 1200,
          height: 760,
          alt: 'Tela de auditoria de usuários mostrando quando, quem fez, o que foi feito e em quem',
          caption: {
            title: 'Auditoria de usuários',
            paragraphs: ['Registro de quem fez o quê, em quem e quando.'],
          },
        },
      ],
      problem:
        'Depois da entrega das obras, milhares de solicitações chegam por canais diferentes e vivem em planilhas. Chamados urgentes esperam na mesma fila dos simples e os prazos de atendimento são controlados à mão.',
      solution:
        'O PósObra Hub centraliza os chamados em um só lugar. Cada chamado ganha um prazo (SLA) calculado pela categoria e pela urgência, o texto do cliente gera uma sugestão de categoria e prioridade, e o gestor acompanha o que está vencido ou vencendo em um painel.',
      features: [
        'SLA calculado pela categoria e pela prioridade do chamado',
        'Painel gerencial com filtros de período e empreendimento, e comparação com o período anterior',
        'Três perfis (gestor, atendente e técnico) com controle de acesso: o técnico vê só os chamados da própria equipe',
        'Sugestão automática de categoria e prioridade, com serviço em Python (FastAPI) e plano B em PHP',
        '347 testes automatizados com Pest',
      ],
    },
    {
      id: 2,
      title: 'Mapa Comercial e Inteligência Geográfica',
      description:
        'Mapa web e mobile integrado ao Bitrix24 que monta as rotas de visita dos vendedores. Antes, montar uma rota de 15 a 20 escolas levava cerca de 30 minutos, e a empresa chegou a ter uma pessoa com foco nisso. Com o mapa, o próprio vendedor monta a rota do dia em 3 a 5 minutos e já abre direto no Google Maps, ou a compartilha pelo WhatsApp. A base cobre mais de 200 mil escolas do Brasil, e o gestor acompanha clientes, vendedores e regiões numa única tela.',
      image: '/img/mapa/3.webp',
      imageSize: { width: 1600, height: 775 },
      tags: ['React', 'React Native', 'Node.js', 'PostgreSQL', 'AWS', 'Bitrix24'],
      images: [
        {
          src: '/img/mapa/3.webp',
          caption: {
            title: 'Rota do dia montada em minutos',
            paragraphs: [
              'O vendedor seleciona as escolas da sua carteira que estão perto dele, reorganiza a ordem das paradas e toca em "Iniciar": a rota abre direto no Google Maps, com os endereços e as coordenadas corretas. Se quiser, também pode tocar em "Compartilhar" e enviá-la pelo WhatsApp.',
              'Valor gerado: uma rota de 15 a 20 escolas, que levava cerca de 30 minutos para montar copiando endereços do CRM, passou a ser montada em 3 a 5 minutos pelo próprio vendedor.',
            ],
          },
        },
        {
          src: '/img/mapa/1.webp',
          caption: {
            title: 'Todo o funil comercial num mapa só',
            paragraphs: [
              'Escolas, clientes e oportunidades do Bitrix24 aparecem no mapa, filtrados por vendedor e por etapa do funil. O vendedor vê só a própria carteira; o gestor vê a empresa inteira, quantos clientes cada vendedor tem e em quais regiões atua.',
              'Valor gerado: visão clara de quem já é cliente e de quem ainda falta conquistar em cada região, sem abrir o CRM registro por registro.',
            ],
          },
        },
        {
          src: '/img/mapa/2.webp',
          caption: {
            title: 'Escolas próximas e novas oportunidades',
            paragraphs: [
              'Ao tocar numa escola, o vendedor vê os dados dela e as ações comerciais disponíveis. Além das escolas já no funil, o mapa mostra a base "Fora do funil": escolas do Brasil que a empresa ainda não conhecia, usadas para prospectar porta a porta.',
              'Valor gerado: menos deslocamentos desnecessários e uma nova fonte de leads para o Bitrix24.',
            ],
          },
        },
        {
          src: '/img/mapa/4.webp',
          caption: {
            title: 'Rápido mesmo com mais de 200 mil escolas',
            paragraphs: [
              'O mapa nunca carrega a base inteira. Ele busca só as escolas da área visível na tela (Bounding Box): de 5 a 7 escolas em volta do vendedor, ou de 100 a 300 quando o gestor consulta a base "Fora do funil". Ao afastar o zoom, carrega as próximas regiões. Consultas repetidas vêm do cache em segundos, e novos leads aparecem na hora via Server-Sent Events (SSE), sem recarregar o mapa.',
              'Por trás, cada alteração no Bitrix24 dispara um webhook para um serviço na AWS EC2, que grava no PostgreSQL só os dados que ainda não existem.',
              'Valor gerado: mapa leve e sempre atualizado, sem consultar o CRM o tempo todo.',
            ],
          },
        },
        {
          src: '/img/mapa/5.webp',
          caption: {
            title: 'Painel de qualidade dos dados',
            paragraphs: [
              'Mostra quais negócios aparecem no mapa, quais ficaram de fora e por quê: endereço ausente ou incompleto, falta de latitude/longitude, categoria ignorada ou cadastro inconsistente. Cada registro pode ser investigado individualmente.',
              'Valor gerado: correção rápida da base e um mapa em que a equipe comercial pode confiar.',
            ],
          },
        },
      ],
      badges: [
        { icon: 'uil uil-briefcase-alt', text: 'Projeto profissional · Allcanci' },
        { icon: 'uil uil-share-alt', text: 'Integração com Bitrix24' },
      ],
      problem:
        'Os vendedores visitam escolas para vender o produto da empresa. Para montar a rota, alguém precisava entrar no Bitrix24, buscar uma a uma as escolas na etapa "a visitar" e copiar os endereços para o Google Maps: cerca de 30 minutos para uma rota de 15 a 20 escolas, todos os dias, e a empresa chegou a ter uma pessoa com foco nisso. O gestor também não tinha uma visão geográfica de quem já era cliente e de quais regiões cada vendedor cobria.',
      solution:
        'Um mapa alimentado automaticamente pelo Bitrix24. O vendedor vê só as escolas da sua carteira, filtra pela etapa do funil, escolhe as mais próximas e monta a rota do dia (ou de qualquer outro dia) em poucos minutos. A rota abre direto no Google Maps, com as coordenadas corretas, ou pode ser compartilhada pelo WhatsApp. O gestor vê todos os clientes e oportunidades no mapa, filtra por vendedor e acompanha quantos clientes cada um tem e em quais regiões atua. Também criei a base "Fora do funil", com as escolas do Brasil que a empresa ainda não conhecia, para prospectar novos leads.',
      features: [
        'Rota diária montada em 3 a 5 minutos, que abre direto no Google Maps ou pode ser compartilhada pelo WhatsApp',
        'Cada vendedor vê só a própria carteira, filtrada por etapa do funil',
        'Visão do gestor: clientes por vendedor e por região',
        'Base "Fora do funil" com mais de 200 mil escolas para prospectar novos leads',
        'Webhooks do Bitrix24 processados num serviço na AWS EC2, gravando no PostgreSQL só os dados novos',
        'Carregamento por área visível (BBOX), cache e atualização em tempo real via SSE',
        'Aplicação web e mobile',
      ],
      result:
        'A rota que levava cerca de 30 minutos passou a ser montada em 3 a 5 minutos pelo próprio vendedor, sem depender de uma pessoa com foco nisso. A empresa ganhou uma nova fonte de leads com escolas que nunca tinham sido mapeadas, e o gestor passou a ver a carteira de clientes por vendedor e por região num só mapa.',
    },
    {
      id: 3,
      title: 'Simulador de Orçamentos e Automação de Documentos',
      description:
        'Desenvolvimento de sistema de PDV e simulação de propostas. Uso em feiras, eventos e operações comerciais. Formulários inteligentes com cálculos automáticos e regras de negócio. Automação da geração e do preenchimento de contratos, propostas e documentos corporativos em Python. Redução de erros manuais e tarefas repetitivas no fluxo comercial.',
      image: '/img/simulador/1.webp',
      imageSize: { width: 1600, height: 786 },
      tags: ['React', 'Python', 'Automação', 'PDV'],
      badges: [{ icon: 'uil uil-briefcase-alt', text: 'Projeto profissional · Allcanci' }],
      images: [
        {
          src: '/img/simulador/1.webp',
          caption: {
            title: 'Simulador de Orçamentos e Dimensionamento Comercial',
            paragraphs: [
              'Ferramenta desenvolvida para transformar as principais informações do cliente em uma simulação comercial padronizada. O vendedor informa dados como quantidade de professores, máquinas, consumo estimado, tabela de créditos, forma de pagamento e demais parâmetros utilizados no cálculo.',
              'Valor gerado: redução de cálculos manuais, maior padronização das propostas e mais velocidade para elaborar uma simulação durante o atendimento comercial.',
            ],
          },
        },
        {
          src: '/img/simulador/2.webp',
          caption: {
            title: 'Pesquisa e Integração com a Base de Clientes',
            paragraphs: [
              'O simulador permite pesquisar o cliente diretamente na base integrada ao sistema. À medida que o vendedor digita o nome, são apresentados os cadastros correspondentes para seleção. Caso o cliente ainda não esteja cadastrado, o sistema também disponibiliza uma ação para iniciar seu cadastro.',
              'Valor gerado: evita digitação duplicada, reduz erros cadastrais e agiliza o início da simulação utilizando informações já existentes no sistema.',
            ],
          },
        },
        {
          src: '/img/simulador/3.webp',
          caption: {
            title: 'Preenchimento Automático e Cálculos Inteligentes',
            paragraphs: [
              'Após selecionar o cliente, o simulador preenche automaticamente as informações disponíveis, como município, estado, quantidade de professores e dados comerciais. A ferramenta utiliza essas informações junto às regras de negócio para calcular automaticamente a quantidade de máquinas e demais itens necessários para a implantação. Campos preenchidos automaticamente continuam visíveis para conferência do vendedor.',
              'Valor gerado: menos trabalho operacional, menor risco de erro humano e geração de propostas mais consistentes com as regras comerciais da empresa.',
            ],
          },
        },
        {
          src: '/img/simulador/4.webp',
          caption: {
            title: 'Geração Automática do Orçamento Comercial',
            paragraphs: [
              'Após a simulação, o sistema gera uma apresentação estruturada do orçamento com os dados do cliente, dimensionamento da solução e os itens necessários para implantação — máquinas, pincéis, ponteiras, tintas, acesso ao aplicativo, dados comerciais do cliente e informações do representante. A mesma tela concentra ações para compartilhar, gerar documento ou continuar o processo comercial.',
              'Valor gerado: transforma uma simulação em uma apresentação comercial pronta em poucos segundos, reduzindo o tempo entre o levantamento das informações e o envio da proposta ao cliente.',
            ],
          },
        },
      ],
      problem:
        'Propostas comerciais eram montadas manualmente em feiras, eventos e operações comerciais, com risco de erro e retrabalho na geração de contratos e documentos.',
      solution:
        'Sistema de PDV com formulários inteligentes, cálculos automáticos e regras de negócio, além de automação em Python para geração e preenchimento de contratos, propostas e documentos corporativos.',
      features: [
        'Formulários inteligentes com cálculos automáticos',
        'Aplicação de regras de negócio',
        'Automação da geração de documentos em Python',
        'Uso em feiras, eventos e operações comerciais',
      ],
      result: 'Redução de erros manuais e tarefas repetitivas no fluxo comercial.',
    },
    {
      id: 1,
      title: 'Allcanci — Gestão Escolar',
      description:
        'Aplicativo desenvolvido para facilitar a gestão escolar, com monitoramento em tempo real de equipamentos, relatórios de consumo e desempenho, e acesso rápido e seguro a informações essenciais para escolas e usuários autorizados. Publicado oficialmente na Google Play Store.',
      image: '/img/allcanci.webp',
      imageSize: { width: 898, height: 823 },
      tags: ['React Native', 'TypeScript', 'Tailwind CSS', 'AWS'],
      badges: [
        { icon: 'uil uil-briefcase-alt', text: 'Projeto profissional · Allcanci' },
        { icon: 'uil uil-android', text: 'Publicado na Google Play' },
      ],
      problem:
        'Escolas precisavam de mais visibilidade sobre o estado dos equipamentos e do consumo, com informações dispersas e acesso pouco seguro aos dados de gestão.',
      solution:
        'Aplicativo mobile com monitoramento em tempo real de equipamentos, geração de relatórios de consumo e desempenho, e acesso seguro e autenticado para usuários autorizados.',
      features: [
        'Monitoramento em tempo real de equipamentos',
        'Relatórios de consumo e desempenho',
        'Acesso seguro e autenticado',
        'Publicado oficialmente na Google Play',
      ],
      result:
        'Publicado oficialmente na Google Play Store, com acesso disponível para escolas e gestores autorizados.',
    },
  ];

  // Projetos profissionais primeiro (o primeiro da lista vira o destaque)
  const displayOrder = [2, 3, 1, 5, 4];
  const getProject = (id) => localizeProject(projects.find((p) => p.id === id), lang);
  const [featuredProject, ...gridProjects] = displayOrder.map(getProject);
  const gallery = galleryProject && getProject(galleryProject.id);
  const caseStudy = caseProject && getProject(caseProject.id);

  const getBadges = (project) =>
    project.badges || (project.badge ? [project.badge] : []);

  const renderLinks = (project, linkClass) =>
    project.links ? (
      <>
        <a
          href={project.links.demo}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          {t({ pt: 'Ver demo', en: 'Live demo' })}
          <i className="uil uil-external-link-alt" aria-hidden="true"></i>
        </a>
        <a
          href={project.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          {t({ pt: 'Código no GitHub', en: 'Code on GitHub' })}
          <i className="uil uil-github" aria-hidden="true"></i>
        </a>
      </>
    ) : null;

  const renderDemoLogin = (project) =>
    project.demoLogin ? (
      <div className="portfolio__login" role="note">
        <strong className="portfolio__login-title">
          <i className="uil uil-key-skeleton" aria-hidden="true"></i> {project.demoLogin.title}
        </strong>
        <span>{project.demoLogin.text}</span>
        <span className="portfolio__login-cred">
          {t({ pt: 'E-mail', en: 'Email' })}: <code>{project.demoLogin.email}</code>
        </span>
        <span className="portfolio__login-cred">
          {t({ pt: 'Senha', en: 'Password' })}: <code>{project.demoLogin.password}</code>
        </span>
        <a
          href={project.demoLogin.url}
          target="_blank"
          rel="noopener noreferrer"
          className="portfolio__link"
        >
          {t({ pt: 'Entrar no painel', en: 'Open dashboard' })}
          <i className="uil uil-external-link-alt" aria-hidden="true"></i>
        </a>
      </div>
    ) : null;

  const renderBadges = (project, className) => {
    const badges = getBadges(project);
    if (badges.length === 0) return null;
    return (
      <div className="portfolio__badges">
        {badges.map((b) => (
          <span key={b.text} className={className}>
            <i className={b.icon} aria-hidden="true"></i> {b.text}
          </span>
        ))}
      </div>
    );
  };

  const renderImage = (project, className) =>
    project.image ? (
      <img
        src={project.image}
        alt={project.imageAlt || project.title}
        className={className}
        width={project.imageSize?.width}
        height={project.imageSize?.height}
        style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
        loading="lazy"
      />
    ) : (
      <div className={`${className} portfolio__img--placeholder`} aria-hidden="true">
        <i className={project.icon}></i>
      </div>
    );

  return (
    <section className="portfolio section" id="portfolio">
      <div className="section__header">
        <span className="section__eyebrow">{t({ pt: 'meus_projetos', en: 'my_projects' })}</span>
        <h2 className="section__title">{t({ pt: 'Projetos', en: 'Projects' })}</h2>
        <span className="section__subtitle">
          {t({ pt: 'Produtos e soluções desenvolvidos', en: 'Products and solutions I have built' })}
        </span>
      </div>

      <div className="portfolio__container container">
        {/* Projeto em destaque */}
        <div className="portfolio__featured">
          {renderImage(featuredProject, 'portfolio__featured-img')}
          <div className="portfolio__featured-data">
            {renderBadges(featuredProject, 'portfolio__featured-tag')}
            <h3 className="portfolio__featured-title">{featuredProject.title}</h3>
            <p className="portfolio__featured-description">
              {featuredProject.description}
            </p>
            <div className="portfolio__tags">
              {featuredProject.tags.map((tag) => (
                <span key={tag} className="portfolio__tag">
                  {tag}
                </span>
              ))}
            </div>
            <div className="portfolio__featured-actions">
              <button
                onClick={() => openCaseStudy(featuredProject)}
                className="button button--link button--flex"
              >
                {t({ pt: 'Ver mais', en: 'Learn more' })}
                <i className="uil uil-arrow-right button__icon"></i>
              </button>

              {featuredProject.images && featuredProject.images.length > 0 && (
                <button
                  onClick={() => {
                    setGalleryProject(featuredProject);
                    setIsGalleryOpen(true);
                  }}
                  className="button button--link button--flex"
                >
                  {t({ pt: 'Ver imagens', en: 'View images' })}
                  <i className="uil uil-arrow-right button__icon"></i>
                </button>
              )}

              {renderLinks(featuredProject, 'portfolio__link')}
            </div>
            {renderDemoLogin(featuredProject)}
            {featuredProject.demoNote && (
              <p className="portfolio__note">{featuredProject.demoNote}</p>
            )}
          </div>
        </div>

        {/* Demais projetos */}
        <div className="portfolio__grid">
          {gridProjects.map((project) => (
            <div key={project.id} className="portfolio__content">
              {renderImage(project, 'portfolio__img')}

              <div className="portfolio__data">
                {renderBadges(project, 'portfolio__card-badge')}

                <h3 className="portfolio__title">{project.title}</h3>

                <div className="portfolio__tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="portfolio__tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="portfolio__description">{project.description}</p>

                <div className="portfolio__actions">
                  <button
                    onClick={() => openCaseStudy(project)}
                    className="portfolio__gallery-btn"
                  >
                    {t({ pt: 'Ver mais', en: 'Learn more' })}
                    <i className="uil uil-arrow-right"></i>
                  </button>

                  {project.images && project.images.length > 0 && (
                    <button
                      onClick={() => {
                        setGalleryProject(project);
                        setIsGalleryOpen(true);
                      }}
                      className="portfolio__gallery-btn"
                    >
                      {t({ pt: 'Ver imagens', en: 'View images' })}
                      <i className="uil uil-arrow-right"></i>
                    </button>
                  )}

                  {renderLinks(project, 'portfolio__link')}
                </div>
                {renderDemoLogin(project)}
                {project.demoNote && (
                  <p className="portfolio__note">{project.demoNote}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {gallery && (
        <GalleryModal
          isOpen={isGalleryOpen}
          onClose={() => setIsGalleryOpen(false)}
          title={gallery.title}
          images={gallery.images}
        />
      )}

      {caseStudy && (
        <CaseStudyModal
          isOpen={isCaseOpen}
          onClose={() => setIsCaseOpen(false)}
          project={caseStudy}
        />
      )}
    </section>
  );
}

export default Portfolio;
