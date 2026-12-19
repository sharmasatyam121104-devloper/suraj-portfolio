// Single source of truth for all portfolio content.
// Every fact below is taken from Suraj's resume or from assets supplied by him.

export const profile = {
  name: 'Suraj Dharmraj Rajbhar',
  shortName: 'Suraj Rajbhar',
  firstName: 'Suraj',
  role: 'Video Editor',
  location: 'Vasai, Maharashtra, India',
  shortLocation: 'Vasai, Maharashtra',
  phoneDisplay: '+91 77968 95759',
  phoneHref: 'tel:+917796895759',
  whatsapp: 'https://wa.me/917796895759?text=Hi%20Suraj%2C%20I%20saw%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20video%20edit.',
  email: 'mrsurajrajbhar81@gmail.com',
  resumeUrl: '/assets/resume/Suraj_Rajbhar_Resume.pdf',
  photo: {
    src: '/assets/profile/suraj-profile-640.webp',
    srcSet:
      '/assets/profile/suraj-profile-640.webp 640w, /assets/profile/suraj-profile-1280.webp 1280w',
    alt: 'Portrait of Suraj Rajbhar in a dark suit and tie',
  },
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Strengths', href: '#strengths' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const hero = {
  tagline: 'Short-form stories. Sharp cuts. Scroll-stopping pacing.',
  intro:
    "I'm Suraj, a creative and detail-oriented video editor turning everyday clips into engaging Instagram Reels and YouTube Shorts.",
  facts: [
    '2–3 years hands-on practice',
    'Reels + YouTube Shorts',
    'VN Video Editor & CapCut',
  ],
};

export const about = {
  lead: 'Creative, detail-oriented and curious about every frame.',
  body: [
    'I’m Suraj Dharmraj Rajbhar, a video editor from Vasai, Maharashtra, with 2–3 years of hands-on editing practice. I create short-form video content — Instagram Reels and YouTube Shorts — for personal and friends’ social media accounts.',
    'I work with VN Video Editor and CapCut, using creative cuts, smooth transitions and thoughtful visual presentation to turn simple footage into stories that hold attention. I also bring a basic eye for graphic design and a growing interest in visual storytelling.',
  ],
  chips: ['2–3 years of regular practice', 'Instagram Reels & YouTube Shorts', 'Based in Vasai, Maharashtra'],
};

export const tools = [
  {
    name: 'VN Video Editor',
    label: 'Editing & organizing',
    description: 'Used to edit and organize short-form video content with clean cuts and transitions.',
  },
  {
    name: 'CapCut',
    label: 'Short-form editing',
    description: 'Used for short-form edits, creative presentation and social-first storytelling.',
  },
];

export const skills = [
  'Video Editing',
  'Short-Form Content Creation',
  'Instagram Reels',
  'YouTube Shorts',
  'Video Transitions',
  'Creative Cuts',
  'Social Media Content Editing',
  'Basic Graphic Design',
  'Creative Storytelling',
  'Visual Presentation',
];

export const marqueeItems = [
  'Reels Editing',
  'YouTube Shorts',
  'Creative Cuts',
  'Video Transitions',
  'Visual Storytelling',
  'Social Media Content',
  'Basic Graphic Design',
  'Visual Presentation',
];

// Real Instagram Reels edited by Suraj. To add another project, put its thumbnail
// and preview video under public/assets/projects/<id>/ and add an entry here
// (`hasPreview: true` enables in-page video playback, `duration: null` hides the length).
export const projects = [
  {
    id: 'project-01',
    slot: '01',
    title: 'Yehi Sachchai Hai — Reel 01',
    category: 'Instagram Reel',
    format: 'Vertical · 9:16',
    duration: '0:39',
    description:
      'A Hindi short-form story reel from the “Yehi Sachchai Hai” series — an outdoor skit told across multiple scenes and cut for Instagram Reels.',
    tools: ['VN Video Editor', 'CapCut'],
    thumbnail: '/assets/projects/project-01/thumbnail.webp',
    video: '/assets/projects/project-01/preview.mp4',
    hasPreview: true,
  },
  {
    id: 'project-02',
    slot: '02',
    title: 'Yehi Sachchai Hai — Reel 02',
    category: 'Instagram Reel',
    format: 'Vertical · 9:16',
    duration: '0:34',
    description:
      'A second Hindi story reel in the same series, following a group of friends through an emotional outdoor confrontation.',
    tools: ['VN Video Editor', 'CapCut'],
    thumbnail: '/assets/projects/project-02/thumbnail.webp',
    video: '/assets/projects/project-02/preview.mp4',
    hasPreview: true,
  },
];

export const strengths = [
  {
    number: '01',
    icon: 'eye',
    title: 'Creative eye',
    subtitle: 'Creativity & visual thinking',
    text: 'I look for the story, mood and rhythm inside every clip, then shape ordinary footage into something people actually want to watch.',
  },
  {
    number: '02',
    icon: 'scissors',
    title: 'Detail driven',
    subtitle: 'Attention to detail',
    text: 'From timing to transitions, I care about the small choices that make an edit feel smooth, intentional and engaging from start to finish.',
  },
  {
    number: '03',
    icon: 'spark',
    title: 'Always learning',
    subtitle: 'Adaptable & self-driven',
    text: 'Years of regular practice taught me to manage my time, stay adaptable and keep sharpening my editing craft with every new project.',
  },
];

export const experience = {
  kicker: 'Practical experience',
  role: 'Independent Video Editor',
  context: 'Personal & Social Media Projects',
  period: '2–3 years of hands-on practice',
  bullets: [
    'Edited Instagram Reels and YouTube Shorts for personal and friends’ social media accounts.',
    'Created short-form videos with creative cuts, transitions and engaging visual presentation.',
    'Used VN Video Editor and CapCut to edit and organize video content.',
    'Developed practical editing skills through regular practice and independent creative projects.',
  ],
};

export const education = [
  {
    qualification: 'Diploma in Mechanical Engineering',
    institute: 'Viva Institute',
    period: '2025 – 2027 (Expected)',
  },
  {
    qualification: 'Higher Secondary Certificate (Class XII)',
    institute: 'Maharashtra State Board',
    period: '2023',
  },
];

export const languages = [
  { name: 'Hindi', level: 'Fluent' },
  { name: 'English', level: 'Basic' },
];
