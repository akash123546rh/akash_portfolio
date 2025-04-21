// Skill Type
export interface Skill {
  name: string;
  bgColorClass: string;
  icon: React.ReactNode;
}

// Project Type
export interface Project {
  title: string;
  description: string;
  technologies: string[];
  liveDemo: string;
  github: string;
}

// ContactForm Type
export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

// Social Link Type
export interface SocialLink {
  name: string;
  url: string;
  icon: React.ReactNode;
}
