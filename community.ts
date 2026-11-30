export interface CommentReply {
  id: string;
  author: string;
  username: string;
  initials: string;
  avatarColor: string;
  timestamp: string;
  text: string;
  likes: number;
  likedByMe?: boolean;
}

export interface CommunityComment {
  id: string;
  author: string;
  username: string;
  initials: string;
  avatarColor: string;
  timestamp: string;
  createdAtMs: number;
  text: string;
  likes: number;
  likedByMe?: boolean;
  topic: 'Eligibility' | 'Outreach' | 'Marketplace' | 'Feedback' | 'Holiday';
  replies: CommentReply[];
}

const AVATAR_TONES = [
  'bg-[#7A5CFF]/25 text-[#C7BAFF]',
  'bg-slate-700/60 text-slate-200',
  'bg-indigo-500/20 text-indigo-200',
  'bg-zinc-700/60 text-zinc-200',
  'bg-violet-500/20 text-violet-200',
  'bg-sky-500/20 text-sky-200',
];

const CURATED_COMMENTS: CommunityComment[] = [
  {
    id: 'c-1',
    author: 'Elena Rostova',
    username: '@elena.r',
    initials: 'ER',
    avatarColor: AVATAR_TONES[0],
    timestamp: '18 minutes ago',
    createdAtMs: Date.now() - 18 * 60 * 1000,
    topic: 'Marketplace',
    text: 'Really appreciate how clean the app directory is. Having direct links to Notion, Claude, and VLC without sketchy wrapper installers makes a huge difference.',
    likes: 48,
    replies: [
      {
        id: 'r-101',
        author: 'Marcus Vance',
        username: '@mvance',
        initials: 'MV',
        avatarColor: AVATAR_TONES[1],
        timestamp: '11 minutes ago',
        text: 'Agreed — linking straight to the official publisher page or Play Store listing should be the standard everywhere.',
        likes: 14,
      },
    ],
  },
  {
    id: 'c-2',
    author: 'Daniel Okafor',
    username: '@dokafor',
    initials: 'DO',
    avatarColor: AVATAR_TONES[2],
    timestamp: '42 minutes ago',
    createdAtMs: Date.now() - 42 * 60 * 1000,
    topic: 'Eligibility',
    text: 'Quick question about the $1,000 Christmas Community Grant: are applicants outside North America and Europe eligible as well? Looking at the country dropdown in Step 1, it looks global.',
    likes: 37,
    replies: [
      {
        id: 'r-102',
        author: 'Nadia Al-Mansoor',
        username: '@nadia_m',
        initials: 'NA',
        avatarColor: AVATAR_TONES[4],
        timestamp: '29 minutes ago',
        text: 'Yes, the eligibility overview notes international community applicants are welcome as long as submissions are completed before December 24.',
        likes: 19,
      },
    ],
  },
  {
    id: 'c-3',
    author: 'Hannah Lindqvist',
    username: '@hannahlind',
    initials: 'HL',
    avatarColor: AVATAR_TONES[3],
    timestamp: '1 hour ago',
    createdAtMs: Date.now() - 60 * 60 * 1000,
    topic: 'Outreach',
    text: 'Reading through the Christmas Community Outreach breakdown — focusing on winter food assistance and family care packages rather than vague promos is genuinely thoughtful.',
    likes: 64,
    replies: [],
  },
  {
    id: 'c-4',
    author: 'Kenji Takahashi',
    username: '@kenji_dev',
    initials: 'KT',
    avatarColor: AVATAR_TONES[5],
    timestamp: '2 hours ago',
    createdAtMs: Date.now() - 2 * 60 * 60 * 1000,
    topic: 'Feedback',
    text: 'As an indie developer, the developer portal preview looks promising. Would love to see support for Linux desktop AppImage/Flatpak release links alongside Android and iOS.',
    likes: 29,
    replies: [],
  },
  {
    id: 'c-5',
    author: 'Sofia Morales',
    username: '@sofia.m',
    initials: 'SM',
    avatarColor: AVATAR_TONES[0],
    timestamp: '3 hours ago',
    createdAtMs: Date.now() - 3 * 60 * 60 * 1000,
    topic: 'Holiday',
    text: 'Submitted my family story for the grant preview. Even just having a space where people share what would genuinely help them through December—groceries, winter heating, kids’ school supplies—feels grounded and respectful.',
    likes: 82,
    replies: [
      {
        id: 'r-103',
        author: 'Claire Bennett',
        username: '@claireb',
        initials: 'CB',
        avatarColor: AVATAR_TONES[1],
        timestamp: '2 hours ago',
        text: 'Wishing you and your family a warm, peaceful holiday season Sofia.',
        likes: 21,
      },
    ],
  },
  {
    id: 'c-6',
    author: 'Tariq Hassan',
    username: '@tariq_h',
    initials: 'TH',
    avatarColor: AVATAR_TONES[2],
    timestamp: '4 hours ago',
    createdAtMs: Date.now() - 4 * 60 * 60 * 1000,
    topic: 'Eligibility',
    text: 'Appreciate the clear FAQ stating there are zero application fees, no referral requirements, and no payment unlocking steps. Transparency matters a lot during seasonal campaigns.',
    likes: 91,
    replies: [],
  },
  {
    id: 'c-7',
    author: 'Liam O’Connor',
    username: '@liam_oc',
    initials: 'LO',
    avatarColor: AVATAR_TONES[4],
    timestamp: '5 hours ago',
    createdAtMs: Date.now() - 5 * 60 * 60 * 1000,
    topic: 'Marketplace',
    text: 'Wait, the gaming catalog actually sticks to major titles like Genshin Impact, Honkai: Star Rail, COD Mobile, and EA FC instead of padding with clones. Refreshing.',
    likes: 43,
    replies: [],
  },
  {
    id: 'c-8',
    author: 'Priya Nair',
    username: '@priya.nair',
    initials: 'PN',
    avatarColor: AVATAR_TONES[5],
    timestamp: '6 hours ago',
    createdAtMs: Date.now() - 6 * 60 * 60 * 1000,
    topic: 'Outreach',
    text: 'Signed up via the Volunteer With Us form to help coordinate regional food parcel sorting in December. Looking forward to hearing how community volunteers are matched.',
    likes: 54,
    replies: [],
  },
  {
    id: 'c-9',
    author: 'Lucas Meyer',
    username: '@lucasmeyer',
    initials: 'LM',
    avatarColor: AVATAR_TONES[1],
    timestamp: '7 hours ago',
    createdAtMs: Date.now() - 7 * 60 * 60 * 1000,
    topic: 'Feedback',
    text: 'Suggestion: could we get a keyboard shortcut for jumping straight to search? Tried Cmd+K and it opened cleanly—nice touch!',
    likes: 26,
    replies: [],
  },
  {
    id: 'c-10',
    author: 'Amara Mensah',
    username: '@amara.m',
    initials: 'AM',
    avatarColor: AVATAR_TONES[0],
    timestamp: '9 hours ago',
    createdAtMs: Date.now() - 9 * 60 * 60 * 1000,
    topic: 'Holiday',
    text: 'If selected for the holiday grant, I’d put it toward winter utility bills and a refurbished laptop for my younger brother’s engineering coursework.',
    likes: 67,
    replies: [],
  },
  {
    id: 'c-11',
    author: 'Jonas Lindholm',
    username: '@jlindholm',
    initials: 'JL',
    avatarColor: AVATAR_TONES[3],
    timestamp: '11 hours ago',
    createdAtMs: Date.now() - 11 * 60 * 60 * 1000,
    topic: 'Marketplace',
    text: 'Good to see the Crypto & Web3 section includes an explicit risk disclaimer and warns against unverified links rather than hyping prices.',
    likes: 39,
    replies: [],
  },
  {
    id: 'c-12',
    author: 'Mei-Ling Zhou',
    username: '@meilingz',
    initials: 'MZ',
    avatarColor: AVATAR_TONES[4],
    timestamp: '13 hours ago',
    createdAtMs: Date.now() - 13 * 60 * 60 * 1000,
    topic: 'Outreach',
    text: 'Does the $12,450,000 outreach budget cover partner food banks internationally or focus on specific metropolitan hubs first? Would love a breakdown in the initiative brief.',
    likes: 31,
    replies: [
      {
        id: 'r-104',
        author: 'David Alvarez',
        username: '@dalvarez',
        initials: 'DA',
        avatarColor: AVATAR_TONES[2],
        timestamp: '10 hours ago',
        text: 'Check the "Learn About Our Initiative" modal—it explains the regional distribution model and local pantry coordination.',
        likes: 12,
      },
    ],
  },
];

const EXTRA_AUTHORS: [string, string][] = [
  ['Noah Becker', '@noahb'],
  ['Fatima Zahra', '@fzahra'],
  ['Oliver Grant', '@ogrant'],
  ['Chloe Moreau', '@cmoreau'],
  ['Mateo Silva', '@mateosilva'],
  ['Aisha Patel', '@aishap'],
  ['Sebastian Weber', '@sweber'],
  ['Yuna Kim', '@yunakim'],
  ['Gabriel Costa', '@gcosta'],
  ['Rachel Greenwald', '@rgreenwald'],
  ['Ibrahim Diallo', '@idiallo'],
  ['Sienna Brooks', '@sbrooks'],
  ['Victor Novak', '@vnovak'],
  ['Leila Haddad', '@lhaddad'],
  ['Ethan Park', '@epark'],
  ['Ananya Rao', '@ananyarao'],
  ['Samir Khoury', '@samirk'],
  ['Freya Nilsson', '@freyan'],
  ['Caleb Foster', '@cfoster'],
  ['Zoe Papadopoulos', '@zoep'],
  ['Kofi Boateng', '@kofib'],
  ['Isabel Fernandez', '@ifernandez'],
  ['Henrik Solberg', '@hsolberg'],
  ['Maya Lin', '@mayalin'],
];

const EXTRA_SNIPPETS: { topic: CommunityComment['topic']; text: string }[] = [
  { topic: 'Holiday', text: 'The dark silver and violet seasonal styling feels calm and dignified—nothing loud or spammy.' },
  { topic: 'Eligibility', text: 'Do applicants need an existing developer account to apply for the Christmas Community Grant, or is a standard email enough? Looks like just full name, email, and country.' },
  { topic: 'Marketplace', text: 'Found Todoist and Wise here while browsing Productivity & Finance. Both opened straight to their official websites.' },
  { topic: 'Outreach', text: 'Winter grocery and care package support makes such a practical difference for elderly neighbors and single-parent households.' },
  { topic: 'Feedback', text: 'Love the optional ambient music toggle in the header—nice that it stays muted until you actually click play.' },
  { topic: 'Marketplace', text: 'Having ChatGPT, Claude, and Gemini side-by-side in the AI filter makes comparing mobile tools effortless.' },
  { topic: 'Eligibility', text: 'I like that the application explains the review process clearly up front and never asks for sensitive banking info.' },
  { topic: 'Holiday', text: 'Hoping our local community center can collaborate with initiatives like Christmas Community Outreach this winter.' },
  { topic: 'Feedback', text: 'Mobile navigation and category chips feel crisp on smaller screens—no horizontal overflow anywhere.' },
  { topic: 'Outreach', text: 'Reading the updates section—transparent milestones and real community stories beat generic PR statements every time.' },
  { topic: 'Marketplace', text: 'Glad to see open-source utilities like VLC featured alongside major creative suites like Canva and Photoshop.' },
  { topic: 'Holiday', text: 'Wishing everyone applying for the seasonal grant a restful, hopeful December.' },
];

export function generateSimulated156Comments(): CommunityComment[] {
  const list: CommunityComment[] = [...CURATED_COMMENTS];
  const baseTime = Date.now() - 14 * 60 * 60 * 1000;

  for (let i = CURATED_COMMENTS.length; i < 156; i++) {
    const authorPair = EXTRA_AUTHORS[(i * 7) % EXTRA_AUTHORS.length];
    const snippet = EXTRA_SNIPPETS[(i * 5 + 3) % EXTRA_SNIPPETS.length];
    const hoursAgo = 14 + Math.floor((i - CURATED_COMMENTS.length) * 1.4);
    const daysAgo = Math.floor(hoursAgo / 24);
    const timestamp =
      daysAgo >= 1
        ? `${daysAgo} day${daysAgo > 1 ? 's' : ''} ago`
        : `${hoursAgo} hours ago`;

    const parts = authorPair[0].split(' ');
    const initials = `${parts[0][0]}${parts[1]?.[0] ?? ''}`.toUpperCase();

    list.push({
      id: `c-${i + 1}`,
      author: authorPair[0],
      username: `${authorPair[1]}${i > 35 ? `_${(i % 9) + 1}` : ''}`,
      initials,
      avatarColor: AVATAR_TONES[i % AVATAR_TONES.length],
      timestamp,
      createdAtMs: baseTime - i * 42 * 60 * 1000,
      topic: snippet.topic,
      text: snippet.text,
      likes: ((i * 13) % 34) + 2,
      replies: [],
    });
  }

  return list;
}
