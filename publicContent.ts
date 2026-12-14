import { portfolio } from './portfolio.ts';
import { PROJECT_ARCHITECTURES } from './src/data/projectArchitectures.ts';

// Run only in Node. The client receives the same allowlist for cards, diagrams and 3D nodes.
export function publish(content: typeof portfolio, diagrams: typeof PROJECT_ARCHITECTURES) {
  const projects = content.projects.filter((project) => project.showOnPortfolio === true);
  const ids = new Set(projects.map(({ id }) => id));
  if (ids.size !== projects.length) throw new Error('Duplicate public project ID');
  const { name, role, email, socialLinks, resume } = content.person;
  return {
    portfolio: { ...content, person: { name, role, email, socialLinks, resume }, projects },
    architectures: Object.fromEntries(Object.entries(diagrams).filter(([id]) => ids.has(id))),
  };
}

export const publicContent = publish(portfolio, PROJECT_ARCHITECTURES);
