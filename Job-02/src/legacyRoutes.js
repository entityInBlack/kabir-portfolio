// Addresses that moved, including those of the old HTML pages, so that saved links keep working.
export const legacyPages = [
  { from: 'index.html', to: '/' },
  { from: 'about.html', to: '/about' },
  { from: 'service.html', to: '/service' },
  { from: 'contact', to: '/#contact' },
  { from: 'contact.html', to: '/#contact' },
  { from: 'portfolio', to: '/projects' },
  { from: 'portfolio.html', to: '/projects' },
  { from: 'admin/login.html', to: '/admin/login' },
  { from: 'admin/dashboard.html', to: '/admin/dashboard' },
  { from: 'admin/posts.html', to: '/admin/posts' },
  { from: 'admin/post-editor.html', to: '/admin/post-editor' },
];

// One project: the slug is part of the address, or comes after "?slug=".
export const legacySlugPages = [{ from: 'portfolio/:slug', to: '/projects' }];
export const legacyPostPages = [{ from: 'project.html', to: '/projects' }];

// The blog is no longer shown.
export const removedPages = ['blog', 'blog/:slug', 'blog.html', 'blog-post.html'];
