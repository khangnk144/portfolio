import {
  PanelsTopLeft,
  Code2,
  Database,
  GitBranch,
  Search,
  ScanLine,
  Sparkles,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type Project = {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tags: string[];
  href: string;
  accent: 'rose' | 'sage';
  icon: LucideIcon;
  visual: 'skinmate' | 'momentum';
};

export type SkillGroup = {
  title: string;
  icon: LucideIcon;
  skills: string[];
};

export const profile = {
  name: 'Khang Nguyen',
  headline: 'Undergraduate Researcher @ CORE Lab | Computer Science @ UIT, VNU-HCM | Computer Vision & Multimodal Learning | WACV 2027',
  github: 'https://github.com/khangnk144',
  linkedin: 'https://www.linkedin.com/in/khang-nguyen-58223b349/',
  scholar: 'https://scholar.google.com/citations?user=iSLAygkAAAAJ',
  roles: ['Computer Science Student', 'Undergraduate Researcher', 'Curious Builder'],
  intro:
    'My research interests lie at the intersection of Computer Vision and Multimodal Learning, with a particular focus on image and video retrieval.',
};

const [firstName, ...lastNameParts] = profile.name.split(' ');
export const nameParts = { first: firstName, last: lastNameParts.join(' ') };

export const projectProcess =
  'These projects were built with an AI-assisted, vibe-coding development workflow. I am still growing my fluency in specific languages and frameworks, but I understand product flow, can inspect behavior carefully, and use that understanding to test, debug, and validate whether an implementation works.';

export const researchRole = {
  title: 'Undergraduate Researcher at CORE Lab UIT',
  href: 'http://core.uit.edu.vn/',
  label: 'Computer Vision & Retrieval',
  text:
    'At CORE Lab, I read papers, look for research gaps, shape new problem ideas, and explore possible solution directions.',
  icon: Search,
};

export const publications = [
  {
    title:
      'Evidence Placement Matters: Pixel-Grounded Re-Ranking for Training-Free Composed Video Retrieval',
    authors: ['Long Le', 'Khang Nguyen', 'Bao Tran', 'Thanh Duc Ngo'],
    equalContribution: ['Long Le', 'Khang Nguyen'],
    venue: 'WACV 2027',
    status: 'Published',
    paperUrl:
      'https://openaccess.thecvf.com/content/WACV2027/html/Le_Evidence_Placement_Matters_Pixel-Grounded_Re-Ranking_for_Training-Free_Composed_Video_Retrieval_WACV_2027_paper.html',
    bibtex: `@inproceedings{le2027evidence,
  title={Evidence Placement Matters: Pixel-Grounded Re-Ranking for Training-Free Composed Video Retrieval},
  author={Le, Long and Nguyen, Khang and Tran, Bao and Ngo, Thanh Duc},
  booktitle={Proceedings of the IEEE/CVF Winter Conference on Applications of Computer Vision},
  pages={7528--7537},
  year={2027}
}`,
  },
];

export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Research', href: '#research' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const aboutParagraphs = [
  'I’m a third-year Computer Science undergraduate at the University of Information Technology, VNU-HCM, Vietnam, and a student researcher at CORE Lab.',
  'My research interests lie at the intersection of Computer Vision and Multimodal Learning, with a particular focus on image and video retrieval. I’m especially interested in how vision-language models understand visual content, interpret human intent, and use visual evidence to improve retrieval accuracy.',
  'At CORE Lab, I co-developed PiL-RANK, a training-free approach to composed video retrieval. Our work, for which I am a co-first author, has been published at the IEEE/CVF Winter Conference on Applications of Computer Vision (WACV 2027).',
  'I’m currently exploring conversational visual retrieval, video understanding, and multimodal reasoning, with the long-term goal of pursuing a PhD in Computer Vision.',
];

export const projects: Project[] = [
  {
    title: 'SKINMATE',
    subtitle: 'Full-stack skincare ingredient checker',
    description:
      'An AI-assisted full-stack project for skincare beginners that analyzes cosmetic ingredient lists by skin type, supports OCR scanning, falls back to Gemini for unknown ingredients, and recommends safer products.',
    highlights: [
      'Ingredient analysis by skin type',
      'OCR label scanning and history',
      'Admin review for AI suggestions and community reports',
    ],
    tags: ['Next.js', 'TypeScript', 'Express', 'Prisma', 'Gemini AI'],
    href: 'https://github.com/khangnk144/SKINMATE',
    accent: 'rose',
    icon: ScanLine,
    visual: 'skinmate',
  },
  {
    title: 'MOMENTUM / Aether',
    subtitle: 'Local-first Chrome new-tab extension',
    description:
      'A calm productivity dashboard that replaces the Chrome new tab with a live clock, personalized greeting, daily focus input, and lightweight planning widgets.',
    highlights: [
      'Built with Plasmo, React, TypeScript, Tailwind CSS, and Zustand',
      'Local-first state with Chrome Storage for tasks, focus, preferences, and widgets',
      'Includes Pomodoro, todo list, habits, calendar, quotes, backgrounds, and an AI sidebar UI shell only',
    ],
    tags: ['Plasmo', 'React', 'TypeScript', 'Zustand', 'Chrome Storage'],
    href: 'https://github.com/khangnk144/MOMENTUM',
    accent: 'sage',
    icon: PanelsTopLeft,
    visual: 'momentum',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    icon: Sparkles,
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Responsive UI'],
  },
  {
    title: 'Backend',
    icon: Database,
    skills: ['Node.js', 'Express', 'Prisma', 'PostgreSQL', 'REST APIs'],
  },
  {
    title: 'Programming & Workflow',
    icon: Code2,
    skills: ['C++', 'Basic Python', 'Git', 'AI-assisted Coding', 'Testing Flows'],
  },
];

export const socialLinks = [
  {
    label: 'GitHub',
    href: profile.github,
    icon: GitBranch,
  },
];
