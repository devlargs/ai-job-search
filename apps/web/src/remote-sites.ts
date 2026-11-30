/** Where a site sits for a Philippines-based applicant. */
export type PhAccess =
  /** Built for, or actively hiring, people in the Philippines. */
  | 'ph'
  /** Open to sign-ups worldwide (marketplaces, task platforms, tutoring). */
  | 'global'
  /** A board: some listings are worldwide, many are country-locked. Check each one. */
  | 'varies';

export type SiteCategory =
  | 'remote-board'
  | 'general'
  | 'tech'
  | 'creative'
  | 'freelance'
  | 'philippines'
  | 'va-bpo'
  | 'tasks'
  | 'teaching';

export interface RemoteSite {
  name: string;
  url: string;
  category: SiteCategory;
  ph: PhAccess;
  note: string;
}

export const CATEGORY_LABEL: Record<SiteCategory, string> = {
  'remote-board': 'Remote job boards',
  general: 'General & startup boards',
  tech: 'Tech & developer',
  creative: 'Design, writing & content',
  freelance: 'Freelance marketplaces',
  philippines: 'Philippines job sites',
  'va-bpo': 'VA & remote staffing',
  tasks: 'AI training, testing & transcription',
  teaching: 'Online teaching',
};

export const PH_ACCESS_LABEL: Record<PhAccess, string> = {
  ph: 'Hires in PH',
  global: 'Open worldwide',
  varies: 'Check each listing',
};

/** The top 100 work-from-home job sites, curated for a Philippines-based applicant. */
export const REMOTE_SITES: readonly RemoteSite[] = [
  // Remote job boards
  { name: 'Remotive', url: 'https://remotive.com', category: 'remote-board', ph: 'varies', note: 'Curated remote tech and non-tech roles; filter by "Worldwide".' },
  { name: 'Remote OK', url: 'https://remoteok.com', category: 'remote-board', ph: 'varies', note: 'Huge remote board; the "Worldwide" filter hides country-locked jobs.' },
  { name: 'We Work Remotely', url: 'https://weworkremotely.com', category: 'remote-board', ph: 'varies', note: 'One of the largest remote boards; look for "Anywhere in the World".' },
  { name: 'Himalayas', url: 'https://himalayas.app', category: 'remote-board', ph: 'varies', note: 'Lists country restrictions per job; filter by Philippines.' },
  { name: 'Jobicy', url: 'https://jobicy.com', category: 'remote-board', ph: 'varies', note: 'Remote jobs with a region filter that includes APAC.' },
  { name: 'FlexJobs', url: 'https://www.flexjobs.com', category: 'remote-board', ph: 'varies', note: 'Hand-screened listings; paid subscription.' },
  { name: 'Working Nomads', url: 'https://www.workingnomads.com', category: 'remote-board', ph: 'varies', note: 'Curated remote jobs with an "Anywhere" location filter.' },
  { name: 'JustRemote', url: 'https://justremote.co', category: 'remote-board', ph: 'varies', note: 'Remote roles with a "work from anywhere" filter.' },
  { name: 'Remote.co', url: 'https://remote.co/remote-jobs', category: 'remote-board', ph: 'varies', note: 'Remote jobs by category, including customer service.' },
  { name: 'Jobspresso', url: 'https://jobspresso.co', category: 'remote-board', ph: 'varies', note: 'Hand-picked remote jobs in tech, marketing and support.' },
  { name: 'NoDesk', url: 'https://nodesk.co/remote-jobs', category: 'remote-board', ph: 'varies', note: 'Remote jobs and resources for digital nomads.' },
  { name: 'Dynamite Jobs', url: 'https://dynamitejobs.com', category: 'remote-board', ph: 'varies', note: 'Remote jobs at small online businesses; many open internationally.' },
  { name: 'Pangian', url: 'https://pangian.com', category: 'remote-board', ph: 'varies', note: 'Global remote job community.' },
  { name: 'Remote Rocketship', url: 'https://www.remoterocketship.com', category: 'remote-board', ph: 'varies', note: 'Scrapes company career pages; filter by country.' },
  { name: 'Remote Leaf', url: 'https://remoteleaf.com', category: 'remote-board', ph: 'varies', note: 'Hand-picked remote tech jobs.' },
  { name: 'Real Work From Anywhere', url: 'https://www.realworkfromanywhere.com', category: 'remote-board', ph: 'global', note: 'Only lists jobs that are truly location-independent.' },
  { name: 'DailyRemote', url: 'https://dailyremote.com', category: 'remote-board', ph: 'varies', note: 'Large remote board with a "Worldwide" filter.' },
  { name: 'Remote First Jobs', url: 'https://remotefirstjobs.com', category: 'remote-board', ph: 'varies', note: 'Jobs from remote-first companies.' },
  { name: 'Jobgether', url: 'https://jobgether.com', category: 'remote-board', ph: 'varies', note: 'Remote jobs searchable by the country you live in.' },
  { name: 'Virtual Vocations', url: 'https://www.virtualvocations.com', category: 'remote-board', ph: 'varies', note: 'Telecommute jobs; mostly US-based.' },
  { name: 'SkipTheDrive', url: 'https://www.skipthedrive.com', category: 'remote-board', ph: 'varies', note: 'Free remote job search; mostly US-based.' },
  { name: '4 Day Week', url: 'https://4dayweek.io', category: 'remote-board', ph: 'varies', note: 'Remote jobs with a four-day work week.' },
  { name: 'PowerToFly', url: 'https://powertofly.com', category: 'remote-board', ph: 'varies', note: 'Remote jobs at diversity-focused companies.' },
  { name: 'Torre', url: 'https://torre.ai', category: 'remote-board', ph: 'global', note: 'AI-matched remote jobs; strong for candidates outside the US.' },
  { name: 'Hubstaff Talent', url: 'https://talent.hubstaff.com', category: 'remote-board', ph: 'global', note: 'Free remote job board with no fees for either side.' },

  // General & startup boards
  { name: 'LinkedIn Jobs', url: 'https://www.linkedin.com/jobs', category: 'general', ph: 'varies', note: 'Set location to "Philippines" and filter "Remote".' },
  { name: 'Indeed', url: 'https://www.indeed.com', category: 'general', ph: 'varies', note: 'Global job search engine; mostly US listings.' },
  { name: 'Glassdoor', url: 'https://www.glassdoor.com/Job', category: 'general', ph: 'varies', note: 'Jobs alongside company reviews and salaries.' },
  { name: 'Wellfound', url: 'https://wellfound.com', category: 'general', ph: 'varies', note: 'Startup jobs (formerly AngelList Talent); filter remote by region.' },
  { name: 'Built In', url: 'https://builtin.com/jobs/remote', category: 'general', ph: 'varies', note: 'Tech company jobs with a remote section.' },
  { name: 'Welcome to the Jungle', url: 'https://www.welcometothejungle.com', category: 'general', ph: 'varies', note: 'Startup and tech jobs (formerly Otta).' },
  { name: 'Work at a Startup', url: 'https://www.workatastartup.com', category: 'general', ph: 'varies', note: 'Y Combinator startups; filter by remote.' },
  { name: 'Startup.jobs', url: 'https://startup.jobs', category: 'general', ph: 'varies', note: 'Startup jobs with a remote filter.' },
  { name: 'Idealist', url: 'https://www.idealist.org', category: 'general', ph: 'varies', note: 'Nonprofit and social-impact jobs, many remote.' },

  // Tech & developer
  { name: 'Arc.dev', url: 'https://arc.dev', category: 'tech', ph: 'global', note: 'Vetted remote developer jobs; welcomes Asia-based devs.' },
  { name: 'Turing', url: 'https://www.turing.com/jobs', category: 'tech', ph: 'global', note: 'Long-term remote US jobs for vetted developers worldwide.' },
  { name: 'Toptal', url: 'https://www.toptal.com', category: 'tech', ph: 'global', note: 'Top-tier freelance devs, designers and finance experts; tough screening.' },
  { name: 'Crossover', url: 'https://www.crossover.com', category: 'tech', ph: 'global', note: 'Full-time remote roles at fixed global pay rates.' },
  { name: 'Andela', url: 'https://andela.com', category: 'tech', ph: 'global', note: 'Global talent marketplace for engineers.' },
  { name: 'Gun.io', url: 'https://gun.io', category: 'tech', ph: 'varies', note: 'Freelance developer network.' },
  { name: 'X-Team', url: 'https://x-team.com', category: 'tech', ph: 'global', note: 'Remote developers for long-term client teams.' },
  { name: 'Codeable', url: 'https://www.codeable.io', category: 'tech', ph: 'global', note: 'Freelance WordPress experts.' },
  { name: "Hacker News: Who's Hiring", url: 'https://news.ycombinator.com/submitted?id=whoishiring', category: 'tech', ph: 'varies', note: 'Monthly thread; search for "REMOTE" and "worldwide".' },
  { name: 'Dice', url: 'https://www.dice.com', category: 'tech', ph: 'varies', note: 'Tech job board; mostly US.' },
  { name: 'EchoJobs', url: 'https://echojobs.io', category: 'tech', ph: 'varies', note: 'Software engineering jobs with a remote filter.' },
  { name: 'LaraJobs', url: 'https://larajobs.com', category: 'tech', ph: 'varies', note: 'Laravel and PHP jobs.' },
  { name: 'Vue Jobs', url: 'https://vuejobs.com', category: 'tech', ph: 'varies', note: 'Vue.js developer jobs.' },
  { name: 'Python.org Jobs', url: 'https://www.python.org/jobs', category: 'tech', ph: 'varies', note: 'The official Python job board.' },
  { name: 'WordPress Jobs', url: 'https://jobs.wordpress.net', category: 'tech', ph: 'varies', note: 'Official WordPress job board.' },
  { name: 'Crypto Jobs List', url: 'https://cryptojobslist.com', category: 'tech', ph: 'varies', note: 'Web3 and crypto jobs, many remote worldwide.' },
  { name: 'Web3.career', url: 'https://web3.career', category: 'tech', ph: 'varies', note: 'Web3 jobs with a remote filter.' },
  { name: 'Remote Game Jobs', url: 'https://remotegamejobs.com', category: 'tech', ph: 'varies', note: 'Remote jobs in game development.' },

  // Design, writing & content
  { name: 'Dribbble Jobs', url: 'https://dribbble.com/jobs', category: 'creative', ph: 'varies', note: 'Design jobs with a remote filter.' },
  { name: 'Behance Jobs', url: 'https://www.behance.net/joblist', category: 'creative', ph: 'varies', note: 'Creative jobs and freelance projects.' },
  { name: 'Coroflot', url: 'https://www.coroflot.com/design-jobs', category: 'creative', ph: 'varies', note: 'Design jobs.' },
  { name: 'ProBlogger Jobs', url: 'https://problogger.com/jobs', category: 'creative', ph: 'varies', note: 'Freelance and remote writing jobs.' },
  { name: 'Mediabistro', url: 'https://www.mediabistro.com/jobs', category: 'creative', ph: 'varies', note: 'Media and publishing jobs.' },
  { name: 'Superpath Jobs', url: 'https://www.superpath.co/jobs', category: 'creative', ph: 'varies', note: 'Content marketing jobs.' },
  { name: 'Working in Content', url: 'https://www.workingincontent.com', category: 'creative', ph: 'varies', note: 'Content writing and marketing jobs.' },
  { name: '99designs', url: 'https://99designs.com', category: 'creative', ph: 'global', note: 'Design contests and 1-to-1 projects; open to designers worldwide.' },

  // Freelance marketplaces
  { name: 'Upwork', url: 'https://www.upwork.com', category: 'freelance', ph: 'global', note: 'The largest freelance marketplace; very popular with Filipino freelancers.' },
  { name: 'Fiverr', url: 'https://www.fiverr.com', category: 'freelance', ph: 'global', note: 'Sell fixed-price services ("gigs").' },
  { name: 'Freelancer.com', url: 'https://www.freelancer.com', category: 'freelance', ph: 'global', note: 'Bid on projects and contests.' },
  { name: 'PeoplePerHour', url: 'https://www.peopleperhour.com', category: 'freelance', ph: 'global', note: 'Freelance projects, popular with UK clients.' },
  { name: 'Guru', url: 'https://www.guru.com', category: 'freelance', ph: 'global', note: 'Freelance marketplace with low fees.' },
  { name: 'Contra', url: 'https://contra.com', category: 'freelance', ph: 'global', note: 'Commission-free freelance platform.' },
  { name: 'Braintrust', url: 'https://www.usebraintrust.com', category: 'freelance', ph: 'global', note: 'Talent network for tech and design freelancers.' },
  { name: 'Truelancer', url: 'https://www.truelancer.com', category: 'freelance', ph: 'global', note: 'Freelance marketplace popular in Asia.' },
  { name: 'FreeUp', url: 'https://freeup.net', category: 'freelance', ph: 'ph', note: 'Pre-vetted freelancers; many from the Philippines.' },

  // Philippines job sites
  { name: 'OnlineJobs.ph', url: 'https://www.onlinejobs.ph', category: 'philippines', ph: 'ph', note: 'The biggest site for remote jobs that hire Filipinos directly.' },
  { name: 'JobStreet Philippines', url: 'https://ph.jobstreet.com', category: 'philippines', ph: 'ph', note: 'Search "work from home" for local remote roles.' },
  { name: 'Kalibrr', url: 'https://www.kalibrr.com', category: 'philippines', ph: 'ph', note: 'PH and SEA tech and BPO jobs with a remote filter.' },
  { name: 'Indeed Philippines', url: 'https://ph.indeed.com', category: 'philippines', ph: 'ph', note: 'Search "work from home" with location set to the Philippines.' },
  { name: 'Bossjob', url: 'https://bossjob.ph', category: 'philippines', ph: 'ph', note: 'Chat directly with PH employers.' },
  { name: 'VirtualStaff.ph', url: 'https://www.virtualstaff.ph', category: 'philippines', ph: 'ph', note: 'Remote jobs for Filipino virtual staff.' },
  { name: 'Raket', url: 'https://raket.ph', category: 'philippines', ph: 'ph', note: 'Filipino freelance marketplace.' },
  { name: 'PhilJobNet', url: 'https://philjobnet.gov.ph', category: 'philippines', ph: 'ph', note: 'DOLE government job portal.' },
  { name: 'Remote Staff', url: 'https://remotestaff.ph', category: 'philippines', ph: 'ph', note: 'Places Filipino professionals with overseas clients.' },
  { name: 'Virtual Staff Finder', url: 'https://www.virtualstafffinder.com', category: 'philippines', ph: 'ph', note: 'Recruits Filipino VAs for international businesses.' },

  // VA & remote staffing
  { name: 'MyOutDesk', url: 'https://www.myoutdesk.com', category: 'va-bpo', ph: 'ph', note: 'Hires Filipino virtual assistants for US businesses.' },
  { name: 'Cyberbacker', url: 'https://cyberbacker.com', category: 'va-bpo', ph: 'ph', note: 'VA company with a large Philippines workforce.' },
  { name: 'Athena', url: 'https://www.athenago.com', category: 'va-bpo', ph: 'ph', note: 'Executive assistants, many based in the Philippines.' },
  { name: 'Penbrothers', url: 'https://penbrothers.com', category: 'va-bpo', ph: 'ph', note: 'Remote staffing for overseas companies, hiring in PH.' },
  { name: 'SupportNinja', url: 'https://www.supportninja.com', category: 'va-bpo', ph: 'ph', note: 'Customer support outsourcing with PH teams.' },
  { name: 'TaskUs', url: 'https://www.taskus.com', category: 'va-bpo', ph: 'ph', note: 'BPO with large PH operations; some work-from-home roles.' },

  // AI training, testing & transcription
  { name: 'Outlier', url: 'https://outlier.ai', category: 'tasks', ph: 'global', note: 'Paid AI training and evaluation tasks.' },
  { name: 'Appen', url: 'https://www.appen.com', category: 'tasks', ph: 'global', note: 'Data annotation, search evaluation and linguistics projects.' },
  { name: 'OneForma', url: 'https://www.oneforma.com', category: 'tasks', ph: 'global', note: 'Transcription, annotation and translation tasks.' },
  { name: 'TELUS Digital AI Community', url: 'https://www.telusdigital.com', category: 'tasks', ph: 'global', note: 'Rater and annotation work (formerly TELUS International AI).' },
  { name: 'Clickworker', url: 'https://www.clickworker.com', category: 'tasks', ph: 'global', note: 'Micro-tasks: data entry, tagging, surveys.' },
  { name: 'TranscribeMe', url: 'https://www.transcribeme.com', category: 'tasks', ph: 'global', note: 'Short transcription tasks; open worldwide.' },
  { name: 'GoTranscript', url: 'https://gotranscript.com', category: 'tasks', ph: 'global', note: 'Transcription and captioning work.' },
  { name: 'UserTesting', url: 'https://www.usertesting.com', category: 'tasks', ph: 'global', note: 'Get paid to test websites and apps.' },
  { name: 'Userlytics', url: 'https://www.userlytics.com', category: 'tasks', ph: 'global', note: 'Paid usability tests.' },
  { name: 'uTest', url: 'https://www.utest.com', category: 'tasks', ph: 'global', note: 'Crowdsourced software testing.' },

  // Online teaching
  { name: 'Preply', url: 'https://preply.com', category: 'teaching', ph: 'global', note: 'Teach languages and other subjects 1-on-1.' },
  { name: 'Cambly', url: 'https://www.cambly.com', category: 'teaching', ph: 'global', note: 'Conversational English tutoring.' },
  { name: 'italki', url: 'https://www.italki.com', category: 'teaching', ph: 'global', note: 'Language teaching marketplace.' },
  { name: 'Engoo', url: 'https://engoo.com', category: 'teaching', ph: 'ph', note: 'Online English tutoring that hires Filipino tutors.' },
  { name: 'Outschool', url: 'https://outschool.com', category: 'teaching', ph: 'global', note: 'Teach small-group online classes to kids.' },
];
