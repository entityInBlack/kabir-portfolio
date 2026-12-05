import useFadeUp from '../hooks/useFadeUp.js';
import ProjectCard from './ProjectCard.jsx';

const message = (text, color = 'var(--gray)') => (
  <p className="text-center" style={{ color }}>{text}</p>
);

// The project cards, or the message for loading, an error or an empty list.
export default function ProjectGrid({ status, projects }) {
  useFadeUp('.project-card-link', projects);

  if (status === 'loading') return message('Loading projects…');
  if (status === 'error') return message('⚠️ Could not load projects. Please try again later.', '#ff6b6b');
  if (projects.length === 0) return message('No projects published yet. Check back soon!');

  return (
    <div className="row g-4 justify-content-center">
      {projects.map((project) => (
        <div className="col-md-6 col-lg-4" key={project.slug}>
          <ProjectCard project={project} />
        </div>
      ))}
    </div>
  );
}
