const fs = require('fs');

const srcPath = 'd:/emperor ss/BotDeck home page (1).html';
const outPath = 'd:/emperor ss/emperor-animated-home.html';

let html = fs.readFileSync(srcPath, 'utf8');

// Replace outer title, loading placeholder & dark background
html = html.replace(/<title>BotDeck home page<\/title>/g, '<title>Emperor Smart Solution</title>');
html = html.replace(/Loading BotDeck home page\.\.\./g, 'Loading Emperor Smart Solution...');
html = html.replace(/background:\s*#faf9f5/gi, 'background: #090A0D; color: #FFFFFF');

const templateRegex = /(<script type="__bundler\/template">)([\s\S]*?)(<\/script>)/;
const match = html.match(templateRegex);
if (!match) {
  console.error('Could not find __bundler/template');
  process.exit(1);
}

let unpacked = JSON.parse(match[2].trim());

// Ordered longest-first replacements so every BotDeck phrase is cleanly replaced with Emperor Smart Solution content
const replacements = [
  ['You host nothing and forward nothing. Share your checkout page, get paid through Razorpay or straight to your UPI, and BotDeck lets the right people in.',
   'From rapid MVP prototyping to mission-critical enterprise platforms, Emperor Smart Solution architects scalable software, AI agents, and cloud infrastructure.'],
  ['Charge for your channel or group. BotDeck takes the payment, sends the invite and handles renewals.',
   'Engineering intelligent digital systems, custom software, and autonomous AI workflows for modern enterprises.'],
  ['Write once and everyone gets their own name. See who tapped which button. Sending stays within Telegram’s limits.',
   'Unified engineering teams, automated CI/CD pipelines, and real-time telemetry across web, mobile, and cloud.'],
  ['It answers questions and guides people to the right VIP plan. Included in Growth, and in the 7-day trial.',
   'Autonomous multi-agent workflows, enterprise RAG pipelines, and custom LLM integrations tailored to your data.'],
  ['Your members are already on Telegram. Open the door and let them pay.',
   'Partner with Emperor Smart Solution to architect, scale, and launch your next digital product.'],
  ['We confirm your phone number with a free code on Telegram before the trial starts.',
   'Book a discovery call with our engineering leads to scope your architecture and roadmap.'],
  ['Your whole team answers from one place, with private notes on each subscriber.',
   'Dedicated full-stack squads collaborating with transparent sprints and live staging previews.'],
  ['Set what happens when someone sends a keyword, types a command or taps a button.',
   'Event-driven microservices, REST & GraphQL APIs, and resilient cloud-native backends.'],
  ['New members prove they’re real before they post, so spam bots stay out.',
   'Automated end-to-end testing, security audits, and zero-downtime deployments.'],
  ['A hosted checkout for each plan, with Razorpay, UPI or a QR code.',
   'Custom web & mobile platforms built with Next.js, React, Node.js, and Python.'],
  ['Greet people who ask to join, qualify them, then let them in.',
   'Intuitive UI/UX design systems and high-conversion digital experiences.'],
  ['Renewal reminders go out on time. Expired members leave cleanly.',
   '24/7 cloud monitoring, auto-scaling, and proactive incident response.'],
  ['The BotDeck robot handing a glowing key pass to a new member, beside an hourglass',
   'Emperor Smart Solution enterprise engineering illustration'],
  ['The BotDeck robot welcoming a queue of members through a chat bubble doorway',
   'Emperor Smart Solution digital transformation illustration'],
  ['The BotDeck robot waving in front of a crowd of members',
   'Emperor Smart Solution global engineering team illustration'],
  ['A small blue robot beside a glowing doorway shaped like a chat bubble, holding out a golden entry pass',
   'Emperor Smart Solution AI & software architecture'],
  ['A phone pouring gold coins into a chat bubble under a green tick',
   'Emperor Smart Solution enterprise ROI and delivery'],
  ['Note for the team: Asha renews on Friday.', 'Sprint note: Production release scheduled for Friday.'],
  ['Yes, it’s pinned in the group by evening.', 'Yes, staging environment is live and ready for review.'],
  ['Welcome, Kabir. Tap below to unlock the chat.', 'Welcome to Emperor Smart Solution. Explore our stack.'],
  ['Payment received. Your invite link is ready.', 'Architecture approved. Deployment pipeline initialized.'],
  ['Yes. The weekly calls start from the basics.', 'Yes. We provide end-to-end architecture, build, and support.'],
  ['Hi, Priya here. Sending it now!', 'Hi, Engineering Lead here. Sharing the proposal now!'],
  ['Up to 25 messages a second per bot', '99.99% uptime SLA & enterprise-grade security'],
  ['Hi Asha, this week’s session starts at 7.', 'Module 01: Agentic AI & RAG Pipelines'],
  ['Hi Rohan, this week’s session starts at 7.', 'Module 02: Full-Stack Web & Mobile Apps'],
  ['Hi Meera, this week’s session starts at 7.', 'Module 03: Cloud, DevOps & Security'],
  ['Priya joined, so the AI paused', 'Senior Architect joined the workspace'],
  ['Hey, is this okay for beginners?', 'Can you scale our existing platform?'],
  ['Keywords, commands and buttons', 'APIs, Microservices & Cloud'],
  ['How do I join the VIP group?', 'How do we start a project?'],
  ['Paid by UPI, sent the screenshot', 'API integration tests passed'],
  ['Is the weekly call recorded?', 'Are CI/CD pipelines automated?'],
  ['Free crypto, click fast!!!', 'Legacy bottleneck detected'],
  ['Removed by Group Shield', 'Resolved by QA & Security'],
  ['Can I switch to yearly?', 'Can we add AI agents?'],
  ['Free phone check on Telegram', 'Free architecture consultation'],
  ['Start trial for ₹99', 'Start a Project'],
  ['Pick a plan and pay here.', 'Book a consultation with our team.'],
  ['They pay, and a', 'We design, build,'],
  ['private invite', 'and scale'],
  ['lands in their chat.', 'enterprise software.'],
  ['One person, one', '150+ projects,'],
  ['link, good for', '50+ clients,'],
  ['48 hours.', 'global delivery.'],
  ['Runs while you’re away', 'Built for enterprise scale'],
  ['See every tool', 'Explore services'],
  ['More about: Get paid', 'Explore: AI Solutions'],
  ['More about: Fill the group', 'Explore: Web & Mobile'],
  ['More about: Keep them', 'Explore: Cloud & DevOps'],
  ['Fill the group', 'UI/UX & Product Design'],
  ['First reminder', 'Discovery & Scope'],
  ['24 hours left', 'Architecture & Design'],
  ['Last reminder', 'Agile Engineering'],
  ['Removed, free to rejoin', 'Launch & Scale'],
  ['One desk for the', 'One partner for'],
  ['whole community', 'your entire stack'],
  ['Every DM, shared live', 'Full-stack engineering,'],
  ['New members verified', 'Production-ready code'],
  ['I’m a real person', 'Verified & Audited'],
  ['Hi all, just joined', 'New release deployed'],
  ['An AI sales agent', 'Agentic AI systems'],
  ['that answers DMs', 'that automate'],
  ['day and night,', 'complex workflows,'],
  ['then goes quiet', 'integrate with'],
  ['when you step in.', 'your enterprise data.'],
  ['AI agent is replying', 'AI workflow active'],
  ['And if I want to stop?', 'What about post-launch?'],
  ['Just don’t renew. You can rejoin anytime.', 'We offer 24/7 SLA support and maintenance.'],
  ['Ok, send me the link', 'Let’s schedule a call'],
  ['once, GST included', 'custom scoped'],
  ['Everything in Growth', 'Full-stack & AI included'],
  ['a month + GST', 'flexible engagement'],
  ['Your own Razorpay', 'Dedicated Engineering Team'],
  ['Manual UPI pass', 'Custom UI/UX & Architecture'],
  ['30 broadcasts', 'Weekly Sprint Demos'],
  ['Choose Starter', 'Book Discovery Call'],
  ['24/7 AI sales agent', 'Agentic AI & RAG Integration'],
  ['Business Mode', 'Cloud & DevOps Automation'],
  ['200 broadcasts', '24/7 Monitoring & SLA'],
  ['Choose Growth', 'Explore Enterprise'],
  ['Custom limits', 'Custom Enterprise SLA'],
  ['Choose Enterprise', 'Contact Sales'],
  ['Start your trial', 'Get in Touch'],
  ['TURN YOUR TELEGRAM INTO INCOME', 'YOU IMAGINE IT. WE ENGINEER IT.'],
  ['Turn your Telegram into income', 'You imagine it. We engineer it.'],
  ['UPI and QR', 'Cloud & DevOps'],
  ['Razorpay', 'AWS & Azure'],
  ['Broadcasts', 'AI & Automation'],
  ['Bot flows', 'Custom Software'],
  ['Bot replies', 'Agentic AI'],
  ['Get paid', 'AI Solutions'],
  ['Keep them', 'Cloud & DevOps'],
  ['/vip', '/services'],
  ['Direct messages', 'AI & Automation'],
  ['Join requests', 'Cloud & Mobile'],
  ['Someone types', 'Client requests'],
  ['Group Shield', 'QA & Security'],
  ['Thanks, I’m in', 'Ready to launch'],
  ['BotDeck home page', 'Emperor Smart Solution'],
  ['© 2026 BotDeck', '© 2026 Emperor Smart Solution'],
  ['BotDeck', 'Emperor Smart Solution'],
  ['botdeck.ai', 'emperorsmartsolutions.com'],
  ['botdeck.io', 'emperorsmartsolutions.com'],
  ['hello@botdeck.ai', 'info@emperorsmartsolutions.com'],
  ['support@botdeck.ai', 'info@emperorsmartsolutions.com'],
  // Color theme: Dark Black (#090A0D), Silver (#C8CDD4), White (#FFFFFF), Subtle Gray (#89919D)
  ['background: #fff; color: #000', 'background: #090A0D; color: #FFFFFF'],
  ['background: #fff', 'background: #090A0D'],
  ['background: #ffffff', 'background: #090A0D'],
  ['background:#fff', 'background:#090A0D'],
  ['background: #faf9f5', 'background: #090A0D'],
  ['color: #000', 'color: #FFFFFF'],
  ['color:#000', 'color:#FFFFFF'],
  ['#1467C6', '#C8CDD4'],
  ['#1467c6', '#C8CDD4'],
];

for (const [from, to] of replacements) {
  unpacked = unpacked.split(from).join(to);
}

const newTemplate = JSON.stringify(unpacked).replace(/<\//g, '<\\u002F');
html = html.replace(templateRegex, `$1\n${newTemplate}\n  $3`);

fs.writeFileSync(outPath, html, 'utf8');
console.log('Successfully updated', outPath);
