import React from 'react';
import { 
  Linkedin, 
  Github, 
  Twitter, 
  Mail
} from 'lucide-react';

// Skills data
export const SKILLS = [
  {
    name: 'React',
    bgColorClass: 'bg-blue-100 dark:bg-blue-900/30',
    icon: (
      <svg className="w-10 h-10 text-blue-600 dark:text-blue-400" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 13.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"></path>
        <path d="M12 22.5c-5.52 0-10-4.48-10-10s4.48-10 10-10 10 4.48 10 10-4.48 10-10 10zm0-18c-4.41 0-8 3.59-8 8s3.59 8 8 8 8-3.59 8-8-3.59-8-8-8z"></path>
      </svg>
    )
  },
  {
    name: 'Node.js',
    bgColorClass: 'bg-green-100 dark:bg-green-900/30',
    icon: (
      <svg className="w-10 h-10 text-green-600 dark:text-green-400" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 21.985c-.275 0-.532-.074-.772-.202l-2.439-1.448c-.365-.203-.182-.277-.072-.314.496-.165.588-.201 1.101-.493.056-.037.129-.02.185.017l1.87 1.12c.074.036.166.036.221 0l7.319-4.237c.074-.036.11-.11.11-.202V7.768c0-.091-.036-.165-.11-.201l-7.319-4.219c-.073-.037-.165-.037-.221 0L4.552 7.566c-.073.036-.11.129-.11.201v8.457c0 .073.037.165.11.201l2 1.157c1.082.548 1.762-.095 1.762-.735V8.502c0-.11.091-.221.22-.221h.936c.108 0 .22.092.22.22v8.347c0 1.449-.788 2.294-2.164 2.294-.422 0-.752 0-1.688-.46l-1.925-1.099a1.55 1.55 0 01-.771-1.34V7.786c0-.55.293-1.064.771-1.339l7.316-4.237a1.637 1.637 0 011.544 0l7.317 4.237c.479.274.771.789.771 1.339v8.458c0 .549-.293 1.063-.771 1.34l-7.317 4.236c-.241.11-.516.165-.773.165zm2.256-5.816c-3.21 0-3.87-1.468-3.87-2.714 0-.11.092-.221.22-.221h.954c.11 0 .201.073.201.184.147.971.568 1.449 2.514 1.449 1.54 0 2.202-.35 2.202-1.175 0-.477-.183-.825-2.587-1.063-1.999-.2-3.246-.643-3.246-2.238 0-1.485 1.247-2.366 3.339-2.366 2.347 0 3.503.809 3.649 2.568a.214.214 0 01-.055.165.233.233 0 01-.147.055h-.954a.212.212 0 01-.201-.165c-.22-1.01-.789-1.32-2.292-1.32-1.689 0-1.891.587-1.891 1.027 0 .531.237.696 2.514.99 2.256.293 3.32.715 3.32 2.294-.02 1.615-1.339 2.531-3.67 2.531z"></path>
      </svg>
    )
  },
  {
    name: 'JavaScript',
    bgColorClass: 'bg-yellow-100 dark:bg-yellow-900/30',
    icon: (
      <svg className="w-10 h-10 text-yellow-600 dark:text-yellow-400" viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 3h18v18H3V3zm16.525 13.707c-.131-.821-.666-1.511-2.252-2.155-.552-.259-1.165-.438-1.349-.854-.068-.248-.078-.382-.034-.529.113-.484.687-.629 1.137-.495.293.09.563.315.732.676.775-.507.775-.507 1.316-.844-.203-.314-.304-.451-.439-.586-.473-.528-1.103-.798-2.126-.775l-.528.067c-.507.124-.991.395-1.283.754-.855.968-.608 2.655.427 3.354 1.023.765 2.521.933 2.712 1.653.18.878-.652 1.159-1.475 1.058-.607-.136-.945-.439-1.316-1.002l-1.372.788c.157.359.337.517.607.832 1.305 1.316 4.568 1.249 5.153-.754.021-.067.18-.528.056-1.237l.034.049zm-6.737-5.434h-1.686c0 1.453-.007 2.898-.007 4.354 0 .924.047 1.772-.104 2.033-.247.517-.886.451-1.175.359-.297-.146-.448-.349-.623-.641-.047-.078-.082-.146-.095-.146l-1.368.844c.229.473.563.879.994 1.137.641.383 1.502.507 2.404.305.588-.17 1.095-.519 1.358-1.059.384-.697.302-1.553.299-2.509.008-1.541 0-3.083 0-4.635l.003-.042z"></path>
      </svg>
    )
  },
  {
    name: 'Python',
    bgColorClass: 'bg-blue-100 dark:bg-blue-900/30',
    icon: (
      <svg className="w-10 h-10 text-blue-600 dark:text-blue-400" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.751 11.577a2.483 2.483 0 10-.002-4.966 2.483 2.483 0 00.002 4.966zm.748-9.74c-3.966 0-3.726 1.727-3.726 1.727l.004 1.786h3.797v.539H7.009s-2.529-.287-2.529 3.707c0 3.994 2.21 3.85 2.21 3.85h1.317v-1.85s-.07-2.21 2.176-2.21h3.748s2.105.033 2.105-2.037V4.794S16.55 1.837 12.5 1.837zm-6.6 14.174a2.483 2.483 0 100 4.965 2.483 2.483 0 000-4.965zm7.334 5.433c3.968 0 3.726-1.727 3.726-1.727l-.004-1.786h-3.797v-.539h6.562s2.527.287 2.527-3.707c0-3.994-2.208-3.85-2.208-3.85h-1.318v1.85s.07 2.21-2.176 2.21H12.8s-2.106-.033-2.106 2.037v3.425s-.488 2.956 3.54 2.956v.03z"></path>
      </svg>
    )
  },
  {
    name: 'TypeScript',
    bgColorClass: 'bg-blue-100 dark:bg-blue-900/30',
    icon: (
      <svg className="w-10 h-10 text-blue-600 dark:text-blue-400" viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 3h18v18H3V3zm14.828 14.828v-1.5c0-.813-.678-1.47-1.516-1.47h-1.5v-2.063h-3v2.063h-1.5c-.838 0-1.516.656-1.516 1.47v1.5c0 .813.678 1.469 1.516 1.469h1.5v-1.5h3v1.5h1.5c.838 0 1.516-.656 1.516-1.47zm-.334-6.375H15.75v1.5h1.969v-1.5H15.75zm-3.75 1.5v-1.5H7.5v1.5h5.719z"></path>
      </svg>
    )
  },
  {
    name: 'HTML5',
    bgColorClass: 'bg-orange-100 dark:bg-orange-900/30',
    icon: (
      <svg className="w-10 h-10 text-orange-600 dark:text-orange-400" viewBox="0 0 24 24" fill="currentColor">
        <path d="M5.08 0l1.5 17.073 6.785 1.927 6.866-1.927L21.775 0H5.08zm14.44 4.55l-.235 2.282-.093 1.404H12.25l.125 1.686h6.706l-.11 1.277-.458 4.988-.035.412-3.88 1.078-3.762-1.05-.262-2.89h1.846l.13 1.466 2.048.56 2.03-.583.225-2.36H9.94l-.903-10.27h10.483zm-13.56.084v1.364l.057 1.228.037.348h3.813V4.635H5.96z"></path>
      </svg>
    )
  },
  {
    name: 'CSS3',
    bgColorClass: 'bg-blue-100 dark:bg-blue-900/30',
    icon: (
      <svg className="w-10 h-10 text-blue-600 dark:text-blue-400" viewBox="0 0 24 24" fill="currentColor">
        <path d="M5.08 0l1.5 17.073 6.785 1.927 6.866-1.927L21.775 0H5.08zm14.44 4.55l-.235 2.282-.093 1.404H12.25l.127 1.686h6.706l-.11 1.277-.458 4.988-.035.412-3.88 1.078-3.762-1.05-.262-2.89h1.846l.13 1.466 2.048.56 2.03-.583.225-2.36H9.94l-.903-10.27h10.483zm-13.56.084v1.364l.057 1.228.037.348h3.813V4.635H5.96z"></path>
      </svg>
    )
  },
  {
    name: 'MongoDB',
    bgColorClass: 'bg-green-100 dark:bg-green-900/30',
    icon: (
      <svg className="w-10 h-10 text-green-600 dark:text-green-400" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 3C7.594 3 4 6.516 4 11c0 4.063 3.063 7.469 7 7.969V21a1 1 0 002 0v-2.031c3.938-.5 7-3.906 7-7.969 0-4.484-3.594-8-8-8zm0 12c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"></path>
      </svg>
    )
  },
  {
    name: 'Redux',
    bgColorClass: 'bg-purple-100 dark:bg-purple-900/30',
    icon: (
      <svg className="w-10 h-10 text-purple-600 dark:text-purple-400" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16.634 16.504c.87-.075 1.543-.84 1.5-1.754-.047-.914-.796-1.648-1.709-1.648h-.061a1.71 1.71 0 00-1.648 1.769c.03.479.226.869.494 1.153-1.048 2.038-2.621 3.536-5.005 4.795-1.603.838-3.296 1.154-4.944.93-1.378-.195-2.456-.81-3.116-1.799-.988-1.499-1.078-3.116-.255-4.734.6-1.17 1.499-2.023 2.099-2.443a9.96 9.96 0 01-.42-1.543C-.867 14.408-.416 18.752.932 20.805c1.004 1.498 3.057 2.456 5.304 2.456.6 0 1.23-.044 1.843-.194 3.897-.749 6.848-3.086 8.541-6.532zm5.348-3.746c-2.32-2.728-5.738-4.226-9.634-4.226h-.51c-.253-.554-.837-.899-1.498-.899h-.045c-.943 0-1.678.81-1.647 1.753.03.898.794 1.648 1.708 1.648h.074a1.69 1.69 0 001.499-1.049h.555c2.309 0 4.495.674 6.488 1.992 1.527 1.005 2.622 2.323 3.237 3.897.538 1.288.509 2.547-.045 3.597-.855 1.647-2.294 2.517-4.196 2.517-1.199 0-2.367-.375-2.967-.644-.36.298-.96.793-1.394 1.093 1.318.598 2.652.943 3.94.943 2.922 0 5.094-1.647 5.919-3.236.898-1.798.824-4.824-1.47-7.416zM6.49 17.042c.03.899.793 1.648 1.708 1.648h.06a1.688 1.688 0 001.648-1.768c0-.9-.779-1.647-1.693-1.647h-.06c-.06 0-.15 0-.226.029-1.243-2.098-1.768-4.347-1.572-6.772.12-1.828.72-3.417 1.797-4.735.9-1.124 2.593-1.68 3.747-1.708 3.236-.061 4.585 3.971 4.689 5.574l1.498.45C17.741 3.197 14.686.62 11.764.62 9.02.62 6.49 2.613 5.47 5.535 4.077 9.43 4.991 13.177 6.7 16.174c-.15.195-.24.539-.21.868z"></path>
      </svg>
    )
  },
  {
    name: 'Docker',
    bgColorClass: 'bg-blue-100 dark:bg-blue-900/30',
    icon: (
      <svg className="w-10 h-10 text-blue-600 dark:text-blue-400" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.186v1.887c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.376 11.376 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 003.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288z"></path>
      </svg>
    )
  }
];

// Projects data
export const PROJECTS = [
  {
    title: 'Hotel Management system',
    description: 'This is full stack web application.Users can perform CRUD operations on property listings, manage user authentication for sign-up and login, and create reviews.Additionally, integrated map functionality for displaying property locations',
    technologies: ['Html','css','javascript','Express.js', 'Node.js', 'MongoDB', 'Stripe','Bootstrap'],
    liveDemo: 'https://example.com/ecommerce',
    github: 'https://github.com/akash123546rh/Web_development-Mini-Airbnb-'
  },
  {
    title: 'Food Delivery Application',
    description: 'Implemented user authentication with sign-up, login, and logout features. Built functionality for adding items to the cart, with detailed order views. Enabled item filtering by category and search by name.Admin Provided with CRUD capabilities for managing item.',
    technologies: ['Html','css','javascript','React', 'Node.js', 'Express.js', 'Mongodb','Bootstrap'],
    liveDemo: 'https://example.com/dashboard',
    github: 'https://github.com/akash123546rh/Food-delivery_application/tree/master'
  },
  {
    title: 'Movie Recommendation system',
    description: '● Real-time search and filtering by genre, director, and release year. Implemented similarity measures using cosine similarity for recommendations Interactive UI for better user experience. ',
    technologies: ['python', 'Pandas', 'Numpy', 'Html','css','flask','scikit-learn'],
    liveDemo: 'https://example.com/fitness',
    github: 'https://github.com/akash123546rh/Movie_recommender_system/tree/my-new-branch'
  },
  {
    title: 'Malware Detection and classification',
    description: 'This system detect and classify malware using machine learning algorithms like Random forest,Logisitc Regression,and Neural Network.I have evaluated performance of each model by accuracy f-score adn confusion matrix',
    technologies: ['Numpy', 'pandas', 'Matplotlib', 'Neurral Network','tensorflow','scikit-learn'],
    liveDemo: 'https://example.com/fitness',
    github: 'https://github.com/akash123546rh/Malware_detection-and-Classification'
  },
    {
    title: 'Code synchronization application',
    description: 'A real‑time, multi‑file coding workspace where teammates can create, organize, edit, run, and download code together—complete with live sync, chat, presence indicators, AI Copilot, collaborative drawing, rich theming, and auto‑detected syntax highlighting for dozens of languages.',
    technologies: ['React', 'Typescript', 'Tailwind css', 'socket-io','Node.js','Express.js','Docker'],
    liveDemo: 'https://akash-codecollab-ret3.vercel.app/',
    github: 'https://github.com/akash123546rh/Code_Synchrozation_Application'
  }
];

// Social links data
export const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/akash-prajapat-2a9ab12b1/',
    icon: <Linkedin className="h-5 w-5" />
  },
  {
    name: 'GitHub',
    url: 'https://github.com/akash123546rh',
    icon: <Github className="h-5 w-5" />
  },
  {
    name: 'Twitter',
    url: 'https://x.com/prajapat35337',
    icon: <Twitter className="h-5 w-5" />
  },
  {
    name: 'Email',
    url: 'mailto:akashkumar29121@gmail.com',
    icon: <Mail className="h-5 w-5" />
  }
];