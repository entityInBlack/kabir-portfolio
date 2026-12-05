import { Link } from 'react-router-dom';
import projectImages from '../projectImages.js';
import ImageSlider from './ImageSlider.jsx';
import ProjectTags from './ProjectTags.jsx';

export default function ProjectCard({ project }) {
  const images = projectImages(project);
  const address = `/projects/${encodeURIComponent(project.slug)}`;

  // The picture and the text are two links, so the slider's buttons are not inside a link.
  return (
    <div className="project-card-link">
      <div className="project-card">
        <div className="project-card-img-wrapper">
          {images.length > 0 ? (
            <ImageSlider
              images={images}
              renderSlide={(image) => (
                <Link to={address} tabIndex={-1}>
                  <img src={image.url} alt={project.title} className="project-card-img" loading="lazy" />
                </Link>
              )}
            />
          ) : (
            <Link to={address} tabIndex={-1} aria-hidden="true">
              <div className="project-card-img project-card-img--placeholder"></div>
            </Link>
          )}
        </div>
        <Link to={address} className="project-card-body">
          <h3 className="project-card-title">{project.title}</h3>
          <p className="project-card-excerpt">{project.excerpt || ''}</p>
          <ProjectTags tags={project.tags?.slice(0, 4)} />
        </Link>
      </div>
    </div>
  );
}
