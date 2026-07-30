// laptop sync test
/* ============================================================
   Kabir Portfolio — main.js
   ============================================================ */

function escapeHtml(str) {
  if (str == null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------------
     1. Active nav link highlighting based on current page
     ---------------------------------------------------------- */
  const pageGroups = {
    'project.html': 'portfolio.html',
    'blog-post.html': 'blog.html',
  };
  const rawPage = window.location.pathname.split('/').pop() || 'index.html';
  const currentPage = pageGroups[rawPage] || rawPage;

  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });

  /* ----------------------------------------------------------
     2. Skill bar animation (intersection observer)
     ---------------------------------------------------------- */
  const skillBars = document.querySelectorAll('.skill-bar-inner');
  if (skillBars.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          target.style.width = target.dataset.width;
          observer.unobserve(target);
        }
      });
    }, { threshold: 0.3 });

    skillBars.forEach(bar => {
      bar.style.width = '0';
      observer.observe(bar);
    });
  }

  /* ----------------------------------------------------------
     3. Contact form validation & submission feedback
     ---------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name    = contactForm.querySelector('#name').value.trim();
      const email   = contactForm.querySelector('#email').value.trim();
      const phone   = contactForm.querySelector('#phone').value.trim();
      const address = contactForm.querySelector('#address').value.trim();
      const message = contactForm.querySelector('#message').value.trim();
      const msgEl   = document.getElementById('formMessage');

      // Check all fields filled
      if (!name || !email || !phone || !address || !message) {
        showFormMsg(msgEl, '⚠️ Please fill in all fields.', 'error');
        return;
      }

      // Validate email format
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFormMsg(msgEl, '⚠️ Please enter a valid email address.', 'error');
        return;
      }

      // Validate phone — must be digits, spaces, +, -, () — min 7 digits
      const digitsOnly = phone.replace(/[^\d]/g, '');
      if (!/^[+\d\s\-().]+$/.test(phone) || digitsOnly.length < 7) {
        showFormMsg(msgEl, '⚠️ Please enter a valid phone number.', 'error');
        return;
      }

      // Validate address — at least 5 characters
      if (address.length < 5) {
        showFormMsg(msgEl, '⚠️ Please enter a complete address.', 'error');
        return;
      }

      // Simulate successful submission
      const btn = contactForm.querySelector('button[type="submit"]');
      btn.textContent = 'Sending…';
      btn.disabled = true;

      fetch('/api/contact/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, address, message }),
      })
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            showFormMsg(msgEl, '✅ Message sent! I will get back to you soon.', 'success');
            contactForm.reset();
          } else {
            showFormMsg(msgEl, '⚠️ ' + (data.error || 'Something went wrong.'), 'error');
          }
        })
        .catch(() => {
          showFormMsg(msgEl, '⚠️ Network error. Please try again.', 'error');
        })
        .finally(() => {
          btn.textContent = 'Send Message ✈️';
          btn.disabled = false;
        });
    });
  }

  function showFormMsg(el, text, type) {
    if (!el) return;
    el.textContent = text;
    el.style.color = type === 'success' ? '#f5a623' : '#ff6b6b';
    el.style.display = 'block';
    setTimeout(() => { el.style.display = 'none'; }, 5000);
  }



  /* ----------------------------------------------------------
      3.5. Portfolio page — fetch & render project cards
      ---------------------------------------------------------- */
    const portfolioGrid = document.getElementById('portfolioGrid');
    if (portfolioGrid) {
      fetch('/api/posts/list?type=project')
        .then(res => res.json())
        .then(data => {
          const posts = data.posts || [];

          if (!posts.length) {
            portfolioGrid.innerHTML = '<p class="text-center" style="color:var(--gray);">No projects published yet. Check back soon!</p>';
            return;
          }

          portfolioGrid.innerHTML = posts.map(post => {
            const imgHtml = (post.coverImage && post.coverImage.url)
              ? `<img src="${post.coverImage.url}" alt="${escapeHtml(post.title)}" class="project-card-img">`
              : `<div class="project-card-img project-card-img--placeholder"></div>`;

            return `
              <div class="col-md-6 col-lg-4">
                <a href="project.html?slug=${encodeURIComponent(post.slug)}" class="project-card-link">
                  <div class="project-card">
                    <div class="project-card-img-wrapper">${imgHtml}</div>
                    <div class="project-card-body">
                      <h3 class="project-card-title">${escapeHtml(post.title)}</h3>
                      <p class="project-card-excerpt">${escapeHtml(post.excerpt || '')}</p>
                    </div>
                  </div>
                </a>
              </div>
            `;
          }).join('');
              // Fade-up animation for the dynamically rendered project cards
            const projectCards = portfolioGrid.querySelectorAll('.project-card-link');
            const projectCardObserver = new IntersectionObserver((entries) => {
              entries.forEach(entry => {
                if (entry.isIntersecting) {
                  entry.target.style.opacity = '1';
                  entry.target.style.transform = 'translateY(0)';
                  projectCardObserver.unobserve(entry.target);
                }
              });
            }, { threshold: 0.1 });

            projectCards.forEach((el, i) => {
              el.style.opacity = '0';
              el.style.transform = 'translateY(25px)';
              el.style.transition = `opacity 0.6s ease ${i * 0.08}s, transform 0.6s ease ${i * 0.08}s`;
              projectCardObserver.observe(el);
            });
        })
        .catch(() => {
          portfolioGrid.innerHTML = '<p class="text-center" style="color:#ff6b6b;">⚠️ Could not load projects. Please try again later.</p>';
        });
    }


  /* ----------------------------------------------------------
      3.6. Project detail page — fetch & render single project
      ---------------------------------------------------------- */
    const projectDetail = document.getElementById('projectDetail');
    if (projectDetail) {
      const slug = new URLSearchParams(window.location.search).get('slug');

      function renderProjectNotFound() {
        projectDetail.innerHTML = `
          <div class="row justify-content-center">
            <div class="col-lg-6 text-center project-detail-notfound">
              <h2>Project Not Found</h2>
              <p>This project doesn't exist or hasn't been published yet.</p>
              <a href="portfolio.html" class="btn-outline" style="text-decoration:none; display:inline-block; margin-top:1rem;">&larr; Back to Portfolio</a>
            </div>
          </div>
        `;
      }

      function renderProjectError() {
        projectDetail.innerHTML = '<p class="text-center" style="color:#ff6b6b;">⚠️ Could not load project. Please try again later.</p>';
      }

      if (!slug) {
        renderProjectNotFound();
      } else {
        fetch('/api/posts/get-by-slug?slug=' + encodeURIComponent(slug) + '&type=project')
          .then(res => {
            if (res.status === 404) {
              renderProjectNotFound();
              return null;
            }
            if (!res.ok) {
              throw new Error('Request failed');
            }
            return res.json();
          })
          .then(data => {
            if (data === null) return; // 404 already handled above
            if (!data || !data.post) {
              throw new Error('Malformed response');
            }

            const post = data.post;
            document.title = post.title + ' — Kabir';

            const imgHtml = (post.coverImage && post.coverImage.url)
              ? `<img src="${post.coverImage.url}" alt="${escapeHtml(post.title)}" class="project-detail-img">`
              : '';

            const excerptHtml = post.excerpt
              ? `<p class="project-detail-excerpt">${escapeHtml(post.excerpt)}</p>`
              : '';

            projectDetail.innerHTML = `
              <div class="row justify-content-center">
                <div class="col-lg-8">
                  ${imgHtml}
                  <h2 class="project-detail-title">${escapeHtml(post.title)}</h2>
                  ${excerptHtml}
                  <div class="project-detail-content">${escapeHtml(post.content || '')}</div>
                  <a href="portfolio.html" class="btn-outline" style="text-decoration:none; display:inline-block;">&larr; Back to Portfolio</a>
                </div>
              </div>
            `;
          })
          .catch(renderProjectError);
      }
    }




  /* ----------------------------------------------------------
        3.7. Blog page — fetch & render blog post cards
        ---------------------------------------------------------- */
      const blogGrid = document.getElementById('blogGrid');
      if (blogGrid) {
        fetch('/api/posts/list?type=blog')
          .then(res => res.json())
          .then(data => {
            const posts = data.posts || [];

            if (!posts.length) {
              blogGrid.innerHTML = '<p class="text-center" style="color:var(--gray);">No posts published yet. Check back soon!</p>';
              return;
            }

            blogGrid.innerHTML = posts.map(post => {
              const imgHtml = (post.coverImage && post.coverImage.url)
                ? `<img src="${post.coverImage.url}" alt="${escapeHtml(post.title)}" class="project-card-img">`
                : `<div class="project-card-img project-card-img--placeholder"></div>`;

              return `
                <div class="col-md-6 col-lg-4">
                  <a href="blog-post.html?slug=${encodeURIComponent(post.slug)}" class="project-card-link">
                    <div class="project-card">
                      <div class="project-card-img-wrapper">${imgHtml}</div>
                      <div class="project-card-body">
                        <h3 class="project-card-title">${escapeHtml(post.title)}</h3>
                        <p class="project-card-excerpt">${escapeHtml(post.excerpt || '')}</p>
                      </div>
                    </div>
                  </a>
                </div>
              `;
            }).join('');

            // Fade-up animation for the dynamically rendered blog cards
            const blogCards = blogGrid.querySelectorAll('.project-card-link');
            const blogCardObserver = new IntersectionObserver((entries) => {
              entries.forEach(entry => {
                if (entry.isIntersecting) {
                  entry.target.style.opacity = '1';
                  entry.target.style.transform = 'translateY(0)';
                  blogCardObserver.unobserve(entry.target);
                }
              });
            }, { threshold: 0.1 });

            blogCards.forEach((el, i) => {
              el.style.opacity = '0';
              el.style.transform = 'translateY(25px)';
              el.style.transition = `opacity 0.6s ease ${i * 0.08}s, transform 0.6s ease ${i * 0.08}s`;
              blogCardObserver.observe(el);
            });
          })
          .catch(() => {
            blogGrid.innerHTML = '<p class="text-center" style="color:#ff6b6b;">⚠️ Could not load posts. Please try again later.</p>';
          });
      }

      /* ----------------------------------------------------------
      3.8. Post detail page — fetch & render single blog post
      ---------------------------------------------------------- */
    const postDetail = document.getElementById('postDetail');
    if (postDetail) {
      const slug = new URLSearchParams(window.location.search).get('slug');

      function renderPostNotFound() {
        postDetail.innerHTML = `
          <div class="row justify-content-center">
            <div class="col-lg-6 text-center project-detail-notfound">
              <h2>Post Not Found</h2>
              <p>This post doesn't exist or hasn't been published yet.</p>
              <a href="blog.html" class="btn-outline" style="text-decoration:none; display:inline-block; margin-top:1rem;">&larr; Back to Blog</a>
            </div>
          </div>
        `;
      }

      function renderPostError() {
        postDetail.innerHTML = '<p class="text-center" style="color:#ff6b6b;">⚠️ Could not load post. Please try again later.</p>';
      }

      if (!slug) {
        renderPostNotFound();
      } else {
        fetch('/api/posts/get-by-slug?slug=' + encodeURIComponent(slug) + '&type=blog')
          .then(res => {
            if (res.status === 404) {
              renderPostNotFound();
              return null;
            }
            if (!res.ok) {
              throw new Error('Request failed');
            }
            return res.json();
          })
          .then(data => {
            if (data === null) return; // 404 already handled above
            if (!data || !data.post) {
              throw new Error('Malformed response');
            }

            const post = data.post;
            document.title = post.title + ' — Kabir';

            const imgHtml = (post.coverImage && post.coverImage.url)
              ? `<img src="${post.coverImage.url}" alt="${escapeHtml(post.title)}" class="project-detail-img">`
              : '';

            const excerptHtml = post.excerpt
              ? `<p class="project-detail-excerpt">${escapeHtml(post.excerpt)}</p>`
              : '';

            postDetail.innerHTML = `
              <div class="row justify-content-center">
                <div class="col-lg-8">
                  ${imgHtml}
                  <h2 class="project-detail-title">${escapeHtml(post.title)}</h2>
                  ${excerptHtml}
                  <div class="project-detail-content">${escapeHtml(post.content || '')}</div>
                  <a href="blog.html" class="btn-outline" style="text-decoration:none; display:inline-block;">&larr; Back to Blog</a>
                </div>
              </div>
            `;
          })
          .catch(renderPostError);
      }
    }

    


  /* ----------------------------------------------------------
     4. Scroll-triggered fade-up for cards
     ---------------------------------------------------------- */
  const fadeEls = document.querySelectorAll('.service-card, .skill-card, .client-card, .contact-info-card, .service-detail-card, .testimonial-card, .timeline-item');
  if (fadeEls.length) {
    const fadeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          fadeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    fadeEls.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(25px)';
      el.style.transition = `opacity 0.6s ease ${i * 0.08}s, transform 0.6s ease ${i * 0.08}s`;
      fadeObserver.observe(el);
    });
  }

  /* ----------------------------------------------------------
     5. Smooth scroll for in-page anchor links
     ---------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

});


  /* ----------------------------------------------------------
     6. Live date & time clock in footer
     ---------------------------------------------------------- */
  function updateClock() {
    const el = document.getElementById('live-clock');
    if (!el) return;
    const now = new Date();
    const opts = { weekday:'short', year:'numeric', month:'short', day:'numeric',
                   hour:'2-digit', minute:'2-digit', second:'2-digit' };
    el.textContent = now.toLocaleString('en-GB', opts);
  }
  updateClock();
  setInterval(updateClock, 1000);