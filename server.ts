import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MOCKED — in-memory data layer replacing Spring Boot JPA / PostgreSQL / Flyway
interface OrganizationRecord {
  code: string;
  name: string;
  domains: string[];
}

interface UserRecord {
  id: string;
  fullName: string;
  email: string;
  accountType: string;
  organizationName?: string;
  inviteCode?: string;
  preferences?: Record<string, unknown>;
  verified: boolean;
  createdAt: string;
}

interface QuizOptionData {
  id: string;
  optionText: string;
  isCorrect: boolean;
  explanation: string;
}

interface QuizQuestionData {
  id: string;
  questionText: string;
  options: QuizOptionData[];
}

interface CourseData {
  slug: string;
  title: string;
  category: string;
  description: string;
  estimatedMinutes: number;
  difficultyLevel: string;
  xpReward: number;
  status: 'not_started' | 'in_progress' | 'completed';
  scenarioNarrative: string;
  questions: QuizQuestionData[];
  recommendedCourse?: {
    slug: string;
    title: string;
    description: string;
    xpReward: number;
  };
}

const organizations = new Map<string, OrganizationRecord>([
  [
    'SHKT-2026-COBALT',
    {
      code: 'SHKT-2026-COBALT',
      name: 'Cobalt Ridge Security',
      domains: ['cobaltridge.io'],
    },
  ],
  [
    'SHKT-2026-SHIELD',
    {
      code: 'SHKT-2026-SHIELD',
      name: 'Sovereign Shield Academy',
      domains: ['sovereignshield.in', 'shakthisena.org'],
    },
  ],
]);

const users = new Map<string, UserRecord>([
  [
    'jordan@cobaltridge.io',
    {
      id: 'usr_seed_1',
      fullName: 'Jordan Alvarez',
      email: 'jordan@cobaltridge.io',
      accountType: 'Organization',
      organizationName: 'Cobalt Ridge Security',
      inviteCode: 'SHKT-2026-COBALT',
      verified: true,
      createdAt: new Date().toISOString(),
    },
  ],
]);

// In-Memory Gamification & Learning State
const userStats = {
  totalXp: 160,
  streakDays: 1,
  coursesCompleted: 2,
  inProgress: 1,
  badges: ['RECRUIT_GUARDIAN', 'APK_INSPECTOR'],
};

const coursesDatabase: CourseData[] = [
  {
    slug: 'courier-otp-fraud',
    title: 'Spotting Fake Delivery Texts',
    category: 'Phishing & Messaging Scams',
    description: 'Learn to recognize scam texts pretending to be courier or delivery services.',
    estimatedMinutes: 8,
    difficultyLevel: 'Beginner',
    xpReward: 80,
    status: 'completed',
    scenarioNarrative: `You receive a WhatsApp message from "India Post Express": "Your parcel #IN882109 could not be delivered due to incomplete house address. Update your address and pay Rs 5 re-delivery charge within 24 hours to avoid package return: https://indiapost-parcel-update.com/pay".

You actually placed an order online two days ago, and you are expecting a package. The message includes an India Post emblem in the profile picture.`,
    questions: [
      {
        id: 'q1',
        questionText: 'Why do scammers request a tiny token amount like Rs 5 instead of Rs 5,000?',
        options: [
          {
            id: 'o1',
            optionText: 'Because courier companies legally cannot charge more than Rs 5.',
            isCorrect: false,
            explanation: 'No such regulation exists. Genuine delivery partners never charge fees through WhatsApp links.',
          },
          {
            id: 'o2',
            optionText: 'To lower suspicion and capture your card details or UPI PIN on a spoofed gateway.',
            isCorrect: true,
            explanation: 'Correct! The Rs 5 charge is psychological bait to steal your payment credentials or initiate an unauthorized mandate.',
          },
          {
            id: 'o3',
            optionText: 'To confirm that your phone number is active for sales calls.',
            isCorrect: false,
            explanation: 'Phone number validation does not require bank credentials.',
          },
        ],
      },
      {
        id: 'q2',
        questionText: 'Which technical clue proves the link "indiapost-parcel-update.com" is illegitimate?',
        options: [
          {
            id: 'o4',
            optionText: 'Official Indian government agencies strictly operate on .gov.in domains, never commercial .com domains.',
            isCorrect: true,
            explanation: 'Correct! Official Indian postal services operate strictly on indiapost.gov.in. Anyone can register a lookalike .com domain.',
          },
          {
            id: 'o5',
            optionText: 'The URL has more than 15 characters.',
            isCorrect: false,
            explanation: 'URL length has nothing to do with security.',
          },
          {
            id: 'o6',
            optionText: 'It does not end with /india.',
            isCorrect: false,
            explanation: 'Top-level domains (.gov.in vs .com) are the true markers of authority.',
          },
        ],
      },
    ],
    recommendedCourse: {
      slug: 'email-phishing-check',
      title: 'Email Phishing: Real or Fake?',
      description: 'Compare a real account-alert email against a fake one side by side.',
      xpReward: 100,
    },
  },
  {
    slug: 'email-phishing-check',
    title: 'Email Phishing: Real or Fake?',
    category: 'Phishing & Messaging Scams',
    description: 'Compare a real account-alert email against a fake one side by side.',
    estimatedMinutes: 10,
    difficultyLevel: 'Beginner',
    xpReward: 100,
    status: 'in_progress',
    scenarioNarrative: `You receive an urgent security email from "security-alert@support-google.net" stating: "Unauthorized login from Moscow, Russia detected on your device. Secure your Google account immediately or access will be restricted in 1 hour."

The email looks identical to an official Google security dispatch, complete with Google logos and font styles. A large blue button says "Secure Account Now".`,
    questions: [
      {
        id: 'q1',
        questionText: 'What is the immediate indicator of spoofing in the sender address?',
        options: [
          {
            id: 'o1',
            optionText: 'The domain is "support-google.net" instead of "google.com".',
            isCorrect: true,
            explanation: 'Correct! Attackers purchase lookalike domains like support-google.net to impersonate official brands.',
          },
          {
            id: 'o2',
            optionText: 'Google security emails only arrive on weekdays.',
            isCorrect: false,
            explanation: 'Automated security notifications arrive 24/7.',
          },
          {
            id: 'o3',
            optionText: 'The word "security" is in the username.',
            isCorrect: false,
            explanation: 'The domain name after the @ is what matters.',
          },
        ],
      },
      {
        id: 'q2',
        questionText: 'What should you do instead of clicking the link in the email?',
        options: [
          {
            id: 'o4',
            optionText: 'Reply to the sender asking for employee ID verification.',
            isCorrect: false,
            explanation: 'Never reply to phishing senders; it confirms your inbox is monitored.',
          },
          {
            id: 'o5',
            optionText: 'Open a new browser tab, go directly to myaccount.google.com/security, and review real device activity.',
            isCorrect: true,
            explanation: 'Correct! Navigating directly out-of-band guarantees you are on the authentic server.',
          },
        ],
      },
    ],
    recommendedCourse: {
      slug: 'otp-upi-basics',
      title: 'OTP & UPI Fraud Basics',
      description: 'Understand why sharing an OTP is the same as handing over your money.',
      xpReward: 90,
    },
  },
  {
    slug: 'otp-upi-basics',
    title: 'OTP & UPI Fraud Basics',
    category: 'Online Banking & Payment Safety',
    description: 'Understand why sharing an OTP is the same as handing over your money.',
    estimatedMinutes: 9,
    difficultyLevel: 'Beginner',
    xpReward: 90,
    status: 'not_started',
    scenarioNarrative: `A caller claiming to be an executive from your bank's fraud detection division calls your phone: "Sir, we noticed an unauthorized Rs 24,000 transaction on your debit card right now. We have frozen it, but to reverse the money back into your account, you will receive a 6-digit reversal code via SMS. Please read it out to me to block the debit."

Within seconds, an SMS arrives on your phone: "592014 is the OTP for transaction of INR 24,000.00 at PayTM Merchant. Do not share with anyone."`,
    questions: [
      {
        id: 'q1',
        questionText: 'Should you share the OTP in this situation?',
        options: [
          {
            id: 'o1',
            optionText: 'Yes, they already know about the transaction.',
            isCorrect: false,
            explanation: 'The caller created the pending transaction themselves; they are calling to extract the authorization code.',
          },
          {
            id: 'o2',
            optionText: 'Yes, if they sound professional and give an employee ID.',
            isCorrect: false,
            explanation: 'Scammers rehearse script authority and recite fake badges effortlessly.',
          },
          {
            id: 'o3',
            optionText: 'No — banks never ask you to share an OTP over the phone.',
            isCorrect: true,
            explanation: 'Correct. An OTP authorizes a transaction. No legitimate bank employee will ever ask you to read it out loud.',
          },
          {
            id: 'o4',
            optionText: 'Only if they confirm your date of birth first.',
            isCorrect: false,
            explanation: 'Personal data leaks allow attackers to know your birthdate beforehand.',
          },
        ],
      },
      {
        id: 'q2',
        questionText: 'What does the SMS body clearly show?',
        options: [
          {
            id: 'o5',
            optionText: 'It is a refund code.',
            isCorrect: false,
            explanation: 'Refunds never require an OTP. An OTP always debits or authorizes money out.',
          },
          {
            id: 'o6',
            optionText: 'It is a payment authorization for INR 24,000 at a merchant checkout.',
            isCorrect: true,
            explanation: 'Correct! The caller initiated a merchant payment using your card number, and needs the OTP to complete the theft.',
          },
        ],
      },
    ],
    recommendedCourse: {
      slug: 'safe-online-shopping',
      title: 'Safe Online Shopping Payments',
      description: 'Spot fake checkout pages and unsafe payment requests before you pay.',
      xpReward: 90,
    },
  },
  {
    slug: 'safe-online-shopping',
    title: 'Safe Online Shopping Payments',
    category: 'Online Banking & Payment Safety',
    description: 'Spot fake checkout pages and unsafe payment requests before you pay.',
    estimatedMinutes: 9,
    difficultyLevel: 'Beginner',
    xpReward: 90,
    status: 'not_started',
    scenarioNarrative: `You find a flagship smartphone listed on an Instagram store advertisement for Rs 12,999 (market price is Rs 65,000). The seller says: "Clearance sale! We don't accept Cash on Delivery due to courier policy. Pay via UPI scanner now for dispatch."

They send a QR code titled "Merchant Scan to Receive Refund & Cashback".`,
    questions: [
      {
        id: 'q1',
        questionText: 'Can you ever receive money by entering your UPI PIN on a QR code?',
        options: [
          {
            id: 'o1',
            optionText: 'Yes, if the QR is designated as a refund code.',
            isCorrect: false,
            explanation: 'A UPI PIN is ONLY required to send or debit money, NEVER to receive funds.',
          },
          {
            id: 'o2',
            optionText: 'Never. Entering a UPI PIN always deducts money from your account.',
            isCorrect: true,
            explanation: 'Correct! Rule of Gold: You NEVER enter your UPI PIN to receive money under any circumstance.',
          },
        ],
      },
      {
        id: 'q2',
        questionText: 'What is the warning sign of an 80% discount on a flagship smartphone on social media?',
        options: [
          {
            id: 'o3',
            optionText: 'It is an unrealistic "too good to be true" trap used to lure impulse payments.',
            isCorrect: true,
            explanation: 'Correct! Excessive discounts are the most common bait for unfulfilled payment scams.',
          },
          {
            id: 'o4',
            optionText: 'The seller has too many followers.',
            isCorrect: false,
            explanation: 'Scammers buy compromised or bot-farmed Instagram accounts with high follower counts.',
          },
        ],
      },
    ],
    recommendedCourse: {
      slug: 'social-media-privacy',
      title: 'Protecting Your Social Media Accounts',
      description: 'Recognize fake "account verification" messages and lock down your privacy settings.',
      xpReward: 100,
    },
  },
  {
    slug: 'social-media-privacy',
    title: 'Protecting Your Social Media Accounts',
    category: 'Social Media & Privacy Safety',
    description: 'Recognize fake "account verification" messages and lock down your privacy settings.',
    estimatedMinutes: 10,
    difficultyLevel: 'Beginner',
    xpReward: 100,
    status: 'not_started',
    scenarioNarrative: `A direct message from "@Instagram_Copyright_Center_Official" claims: "Your account violated copyright laws. Fill out the appeal form at insta-copyright-resolution.org within 24 hours or your profile will be permanently deleted."

When you click the link, it prompts you for your Instagram password, plus your two-factor SMS backup code.`,
    questions: [
      {
        id: 'q1',
        questionText: 'How does Meta / Instagram communicate copyright or account issues?',
        options: [
          {
            id: 'o1',
            optionText: 'Through the official in-app Settings > Security > Emails from Instagram tab.',
            isCorrect: true,
            explanation: 'Correct! Social platforms communicate policy actions through internal app menus, never via direct DMs.',
          },
          {
            id: 'o2',
            optionText: 'Via Instagram DMs with official badges.',
            isCorrect: false,
            explanation: 'Instagram never sends copyright warnings over DMs.',
          },
        ],
      },
      {
        id: 'q2',
        questionText: 'Why did the fake page ask for your Two-Factor backup code?',
        options: [
          {
            id: 'o3',
            optionText: 'To bypass your 2FA security and take over your account in real-time.',
            isCorrect: true,
            explanation: 'Correct! Phishing portals relay 2FA codes immediately to log you out and lock you out.',
          },
          {
            id: 'o4',
            optionText: 'To reset your password safely.',
            isCorrect: false,
            explanation: 'It is designed solely to hijack the session.',
          },
        ],
      },
    ],
  },
  {
    slug: 'strong-passwords',
    title: 'Creating Strong, Memorable Passwords',
    category: 'Device & Password Hygiene',
    description: 'Build passwords that are hard to guess but easy for you to remember.',
    estimatedMinutes: 8,
    difficultyLevel: 'Beginner',
    xpReward: 80,
    status: 'completed',
    scenarioNarrative: `Many people use variations like "Rahul@123" or their date of birth across bank accounts, email, and social apps. If one minor website gets breached, attackers use credential stuffing tools to test that same combination across every major Indian service within seconds.`,
    questions: [
      {
        id: 'q1',
        questionText: 'Which password strategy is cryptographically strongest against brute-force attacks?',
        options: [
          {
            id: 'o1',
            optionText: 'A 4-word passphrase like "mango-train-sitar-cloud!".',
            isCorrect: true,
            explanation: 'Correct! Passphrases combine high entropy and length with easy memorization.',
          },
          {
            id: 'o2',
            optionText: 'Your name with a special character at the end like "Aarav#".',
            isCorrect: false,
            explanation: 'Dictionary attacks crack name variations in milliseconds.',
          },
        ],
      },
      {
        id: 'q2',
        questionText: 'What is the danger of reusing passwords across multiple websites?',
        options: [
          {
            id: 'o3',
            optionText: 'A breach at one low-security website compromises your primary accounts everywhere.',
            isCorrect: true,
            explanation: 'Correct! Attackers test breached password dumps on netbanking and email automatically.',
          },
          {
            id: 'o4',
            optionText: 'Your browser will slow down.',
            isCorrect: false,
            explanation: 'It is a credential theft risk, not a device performance issue.',
          },
        ],
      },
    ],
  },
  {
    slug: 'phone-app-safety',
    title: 'Keeping Your Phone & Apps Safe',
    category: 'Device & Password Hygiene',
    description: 'Learn safe app-download habits and permission checks.',
    estimatedMinutes: 8,
    difficultyLevel: 'Beginner',
    xpReward: 80,
    status: 'not_started',
    scenarioNarrative: `You want to download a flashlight app or a video downloader. The app requests permissions for: Contacts, SMS Messages, Phone Calls, and Accessibility Services.`,
    questions: [
      {
        id: 'q1',
        questionText: 'Why does a simple utility app need SMS and Accessibility permissions?',
        options: [
          {
            id: 'o1',
            optionText: 'To improve phone flashlight brightness.',
            isCorrect: false,
            explanation: 'Flashlights only require camera flash hardware permissions.',
          },
          {
            id: 'o2',
            optionText: 'It is malicious spyware intending to read banking OTPs and record keypresses.',
            isCorrect: true,
            explanation: 'Correct! Accessibility permissions allow apps to tap screens and read OTPs silently in the background.',
          },
        ],
      },
      {
        id: 'q2',
        questionText: 'Where should Android users exclusively download apps from?',
        options: [
          {
            id: 'o3',
            optionText: 'Verified official app stores (Google Play) with Play Protect active, never random APK links.',
            isCorrect: true,
            explanation: 'Correct! Sideloaded APKs bypass automated malware scanning.',
          },
          {
            id: 'o4',
            optionText: 'Telegram channel links.',
            isCorrect: false,
            explanation: 'Telegram channels are the #1 distribution vector for Indian banking trojans.',
          },
        ],
      },
    ],
  },
  {
    slug: 'fake-job-offers',
    title: 'Spotting Fake Job Offers',
    category: 'Job & Shopping Scams',
    description: 'Identify common red flags in scam job postings and recruiter messages.',
    estimatedMinutes: 10,
    difficultyLevel: 'Beginner',
    xpReward: 100,
    status: 'not_started',
    scenarioNarrative: `You receive a Telegram invite from "HR Pooja - International Media Group": "Part-time work from home! Earn Rs 2,500 to Rs 8,000 daily by simply liking YouTube videos and rating Google Maps restaurants. No experience needed. Start with a Rs 500 trial bonus."

After you like 3 videos, they actually deposit Rs 150 into your UPI to earn your trust. Then they tell you: "To unlock VIP tasks with 40% returns, deposit Rs 5,000 into our investment pool."`,
    questions: [
      {
        id: 'q1',
        questionText: 'Why did the scammer send you Rs 150 first?',
        options: [
          {
            id: 'o1',
            optionText: 'Because it is a genuine marketing company paying for engagement.',
            isCorrect: false,
            explanation: 'Paying micro-amounts is standard psychological priming.',
          },
          {
            id: 'o2',
            optionText: 'To build trust and convince you to send thousands of rupees for "prepaid tasks".',
            isCorrect: true,
            explanation: 'Correct! This is the signature "Task Scam" in India. Small payouts create trust before stealing large sums.',
          },
        ],
      },
      {
        id: 'q2',
        questionText: 'What is the golden rule of real employment?',
        options: [
          {
            id: 'o3',
            optionText: 'Real employers pay you for your work; they never demand that you pay money to unlock tasks or earn profits.',
            isCorrect: true,
            explanation: 'Correct! Legitimate jobs NEVER ask you to deposit money to work or receive payouts.',
          },
          {
            id: 'o4',
            optionText: 'Telegram is where Fortune 500 companies hire interns.',
            isCorrect: false,
            explanation: 'Legitimate corporate recruiting does not happen via anonymous Telegram chats.',
          },
        ],
      },
    ],
  },
];

// Serve client navigation script & wireframe assets
app.use('/public', express.static(path.join(__dirname, 'public')));
app.use('/wireframes', express.static(path.join(__dirname, 'Shakthi_Sena_Wireframe_Images-1 (1)')));

// Actuator endpoints (mirrored from Spring Boot)
app.get('/actuator/health', (_req: Request, res: Response) => {
  res.json({
    status: 'UP',
    components: {
      db: {
        status: 'UP',
        details: {
          mode: 'in-memory-mock',
          database: process.env.POSTGRES_DB || 'shakthi_sena',
        },
      },
    },
  });
});

app.get('/actuator/info', (_req: Request, res: Response) => {
  res.json({
    app: {
      name: 'Shakthi Sena Backend',
      runtime: 'Node.js / Express',
    },
  });
});

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'shakthi-sena' });
});

// Organization invite lookup
app.get('/api/orgs/resolve', (req: Request, res: Response) => {
  const code = String(req.query.code || '').trim().toUpperCase();
  const org = organizations.get(code);
  if (!org) {
    return res.status(404).json({ valid: false, error: 'Invite code not found' });
  }
  return res.json({ valid: true, organization: org });
});

// Auth endpoints
app.post('/api/auth/login', (req: Request, res: Response) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');

  if (!email || !email.includes('@')) {
    return res.status(400).json({ ok: false, error: 'Enter a valid email address' });
  }
  if (!password) {
    return res.status(400).json({ ok: false, error: 'Password is required' });
  }

  const existing = users.get(email);
  return res.json({
    ok: true,
    user: existing ?? {
      id: `usr_${Date.now()}`,
      fullName: email.split('@')[0],
      email,
      accountType: 'Individual',
      verified: true,
      createdAt: new Date().toISOString(),
    },
  });
});

app.post('/api/auth/signup', (req: Request, res: Response) => {
  const email = String(req.body?.email || 'jordan@cobaltridge.io').trim().toLowerCase();
  const fullName = String(req.body?.fullName || 'Jordan Alvarez').trim();
  const accountType = String(req.body?.accountType || 'Organization');
  const inviteCode = req.body?.inviteCode ? String(req.body.inviteCode).trim().toUpperCase() : undefined;
  const organizationName = req.body?.organizationName ? String(req.body.organizationName) : undefined;

  const record: UserRecord = {
    id: `usr_${Date.now()}`,
    fullName,
    email,
    accountType,
    organizationName,
    inviteCode,
    preferences: req.body?.preferences || {},
    verified: false,
    createdAt: new Date().toISOString(),
  };

  users.set(email, record);
  return res.status(201).json({ ok: true, user: record });
});

// Course & Learning Endpoints (Day 3 & 4)
app.get('/api/courses', (_req: Request, res: Response) => {
  res.json({
    courses: coursesDatabase,
    userStats: {
      totalXp: userStats.totalXp,
      streakDays: userStats.streakDays,
      coursesCompleted: coursesDatabase.filter((c) => c.status === 'completed').length,
      inProgress: coursesDatabase.filter((c) => c.status === 'in_progress').length,
      badges: userStats.badges,
    },
  });
});

app.get('/api/courses/:slug', (req: Request, res: Response) => {
  const slug = req.params.slug;
  const course = coursesDatabase.find((c) => c.slug === slug);
  if (!course) {
    return res.status(404).json({ error: 'Course not found' });
  }
  res.json(course);
});

app.post('/api/courses/:slug/complete', (req: Request, res: Response) => {
  const slug = req.params.slug;
  const course = coursesDatabase.find((c) => c.slug === slug);
  if (!course) {
    return res.status(404).json({ error: 'Course not found' });
  }

  // Update status & XP ledger (matches flowchart)
  if (course.status !== 'completed') {
    course.status = 'completed';
    userStats.totalXp += course.xpReward || 90;
    userStats.coursesCompleted += 1;
    userStats.streakDays = Math.max(userStats.streakDays, 2);
  }

  res.json({
    ok: true,
    totalXp: userStats.totalXp,
    streakDays: userStats.streakDays,
    status: course.status,
    unlockedBadges: ['SCENARIO_SOLVED', 'PERFECT_SCORE'],
  });
});

const frontendRoot = path.join(__dirname, 'Shakthi-sena-frontend');

const screenRoutes: Record<string, string> = {
  '/': 'shakthi_sena_login_wireframe_faithful/code.html',
  '/login': 'shakthi_sena_login_wireframe_faithful/code.html',
  '/signup': 'shakthi_sena_sign_up_step_1_account_type/code.html',
  '/signup/step-1': 'shakthi_sena_sign_up_step_1_account_type/code.html',
  '/signup/step-2': 'shakthi_sena_sign_up_step_2_join_organization/code.html',
  '/signup/step-3': 'shakthi_sena_sign_up_step_3_sign_up_method/code.html',
  '/signup/step-4': 'shakthi_sena_sign_up_step_4_about_you/code.html',
  '/signup/step-5': 'shakthi_sena_sign_up_step_5_review_create/code.html',
  '/signup/verify-email': 'shakthi_sena_sign_up_verify_email/code.html',
  '/courses': 'courses/catalog.html',
};

function renderFrontendScreen(relativeHtmlPath: string, routePath: string): string {
  const fullPath = path.join(frontendRoot, relativeHtmlPath);
  let html = fs.readFileSync(fullPath, 'utf-8');

  // Fix accidental "yes<!DOCTYPE html>" prefix in login HTML
  if (html.startsWith('yes<!DOCTYPE')) {
    html = html.slice(3);
  }

  // Remove fixed snapshot dimensions on <html> that prevent scrolling on standard viewports
  html = html.replace(
    /<html([^>]*)style="[^"]*overflow:\s*hidden[^"]*"([^>]*)>/i,
    '<html$1$2>'
  );

  // Inject lightweight client navigation & form wiring script without changing styles
  const scriptTag = `<script>window.__SHAKTHI_ROUTE__ = ${JSON.stringify(routePath)};</script><script src="/public/client-nav.js"></script>`;
  if (html.includes('</body>')) {
    html = html.replace('</body>', `${scriptTag}</body>`);
  } else {
    html += scriptTag;
  }

  return html;
}

// Course detail/player route
app.get('/courses/:slug', (_req: Request, res: Response) => {
  try {
    const fullPath = path.join(frontendRoot, 'courses/player.html');
    const html = fs.readFileSync(fullPath, 'utf-8');
    res.type('html').send(html);
  } catch (err) {
    console.error('Failed to serve course player:', err);
    res.status(500).send('Unable to load course player');
  }
});

for (const [routePath, relativeHtmlPath] of Object.entries(screenRoutes)) {
  app.get(routePath, (_req: Request, res: Response) => {
    try {
      const html = renderFrontendScreen(relativeHtmlPath, routePath);
      res.type('html').send(html);
    } catch (err) {
      console.error(`Failed to serve ${relativeHtmlPath}:`, err);
      res.status(500).send('Unable to load screen');
    }
  });
}

app.listen(PORT, HOST, () => {
  console.log(`Shakthi Sena running at http://${HOST}:${PORT}`);
});
