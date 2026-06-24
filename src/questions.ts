import { Framework, Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    nodeId: 0,
    title: 'The Hallway Post',
    shortTitle: 'Hallway Post',
    frameworkPair: ['Care', 'Justice'],
    scenario:
      'Between periods, you notice students gathered around a phone, laughing at a post that targets a student in your school. The student being mocked is nearby and looks embarrassed. What do you do first?',
    options: [
      {
        letter: 'A',
        type: 'Care',
        text: 'Check in privately with the targeted student first and make sure they feel supported before addressing the wider issue.',
      },
      {
        letter: 'B',
        type: 'Justice',
        text: 'Stop the sharing immediately and make it clear that online harassment violates school expectations.',
      },
    ],
  },
  {
    id: 2,
    nodeId: 1,
    title: 'The Full-Day Phone Ban',
    shortTitle: 'Phone Ban',
    frameworkPair: ['Care', 'Critique'],
    scenario:
      'Ontario schools are debating whether phone restrictions should go beyond class time and apply across the whole school day. What concern comes to mind first?',
    options: [
      {
        letter: 'A',
        type: 'Care',
        text: 'Some students rely on phones to contact family, manage anxiety, or feel safe, so I worry about vulnerable students being overlooked.',
      },
      {
        letter: 'B',
        type: 'Critique',
        text: 'The same ban may not affect all students equally, especially students who rely on devices for translation, access, caregiving, or connection.',
      },
    ],
  },
  {
    id: 3,
    nodeId: 2,
    title: 'The Full-Day Phone Ban',
    shortTitle: 'Phone Ban',
    frameworkPair: ['Justice', 'Profession'],
    scenario:
      'Ontario schools are debating whether phone restrictions should go beyond class time and apply across the whole school day. What concern comes to mind first?',
    options: [
      {
        letter: 'A',
        type: 'Justice',
        text: 'If the rule exists, it needs to be clear and consistently enforced, or students will experience it as unfair.',
      },
      {
        letter: 'B',
        type: 'Profession',
        text: 'I need clear guidance on exceptions, documentation, family communication, and what teachers are expected to do day to day.',
      },
    ],
  },
  {
    id: 4,
    nodeId: 3,
    title: 'The Student Who Needs Their Phone',
    shortTitle: 'Phone Exception',
    frameworkPair: ['Care', 'Profession'],
    scenario:
      'A student asks to keep their phone because they are overwhelmed and may need to text a parent or guardian. This goes against the class phone rule. What do you do?',
    options: [
      {
        letter: 'A',
        type: 'Care',
        text: 'Give the student a supported moment to regulate, because their immediate emotional safety matters.',
      },
      {
        letter: 'B',
        type: 'Profession',
        text: 'Follow the school support process so the student’s needs are addressed in a documented and appropriate way.',
      },
    ],
  },
  {
    id: 5,
    nodeId: 4,
    title: 'The Student Who Needs Their Phone',
    shortTitle: 'Phone Exception',
    frameworkPair: ['Justice', 'Critique'],
    scenario:
      'A student asks to keep their phone because they are overwhelmed and may need to text a parent or guardian. This goes against the class phone rule. What do you do?',
    options: [
      {
        letter: 'A',
        type: 'Justice',
        text: 'Check what formal supports or accommodations are in place so the response is fair and transparent.',
      },
      {
        letter: 'B',
        type: 'Critique',
        text: 'Ask what about the school environment is making the student feel they need outside contact to get through the day.',
      },
    ],
  },
  {
    id: 6,
    nodeId: 5,
    title: 'The Staff Room Debate',
    shortTitle: 'Staff Debate',
    frameworkPair: ['Justice', 'Critique'],
    scenario:
      'Teachers are debating whether phone problems are mainly about student discipline, mental health, or social media culture. Which point do you make?',
    options: [
      {
        letter: 'A',
        type: 'Justice',
        text: 'Students need clear, shared expectations so phone rules do not change depending on the teacher or classroom.',
      },
      {
        letter: 'B',
        type: 'Critique',
        text: 'We should examine which students are disciplined most often and whether our phone rules reinforce existing inequities.',
      },
    ],
  },
  {
    id: 7,
    nodeId: 6,
    title: 'The Staff Room Debate',
    shortTitle: 'Staff Debate',
    frameworkPair: ['Care', 'Profession'],
    scenario:
      'Teachers are debating whether phone problems are mainly about student discipline, mental health, or social media culture. Which point do you make?',
    options: [
      {
        letter: 'A',
        type: 'Care',
        text: 'If we only focus on punishment, we may miss the loneliness, anxiety, or peer pressure underneath the behaviour.',
      },
      {
        letter: 'B',
        type: 'Profession',
        text: 'Any response needs to align with school policy, professional responsibilities, and what teachers can realistically implement.',
      },
    ],
  },
  {
    id: 8,
    nodeId: 7,
    title: 'The New Phone Policy',
    shortTitle: 'Phone Policy',
    frameworkPair: ['Profession', 'Care'],
    scenario:
      'You are reviewing your school’s new phone policy. It promises fewer distractions, but the details are still vague. What worries you most?',
    options: [
      {
        letter: 'A',
        type: 'Profession',
        text: 'Teachers need clearer direction on storage, refusals, documentation, family contact, and when to involve admin.',
      },
      {
        letter: 'B',
        type: 'Care',
        text: 'The policy may be too rigid to respond well to students with anxiety, family responsibilities, or other individual needs.',
      },
    ],
  },
  {
    id: 9,
    nodeId: 8,
    title: 'The New Phone Policy',
    shortTitle: 'Phone Policy',
    frameworkPair: ['Justice', 'Critique'],
    scenario:
      'You are reviewing your school’s new phone policy. It promises fewer distractions, but the details are still vague. What worries you most?',
    options: [
      {
        letter: 'A',
        type: 'Justice',
        text: 'If some staff enforce it and others ignore it, students will see the policy as inconsistent and unfair.',
      },
      {
        letter: 'B',
        type: 'Critique',
        text: 'The policy may focus too much on control and not enough on helping students understand why platforms are so hard to put down.',
      },
    ],
  },
  {
    id: 10,
    nodeId: 9,
    title: 'The Cafeteria Photo',
    shortTitle: 'Cafeteria Photo',
    frameworkPair: ['Care', 'Justice'],
    scenario:
      'A student-run account posts a photo of a student eating alone with a cruel caption. By lunch, many students have seen it. What is your first move?',
    options: [
      {
        letter: 'A',
        type: 'Care',
        text: 'Find the targeted student, check in privately, and make sure they are not dealing with the harm alone.',
      },
      {
        letter: 'B',
        type: 'Justice',
        text: 'Identify who posted or circulated it and begin a fair response so the harm is not ignored.',
      },
    ],
  },
  {
    id: 11,
    nodeId: 10,
    title: 'The Cafeteria Photo',
    shortTitle: 'Cafeteria Photo',
    frameworkPair: ['Profession', 'Critique'],
    scenario:
      'A student-run account posts a photo of a student eating alone with a cruel caption. By lunch, many students have seen it. What is your first move?',
    options: [
      {
        letter: 'A',
        type: 'Profession',
        text: 'Document what happened, notify the appropriate staff member or admin, and follow the school’s reporting process.',
      },
      {
        letter: 'B',
        type: 'Critique',
        text: 'Use the incident to open a conversation about humiliation, social power, and why some students become targets online.',
      },
    ],
  },
  {
    id: 12,
    nodeId: 11,
    title: 'The Group Chat Spiral',
    shortTitle: 'Group Chat',
    frameworkPair: ['Critique', 'Profession'],
    scenario:
      'You learn that a class group chat has become a place where students are excluding peers, spreading rumours, and pressuring classmates to stay constantly online. What do you do first?',
    options: [
      {
        letter: 'A',
        type: 'Critique',
        text: 'Ask what peer hierarchies, school culture, and platform design are making this behaviour feel normal or rewarding.',
      },
      {
        letter: 'B',
        type: 'Profession',
        text: 'Gather what has been reported, document the concern, and involve the appropriate school staff through the established process.',
      },
    ],
  },
  {
    id: 13,
    nodeId: 12,
    title: 'The Group Chat Spiral',
    shortTitle: 'Group Chat',
    frameworkPair: ['Care', 'Justice'],
    scenario:
      'You learn that a class group chat has become a place where students are excluding peers, spreading rumours, and pressuring classmates to stay constantly online. What do you do first?',
    options: [
      {
        letter: 'A',
        type: 'Care',
        text: 'Talk to the students most affected first so you understand the emotional impact and who needs support right away.',
      },
      {
        letter: 'B',
        type: 'Justice',
        text: 'Make sure the students involved are held to the same expectations, whether they posted, shared, encouraged, or stayed silent.',
      },
    ],
  },
  {
    id: 14,
    nodeId: 13,
    title: 'The Hallway Crackdown',
    shortTitle: 'Crackdown',
    frameworkPair: ['Justice', 'Profession'],
    scenario:
      'Your school is considering stricter hallway monitoring for phone use during the day. Staff would be expected to report more incidents. What is your reaction?',
    options: [
      {
        letter: 'A',
        type: 'Justice',
        text: 'If it helps apply the same expectations across classrooms and common spaces, it could reduce uneven enforcement.',
      },
      {
        letter: 'B',
        type: 'Profession',
        text: 'Before supporting it, I would want clarity about staff roles, documentation, privacy, supervision, and family communication.',
      },
    ],
  },
  {
    id: 15,
    nodeId: 14,
    title: 'The Screenshot Rumour',
    shortTitle: 'Screenshot',
    frameworkPair: ['Care', 'Profession'],
    scenario:
      'A student tells you that an embarrassing screenshot of them is being shared around, but nobody will show you the original post. What do you do first?',
    options: [
      {
        letter: 'A',
        type: 'Care',
        text: 'Focus first on the student who is being targeted and make sure they have immediate support.',
      },
      {
        letter: 'B',
        type: 'Profession',
        text: 'Begin documenting what you know, who reported it, and what has been shared so the concern can be addressed properly.',
      },
    ],
  },
  {
    id: 16,
    nodeId: 15,
    title: 'The Hallway Crackdown',
    shortTitle: 'Crackdown',
    frameworkPair: ['Care', 'Critique'],
    scenario:
      'Your school is considering stricter hallway monitoring for phone use during the day. Staff would be expected to report more incidents. What is your reaction?',
    options: [
      {
        letter: 'A',
        type: 'Care',
        text: 'I worry students will feel constantly watched, which could damage trust between students and staff.',
      },
      {
        letter: 'B',
        type: 'Critique',
        text: 'I worry increased monitoring often ends up targeting some students more than others, even when the rule looks neutral.',
      },
    ],
  },
  {
    id: 17,
    nodeId: 16,
    title: 'The Parent Pushback',
    shortTitle: 'Parent Pushback',
    frameworkPair: ['Care', 'Critique'],
    scenario:
      'At a school meeting, some parents want phones banned completely. Students argue they need phones for safety, communication, and access. How do you approach the conversation?',
    options: [
      {
        letter: 'A',
        type: 'Care',
        text: 'Begin by naming everyone’s underlying concerns: safety, stress, belonging, connection, and trust.',
      },
      {
        letter: 'B',
        type: 'Critique',
        text: 'Raise the concern that blanket restrictions may affect students differently depending on family, language, access, and support needs.',
      },
    ],
  },
  {
    id: 18,
    nodeId: 17,
    title: 'The Parent Pushback',
    shortTitle: 'Parent Pushback',
    frameworkPair: ['Profession', 'Justice'],
    scenario:
      'At a school meeting, some parents want phones banned completely. Students argue they need phones for safety, communication, and access. How do you approach the conversation?',
    options: [
      {
        letter: 'A',
        type: 'Profession',
        text: 'Explain the school’s current expectations, the rationale behind them, and how staff are expected to apply them.',
      },
      {
        letter: 'B',
        type: 'Justice',
        text: 'Focus on building shared expectations that students, families, and staff can understand and apply consistently.',
      },
    ],
  },
  {
    id: 19,
    nodeId: 18,
    title: 'The Teacher Double Standard',
    shortTitle: 'Double Standard',
    frameworkPair: ['Justice', 'Care'],
    scenario:
      'You notice a colleague regularly checking social media during staff meetings and sometimes while students are working independently. What do you do?',
    options: [
      {
        letter: 'A',
        type: 'Justice',
        text: 'If students are expected to follow phone rules, adults need to be accountable to shared norms too.',
      },
      {
        letter: 'B',
        type: 'Care',
        text: 'Check in privately first. There may be stress, family concerns, or something else going on that you do not know about.',
      },
    ],
  },
  {
    id: 20,
    nodeId: 19,
    title: 'The Teacher Double Standard',
    shortTitle: 'Double Standard',
    frameworkPair: ['Critique', 'Profession'],
    scenario:
      'You notice a colleague regularly checking social media during staff meetings and sometimes while students are working independently. What do you do?',
    options: [
      {
        letter: 'A',
        type: 'Critique',
        text: 'Use it as a reminder that digital distraction is not just a student problem; platforms are designed to capture everyone’s attention.',
      },
      {
        letter: 'B',
        type: 'Profession',
        text: 'Approach it through professional responsibility: educators are expected to model the habits and boundaries we ask of students.',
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
      'You notice the emotional and relational harm behind phone and social media conflicts. You focus on student dignity, belonging, and trust.',
    strength:
      'You help students feel seen and supported before problems become only disciplinary issues.',
    risk:
      'You may sometimes soften expectations so much that accountability becomes unclear.',
    motto: 'Start with the student, then solve the problem.',
    color: '#5727F5',
    image: '/src/assets/images/care_1782169101116.jpg',
  },
  Justice: {
    name: 'The Fairness Firewall',
    lens: 'Justice',
    tagline: '',
    description:
      'You look for clear expectations, fair processes, and responses that students can understand and trust.',
    strength:
      'You make rules feel predictable instead of random, personal, or biased.',
    risk:
      'You may sometimes treat sameness as fairness, even when students need different supports.',
    motto: 'A rule only works if students can trust it.',
    color: '#3b82f6',
    image: '/src/assets/images/justice_1782169101116.jpg',
  },
  Critique: {
    name: 'The Glitch Finder',
    lens: 'Critique',
    tagline: '',
    description:
      'You look beneath the surface of phone and social media problems to ask who is harmed, who benefits, and what systems shape student behaviour.',
    strength:
      'You notice inequities, power dynamics, platform design, and school culture patterns that others may miss.',
    risk:
      'You may sometimes analyze the system so deeply that immediate action feels delayed.',
    motto: 'Look at the system before blaming the student.',
    color: '#14b8a6',
    image: '/src/assets/images/critique_1782169101116.jpg',
  },
  Profession: {
    name: 'The Lanyard Guardian',
    lens: 'Profession',
    tagline: '',
    description:
      'You focus on responsible educator judgment: policy, documentation, communication, privacy, and role clarity.',
    strength:
      'You bring steadiness and reliability when phone and social media issues become messy.',
    risk:
      'You may sometimes lean on procedure before fully understanding the human or systemic context.',
    motto: 'Clear process protects everyone.',
    color: '#f59e0b',
    image: '/src/assets/images/profession_1782169101116.jpg',
  },
};

