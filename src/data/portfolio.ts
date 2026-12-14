import type { publicContent } from '../../publicContent';

// Vite injects the published data only. Keep the build-time module out of the client graph.
declare const __PUBLIC_CONTENT__: typeof publicContent;
const { portfolio, architectures } = __PUBLIC_CONTENT__;
export const PROJECT_ARCHITECTURES = architectures;

export const portfolioData = {
  personal: { ...portfolio.person, resumeUrl: portfolio.person.resume.href?.trim() },
  socials: portfolio.person.socialLinks.map(({ label, url }) => ({ platform: label.toLowerCase(), url })),
  hero: portfolio.hero,
  about: { ...portfolio.about, stats: portfolio.highlights },
  skillCategories: portfolio.skills,
  projects: portfolio.projects.map(project => ({
    ...project,
    category: project.specialty,
    tagline: project.summary,
    techStack: project.technologies,
    liveUrl: project.liveDemoUrl,
  })),
  experience: portfolio.experience.map(role => ({
    ...role,
    company: role.organization,
    startDate: role.dateLabel.split('–')[0].trim(),
    endDate: role.dateLabel.split('–')[1]?.trim() || 'Present',
    responsibilities: role.highlights,
  })),
  education: portfolio.education.map(edu => ({
    degree: edu.field ? `${edu.qualification} in ${edu.field}` : edu.qualification,
    institution: edu.institution,
    startDate: edu.dateLabel.split('–')[0].trim(),
    endDate: edu.dateLabel.split('–')[1]?.trim(),
    honors: edu.result,
  })),
  certifications: portfolio.certifications.map(cert => ({ ...cert, issueDate: cert.dateLabel })),
  leadership: portfolio.leadership,
};

export type Project = (typeof portfolioData.projects)[number];
