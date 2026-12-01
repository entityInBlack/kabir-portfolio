import { Link, useParams } from 'react-router-dom';
import PostPageTitle from '../components/PostPageTitle.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import usePost from '../hooks/usePost.js';

// A single project or a single blog post.
export default function PostDetailPage({ section }) {
  const { slug } = useParams();
  const { status, post } = usePost(section.type, slug);
  useDocumentTitle(`${post ? post.title : section.detailTitle} — Kabir`);

  const backLink = (style) => (
    <Link
      to={section.path}
      className="btn-outline"
      style={{ textDecoration: 'none', display: 'inline-block', ...style }}
    >
      &larr; Back to {section.title}
    </Link>
  );

  let content;
  if (status === 'loading') {
    content = <p className="text-center" style={{ color: 'var(--gray)' }}>{section.loadingDetail}</p>;
  } else if (status === 'error') {
    content = <p className="text-center" style={{ color: '#ff6b6b' }}>{section.detailError}</p>;
  } else if (status === 'notFound') {
    content = (
      <div className="row justify-content-center">
        <div className="col-lg-6 text-center project-detail-notfound">
          <h2>{section.notFoundTitle}</h2>
          <p>{section.notFoundText}</p>
          {backLink({ marginTop: '1rem' })}
        </div>
      </div>
    );
  } else {
    content = (
      <div className="row justify-content-center">
        <div className="col-lg-8">
          {post.coverImage?.url && (
            <img src={post.coverImage.url} alt={post.title} className="project-detail-img" />
          )}
          <h2 className="project-detail-title">{post.title}</h2>
          {post.excerpt && <p className="project-detail-excerpt">{post.excerpt}</p>}
          <div className="project-detail-content">{post.content || ''}</div>
          {backLink()}
        </div>
      </div>
    );
  }

  return (
    <>
      <PostPageTitle title={section.detailTitle} subtitle={section.detailSubtitle}>
        <Link to="/">Home</Link> / <Link to={section.path}>{section.title}</Link> / Detail
      </PostPageTitle>

      <section className="bg-navy">
        <div className="container">
          <div>{content}</div>
        </div>
      </section>
    </>
  );
}
