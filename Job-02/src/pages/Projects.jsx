import { Link } from 'react-router-dom';
import BottomBack from '../components/BottomBack.jsx';
import PostPageTitle from '../components/PostPageTitle.jsx';
import ProjectGrid from '../components/ProjectGrid.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useProjects from '../hooks/useProjects.js';

const BACK_TO = '/#projects';

// All published projects.
export default function Projects() {
  const { status, projects } = useProjects();
  useDocumentTitle('Projects — Kabir');

  return (
    <>
      <PostPageTitle title="Projects" subtitle="A selection of things I've built" backTo={BACK_TO}>
        <Link to="/">Home</Link> / Projects
      </PostPageTitle>

      <section className="bg-navy">
        <div className="container">
          <ProjectGrid status={status} projects={projects} />
        </div>
      </section>

      <BottomBack fallback={BACK_TO} />
    </>
  );
}
