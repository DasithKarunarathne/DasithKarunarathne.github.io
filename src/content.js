// All text lives here so it is easy to edit. Items marked TODO are placeholders.
export const profile = {
  name: 'Dasith Karunarathne',
  title: 'Full-Stack Developer (Angular, NestJS, .NET)',
  intro:
    'I build reliable business web applications, from database to user interface. I like clear code, careful security, and software that people can use without training.',
  location: 'Sri Lanka (UTC+5:30)',
  email: 'dasithkarunarathne18@gmail.com',
  linkedin: 'https://www.linkedin.com/in/dasith-karunarathne-115245208/',
  github: 'https://github.com/DasithKarunarathne',
  cv: 'cv/Dasith-Karunarathne-CV.pdf',
}

export const projects = [
  {
    title: 'Business App Suite',
    summary:
      'A secure web app for small businesses: quotes, orders, invoices, stock, bookings and print costing, with each company\'s data kept apart.',
    problem:
      'Small businesses such as print shops, garages, salons and tuition classes often run on spreadsheets and disconnected tools for quotes, bookings and invoices.',
    result:
      'A modular monolith where many companies share one system and each company\'s data is kept apart, in the application and by PostgreSQL row-level security. It has two-factor sign-in, role permissions, an audit log and encrypted backups. Companies switch on only the modules they need: print estimating (sheet layout and cost breakdown), garage inspections with customer approval, salon bookings, classes and fees, staff commission, a money overview, a till for quick sales, and a Sri Lankan tax-invoice format. Customer pages work in English, Sinhala and Tamil (translations still being reviewed by native speakers). Automated tests run against a real PostgreSQL database, and GitHub Actions runs the build, tests and security scans. All screenshots use made-up demo data. Built with AI coding agents: I decide what to build, then run and test what they write.',
    hard:
      'Keeping every company\'s data separate even if the application code has a bug, and building modules that a company can switch on and off without losing data.',
    tags: ['ASP.NET Core', 'EF Core', 'PostgreSQL', 'Angular', 'Docker', 'GitHub Actions'],
    shots: [
      { src: 'screenshots/web/suite-garage.webp', alt: 'Garage booking and inspection pages: the customer sees what was found and taps Yes or Not now', label: 'Garage', thumb: true },
      { src: 'screenshots/web/suite-estimate.webp', alt: 'Print estimate with cost breakdown and a diagram of pieces on the press sheet', label: 'Print estimating' },
      { src: 'screenshots/web/suite-salon.webp', alt: 'Salon online booking, booking confirmation and the staff bill page', label: 'Salon' },
      { src: 'screenshots/web/suite-classes.webp', alt: 'Tuition classes: attendance check-in and monthly fees overview', label: 'Classes' },
      { src: 'screenshots/web/suite-languages.webp', alt: 'Customer pages shown in English, Sinhala and Tamil', label: 'Three languages' },
      { src: 'screenshots/web/suite-money.webp', alt: 'Money overview showing what came in, what went out and what is left', label: 'Money' },
      { src: 'screenshots/web/suite-counter.webp', alt: 'Quick-sale counter with items, total and change', label: 'Counter' },
      { src: 'screenshots/web/suite-tax-invoice.webp', alt: 'Sample Sri Lankan tax invoice with demo company details', label: 'Tax invoice' },
    ],
    demo: '', // TODO: demo URL (code is private, demo on request)
    repo: '',
    status: 'In progress',
    theme: 'teal',
  },
  {
    title: 'AI Receptionist',
    summary:
      'A chat assistant for salons and garages that books, moves or cancels visits in English, Sinhala or Tamil, and hands hard cases to a person.',
    problem:
      'Small shops miss bookings because nobody can answer messages all day, and they cannot trust an AI to change the diary on its own.',
    result:
      'The assistant tells customers it is an AI, finds a free time and shows a booking card. The booking is only made when the customer presses Confirm, and the code (not the model) does the confirming, so it cannot double-book. Complaints go to an owner page as "needs a person". On my 60-case test it passed 56 (one run, small local model; I fixed the 4 failures but have not re-run all 60). Demo data only.',
    hard:
      'Letting a language model help without letting it change anything by itself: it can only propose a time, and checked code makes the booking.',
    tags: ['Python', 'FastAPI', 'LangGraph', 'PostgreSQL', 'MCP', 'Ollama', 'React'],
    shots: [
      { src: 'screenshots/web/receptionist-chat.webp', alt: 'Chat where the assistant shows a booking card with a Confirm button', label: 'Customer chat', thumb: true },
      { src: 'screenshots/web/receptionist-owner.webp', alt: 'Owner page with the diary and a chat handed over to a person', label: 'Owner page' },
    ],
    demo: '',
    repo: 'https://github.com/DasithKarunarathne/reception-agent',
    theme: 'blue',
  },
  {
    title: 'Accounts Agent Team',
    summary:
      'Four small AI agents that check a company\'s month-end bills and payments and flag what looks wrong. They never pay or send anything.',
    problem:
      'Month-end checking is slow: bills that do not match the order, possible duplicates and late customers.',
    result:
      'Separate agents handle payments, bills, reminders and the report. A person approves at two points, and the system sends, pays and changes nothing. I compared it with one agent: on a 19-point October check, the team scored 19 of 19 using about 49k tokens, one agent with fresh conversations also scored 19 of 19 using about 110k, and one agent in a single long conversation scored 16 of 19 using about 229k. So the team is cheaper, not more accurate. One run each on an invented company, a small local model, small test.',
    hard:
      'Stopping the report agent from doing its own sums: a check rejects any number it did not get from the books.',
    tags: ['Python', 'FastAPI', 'LangGraph', 'A2A', 'MCP', 'SQLite', 'Ollama'],
    shots: [
      { src: 'screenshots/web/accounts-team-bills.webp', alt: 'Bills from suppliers page flagging price mismatches, a short delivery and a possible duplicate', label: 'Bill checks', thumb: true },
    ],
    demo: '',
    repo: 'https://github.com/DasithKarunarathne/accounts-team',
    theme: 'green',
  },
  {
    title: 'Quote Desk',
    summary:
      'Reads a customer\'s request email, works out the price with ordinary code, and drafts the quote for a person to approve.',
    problem:
      'Turning a messy customer email into a correct quote by hand is slow and easy to get wrong.',
    result:
      'The page highlights where each item came from in the email. A model only reads the text into items; the prices come from rules in code. The owner can fix any item before approving, and nothing is sent automatically. It is a workflow with one model step, not a free-running agent. First run: 13 of 16 test requests read fully right; I fixed 2 of the 3 failures and have not fully re-run. Invented workshop and data.',
    tags: ['Python', 'FastAPI', 'LangGraph', 'SQLite', 'Ollama'],
    shots: [
      { src: 'screenshots/web/quote-desk.webp', alt: 'Quote Desk showing the customer email with highlighted items, the understood items and the calculated quote', label: 'Quote review', thumb: true },
    ],
    demo: '',
    repo: 'https://github.com/DasithKarunarathne/quote-desk',
    theme: 'teal',
  },
  {
    title: 'Bug Detective',
    summary:
      'A team of AI agents that reads logs and code changes to find a bug and writes a fix that a test proves. I built it to measure whether a team beats one agent.',
    problem:
      'Is a team of specialised agents really better than one agent at fixing bugs, or is it just more complicated?',
    result:
      'Log reader, change reader, lead, fixer and reviewer agents investigate a bug in an invented shop. A fix only counts if a new test fails before it and passes after. I scored 12 planted bugs with hidden tests: the team fixed 5 and named the cause of 11, while a single agent fixed 11. In my test the single agent won, which is the useful finding. One run each, small local model.',
    hard:
      'Making "fixed" mean something: the reviewer agent can reject a fix, and hidden tests the agents never see decide the score.',
    tags: ['Python', 'LangGraph', 'MCP', 'A2A', 'Docker', 'Ollama'],
    shots: [
      { src: 'screenshots/web/bug-detective.webp', alt: 'Bug Detective showing the investigation steps, the proposed code fix and a reviewer doubt', label: 'Investigation', thumb: true },
    ],
    demo: '',
    repo: 'https://github.com/DasithKarunarathne/bug-detective',
    theme: 'blue',
  },
  {
    title: 'Flight Booking AI Agent',
    summary:
      'A NestJS backend for flights, bookings, payments, tickets and refunds, with an AI agent that can use 42 tools.',
    problem:
      'Built for my final-year research: the testing framework needs a realistic, messy system with an AI agent to test.',
    result:
      'Flights, bookings, payments, tickets, check-in and refunds. Seats are held for 15 minutes, tickets can be partly issued, and a manager must approve large refunds. A hand-written agent loop calls 42 tools through a local Ollama model. It also offers the testing framework its own API to create isolated test data, inject faults and read the database state.',
    tags: ['TypeScript', 'NestJS 11', 'Prisma 7', 'PostgreSQL', 'Ollama'],
    note: 'Code on GitHub',
    demo: '',
    repo: 'https://github.com/DasithKarunarathne/flight-t-app',
    theme: 'teal',
  },
  {
    title: 'SkillLink',
    summary:
      'A job platform with a React 19 front end and an ASP.NET Core 9 API on PostgreSQL, with separate job seeker, employer and admin roles.',
    problem:
      'Job seekers and employers lacked one simple place to find each other: listing roles, applying, and keeping profiles in the same system.',
    result:
      'A university group project: a full-stack job platform. A React 19 single-page app (Vite, Tailwind, React Router) talks to an ASP.NET Core 9 REST API using EF Core and PostgreSQL. Job seekers search and filter listings, apply with a cover letter, and keep a profile with experience and education. Employers post, edit and delete jobs, review applications and maintain a company profile. Sign-in uses BCrypt-hashed passwords and JWT bearer tokens, with Swagger for the API. My part: the job seeker profile module, including the user-linked profile model, EF Core migrations, the Profiles API and data seeding.',
    hard:
      'Working across three user roles end to end: JWT issuing and validation in the API, role-guarded routes in the React app, and EF Core migrations that keep the PostgreSQL schema in step with the models.',
    tags: ['React 19', 'ASP.NET Core 9', 'EF Core', 'PostgreSQL'],
    shots: [
      { src: 'screenshots/web/skilllink-architecture.webp', alt: 'SkillLink architecture: React SPA, ASP.NET Core API controllers, EF Core and PostgreSQL', label: 'Architecture' },
      { src: 'screenshots/web/skilllink-ui-job-listings.webp', alt: 'SkillLink job listings page with search and job type filters', label: 'Job listings', thumb: true },
      { src: 'screenshots/web/skilllink-ui-apply-modal.webp', alt: 'SkillLink apply for this job form with demo details filled in', label: 'Apply' },
      { src: 'screenshots/web/skilllink-ui-seeker-applications.webp', alt: 'SkillLink job seeker My Applications page', label: 'My applications' },
      { src: 'screenshots/web/skilllink-ui-employer-my-jobs.webp', alt: 'SkillLink employer My Jobs page with edit and delete actions', label: 'Employer jobs' },
      { src: 'screenshots/web/skilllink-ui-employer-applications.webp', alt: 'SkillLink employer view of received applications', label: 'Applications' },
    ],
    demo: '', // TODO: demo URL
    repo: 'https://github.com/DasithKarunarathne/SkillLink',
    theme: 'blue',
  },
  {
    title: 'HealthLink',
    summary:
      'Eight Node.js and Express services, each with its own MongoDB database, behind a React app for patients, doctors and admins.',
    problem:
      'Patients and doctors lacked one connected system for booking, video consultations, reports, payments and symptom support.',
    result:
      'Eight Node.js and Express services, each with its own MongoDB database, behind a React app: JWT roles, appointments with realtime updates, doctor and patient records, Stripe payments, Jitsi video, an AI symptom checker, and email and SMS notifications. University group project. My part: React front-end features and the Appointment and Payment services, including conflict-free appointment scheduling, Stripe (sandbox) payments and webhooks, OTP verification and bank-transfer approval.',
    hard:
      'Keeping eight separately deployed services consistent: shared JWT verification, an internal API key for service-to-service calls, and one nginx gateway as the single public entry point.',
    tags: ['Node.js', 'Express', 'MongoDB Atlas', 'React', 'Docker', 'Kubernetes', 'Socket.IO', 'Stripe'],
    shots: [
      { src: 'screenshots/web/healthlink-architecture.webp', alt: 'HealthLink architecture: nginx gateway, eight Express services, one MongoDB database each, and third-party APIs', label: 'Architecture' },
      { src: 'screenshots/web/healthlink-ui-admin-dashboard.webp', alt: 'HealthLink admin dashboard with doctor moderation and payment overview', label: 'Admin dashboard', thumb: true },
      { src: 'screenshots/web/healthlink-ui-patient-booking.webp', alt: 'HealthLink patient booking form listing available doctors', label: 'Booking' },
      { src: 'screenshots/web/healthlink-ui-home.webp', alt: 'HealthLink home page showing all 8 services online', label: 'Home' },
      { src: 'screenshots/web/healthlink-docker-compose-running.webp', alt: 'docker ps output showing all HealthLink containers running', label: 'Docker' },
      { src: 'screenshots/web/healthlink-api-auth-login.webp', alt: 'Auth service login request and response contract', label: 'API' },
    ],
    demo: '', // TODO: demo URL
    repo: 'https://github.com/DasithKarunarathne/HealthLink',
    theme: 'green',
  },
  {
    title: 'AI Agent Testing Framework',
    summary:
      'Final-year group research on testing AI agents that call tools. I own the component for multi-step workflows.',
    problem:
      'AI agents that call tools can get one step of a longer task wrong and still sound right at the end.',
    result:
      'A four-person university project. My component generates tests for a workflow and reports the first step where the agent went wrong. It is ongoing and not yet published, so I describe what it does, not how.',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'pytest', 'React 19', 'Ollama'],
    note: 'Research, not yet published',
    status: 'Ongoing',
    demo: '',
    repo: '',
    theme: 'green',
  },
]

export const experience = [
  {
    role: 'Associate Software Engineer (Full Stack)',
    company: 'Codesys (Pvt) Ltd',
    period: 'Apr 2026 to Sep 2026',
    points: [
      'Promoted from intern. Developed and maintained full-stack ERP and print-management modules with Angular, TypeScript, NestJS, Prisma and REST APIs.',
      'Built a sheet-layout optimiser that maximises products per print sheet (rotation, grain direction, bleed, gripper margins, cutting gaps) with a visual preview and wastage calculation, plus offcut reuse to cut paper waste.',
      'Built die-cutting and finishing costing for quotations: creasing, lamination, varnish, embossing, impressions, machine run time and hourly rates.',
      'Delivered invoicing, pending invoices, delivery notes, returns, repairs, equipment replacement and sales reports end to end, including Excel imports.',
      'Gathered requirements in client meetings, turned print-production workflows into features, and found and fixed defects.',
    ],
  },
  {
    role: 'Software Engineer Intern (Full Stack)',
    company: 'Codesys (Pvt) Ltd',
    period: 'Oct 2025 to Mar 2026',
    points: [
      'Developed Angular and NestJS modules for ERP, CRM and warehouse applications: REST APIs, Prisma models, validation, migrations and Postman testing.',
      'Integrated WhatsApp messaging into the CRM through the Chatwoot and Cybergate APIs.',
      'Built customer, location, job, dashboard and login features for a client system in Angular, deployed on Firebase.',
    ],
  },
]

export const skills = [
  { group: 'Front end', items: ['Angular', 'React', 'TypeScript', 'RxJS', 'Tailwind CSS'] },
  { group: 'Back end', items: ['NestJS', 'ASP.NET Core', 'Node.js', 'Express', 'FastAPI', 'REST APIs', 'JWT'] },
  { group: 'Data', items: ['PostgreSQL', 'MongoDB', 'Prisma', 'EF Core', 'SQLAlchemy'] },
  { group: 'AI and testing', items: ['LLM agents and tool calling', 'LangGraph', 'MCP', 'Ollama', 'pytest'] },
  { group: 'Tools', items: ['Git and GitHub', 'Docker', 'Kubernetes', 'GitHub Actions', 'Firebase'] },
]
