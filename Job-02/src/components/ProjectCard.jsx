import { Link } from 'react-router-dom';
import projectImages from '../projectImages.js';
import ProjectTags from './ProjectTags.jsx';

export default function ProjectCard({ project }) {
  const image = projectImages(project)[0];

  return (
    <Link to={`/projects/${encodeURIComponent(project.slug)}`} className="project-card-link">
      <div className="project-card">
        <div className="project-card-img-wrapper">
          {image
            ? <img src={image.url} alt={project.title} className="project-card-img" />
            : <div className="project-card-img project-card-img--placeholder"></div>}
        </div>
        <div className="project-card-body">
          <h3 className="project-card-title">{project.title}</h3>
          <p className="project-card-excerpt">{project.excerpt || ''}</p>
          <ProjectTags tags={project.tags?.slice(0, 4)} />
        </div>
      </div>
    </Link>
  );
}
