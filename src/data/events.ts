import { CalendarEvent, EventType, Continent } from '../types';
import { format, addDays, addMonths, startOfMonth } from 'date-fns';

// ── Asset pools ──────────────────────────────────────────────────

const speakerImages = [
  'https://images.pexels.com/photos/37362097/pexels-photo-37362097.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/33799456/pexels-photo-33799456.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/14950779/pexels-photo-14950779.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/7717254/pexels-photo-7717254.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/33369429/pexels-photo-33369429.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/28442318/pexels-photo-28442318.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/8495301/pexels-photo-8495301.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/33680700/pexels-photo-33680700.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/33189254/pexels-photo-33189254.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/33680674/pexels-photo-33680674.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
];

const eventImages = [
  'https://images.pexels.com/photos/29708240/pexels-photo-29708240.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  'https://images.pexels.com/photos/9275222/pexels-photo-9275222.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  'https://images.pexels.com/photos/7750141/pexels-photo-7750141.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  'https://images.pexels.com/photos/8348468/pexels-photo-8348468.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  'https://images.pexels.com/photos/7648221/pexels-photo-7648221.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  'https://images.pexels.com/photos/34506066/pexels-photo-34506066.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  'https://images.pexels.com/photos/4219217/pexels-photo-4219217.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  'https://images.pexels.com/photos/4348298/pexels-photo-4348298.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  'https://images.pexels.com/photos/10066012/pexels-photo-10066012.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  'https://images.pexels.com/photos/9850083/pexels-photo-9850083.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  'https://images.pexels.com/photos/32399568/pexels-photo-32399568.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  'https://images.pexels.com/photos/7513442/pexels-photo-7513442.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  'https://images.pexels.com/photos/15203359/pexels-photo-15203359.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  'https://images.pexels.com/photos/5193532/pexels-photo-5193532.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
];

// ── Deterministic seeded RNG (no randomness between loads) ────────

function seededRng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function pick<T>(arr: T[], rng: () => number): T {
  return arr[Math.floor(rng() * arr.length)];
}

function pickN<T>(arr: T[], n: number, rng: () => number): T[] {
  const shuffled = [...arr].sort(() => rng() - 0.5);
  return shuffled.slice(0, n);
}

// ── Event template pools ─────────────────────────────────────────

interface EventTemplate {
  name: string;
  type: EventType;
  description: string;
  tags: string[];
  durationDays: number;
  priceRange: [number, number];
  attendeeRange: [number, number];
  speakerCount: number;
}

const conferenceTemplates: EventTemplate[] = [
  { name: 'DEVCON Global', type: 'conference', description: 'The world\'s premier developer conference bringing together engineers, architects, and technology leaders for deep-dive sessions, hands-on workshops, and unparalleled networking opportunities.', tags: ['Engineering', 'AI/ML', 'Cloud'], durationDays: 3, priceRange: [599, 1299], attendeeRange: [3000, 15000], speakerCount: 3 },
  { name: 'React Summit', type: 'conference', description: 'The largest React conference worldwide, featuring talks from React core team members, ecosystem maintainers, and industry practitioners building at scale with modern frontend technologies.', tags: ['React', 'Frontend', 'JavaScript'], durationDays: 2, priceRange: [399, 799], attendeeRange: [2000, 5000], speakerCount: 2 },
  { name: 'AI Engineering Summit', type: 'conference', description: 'A deep technical conference on applied AI and machine learning engineering, covering LLMs, MLOps, responsible AI, and production ML systems at massive scale.', tags: ['AI/ML', 'Engineering', 'LLMs'], durationDays: 3, priceRange: [899, 1499], attendeeRange: [4000, 10000], speakerCount: 3 },
  { name: 'CloudNative Conf', type: 'conference', description: 'Kubernetes, service mesh, serverless, and cloud-native architecture at scale. Featuring production war stories and hands-on labs from platform engineering teams worldwide.', tags: ['Cloud', 'Kubernetes', 'DevOps'], durationDays: 2, priceRange: [499, 999], attendeeRange: [2500, 8000], speakerCount: 2 },
  { name: 'Figma Config', type: 'conference', description: 'Figma\'s annual design conference celebrating the design community with product announcements, workshops on advanced prototyping, and inspiring talks on design systems.', tags: ['Design', 'Product', 'Collaboration'], durationDays: 2, priceRange: [399, 699], attendeeRange: [5000, 10000], speakerCount: 2 },
  { name: 'PyCon', type: 'conference', description: 'The premier Python conference with tutorials, talks, sprints, and the annual Python community gathering. Featuring contributions from core developers and data scientists.', tags: ['Python', 'Open Source', 'Data Science'], durationDays: 3, priceRange: [299, 599], attendeeRange: [1500, 4000], speakerCount: 2 },
  { name: 'SmashingConf', type: 'conference', description: 'A friendly, inclusive conference on front-end and UX, hosted by Smashing Magazine. Practical, actionable talks on CSS, performance, accessibility, and design engineering.', tags: ['Frontend', 'CSS', 'Performance'], durationDays: 2, priceRange: [399, 599], attendeeRange: [300, 800], speakerCount: 2 },
  { name: 'Google I/O Extended', type: 'conference', description: 'Google\'s extended developer conference featuring sessions on Android, Flutter, Cloud, AI, and Web technologies with hands-on codelabs and product announcements.', tags: ['Google', 'Android', 'AI/ML'], durationDays: 2, priceRange: [199, 499], attendeeRange: [2000, 5000], speakerCount: 2 },
  { name: 'TechCrunch Disrupt', type: 'conference', description: 'The iconic startup and technology conference featuring pitch competitions, an expo floor showcasing the latest innovations, and keynotes from industry titans.', tags: ['Startups', 'Investment', 'Innovation'], durationDays: 3, priceRange: [699, 1299], attendeeRange: [5000, 12000], speakerCount: 3 },
  { name: 'AfroTech Summit', type: 'conference', description: 'Africa\'s premier technology and innovation conference, connecting the continent\'s brightest tech minds with global investors, featuring pitch competitions and cultural showcases.', tags: ['Africa', 'Startups', 'Investment'], durationDays: 3, priceRange: [199, 499], attendeeRange: [2000, 6000], speakerCount: 2 },
  { name: 'RustConf', type: 'conference', description: 'The annual conference dedicated to the Rust programming language. Systems-level talks, async runtime deep dives, and community-driven lightning talks.', tags: ['Rust', 'Systems', 'Open Source'], durationDays: 2, priceRange: [299, 499], attendeeRange: [800, 2000], speakerCount: 2 },
  { name: 'WWDC Extended', type: 'conference', description: 'Community-organized sessions expanding on Apple\'s WWDC announcements. Deep dives into SwiftUI, visionOS, machine learning frameworks, and the Apple ecosystem.', tags: ['Apple', 'Swift', 'Mobile'], durationDays: 2, priceRange: [199, 399], attendeeRange: [1000, 3000], speakerCount: 2 },
  { name: 'Open Source Summit', type: 'conference', description: 'A community-first conference on open source governance, maintainership, and sustainable funding with deep technical tracks on tooling and security.', tags: ['Open Source', 'Security', 'Community'], durationDays: 2, priceRange: [299, 699], attendeeRange: [1200, 3500], speakerCount: 2 },
  { name: 'Data Platforms Forum', type: 'conference', description: 'A technical forum focused on data platforms, streaming infrastructure, and analytics at scale, with architecture talks and case studies.', tags: ['Data', 'Infrastructure', 'Analytics'], durationDays: 2, priceRange: [499, 899], attendeeRange: [1500, 5000], speakerCount: 2 },
];

const workshopTemplates: EventTemplate[] = [
  { name: 'Nordic Design Week', type: 'workshop', description: 'Immersive design workshops, masterclasses, and studio visits exploring Scandinavian design philosophy, sustainable materials, and human-centered design practices.', tags: ['Design', 'UX', 'Sustainability'], durationDays: 5, priceRange: [350, 600], attendeeRange: [400, 1200], speakerCount: 2 },
  { name: 'UX Research Lab', type: 'workshop', description: 'An intensive workshop on modern UX research methodologies including diary studies, contextual inquiry, and advanced usability testing with AI-powered analysis.', tags: ['UX', 'Research', 'Design'], durationDays: 2, priceRange: [300, 500], attendeeRange: [30, 80], speakerCount: 1 },
  { name: 'Letterpress Studio', type: 'workshop', description: 'A hands-on workshop on traditional letterpress printing techniques. Learn typesetting, ink mixing, and produce your own limited edition prints to take home.', tags: ['Print', 'Typography', 'Craft'], durationDays: 2, priceRange: [180, 350], attendeeRange: [12, 30], speakerCount: 1 },
  { name: 'Ceramic Arts Intensive', type: 'workshop', description: 'Learn traditional ceramic techniques from master potters. Sessions cover wheel throwing, glazing, and kiln firing in a historic studio setting.', tags: ['Ceramics', 'Craft', 'Arts'], durationDays: 3, priceRange: [250, 500], attendeeRange: [10, 25], speakerCount: 1 },
  { name: 'GenAI Bootcamp', type: 'workshop', description: 'A hands-on intensive covering prompt engineering, fine-tuning, RAG architectures, and deploying generative AI applications in production environments.', tags: ['AI/ML', 'Engineering', 'Hands-on'], durationDays: 3, priceRange: [499, 999], attendeeRange: [40, 120], speakerCount: 2 },
  { name: 'Product Design Sprint', type: 'workshop', description: 'A structured five-day design sprint following the Google Ventures methodology. Prototype, test, and validate product ideas with real users in a single week.', tags: ['Product', 'Design', 'Prototyping'], durationDays: 5, priceRange: [400, 800], attendeeRange: [20, 50], speakerCount: 1 },
  { name: 'Creative Coding Lab', type: 'workshop', description: 'Explore generative art, creative coding with p5.js and WebGL, and interactive installations. Perfect for developers wanting to bridge code and creativity.', tags: ['Creative', 'Coding', 'Art'], durationDays: 2, priceRange: [200, 400], attendeeRange: [25, 60], speakerCount: 1 },
  { name: 'Accessibility Lab', type: 'workshop', description: 'Hands-on accessibility training covering audits, ARIA patterns, and inclusive design practices with real product reviews.', tags: ['Accessibility', 'UX', 'Frontend'], durationDays: 2, priceRange: [200, 450], attendeeRange: [20, 60], speakerCount: 1 },
  { name: 'Data Storytelling Studio', type: 'workshop', description: 'Learn to turn raw data into clear narratives using visual encoding, narrative structure, and tool-agnostic chart design.', tags: ['Data Viz', 'Storytelling', 'Design'], durationDays: 2, priceRange: [220, 480], attendeeRange: [25, 70], speakerCount: 1 },
];

const meetupTemplates: EventTemplate[] = [
  { name: 'Creative Mornings', type: 'meetup', description: 'A monthly breakfast lecture series for the creative community. This edition focuses on the intersection of technology, art, and social impact.', tags: ['Creative', 'Art', 'Community'], durationDays: 1, priceRange: [0, 0], attendeeRange: [80, 300], speakerCount: 1 },
  { name: 'Web3 Builders', type: 'meetup', description: 'Monthly Web3 community meetup exploring decentralized applications, blockchain infrastructure, and the future of digital ownership with live demos and networking.', tags: ['Web3', 'Blockchain', 'Decentralization'], durationDays: 1, priceRange: [0, 0], attendeeRange: [100, 400], speakerCount: 1 },
  { name: 'Design Systems Meetup', type: 'meetup', description: 'A relaxed evening meetup featuring lightning talks on design tokens, accessibility, component libraries, and inclusive design systems.', tags: ['Design', 'Accessibility', 'Community'], durationDays: 1, priceRange: [0, 0], attendeeRange: [60, 200], speakerCount: 1 },
  { name: 'Startup Grind', type: 'meetup', description: 'Local startup community gathering with founder fireside chats, investor panels, and open networking. Come build connections with fellow entrepreneurs.', tags: ['Startups', 'Networking', 'Founders'], durationDays: 1, priceRange: [0, 25], attendeeRange: [100, 350], speakerCount: 1 },
  { name: 'Hack Night', type: 'meetup', description: 'An open evening of collaborative coding, project demos, and knowledge sharing. Bring a laptop, grab some pizza, and build something cool with the community.', tags: ['Coding', 'Community', 'Networking'], durationDays: 1, priceRange: [0, 0], attendeeRange: [40, 150], speakerCount: 0 },
  { name: 'TypeScript Meetup', type: 'meetup', description: 'Monthly gathering for TypeScript enthusiasts. This session covers advanced patterns, type-level programming, and real-world refactoring case studies.', tags: ['TypeScript', 'JavaScript', 'Engineering'], durationDays: 1, priceRange: [0, 0], attendeeRange: [50, 200], speakerCount: 1 },
  { name: 'Climate Tech Meetup', type: 'meetup', description: 'Local climate tech builders share product demos, field pilots, and partnership opportunities with researchers and city teams.', tags: ['Climate', 'Sustainability', 'Community'], durationDays: 1, priceRange: [0, 0], attendeeRange: [60, 250], speakerCount: 1 },
  { name: 'Indie Makers Night', type: 'meetup', description: 'An evening for indie founders and solo builders to swap launch notes, pricing experiments, and growth tactics.', tags: ['Indie', 'Founders', 'Networking'], durationDays: 1, priceRange: [0, 20], attendeeRange: [40, 180], speakerCount: 1 },
];

const hackathonTemplates: EventTemplate[] = [
  { name: 'Civic Tech Hackathon', type: 'hackathon', description: 'A weekend sprint to build tools for public services, open data, and community resilience with mentors from local governments.', tags: ['Civic Tech', 'Open Data', 'Community'], durationDays: 2, priceRange: [0, 25], attendeeRange: [80, 300], speakerCount: 1 },
  { name: 'AI for Good Hackathon', type: 'hackathon', description: 'Teams prototype AI-assisted solutions for health, education, and accessibility challenges with responsible AI guidance.', tags: ['AI/ML', 'Social Impact', 'Prototyping'], durationDays: 2, priceRange: [0, 50], attendeeRange: [120, 500], speakerCount: 1 },
  { name: 'FinTech Buildathon', type: 'hackathon', description: 'A fast-paced buildathon focused on payments, fraud detection, and personal finance experiences using open APIs.', tags: ['FinTech', 'APIs', 'Engineering'], durationDays: 2, priceRange: [0, 75], attendeeRange: [100, 350], speakerCount: 1 },
];

const expoTemplates: EventTemplate[] = [
  { name: 'Future Mobility Expo', type: 'expo', description: 'A multi-hall expo for EVs, micro-mobility, and charging infrastructure with hands-on demos and partner showcases.', tags: ['Mobility', 'Hardware', 'Energy'], durationDays: 3, priceRange: [40, 120], attendeeRange: [6000, 22000], speakerCount: 2 },
  { name: 'Creator Tools Expo', type: 'expo', description: 'Hands-on demos of creation tools, audio gear, and collaborative production workflows with creator showcases.', tags: ['Creator Economy', 'Tools', 'Production'], durationDays: 2, priceRange: [25, 80], attendeeRange: [4000, 16000], speakerCount: 1 },
  { name: 'Sustainable Materials Expo', type: 'expo', description: 'A showcase of biodegradable packaging, circular manufacturing, and next-gen textiles with supplier showcases.', tags: ['Sustainability', 'Materials', 'Manufacturing'], durationDays: 2, priceRange: [30, 100], attendeeRange: [3500, 12000], speakerCount: 1 },
];

const festivalTemplates: EventTemplate[] = [
  { name: 'Sónar Festival', type: 'festival', description: 'An internationally renowned festival of advanced music and new media art, combining experimental electronic music performances with cutting-edge digital art installations.', tags: ['Music', 'Digital Art', 'Technology'], durationDays: 3, priceRange: [150, 280], attendeeRange: [15000, 35000], speakerCount: 0 },
  { name: 'Burning Man', type: 'festival', description: 'The annual experimental community and art event dedicated to radical self-expression, self-reliance, and large-scale interactive art installations in the desert.', tags: ['Art', 'Community', 'Experimental'], durationDays: 8, priceRange: [400, 700], attendeeRange: [60000, 90000], speakerCount: 0 },
  { name: 'Tomorrowland', type: 'festival', description: 'The legendary electronic music festival set against breathtaking scenery, combining world-class DJs with immersive stage designs and a global community.', tags: ['Music', 'EDM', 'Culture'], durationDays: 3, priceRange: [250, 500], attendeeRange: [20000, 40000], speakerCount: 0 },
  { name: 'Jazz & Blues Festival', type: 'festival', description: 'World-class jazz and blues in a stunning concert setting, featuring Latin jazz, bossa nova fusion, experimental improvisation, and legendary headliners.', tags: ['Jazz', 'Music', 'Culture'], durationDays: 4, priceRange: [80, 200], attendeeRange: [5000, 15000], speakerCount: 0 },
  { name: 'Film & Media Festival', type: 'festival', description: 'A curated festival showcasing independent film, documentary, VR experiences, and interactive storytelling from emerging and established creators worldwide.', tags: ['Film', 'Media', 'Storytelling'], durationDays: 5, priceRange: [100, 250], attendeeRange: [3000, 10000], speakerCount: 0 },
  { name: 'Interactive Media Festival', type: 'festival', description: 'A week of interactive installations, game art showcases, and immersive theater across multiple venues.', tags: ['Interactive', 'Media', 'Art'], durationDays: 4, priceRange: [90, 220], attendeeRange: [4000, 12000], speakerCount: 0 },
  { name: 'Street Food & Film Fest', type: 'festival', description: 'Outdoor screenings paired with chef pop-ups and live music, celebrating global street food culture.', tags: ['Food', 'Film', 'Culture'], durationDays: 3, priceRange: [50, 120], attendeeRange: [8000, 20000], speakerCount: 0 },
];

// ── Location pools ────────────────────────────────────────────────

interface LocationData {
  city: string;
  country: string;
  continent: Continent;
  venues: string[];
}

const locations: LocationData[] = [
  { city: 'San Francisco', country: 'United States', continent: 'North America', venues: ['Moscone Center', 'Fort Mason Center', 'Palace of Fine Arts'] },
  { city: 'New York', country: 'United States', continent: 'North America', venues: ['Javits Center', 'Pier 36', 'Brooklyn Expo Center'] },
  { city: 'Austin', country: 'United States', continent: 'North America', venues: ['Austin Convention Center', 'Palmer Events Center'] },
  { city: 'Las Vegas', country: 'United States', continent: 'North America', venues: ['The Venetian Expo', 'Mandalay Bay Convention Center'] },
  { city: 'Portland', country: 'United States', continent: 'North America', venues: ['Oregon Convention Center', 'IPRC Studio'] },
  { city: 'Toronto', country: 'Canada', continent: 'North America', venues: ['Metro Toronto Convention Centre', 'Shopify HQ'] },
  { city: 'Mexico City', country: 'Mexico', continent: 'North America', venues: ['Centro Citibanamex', 'Palacio de Bellas Artes'] },
  { city: 'London', country: 'United Kingdom', continent: 'Europe', venues: ['ExCeL London', 'Central Saint Martins', 'Barbican Centre'] },
  { city: 'Berlin', country: 'Germany', continent: 'Europe', venues: ['Factory Berlin', 'Tempodrom', 'Kulturbrauerei'] },
  { city: 'Amsterdam', country: 'Netherlands', continent: 'Europe', venues: ['RAI Amsterdam', 'Beurs van Berlage'] },
  { city: 'Copenhagen', country: 'Denmark', continent: 'Europe', venues: ['Designmuseum Danmark', 'Bella Center'] },
  { city: 'Barcelona', country: 'Spain', continent: 'Europe', venues: ['Fira de Barcelona', 'Centre de Cultura Contemporània'] },
  { city: 'Paris', country: 'France', continent: 'Europe', venues: ['Palais des Congrès', 'Station F'] },
  { city: 'Freiburg', country: 'Germany', continent: 'Europe', venues: ['Historisches Kaufhaus', 'Konzerthaus Freiburg'] },
  { city: 'Lisbon', country: 'Portugal', continent: 'Europe', venues: ['Altice Arena', 'LX Factory'] },
  { city: 'Stockholm', country: 'Sweden', continent: 'Europe', venues: ['Stockholmsmässan', 'Münchenbryggeriet'] },
  { city: 'Tokyo', country: 'Japan', continent: 'Asia', venues: ['Tokyo International Forum', 'Tokyo Big Sight'] },
  { city: 'Seoul', country: 'South Korea', continent: 'Asia', venues: ['COEX Convention Center', 'DDP'] },
  { city: 'Singapore', country: 'Singapore', continent: 'Asia', venues: ['Marina Bay Sands Expo', 'Suntec Singapore'] },
  { city: 'Bengaluru', country: 'India', continent: 'Asia', venues: ['NIMHANS Convention Centre', 'Bangalore International Exhibition Centre'] },
  { city: 'Kyoto', country: 'Japan', continent: 'Asia', venues: ['Kiyomizu Pottery Studios', 'Kyoto International Conference Hall'] },
  { city: 'Dubai', country: 'UAE', continent: 'Asia', venues: ['Dubai World Trade Centre', 'Museum of the Future'] },
  { city: 'São Paulo', country: 'Brazil', continent: 'South America', venues: ['Museu da Imagem e do Som', 'São Paulo Expo'] },
  { city: 'Buenos Aires', country: 'Argentina', continent: 'South America', venues: ['Teatro Colón', 'Centro Cultural Kirchner'] },
  { city: 'Bogotá', country: 'Colombia', continent: 'South America', venues: ['Corferias', 'Centro de Convenciones Ágora'] },
  { city: 'Lagos', country: 'Nigeria', continent: 'Africa', venues: ['Landmark Centre', 'Eko Convention Center'] },
  { city: 'Nairobi', country: 'Kenya', continent: 'Africa', venues: ['iHub Nairobi', 'Kenyatta International Convention Centre'] },
  { city: 'Cape Town', country: 'South Africa', continent: 'Africa', venues: ['Cape Town International Convention Centre', 'The Watershed'] },
  { city: 'Sydney', country: 'Australia', continent: 'Oceania', venues: ['International Convention Centre', 'Sydney Opera House'] },
  { city: 'Melbourne', country: 'Australia', continent: 'Oceania', venues: ['Melbourne Convention & Exhibition Centre', 'State Library Victoria'] },
];

// ── Speaker pools ─────────────────────────────────────────────────

const speakerNames = [
  'Marcus Chen', 'Aria Nakamura', 'David Okafor', 'Elise Bergström', 'Jonas Eriksen',
  'Yuki Tanaka', 'Sarah Kim', 'Raj Patel', 'Luna Voss', 'Sophie Alpert',
  'Marina Costa', 'Werner Vogels', 'Priya Sharma', 'James Liu', 'Dylan Field',
  'Karri Saarinen', 'Adewale Yusuf', 'Ngozi Dozie', 'Thomas Wilder', 'Felix Weber',
  'Dr. Hannah Cole', 'Amara Diop', 'Grace Mwangi', 'Kenji Matsuo', 'Emily Zhang',
  'Anand Chitipothu', 'Nisha Arya', 'Vitaly Friedman', 'Cassie Evans', 'Liam O\'Brien',
  'Dr. Fei-Fei Li', 'Andrej Karpathy', 'Lina Khan', 'Alex Rivera', 'Fatima Al-Said',
];

const speakerRoles = [
  'CTO', 'VP Engineering', 'Principal Engineer', 'Design Director', 'CEO',
  'Staff Engineer', 'Head of Research', 'Partner', 'Creative Director', 'Founder',
  'Protocol Lead', 'DevRel Lead', 'ML Engineer', 'Editor', 'Professor',
  'GM', 'Core Contributor', 'Master Printer', 'Potter', 'Curator',
];

const speakerCompanies = [
  'Vercel', 'Stripe', 'Google', 'IKEA', 'Meta', 'Figma', 'Linear', 'Spotify',
  'AWS', 'Apple', 'OpenAI', 'Shopify', 'Canva', 'Notion', 'GitHub',
  'Stanford', 'Ethereum Foundation', 'Independent', 'Netflix', 'Airbnb',
  'Microsoft', 'Bluesky', 'Supabase', 'Cloudflare', 'Anthropic',
];

// ── Generation engine ─────────────────────────────────────────────

const allTemplates = [
  ...conferenceTemplates,
  ...conferenceTemplates,   // weight conferences higher
  ...workshopTemplates,
  ...hackathonTemplates,
  ...expoTemplates,
  ...meetupTemplates,
  ...meetupTemplates,       // weight meetups higher
  ...festivalTemplates,
];

/**
 * Generates events dynamically based on the current date.
 * Produces events from 2 months in the past through 12 months in the future.
 * Uses a deterministic seed per month so the same events appear on every
 * page load within the same calendar month — but the window slides forward
 * automatically as real time passes.
 */
export function generateEvents(): CalendarEvent[] {
  const now = new Date();
  const results: CalendarEvent[] = [];
  let idCounter = 1;

  // Generate for 15 months: 2 months back + current + 12 months ahead
  for (let m = -2; m <= 12; m++) {
    const monthDate = startOfMonth(addMonths(now, m));
    const year = monthDate.getFullYear();
    const month = monthDate.getMonth(); // 0-indexed

    // Seed = year * 100 + month → deterministic per calendar month
    const seed = year * 100 + month;
    const rng = seededRng(seed);

    // 3-5 events per month
    const count = 3 + Math.floor(rng() * 3);

    for (let i = 0; i < count; i++) {
      const template = pick(allTemplates, rng);
      const location = pick(locations, rng);
      const venue = pick(location.venues, rng);

      // Spread events across the month (day 2–27)
      const dayOfMonth = 2 + Math.floor(rng() * 26);
      const eventDate = new Date(year, month, Math.min(dayOfMonth, 28));
      const dateStr = format(eventDate, 'yyyy-MM-dd');

      // Multi-day events get an end date
      let endDateStr: string | undefined;
      if (template.durationDays > 1) {
        endDateStr = format(addDays(eventDate, template.durationDays - 1), 'yyyy-MM-dd');
      }

      // Price
      const [minP, maxP] = template.priceRange;
      const price = minP === 0 && maxP === 0
        ? 'Free'
        : `$${minP + Math.floor(rng() * (maxP - minP + 1))}`;

      // Attendees
      const [minA, maxA] = template.attendeeRange;
      const attendees = minA + Math.floor(rng() * (maxA - minA + 1));

      // Speakers
      const speakerCount = template.speakerCount;
      const speakers = speakerCount > 0
        ? pickN(speakerNames, speakerCount, rng).map((name, si) => ({
            name,
            role: pick(speakerRoles, rng),
            company: pick(speakerCompanies, rng),
            image: speakerImages[(seed + i + si) % speakerImages.length],
          }))
        : [];

      // Suffix with city to make names unique
      const eventName = `${template.name} ${location.city}`;

      results.push({
        id: `gen-${idCounter++}`,
        name: eventName,
        type: template.type,
        date: dateStr,
        endDate: endDateStr,
        location: `${location.city}, ${location.country}`,
        city: location.city,
        country: location.country,
        continent: location.continent,
        venue,
        description: template.description,
        image: eventImages[(seed + i) % eventImages.length],
        speakers,
        tags: template.tags,
        price,
        attendees,
      });
    }
  }

  // Sort chronologically
  results.sort((a, b) => a.date.localeCompare(b.date));
  return results;
}

// Cached generation — regenerates when the month changes
let _cache: { key: string; events: CalendarEvent[] } | null = null;

export function getEvents(): CalendarEvent[] {
  const key = format(new Date(), 'yyyy-MM');
  if (_cache && _cache.key === key) return _cache.events;
  const evts = generateEvents();
  _cache = { key, events: evts };
  return evts;
}
