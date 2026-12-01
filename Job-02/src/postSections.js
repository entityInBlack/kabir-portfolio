// Portfolio and Blog work the same way; only these words differ.
export const portfolioSection = {
  type: 'project', // the post type in the database
  path: '/portfolio',
  title: 'Portfolio',
  subtitle: 'A selection of things I\'ve built',
  loadingList: 'Loading projects…',
  emptyList: 'No projects published yet. Check back soon!',
  listError: '⚠️ Could not load projects. Please try again later.',
  detailTitle: 'Project',
  detailSubtitle: 'A closer look at this project',
  loadingDetail: 'Loading project…',
  notFoundTitle: 'Project Not Found',
  notFoundText: 'This project doesn\'t exist or hasn\'t been published yet.',
  detailError: '⚠️ Could not load project. Please try again later.',
};

export const blogSection = {
  type: 'blog',
  path: '/blog',
  title: 'Blog',
  subtitle: 'Thoughts, notes, and things I\'ve learned',
  loadingList: 'Loading posts…',
  emptyList: 'No posts published yet. Check back soon!',
  listError: '⚠️ Could not load posts. Please try again later.',
  detailTitle: 'Post',
  detailSubtitle: 'A closer look at this post',
  loadingDetail: 'Loading post…',
  notFoundTitle: 'Post Not Found',
  notFoundText: 'This post doesn\'t exist or hasn\'t been published yet.',
  detailError: '⚠️ Could not load post. Please try again later.',
};
