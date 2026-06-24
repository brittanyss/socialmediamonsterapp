import { Framework, Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    nodeId: 0,
    title: 'The Morning Doom-Scroll',
    shortTitle: 'Doom-Scroll',
    scenario:
      'You walk into the hallway and see a group of students huddled over a phone, laughing at a viral post that’s clearly targeting a classmate. What’s your first move?',
    options: [
      {
        letter: 'A',
        type: 'Care',
        text: 'Pull the targeted student aside to see if they’re okay and offer them a safe space to talk.',
      },
      {
        letter: 'B',
        type: 'Justice',
        text: 'Remind the group of the school’s “Acceptable Use Policy” and the consequences for cyberbullying.',
      },
    ],
  },

  // Depth 1: duplicates are siblings, so users can only see one copy.
  {
    id: 2,
    nodeId: 1,
    title: 'The “Wi-Fi Blackout” Plan',
    shortTitle: 'Wi-Fi Blackout',
    scenario:
      'The Principal suggests a “Digital Dark Age”—cutting off all student Wi-Fi to stop the Monster. Your thoughts?',
    options: [
      {
        letter: 'A',
        type: 'Care',
        text: 'I worry this will cut off students who rely on their phones for emotional support or checking in with family.',
      },
      {
        letter: 'B',
        type: 'Critique',
        text: 'This will only hurt students who can’t afford their own data plans, creating a “tech gap” in the classroom.',
      },
    ],
  },
  {
    id: 3,
    nodeId: 2,
    title: 'The “Wi-Fi Blackout” Plan',
    shortTitle: 'Wi-Fi Blackout',
    scenario:
      'The Principal suggests a “Digital Dark Age”—cutting off all student Wi-Fi to stop the Monster. Your thoughts?',
    options: [
      {
        letter: 'A',
        type: 'Justice',
        text: 'As long as the ban is applied to every single student equally with no exceptions, I can support it.',
      },
      {
        letter: 'B',
        type: 'Profession',
        text: 'I need to know the specific implementation steps so I can explain the new rules clearly to parents on Monday.',
      },
    ],
  },

  // Depth 2.
  {
    id: 4,
    nodeId: 3,
    title: 'The Monster Mutation',
    shortTitle: 'Mutation',
    scenario:
      'A student asks for a “Special Spell” — an exception to use their phone because they are managing high anxiety and need to message home. What do you do?',
    options: [
      {
        letter: 'A',
        type: 'Care',
        text: 'Grant the exception immediately — their mental health and sense of safety are the top priority.',
      },
      {
        letter: 'B',
        type: 'Profession',
        text: 'Follow the established school procedure for “Medical Accommodations” to ensure I’m acting within my professional role.',
      },
    ],
  },
  {
    id: 5,
    nodeId: 4,
    title: 'The Monster Mutation',
    shortTitle: 'Mutation',
    scenario:
      'A student asks for a “Special Spell” — an exception to use their phone because they are managing high anxiety and need to message home. What do you do?',
    options: [
      {
        letter: 'A',
        type: 'Justice',
        text: 'Check if they have an official IEP or medical documentation so the process remains fair for all students.',
      },
      {
        letter: 'B',
        type: 'Critique',
        text: 'Use this as a chance to talk to the class about why the school environment is so stressful in the first place.',
      },
    ],
  },
  {
    id: 6,
    nodeId: 5,
    title: 'The Staff Room Debate',
    shortTitle: 'Staff Debate',
    scenario:
      'The teachers are arguing about how to “Ban-ish” the Monster. Which argument do you find yourself making?',
    options: [
      {
        letter: 'A',
        type: 'Justice',
        text: '“We need a clear, step-by-step discipline ladder so every student knows exactly what to expect.”',
      },
      {
        letter: 'B',
        type: 'Critique',
        text: '“We need to look at which students are being punished most often by these rules and why.”',
      },
    ],
  },
  {
    id: 7,
    nodeId: 6,
    title: 'The Staff Room Debate',
    shortTitle: 'Staff Debate',
    scenario:
      'The teachers are arguing about how to “Ban-ish” the Monster. Which argument do you find yourself making?',
    options: [
      {
        letter: 'A',
        type: 'Care',
        text: '“We need to focus on repairing the trust between students and teachers that the Monster destroyed.”',
      },
      {
        letter: 'B',
        type: 'Profession',
        text: '“We need to ensure our plan aligns with the Ministry’s latest directives and our professional standards.”',
      },
    ],
  },

  // Depth 3.
  {
    id: 8,
    nodeId: 7,
    title: 'The Final Spell Check',
    shortTitle: 'Spell Check',
    scenario:
      'You’re looking over the school’s new “Ban-ish Blueprint.” What is your biggest concern?',
    options: [
      {
        letter: 'A',
        type: 'Profession',
        text: 'That the plan is too vague and doesn’t provide enough practical guidance for daily classroom management.',
      },
      {
        letter: 'B',
        type: 'Care',
        text: 'That the plan is too strict and doesn’t show enough compassion for individual student needs.',
      },
    ],
  },
  {
    id: 9,
    nodeId: 8,
    title: 'The Final Spell Check',
    shortTitle: 'Spell Check',
    scenario:
      'You’re looking over the school’s new “Ban-ish Blueprint.” What is your biggest concern?',
    options: [
      {
        letter: 'A',
        type: 'Justice',
        text: 'That some teachers won’t enforce it, which makes the rules feel fake and inconsistent.',
      },
      {
        letter: 'B',
        type: 'Critique',
        text: 'That the plan is just another way to monitor and police students rather than educating them.',
      },
    ],
  },
  {
    id: 10,
    nodeId: 9,
    title: 'The Lunchroom Leak',
    shortTitle: 'Lunch Leak',
    scenario:
      'A “spotted” account just posted a photo of a student eating alone with a mean caption. Everyone in the cafeteria is staring at their screens. What’s your move?',
    options: [
      {
        letter: 'A',
        type: 'Care',
        text: 'Go sit with the student immediately to offer support and make sure they feel seen and valued.',
      },
      {
        letter: 'B',
        type: 'Justice',
        text: 'Identify the student who posted it and ensure they face the standard school suspension for digital harassment.',
      },
    ],
  },
  {
    id: 11,
    nodeId: 10,
    title: 'The Lunchroom Leak',
    shortTitle: 'Lunch Leak',
    scenario:
      'A “spotted” account just posted a photo of a student eating alone with a mean caption. Everyone in the cafeteria is staring at their screens. What’s your move?',
    options: [
      {
        letter: 'A',
        type: 'Profession',
        text: 'Immediately notify the school’s digital safety lead to trigger the Rapid Response social media incident protocol.',
      },
      {
        letter: 'B',
        type: 'Critique',
        text: 'Host a cafeteria chat about how these accounts use shame as a tool for social power and who really gets targeted.',
      },
    ],
  },
  {
    id: 12,
    nodeId: 11,
    title: 'The AI “Cheat-Code” Crisis',
    shortTitle: 'AI Crisis',
    scenario:
      'You find out half the class is using a new “Monster AI” app to generate their homework answers. How do you respond?',
    options: [
      {
        letter: 'A',
        type: 'Critique',
        text: 'Question if our current assignments are too focused on “compliance” and if that’s why students are using AI to bypass them.',
      },
      {
        letter: 'B',
        type: 'Profession',
        text: 'Update the classroom’s professional “Standards of Practice” to clearly define the ethical boundaries of AI use in school.',
      },
    ],
  },
  {
    id: 13,
    nodeId: 12,
    title: 'The AI “Cheat-Code” Crisis',
    shortTitle: 'AI Crisis',
    scenario:
      'You find out half the class is using a new “Monster AI” app to generate their homework answers. How do you respond?',
    options: [
      {
        letter: 'A',
        type: 'Care',
        text: 'Talk to the students privately to understand the stress or pressure that made them feel like they couldn’t do the work themselves.',
      },
      {
        letter: 'B',
        type: 'Justice',
        text: 'Give every student who used the app a zero and enforce the academic integrity policy consistently for everyone.',
      },
    ],
  },

  // Node 13 and node 15 are never on the same route.
  {
    id: 14,
    nodeId: 13,
    title: 'The Surveillance Spell',
    shortTitle: 'Surveillance',
    scenario:
      'The school wants to install new “Smart Cameras” that use AI to detect who is holding a phone in the hallways. Your take?',
    options: [
      {
        letter: 'A',
        type: 'Justice',
        text: 'As long as the data is used strictly to enforce the existing phone ban and no one is “above” the rules, it’s fine.',
      },
      {
        letter: 'B',
        type: 'Profession',
        text: 'I need to see the legal privacy audit to ensure these cameras comply with provincial student data protection laws.',
      },
    ],
  },

  // This is only here because some older PathwayMap versions route node 6 to node 14.
  // It is unique, so it cannot duplicate another scenario on the path.
  {
    id: 15,
    nodeId: 14,
    title: 'The Screenshot Rumour',
    shortTitle: 'Screenshot',
    scenario:
      'A student says an embarrassing screenshot is being passed around, but no one will show you the original post. What do you do first?',
    options: [
      {
        letter: 'A',
        type: 'Care',
        text: 'Check in privately with the student being discussed and make sure they have immediate support.',
      },
      {
        letter: 'B',
        type: 'Profession',
        text: 'Follow the school’s reporting process and document what has been shared, by whom, and when.',
      },
    ],
  },

  {
    id: 16,
    nodeId: 15,
    title: 'The Surveillance Spell',
    shortTitle: 'Surveillance',
    scenario:
      'The school wants to install new “Smart Cameras” that use AI to detect who is holding a phone in the hallways. Your take?',
    options: [
      {
        letter: 'A',
        type: 'Care',
        text: 'I’m worried this will make students feel constantly watched and damage the trust we’ve worked hard to build.',
      },
      {
        letter: 'B',
        type: 'Critique',
        text: 'I’m concerned about how this surveillance might disproportionately target or over-police certain groups of students.',
      },
    ],
  },
  {
    id: 17,
    nodeId: 16,
    title: 'The Family Face-Off',
    shortTitle: 'Family Face-Off',
    scenario:
      'A group of angry parents is demanding that the school ban phones entirely, but students say they need them for safety. How do you lead the meeting?',
    options: [
      {
        letter: 'A',
        type: 'Care',
        text: 'Focus on the heart of the issue: how do we make everyone feel safe and connected without the digital drama?',
      },
      {
        letter: 'B',
        type: 'Critique',
        text: 'Point out that a total ban might unfairly hurt students who use their phones as their only way to access the internet.',
      },
    ],
  },
  {
    id: 18,
    nodeId: 17,
    title: 'The Family Face-Off',
    shortTitle: 'Family Face-Off',
    scenario:
      'A group of angry parents is demanding that the school ban phones entirely, but students say they need them for safety. How do you lead the meeting?',
    options: [
      {
        letter: 'A',
        type: 'Profession',
        text: 'Present the Ministry of Education’s current policy directives and explain how the school will professionally align with them.',
      },
      {
        letter: 'B',
        type: 'Justice',
        text: 'Propose a democratic vote where all stakeholders — students, parents, and staff — have an equal say in the final rule.',
      },
    ],
  },
  {
    id: 19,
    nodeId: 18,
    title: 'The Mirror Monster',
    shortTitle: 'Mirror Monster',
    scenario:
      'You notice a fellow teacher is constantly scrolling their own social media during staff meetings and class time. What do you do?',
    options: [
      {
        letter: 'A',
        type: 'Justice',
        text: 'Bring it up in the meeting: if we expect students to follow a “Ban-ish Plan,” then the same rules must apply to the adults.',
      },
      {
        letter: 'B',
        type: 'Care',
        text: 'Check in with them over coffee to see if they’re okay — maybe they’re going through a tough time and are doom-scrolling for comfort.',
      },
    ],
  },
  {
    id: 20,
    nodeId: 19,
    title: 'The Mirror Monster',
    shortTitle: 'Mirror Monster',
    scenario:
      'You notice a fellow teacher is constantly scrolling their own social media during staff meetings and class time. What do you do?',
    options: [
      {
        letter: 'A',
        type: 'Critique',
        text: 'Use it as a talking point about how Monster algorithms are designed to hook everyone, regardless of their age or power status.',
      },
      {
        letter: 'B',
        type: 'Profession',
        text: 'Remind them of our professional Code of Ethics and the importance of modeling the behavior we expect from our students.',
      },
    ],
  },
];

export const RESULTS_STYLES: Record<
  Framework,
  {
    name: string;
    lens: string;
    tagline: string;
    description: string;
    strength: string;
    risk: string;
    motto: string;
    color: string;
    image: string;
  }
> = {
  Care: {
    name: 'The Signal Keeper',
    lens: 'Care',
    tagline: '',
    description:
      'You notice who is hurting, who is isolated, and who needs relational safety before any rule can be meaningful.',
    strength:
      'You build trust quickly and keep student dignity at the centre of your leadership.',
    risk:
      'You may sometimes soften expectations so much that accountability becomes unclear.',
    motto: 'Start with the person, then solve the problem.',
    color: '#5727F5',
    image: '/src/assets/images/care_1782169101116.jpg',
  },
  Justice: {
    name: 'The Fairness Firewall',
    lens: 'Justice',
    tagline: '',
    description:
      'You look for clear rules, shared expectations, and consequences that apply consistently across the school community.',
    strength:
      'You make expectations visible and help students trust that decisions are not random or biased.',
    risk:
      'You may sometimes treat sameness as fairness, even when students need different supports.',
    motto: 'A rule only works if everyone can trust it.',
    color: '#3b82f6',
    image: '/src/assets/images/justice_1782169101116.jpg',
  },
  Critique: {
    name: 'The Glitch Finder',
    lens: 'Critique',
    tagline: '',
    description:
      'You look beneath the surface to ask who benefits, who is harmed, and which hidden structures shape the problem.',
    strength:
      'You notice inequities and power patterns that others might overlook.',
    risk:
      'You may sometimes analyze the system so deeply that immediate action feels delayed.',
    motto: 'Find the glitch before blaming the player.',
    color: '#14b8a6',
    image: '/src/assets/images/critique_1782169101116.jpg',
  },
  Profession: {
    name: 'The Lanyard Guardian',
    lens: 'Profession',
    tagline: '',
    description:
      'You focus on acting responsibly within your role, following proper procedures, and keeping the school response organized.',
    strength:
      'You bring clarity, documentation, and reliability when situations get chaotic.',
    risk:
      'You may sometimes rely on procedure before fully understanding the human or systemic context.',
    motto: 'When the hallway gets chaotic, follow the blueprint.',
    color: '#f59e0b',
    image: '/src/assets/images/profession_1782169101116.jpg',
  },
};
