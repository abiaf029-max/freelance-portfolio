// Edit this file to personalise the whole site.
export const profile = {
  name: 'Abia Fatima',
  title: 'Python & C++ Developer | Software Solutions',
  tagline: 'I turn complex problems into simple, practical software.',
  email: 'abiaf029@gmail.com',
  whatsapp: '92 345 8133072', // country code + number, digits only
  github: 'https://github.com/abiaf029-max',
  linkedin: 'https://www.linkedin.com/in/abia-fatima-000bb73b5',
  formEndpoint: 'https://formspree.io/f/xdezzlzy' // e.g. https://formspree.io/f/xxxx (empty = demo mode)
}

export const links = ['Home', 'About', 'Services', 'Projects', 'Skills', 'Contact']

export const services = [
  { title: 'Python development', text: 'Scripts that take repetitive work off your plate.', items: ['Custom scripts and automation', 'File processing', 'Data handling', 'Bug fixing'] },
  { title: 'C++ development', text: 'Focused programs where logic and speed matter.', items: ['Console applications', 'Data structures and algorithms', 'Sorting and searching', 'Debugging'] },
  { title: 'Custom software', text: 'Small tools shaped around how you already work.', items: ['Small management systems', 'Calculators', 'Productivity tools', 'Basic business applications'] }
]


// status: 'Planned', 'In progress' or 'Completed'. Paste a repo URL into repo.

export const projects = [
  {
    title: 'Smart Factory Job Scheduling Optimizer',
    lang: 'C++',
    status: 'In progress',
    repo: '',
    problem: 'Poor job ordering leaves machines idle and deadlines missed.',
    solution: 'A scheduler that ranks jobs and assigns them to available machines.',
    tech: ['C++', 'Heaps', 'Priority queues'],
    features: [
      'Job scheduling',
      'Machine allocation',
      'Performance analysis'
    ]
  },

  {
    title: 'Python Weather Application',
    lang: 'Python',
    status: 'Planned',
    repo: '',
    problem: 'Raw weather data is hard to read quickly.',
    solution: 'An app that fetches, processes and presents conditions clearly.',
    tech: ['Python', 'Data processing'],
    features: [
      'Weather information',
      'Processed summaries',
      'User-friendly interface'
    ]
  },

  {
    title: 'Student Management System',
    lang: 'Python',
    status: 'Planned',
    repo: '',
    problem: 'Records kept in scattered sheets are easy to lose or duplicate.',
    solution: 'One structured place to manage every student record.',
    tech: ['Python', 'MySQL'],
    features: [
      'Add, update and delete',
      'Search',
      'Structured storage'
    ]
  },

  {
    title: 'Smart File Organizer',
    lang: 'Python',
    status: 'Completed',
    repo: 'https://github.com/abiaf029-max/python-file-organizer',
    problem: 'Manually sorting files into folders wastes time and makes file management difficult.',
    solution: 'A desktop application that automatically organizes files into categories based on their extensions, with a preview and user confirmation before moving them.',
    tech: ['Python', 'Tkinter', 'pathlib', 'shutil'],
    features: [
      'Automatic file categorization',
      'Graphical folder selection',
      'Preview before organizing',
      'Duplicate filename protection',
      'Activity log and organization summary',
      'Error handling'
    ]
  }
];

// Replace [Level] with an honest one, e.g. 'Learning' or 'Comfortable'.
export const skills = {
  Programming: [['Python', '[Level]'], ['C++', '[Level]']],
  'Core concepts': [['Data structures', '[Level]'], ['Algorithms', '[Level]'], ['Object-oriented programming', '[Level]'], ['Problem solving', '[Level]']],
  Tools: [['VS Code', '[Level]'], ['Git', '[Level]'], ['GitHub', '[Level]'], ['MySQL', '[Level]']]
}

export const steps = [
  ['Understand the problem', 'We talk through what you need and what success looks like.'],
  ['Plan the solution', 'You get a clear scope, price and timeline before work starts.'],
  ['Develop and test', 'I build in small stages and share progress for feedback.'],
  ['Deliver the project', 'You receive the code and simple instructions for running it.']
]
