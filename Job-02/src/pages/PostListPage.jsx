import { Link } from 'react-router-dom';
import PostCard from '../components/PostCard.jsx';
import PostPageTitle from '../components/PostPageTitle.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useFadeUp from '../hooks/useFadeUp.js';
import usePostList from '../hooks/usePostList.js';

// The Portfolio page and the Blog page.
export default function PostListPage({ section }) {
  const { status, posts } = usePostList(section.type);
  useDocumentTitle(`${section.title} — Kabir`);
  useFadeUp('.project-card-link', posts);

  const message = (text, color) => <p className="text-center" style={{ color }}>{text}</p>;

  let content;
  if (status === 'loading') {
    content = message(section.loadingList, 'var(--gray)');
  } else if (status === 'error') {
    content = message(section.listError, '#ff6b6b');
  } else if (posts.length === 0) {
    content = message(section.emptyList, 'var(--gray)');
  } else {
    content = posts.map((post) => (
      <div className="col-md-6 col-lg-4" key={post.slug}>
        <PostCard post={post} to={`${section.path}/${encodeURIComponent(post.slug)}`} />
      </div>
    ));
  }

  return (
    <>
      <PostPageTitle title={section.title} subtitle={section.subtitle}>
        <Link to="/">Home</Link> / {section.title}
      </PostPageTitle>

      <section className="bg-navy">
        <div className="container">
          <div className="row g-4">{content}</div>
        </div>
      </section>
    </>
  );
}
