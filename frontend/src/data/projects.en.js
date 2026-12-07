// Tradução em inglês dos projetos de components/Portfolio.js, por id.
// Só os textos ficam aqui: links, imagens e tags vêm do Portfolio.js.
// `images` segue a mesma ordem das imagens do projeto.

const PERSONAL = { icon: 'uil uil-user', text: 'Personal project' };
const PROFESSIONAL = { icon: 'uil uil-briefcase-alt', text: 'Professional project · Allcanci' };
const FREE_HOSTING_NOTE =
  'The demo runs on free hosting: the first visit may take about 1 minute.';

const projectsEn = {
  5: {
    title: 'Scheduling System',
    description:
      'Online booking for barbershops, salons and any business that works by appointment. Each shop gets its own booking page, where customers pick a service, day and open time slot on their phone. The owner manages the schedule and customers from a dashboard, and the system never lets the same slot be booked twice.',
    imageAlt:
      "Shop owner's dashboard with the day's appointments, showing customer, service, status and a cancel button",
    badges: [PERSONAL],
    demoNote: FREE_HOSTING_NOTE,
    demoLogin: {
      title: 'Recruiter access',
      text: "Sign in to the shop owner's dashboard with this demo login:",
    },
    images: [
      {
        alt: "Shop owner's dashboard with the day's appointments, showing customer, service, status and a cancel button",
        caption: {
          title: "Owner's schedule",
          paragraphs: ['Appointments by day, with customer, service, status and a cancel option.'],
        },
      },
      {
        alt: 'New appointment form in the dashboard, with search for existing customers, service, days and open time slots',
        caption: {
          title: 'New appointment by the owner',
          paragraphs: [
            'The owner books a slot for customers who called or walked in, searching them by name.',
          ],
        },
      },
      {
        alt: 'Booking page on a phone, with services, days, open time slots and a confirm button',
        caption: {
          title: 'Customer page on mobile',
          paragraphs: [
            "Service, day and time picked on a single screen, in the shop's colors, with nothing to install.",
          ],
        },
      },
      {
        alt: 'Shop customer list with phone, email, search and a button to copy emails',
        caption: {
          title: 'Shop customers',
          paragraphs: ["Each customer's contact details, search and email copy."],
        },
      },
      {
        alt: 'Platform area with the list of shops, their status and buttons to enable or block them',
        caption: {
          title: 'Platform area',
          paragraphs: ["The system owner enables or blocks each shop and views its customers."],
        },
      },
    ],
    problem:
      'Barbershops and salons still book appointments through messages and paper notebooks: customers wait for a reply, the owner checks the schedule by hand, and two customers end up in the same slot.',
    solution:
      'Each shop gets a link (and a QR Code to print). Customers pick a service, day and open slot on their phone, and the owner manages the schedule and customers from a dashboard. One system serves many shops, each seeing only its own data.',
    features: [
      'A time slot is never booked twice, even with several customers trying at the same time',
      'Multi-tenant system: one deployment serves many shops, with isolated data',
      'Public page per shop, with a printable QR Code',
      "Owner's dashboard with services, opening hours, appointments and customers",
      '91 automated tests, with continuous integration on GitHub Actions',
    ],
    result:
      'Portfolio project running in production (Vercel, Render and Neon). Demo data is fictitious.',
  },

  4: {
    title: 'PósObra Hub',
    description:
      'Help desk for post-handover technical support and inspections in construction, with SLAs, a management dashboard and automatic ticket classification. Each ticket gets a deadline based on its category and urgency, and the customer’s text generates a suggested category and priority. Demo data is fictitious.',
    imageAlt:
      'PósObra Hub management dashboard with ticket KPIs, charts by status, category and development, and a list of tickets due in the next 24 hours',
    badges: [PERSONAL],
    demoNote: FREE_HOSTING_NOTE,
    images: [
      {
        alt: 'PósObra Hub management dashboard with ticket KPIs, charts by status, category and development, and a list of tickets due in the next 24 hours',
        caption: {
          title: 'Management dashboard',
          paragraphs: ['KPIs, charts and the list of tickets due in the next 24 hours.'],
        },
      },
      {
        alt: 'Ticket list with search, filters by status, priority, category and development, and SLA status on each row',
        caption: {
          title: 'Ticket list',
          paragraphs: ['Search, filters and SLA status on each row.'],
        },
      },
      {
        alt: 'User audit screen showing when, who did it, what was done and to whom',
        caption: {
          title: 'User audit',
          paragraphs: ['A record of who did what, to whom and when.'],
        },
      },
    ],
    problem:
      'After construction projects are handed over, thousands of requests arrive through different channels and live in spreadsheets. Urgent tickets wait in the same queue as simple ones, and response deadlines are tracked by hand.',
    solution:
      'PósObra Hub brings all tickets into one place. Each ticket gets a deadline (SLA) based on its category and urgency, the customer’s text generates a suggested category and priority, and managers track what is overdue or about to be in a dashboard.',
    features: [
      'SLA calculated from the ticket’s category and priority',
      'Management dashboard with period and development filters, and comparison with the previous period',
      'Three roles (manager, agent and technician) with access control: technicians only see their own team’s tickets',
      'Automatic category and priority suggestion, with a Python (FastAPI) service and a PHP fallback',
      '347 automated tests with Pest',
    ],
  },

  2: {
    title: 'Sales Map and Geographic Intelligence',
    description:
      'Web and mobile map integrated with Bitrix24 that builds visit routes for the sales team. Before, planning a route with 15 to 20 schools took about 30 minutes, and the company even had one person focused on it. With the map, each sales rep builds the day\'s route in 3 to 5 minutes and opens it straight in Google Maps, or shares it on WhatsApp. It covers more than 200,000 schools across Brazil, and managers track customers, reps and regions on a single screen.',
    badges: [PROFESSIONAL, { icon: 'uil uil-share-alt', text: 'Bitrix24 integration' }],
    images: [
      {
        caption: {
          title: 'Daily route built in minutes',
          paragraphs: [
            'The rep picks nearby schools from their own portfolio, reorders the stops and taps "Start": the route opens straight in Google Maps with the correct addresses and coordinates. They can also tap "Share" to send it on WhatsApp.',
            'Value delivered: a 15–20 school route that took about 30 minutes of copying addresses from the CRM now takes the rep 3 to 5 minutes.',
          ],
        },
      },
      {
        caption: {
          title: 'The whole sales pipeline on one map',
          paragraphs: [
            'Schools, customers and opportunities from Bitrix24 show up on the map, filtered by sales rep and pipeline stage. Reps only see their own portfolio; managers see the whole company, how many customers each rep has and which regions they cover.',
            'Value delivered: a clear view of who is already a customer and who is still to be won in each region, without opening the CRM record by record.',
          ],
        },
      },
      {
        caption: {
          title: 'Nearby schools and new opportunities',
          paragraphs: [
            'Tapping a school shows its details and the available sales actions. Besides schools already in the pipeline, the map shows the "Out of pipeline" base: schools across Brazil the company had never reached, used for door-to-door prospecting.',
            'Value delivered: fewer wasted trips and a new source of leads for Bitrix24.',
          ],
        },
      },
      {
        caption: {
          title: 'Fast even with 200,000+ schools',
          paragraphs: [
            'The map never loads the whole database. It only fetches schools inside the visible area (Bounding Box): 5 to 7 schools around a rep, or 100 to 300 when a manager browses the "Out of pipeline" base. Zooming out loads the next regions. Repeat queries come from cache in seconds, and new leads appear instantly through Server-Sent Events (SSE), without reloading the map.',
            'Behind the scenes, every change in Bitrix24 fires a webhook to a service on AWS EC2, which writes only new data to PostgreSQL.',
            'Value delivered: a light map that is always up to date, without constantly querying the CRM.',
          ],
        },
      },
      {
        caption: {
          title: 'Data quality panel',
          paragraphs: [
            'Shows which deals appear on the map, which were left out and why: missing or incomplete address, missing latitude/longitude, ignored category or inconsistent record. Each record can be inspected individually.',
            'Value delivered: faster fixes to the database and a map the sales team can trust.',
          ],
        },
      },
    ],
    problem:
      'Sales reps visit schools to sell the company\'s product. To plan a route, someone had to open Bitrix24, look up each school in the "to visit" stage one by one and copy the addresses into Google Maps: about 30 minutes for a 15–20 school route, every day, and the company even had one person focused on it. Managers also had no geographic view of who was already a customer or which regions each rep covered.',
    solution:
      'A map fed automatically by Bitrix24. Reps only see the schools in their own portfolio, filter by pipeline stage, pick the closest ones and build the route for today (or any other day) in a few minutes. The route opens straight in Google Maps with the correct coordinates, or can be shared on WhatsApp. Managers see every customer and opportunity on the map, filter by rep and track how many customers each one has and which regions they cover. I also built the "Out of pipeline" base, with schools across Brazil the company had never reached, to prospect new leads.',
    features: [
      'Daily route built in 3 to 5 minutes that opens straight in Google Maps or can be shared on WhatsApp',
      'Each rep only sees their own portfolio, filtered by pipeline stage',
      'Manager view: customers by rep and by region',
      '"Out of pipeline" base with 200,000+ schools for prospecting new leads',
      'Bitrix24 webhooks processed by a service on AWS EC2, writing only new data to PostgreSQL',
      'Loading by visible area (BBOX), caching and real-time updates via SSE',
      'Web and mobile app',
    ],
    result:
      'A route that took about 30 minutes is now built in 3 to 5 minutes by the rep, with no one needing to focus on it. The company gained a new source of leads from schools that had never been mapped, and managers can see the customer portfolio by rep and by region on a single map.',
  },

  3: {
    title: 'Quote Simulator and Document Automation',
    tags: ['React', 'Python', 'Automation', 'PDV'],
    description:
      'Point-of-sale and proposal simulation system. Used at trade shows, events and sales operations. Smart forms with automatic calculations and business rules. Automated generation and filling of contracts, proposals and corporate documents in Python. Fewer manual errors and repetitive tasks in the sales workflow.',
    badges: [PROFESSIONAL],
    images: [
      {
        caption: {
          title: 'Quote Simulator and Sales Sizing',
          paragraphs: [
            "A tool built to turn the customer's key information into a standardized sales simulation. The sales rep enters data such as number of teachers, machines, estimated consumption, credit table, payment method and other parameters used in the calculation.",
            'Value delivered: fewer manual calculations, more standardized proposals and faster simulations during sales meetings.',
          ],
        },
      },
      {
        caption: {
          title: 'Customer Database Search and Integration',
          paragraphs: [
            "The simulator lets the rep search for the customer directly in the integrated database. As the rep types the name, matching records are listed for selection. If the customer isn't registered yet, the system also offers an action to start the registration.",
            'Value delivered: no duplicate data entry, fewer registration errors and a faster start to each simulation using existing data.',
          ],
        },
      },
      {
        caption: {
          title: 'Auto-Fill and Smart Calculations',
          paragraphs: [
            'After the customer is selected, the simulator automatically fills in the available information, such as city, state, number of teachers and sales data. The tool combines this information with business rules to automatically calculate the number of machines and other items needed for the rollout. Auto-filled fields stay visible so the rep can review them.',
            "Value delivered: less operational work, lower risk of human error and proposals that are more consistent with the company's sales rules.",
          ],
        },
      },
      {
        caption: {
          title: 'Automatic Sales Quote Generation',
          paragraphs: [
            "After the simulation, the system generates a structured quote with the customer's data, solution sizing and the items needed for the rollout — machines, brushes, tips, inks, app access, customer sales data and sales rep information. The same screen offers actions to share, generate a document or continue the sales process.",
            'Value delivered: turns a simulation into a ready-to-send sales presentation in seconds, shortening the time between gathering information and sending the proposal to the customer.',
          ],
        },
      },
    ],
    problem:
      'Sales proposals were put together by hand at trade shows, events and sales operations, with risk of errors and rework when generating contracts and documents.',
    solution:
      'A point-of-sale system with smart forms, automatic calculations and business rules, plus Python automation to generate and fill contracts, proposals and corporate documents.',
    features: [
      'Smart forms with automatic calculations',
      'Business rules applied automatically',
      'Automated document generation in Python',
      'Used at trade shows, events and sales operations',
    ],
    result: 'Fewer manual errors and repetitive tasks in the sales workflow.',
  },

  1: {
    title: 'Allcanci — School Management',
    description:
      'App built to make school management easier, with real-time equipment monitoring, consumption and performance reports, and fast, secure access to key information for schools and authorized users. Officially published on the Google Play Store.',
    badges: [PROFESSIONAL, { icon: 'uil uil-android', text: 'Published on Google Play' }],
    problem:
      'Schools needed more visibility into the state of their equipment and consumption, with scattered information and insecure access to management data.',
    solution:
      'A mobile app with real-time equipment monitoring, consumption and performance reports, and secure, authenticated access for authorized users.',
    features: [
      'Real-time equipment monitoring',
      'Consumption and performance reports',
      'Secure, authenticated access',
      'Officially published on Google Play',
    ],
    result:
      'Officially published on the Google Play Store, available to authorized schools and managers.',
  },
};

// Junta o projeto em português com a tradução, mantendo links, imagens e tags.
export const localizeProject = (project, lang) => {
  const en = lang === 'en' && projectsEn[project.id];
  if (!en) return project;
  return {
    ...project,
    ...en,
    demoLogin: project.demoLogin && { ...project.demoLogin, ...en.demoLogin },
    images: project.images?.map((img, i) => ({
      ...img,
      ...en.images?.[i],
      caption: en.images?.[i]?.caption || img.caption,
    })),
  };
};
