// All site copy lives here. Facts come from the GitHub repos, the previous
// version of this site and the old profile README. Items marked TODO(tope) need
// information only Tope can supply.

export const stats = [
  { value: '1,000+', label: 'learners supported with code help and reviews at Microverse' },
  { value: '750', label: 'secondary school students taught to code with TQ STEM' },
  { value: '2', label: 'live PaySplit apps: a fintech API and a React web app' },
  { value: '2019', label: 'freelancing on Upwork since' },
];

export const about = [
  `Hi, I'm Tope. I'm a full-stack engineer in Lagos who likes the parts of software that must not break: ledgers, identity checks, payments and the audit trail behind them. I work mostly in TypeScript, React and PostgreSQL, and I started out in JavaScript and Ruby on Rails.`,
  `My latest work is PaySplit, a salary-splitting backend and web app. It has a double-entry ledger that stores money as integers, idempotent transfers, signed webhooks and KYC routing across providers. I wrote it the way I'd want to inherit it: documented, typed and tested.`,
  `I've also spent years helping other developers get unstuck. At Microverse I supported more than 1,000 students with coding errors and concepts over GitHub and Slack, and I've taught hundreds of school students through volunteer programmes. That is why I explain my decisions in plain language.`,
  `I'm open to full-stack and backend roles, especially in fintech.`,
];

export type Job = {
  title: string;
  company: string;
  url?: string;
  range: string;
  summary: string;
  tags: string[];
};

export const jobs: Job[] = [
  {
    title: 'Technical Support Engineer',
    company: 'SJA Pathway',
    range: 'Jun — Sep 2025',
    summary:
      'Built full-stack web apps in JavaScript, React, Redux, PostgreSQL and Ruby on Rails, authored technical guides on software engineering, DevOps and database management, and mentored junior developers through code reviews and workshops.',
    tags: ['JavaScript', 'React', 'PostgreSQL', 'Ruby on Rails', 'Documentation'],
  },
  {
    title: 'Technical Support Engineer',
    company: 'Microverse',
    url: 'https://github.com/microverseinc',
    range: 'Mar 2022 — May 2024',
    summary:
      'Conducted 50+ code reviews per week across React, Ruby on Rails and UI code, upholding source code quality standards and supporting more than 1,000 international developers in resolving errors via GitHub and Slack.',
    tags: ['JavaScript', 'React', 'Redux', 'Ruby on Rails', 'Code review'],
  },
  {
    title: 'Freelance Web Developer',
    company: 'Upwork',
    url: 'https://www.upwork.com/freelancers/~01e6d0c356a46fbae0',
    range: '2019 — Present',
    summary:
      'Turn designs into fast, pixel-accurate web apps while keeping the code well structured. Work with designers, producers and clients every day across JavaScript, React, Gatsby, Craft and Netlify.',
    tags: ['JavaScript', 'React', 'Gatsby', 'Craft CMS', 'Netlify'],
  },
  {
    title: 'Community Mentor',
    company: 'GADS · Andela Learning Community',
    url: 'https://community.andela.com',
    range: 'Jul 2021 — Jan 2022',
    summary:
      'Mentored learners through ALC programmes: led engineering teams to deliver projects, unblocked learners, gave timely and actionable feedback, and advised on coding standards, tools and workflows.',
    tags: ['Mentoring', 'Team leadership', 'Agile'],
  },
  {
    title: 'Software Engineer',
    company: 'IAL',
    range: 'Jul — Aug 2021',
    summary:
      'Built new websites and pages from designs using front-end technologies, and coordinated with the team on Slack.',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Volunteer Instructor',
    company: 'TQ STEM',
    url: 'https://tqstem.org/',
    range: 'Nov — Dec 2019',
    summary:
      'Led part of a team teaching 750 secondary school students to code and stay safe online with Google CS First. Every student completed their Scratch projects and the full curriculum.',
    tags: ['Teaching', 'Scratch', 'Online safety'],
  },
  {
    title: 'Community Volunteer',
    company: 'NYSC · SERVICOM',
    url: 'https://www.nysc.gov.ng/',
    range: 'Apr 2018 — Mar 2019',
    summary:
      'Served with SERVICOM, the programme that holds Nigerian government bodies accountable for delivering the services citizens are entitled to.',
    tags: ['Public service'],
  },
  {
    title: 'Volunteer Instructor',
    company: 'JAN',
    range: 'Jan — Apr 2018',
    summary:
      'Taught 95 secondary school students to code with Google CS First and Scratch. Participation reached 100%, with every student finishing the curriculum.',
    tags: ['Teaching', 'Scratch'],
  },
];

export type CaseStudy = {
  id: string;
  title: string;
  kicker: string;
  problem: string;
  did: string[];
  result: string;
  tags: string[];
  links: { label: string; url: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: 'paysplit',
    title: 'PaySplit: automatic salary splitting',
    kicker: 'Fintech · Nigeria · API + web app',
    problem:
      'When a salary lands, people move money by hand to savings, rent and the family they support. It is easy to forget, easy to get wrong, and a payments product has one chance to get money handling right.',
    did: [
      'Designed a double-entry ledger with integer-only money (BigInt kobo), row-level locking and trial-balance verification, so the books always add up.',
      'Built a deterministic allocation engine: priority-ordered percentage and fixed rules, with skipped rules explained when funds run short.',
      'Made transfers idempotent and reconciled signed webhooks (HMAC-SHA512) so a retry can never pay twice.',
      'Routed KYC by region: Dojah for Nigerian BVN/NIN and liveness, Didit and Stripe Identity for international users. Payments run on Paystack.',
      'Kept PII-scrubbed, immutable audit logs, plus rate limiting, session revocation and security headers.',
      'Built the React web app: KYC stepper, a rule builder with a live allocation preview, wallets, beneficiaries, CSV and PDF statements, and an admin console.',
    ],
    result:
      'Both apps are live. The API ships an OpenAPI 3.1 spec, Swagger UI and a Postman collection, and the web app has a captioned 3-minute demo walkthrough and a single check script that runs type-checking, linting and Vitest.',
    tags: ['TypeScript', 'Fastify', 'Prisma', 'PostgreSQL', 'Zod', 'React', 'Vite', 'Vitest', 'Paystack'],
    links: [
      { label: 'API docs (live)', url: 'https://paysplit-api-mocha.vercel.app/docs' },
      { label: 'Web app (live)', url: 'https://paysplit-web.vercel.app' },
      { label: 'API repo', url: 'https://github.com/topeogunleye/paysplit-api' },
      { label: 'Web repo', url: 'https://github.com/topeogunleye/paysplit-web-demo' },
    ],
  },
  {
    id: 'cci-discipleship-quiz',
    title: 'CCI Discipleship Quiz: offline-first study app',
    kicker: 'Education · PWA · iOS & Android',
    problem:
      'Learners studying discipleship curricula on mobile needed flashcards and quizzes that keep working without an internet connection or an account.',
    did: [
      'Built an offline-first web app with bundled lesson decks, a service worker, and local progress storage so core study works with zero connectivity.',
      'Structured multiple curricula (core curriculum, 12-episode Plug Podcast edition, and Discipleship Nationals) with timestamped YouTube links and ESV Scripture references.',
      'Packaged the same bundle for iPhone and Android using Capacitor with GitHub Actions CI building native artifacts.',
      'Deployed on Cloudflare Pages + Functions with Supabase, strict CSP and Permissions-Policy headers, and clean search-indexing controls.',
    ],
    result:
      'Live on Cloudflare Pages with offline guest study out of the box and native iOS/Android shells synced from the same codebase.',
    tags: ['JavaScript', 'PWA', 'Capacitor', 'Cloudflare Pages', 'Supabase'],
    links: [
      { label: 'Live app', url: 'https://cci-discipleship-quiz.pages.dev/' },
      { label: 'Repo', url: 'https://github.com/topeogunleye/cci-discipleship-quiz-1' },
    ],
  },
  {
    id: 'animated',
    title: 'Animated: algorithms you can watch',
    kicker: 'Education · Browser',
    problem:
      'Algorithms are hard to learn from text alone. Seeing every comparison and pointer move makes the idea stick.',
    did: [
      'Built standalone, step-by-step visualizations such as iterative and recursive leftmost binary search, with Three.js scenes for some of them.',
      'Kept it dependency-free: open index.html or deploy as static files, with ready-made Vercel and GitHub Pages workflows.',
    ],
    result:
      'A growing collection of interactive lessons I use to learn data structures and algorithms by teaching them.',
    tags: ['JavaScript', 'HTML', 'Three.js', 'Python'],
    links: [{ label: 'Repo', url: 'https://github.com/topeogunleye/animated' }],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  image?: string;
  github?: string;
  live?: string;
};

export const featuredProjects: Project[] = [
  {
    title: 'Recipa: meal recipes',
    description:
      'Search for recipes, bookmark favourites and add your own. Detailed pages show ingredients, cooking steps and images.',
    image: '/images/projects/recipa.jpg',
    tags: ['React', 'Hooks', 'Tailwind CSS', 'MealDB API'],
    github: 'https://github.com/topeogunleye/Recipe-App-V2',
    live: 'https://recipa.netlify.app/',
  },
  {
    title: 'Recipe Rails',
    description:
      'Tracks recipes, ingredients and inventory, then generates a shopping list from what you have and what a recipe is missing.',
    image: '/images/projects/recipe-rails.jpg',
    tags: ['Ruby on Rails', 'Tailwind CSS'],
    github: 'https://github.com/topeogunleye/recipe-app-rails',
  },
  {
    title: 'Space Travelers',
    description:
      'Book rockets and join missions with data from the SpaceX API. Built with React and Redux.',
    image: '/images/projects/space-travelers.jpg',
    tags: ['React', 'Redux', 'Tailwind CSS', 'SpaceX API'],
    github: 'https://github.com/topeogunleye/Space-Travellers-Temi-Affax/',
    live: 'https://spacetravellershub.netlify.app/',
  },
];

export const archive: Project[] = [
  {
    title: 'PaySplit API',
    description: 'Salary-splitting backend with a double-entry ledger and KYC/payments orchestration.',
    tags: ['TypeScript', 'Fastify', 'Prisma', 'PostgreSQL'],
    github: 'https://github.com/topeogunleye/paysplit-api',
    live: 'https://paysplit-api-mocha.vercel.app/docs',
  },
  {
    title: 'PaySplit Web',
    description: 'React app for onboarding, split rules, wallets, beneficiaries and an admin console.',
    tags: ['TypeScript', 'React', 'Vite', 'Vitest'],
    github: 'https://github.com/topeogunleye/paysplit-web-demo',
    live: 'https://paysplit-web.vercel.app',
  },
  {
    title: 'CCI Discipleship Quiz',
    description: 'Offline-first flashcards and quiz PWA packaged for iOS and Android with Capacitor on Cloudflare Pages.',
    tags: ['JavaScript', 'PWA', 'Capacitor', 'Cloudflare Pages', 'Supabase'],
    github: 'https://github.com/topeogunleye/cci-discipleship-quiz-1',
    live: 'https://cci-discipleship-quiz.pages.dev/',
  },
  {
    title: 'Animated',
    description: 'Interactive, step-by-step algorithm visualizations.',
    tags: ['JavaScript', 'HTML', 'Three.js'],
    github: 'https://github.com/topeogunleye/animated',
  },
  {
    title: 'Recipa',
    description: 'Recipe search, bookmarks and your own recipes.',
    tags: ['React', 'Tailwind CSS'],
    github: 'https://github.com/topeogunleye/Recipe-App-V2',
    live: 'https://recipa.netlify.app/',
  },
  {
    title: 'Recipe Rails',
    description: 'Recipes, inventory and shopping lists.',
    tags: ['Ruby on Rails', 'Tailwind CSS'],
    github: 'https://github.com/topeogunleye/recipe-app-rails',
  },
  {
    title: 'Space Travelers',
    description: 'Rocket and mission booking on the SpaceX API.',
    tags: ['React', 'Redux'],
    github: 'https://github.com/topeogunleye/Space-Travellers-Temi-Affax/',
    live: 'https://spacetravellershub.netlify.app/',
  },
  {
    title: 'Meal DB (React)',
    description: 'Search for meal recipes or get random ones.',
    tags: ['React', 'Tailwind CSS'],
    github: 'https://github.com/topeogunleye/Recipe-App-V1',
    live: 'https://mealdbrecipes.netlify.app/',
  },
  {
    title: 'Meal DB (Vanilla JS)',
    description: 'The same recipe finder in plain HTML, CSS and JavaScript.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/topeogunleye/MealDB-VanillaJS',
    live: 'https://mealdbrecipe.netlify.app/',
  },
  {
    title: 'CcHUB Calculator Challenge',
    description: 'A calculator built for a coding challenge.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/topeogunleye/calculatorCcHUb',
    live: 'https://calculatorchallenge.netlify.app/',
  },
  {
    title: 'Intellectual App Challenge',
    description: 'A web page built from a design in a code challenge.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/topeogunleye/intellectual-app-challenge',
    live: 'https://intellectualapp.netlify.app/',
  },
  {
    title: 'Portfolio V3',
    description: 'Third portfolio, in plain JavaScript with client-side page routing.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/topeogunleye/portfolio-v3',
    live: 'https://topev3.netlify.app/',
  },
  {
    title: 'Portfolio V2',
    description: 'Second portfolio, inspired by a Wix template.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/topeogunleye/portfolio-v2',
    live: 'https://topev2.netlify.app/',
  },
  {
    title: 'Portfolio V1',
    description: 'My first portfolio, where I learned HTML and CSS.',
    tags: ['HTML', 'CSS'],
    github: 'https://github.com/topeogunleye/portfolio-v1',
    live: 'https://topev1.netlify.app/',
  },
];

export const process = [
  {
    step: '01',
    title: 'Understand',
    text: 'I ask what the feature protects or earns before I write any code, then write back what I heard so we agree on it.',
  },
  {
    step: '02',
    title: 'Model',
    text: 'Data and money flows come first: schemas, invariants and failure cases. Most production bugs are decided here.',
  },
  {
    step: '03',
    title: 'Build',
    text: 'Small typed slices, with tests around the rules that matter and validation at every boundary.',
  },
  {
    step: '04',
    title: 'Ship',
    text: 'Documented, deployed and observable. An OpenAPI spec, a runnable demo and a README that lets the next engineer start fast.',
  },
];

export type Post = { title: string; url: string; date: string };
// TODO(tope): add your articles here. The Writing section lists them automatically.
export const posts: Post[] = [];

export type Testimonial = { quote: string; name: string; role: string };
// TODO(tope): add real testimonials (with permission). The section stays hidden while this is empty.
export const testimonials: Testimonial[] = [];

export const faq = [
  {
    q: 'What roles are you looking for?',
    a: 'Full-stack or backend engineering roles, preferably in fintech or other products where correctness matters. I am based in Lagos and happy to work remotely with teams in other time zones.',
  },
  {
    q: 'What is your main stack?',
    a: 'TypeScript across the stack: Node.js with Fastify and Prisma on PostgreSQL, and React with Tailwind on the front end. I am also comfortable in Ruby on Rails and am deepening my Python.',
  },
  {
    q: 'How do you handle money in code?',
    a: 'Amounts are integers in minor units (never floats), every movement is a balanced double-entry record, external calls are idempotent, and webhooks are verified and reconciled. PaySplit shows all of this in the open.',
  },
  {
    q: 'Can you work inside an existing team?',
    a: 'Yes. I have collaborated remotely with developers around the world, reviewed code for more than 1,000 learners, and led learner engineering teams as a community mentor in the Andela learning community.',
  },
  {
    q: 'Do you take freelance work?',
    a: 'Yes, selectively. I have freelanced on Upwork since 2019. The quickest way to reach me is by email.',
  },
];
