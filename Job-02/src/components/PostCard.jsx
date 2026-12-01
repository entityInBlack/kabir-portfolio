import { Link } from 'react-router-dom';

// One card in the Portfolio or Blog list.
export default function PostCard({ post, to }) {
  return (
    <Link to={to} className="project-card-link">
      <div className="project-card">
        <div className="project-card-img-wrapper">
          {post.coverImage?.url
            ? <img src={post.coverImage.url} alt={post.title} className="project-card-img" />
            : <div className="project-card-img project-card-img--placeholder"></div>}
        </div>
        <div className="project-card-body">
          <h3 className="project-card-title">{post.title}</h3>
          <p className="project-card-excerpt">{post.excerpt || ''}</p>
        </div>
      </div>
    </Link>
  );
}
