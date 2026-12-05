import { Link, useParams } from 'react-router-dom';
import BottomBack from '../components/BottomBack.jsx';
import PostPageTitle from '../components/PostPageTitle.jsx';
import ProjectGallery from '../components/ProjectGallery.jsx';
import ProjectTags from '../components/ProjectTags.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useProject from '../hooks/useProject.js';
import projectImages from '../projectImages.js';

const BACK_TO = '/projects';

const externalLink = (href, label, className) => (
  <a href={href} className={className} target="_blank" rel="noopener noreferrer">{label}</a>
);

export default function ProjectDetail() {
  const { slug } = useParams();

  // The key makes React start fresh for another project.
  return <Detail key={slug} slug={slug} />;
}

function Detail({ slug }) {
  const { status, project } = useProject(slug);
  useDocumentTitle(`${project ? project.title : 'Project'} — Kabir`);

  let content;
  if (status === 'loading') {
    content = <p className="text-center" style={{ color: 'var(--gray)' }}>Loading project…</p>;
  } else if (status === 'error') {
    content = (
      <p className="text-center" style={{ color: '#ff6b6b' }}>
        ⚠️ Could not load project. Please try again later.
      </p>
    );
  } else if (status === 'notFound') {
    content = (
      <div className="row justify-content-center">
        <div className="col-lg-6 text-center project-detail-notfound">
          <h2>Project Not Found</h2>
          <p>This project doesn&apos;t exist or hasn&apos;t been published yet.</p>
        </div>
      </div>
    );
  } else {
    content = (
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <h2 className="project-detail-title">{project.title}</h2>
          <ProjectTags tags={project.tags} className="mb-4" />
          <div className="project-detail-content">{project.content || ''}</div>
          <ProjectGallery images={projectImages(project)} name={project.title} />
          {(project.liveUrl || project.githubUrl) && (
            <div className="d-flex gap-3 flex-wrap mt-4">
              {project.liveUrl && externalLink(project.liveUrl, 'Visit live site', 'btn-primary')}
              {project.githubUrl && externalLink(project.githubUrl, 'View code on GitHub', 'btn-outline')}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <>
      <PostPageTitle title="Project" subtitle="A closer look at this project" backTo={BACK_TO}>
        <Link to="/">Home</Link> / <Link to="/projects">Projects</Link> / Detail
      </PostPageTitle>

      <section className="bg-navy">
        <div className="container">{content}</div>
      </section>

      <BottomBack fallback={BACK_TO} />
    </>
  );
}
