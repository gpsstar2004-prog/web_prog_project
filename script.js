var loggedIn = false;
var myCourses = [];
var activeFilter = 'All';
var activeSearch = '';
var isLight = false;

/* COURSES DATA */
var courses = [
  { id:1, title:'Complete Python Bootcamp: Zero to Hero', cat:'Development', emoji:'🐍', rating:4.9, students:'124k', instructor:'Alex Chen', price:2499, orig:8299, badge:'bestseller', bg:'linear-gradient(135deg,#0d2a0d,#0a2a1a)', duration:'42h', lessons:210, level:'Beginner',
    subtopics:[
      { icon:'📌', title:'Python Fundamentals', lessons:18, desc:'Variables, data types, operators, and control flow.' },
      { icon:'🔄', title:'Loops & Functions', lessons:22, desc:'For/while loops, lambda functions, recursion.' },
      { icon:'📦', title:'Modules & Packages', lessons:16, desc:'pip, virtual environments, standard library.' },
      { icon:'📂', title:'File Handling & OOP', lessons:24, desc:'Classes, inheritance, file I/O, exceptions.' },
      { icon:'🌐', title:'Web Scraping', lessons:14, desc:'Requests, BeautifulSoup, data extraction.' },
      { icon:'🤖', title:'Automation Projects', lessons:20, desc:'Build 5 real-world automation scripts.' }
    ]
  },
  { id:2, title:'UI/UX Design Masterclass with Figma', cat:'Design', emoji:'🎨', rating:4.8, students:'89k', instructor:'James Okafor', price:2799, orig:9999, badge:'new', bg:'linear-gradient(135deg,#1a0a30,#2d0a30)', duration:'28h', lessons:134, level:'Beginner',
    subtopics:[
      { icon:'🎯', title:'Design Principles', lessons:12, desc:'Hierarchy, contrast, alignment, repetition.' },
      { icon:'🖼️', title:'Figma Interface', lessons:18, desc:'Frames, components, auto-layout, variants.' },
      { icon:'📱', title:'Mobile UI Design', lessons:22, desc:'iOS and Android design patterns, spacing systems.' },
      { icon:'🔗', title:'Prototyping', lessons:16, desc:'Smart animate, scrolling, overlay interactions.' },
      { icon:'👥', title:'User Research', lessons:14, desc:'Personas, user flows, low/high-fi wireframes.' },
      { icon:'📁', title:'Portfolio Project', lessons:10, desc:'Design a full app end-to-end for your portfolio.' }
    ]
  },
  { id:3, title:'Data Science & Machine Learning A-Z', cat:'Data Science', emoji:'🤖', rating:4.9, students:'203k', instructor:'Priya Sharma', price:3299, orig:12499, badge:'bestseller', bg:'linear-gradient(135deg,#0a1a30,#0a0d2a)', duration:'56h', lessons:280, level:'Intermediate',
    subtopics:[
      { icon:'🐼', title:'Pandas & NumPy', lessons:28, desc:'DataFrames, array ops, data cleaning pipelines.' },
      { icon:'📊', title:'Data Visualisation', lessons:20, desc:'Matplotlib, Seaborn, Plotly dashboards.' },
      { icon:'🧮', title:'Statistics & Probability', lessons:24, desc:'Distributions, hypothesis testing, Bayesian basics.' },
      { icon:'🍊', title:'ML Algorithms', lessons:48, desc:'Regression, trees, SVMs, clustering, ensembles.' },
      { icon:'🧠', title:'Deep Learning', lessons:36, desc:'Keras, TensorFlow, CNNs, RNNs, transformers.' },
      { icon:'🚀', title:'Capstone Projects', lessons:20, desc:'House price prediction, NLP classifier, recommender.' }
    ]
  },
  { id:4, title:'React & Next.js Complete Guide 2025', cat:'Development', emoji:'⚛', rating:4.7, students:'76k', instructor:'Alex Chen', price:1999, orig:7499, badge:'hot', bg:'linear-gradient(135deg,#0d1a2a,#0a2a20)', duration:'38h', lessons:192, level:'Intermediate',
    subtopics:[
      { icon:'⚛', title:'React Core Concepts', lessons:26, desc:'JSX, props, state, hooks (useState, useEffect).' },
      { icon:'🔄', title:'Advanced Hooks', lessons:18, desc:'useReducer, useRef, Context API, custom hooks.' },
      { icon:'📃', title:'State Management', lessons:16, desc:'Redux Toolkit, Zustand, React Query.' },
      { icon:'🌎', title:'Next.js App Router', lessons:28, desc:'SSR, SSG, ISR, server components, routing.' },
      { icon:'🔒', title:'Auth & API Routes', lessons:16, desc:'NextAuth.js, JWT, REST and tRPC APIs.' },
      { icon:'🚧', title:'Deployment', lessons:14, desc:'Vercel, image optimisation, Core Web Vitals.' }
    ]
  },
  { id:5, title:'Digital Marketing Mastery', cat:'Marketing', emoji:'📊', rating:4.6, students:'51k', instructor:'Sara Mitchell', price:1599, orig:6599, badge:'new', bg:'linear-gradient(135deg,#2a0a10,#1a0a00)', duration:'24h', lessons:118, level:'Beginner',
    subtopics:[
      { icon:'🔍', title:'SEO Fundamentals', lessons:16, desc:'Keyword research, on-page SEO, backlinks.' },
      { icon:'📣', title:'Social Media Marketing', lessons:18, desc:'Instagram, LinkedIn, content calendars, reels.' },
      { icon:'📧', title:'Email Marketing', lessons:12, desc:'Mailchimp, automations, open-rate optimisation.' },
      { icon:'💰', title:'Google & Meta Ads', lessons:22, desc:'Campaign setup, bidding, retargeting, ROAS.' },
      { icon:'📈', title:'Analytics & Reporting', lessons:14, desc:'GA4, Search Console, conversion tracking.' },
      { icon:'🤝', title:'Influencer Marketing', lessons:10, desc:'Finding creators, briefs, commission structures.' }
    ]
  },
  { id:6, title:'Financial Modelling & Valuation', cat:'Business', emoji:'💼', rating:4.8, students:'38k', instructor:'Alex Chen', price:3699, orig:13999, badge:'bestseller', bg:'linear-gradient(135deg,#0a1a0a,#1a2a0a)', duration:'32h', lessons:156, level:'Advanced',
    subtopics:[
      { icon:'📐', title:'Excel for Finance', lessons:18, desc:'Power Query, pivot tables, financial formulas.' },
      { icon:'📊', title:'3-Statement Modelling', lessons:24, desc:'P&L, balance sheet, cash flow integration.' },
      { icon:'💹', title:'DCF Valuation', lessons:20, desc:'WACC, terminal value, sensitivity analysis.' },
      { icon:'🏢', title:'Comparable Analysis', lessons:16, desc:'Trading multiples, deal comps, football field charts.' },
      { icon:'🤝', title:'M&A & LBO Modelling', lessons:22, desc:'Accretion/dilution, debt schedules, IRR.' },
      { icon:'📄', title:'Pitch Deck', lessons:14, desc:'Investment thesis, board-ready outputs.' }
    ]
  }
];

var testimonials = [
  { text:'Learnify completely changed my career. I went from a barista to a front-end developer in 8 months. The course quality is unmatched.', name:'Marcus K.', role:'Frontend Dev at Shopify', emoji:'😊', stars:5 },
  { text:'The instructors are incredible. Real-world examples, practical projects, and fast responses. Worth every penny.', name:'Ananya P.', role:'Data Analyst', emoji:'🙋', stars:5 },
  { text:'Tried Udemy and Coursera - Learnify is the best. The UX is clean, content is current, and certificates are legit.', name:'Tom R.', role:'UX Designer', emoji:'👨‍💻', stars:5 },
  { text:'Finished 3 courses in 2 months and got promoted. My manager noticed the skills immediately. 100% recommend.', name:'Sofia L.', role:'Product Manager', emoji:'👩‍💼', stars:5 },
  { text:'The mobile app is fantastic. I learned Python during my daily commute and finished in 6 weeks!', name:'Kenji T.', role:'Software Engineer', emoji:'🧑‍💻', stars:5 },
  { text:'Lifetime access is a game-changer. Content gets updated regularly and I keep coming back to refresh skills.', name:'Fatima A.', role:'ML Researcher', emoji:'👩‍🔬', stars:5 }
];

/* THEME */
function toggleTheme() {
  isLight = !isLight;
  document.getElementById('htmlRoot').classList.toggle('light', isLight);
  document.getElementById('themeIcon').innerHTML = isLight ? '☀️' : '🌙';
  try { localStorage.setItem('learnify-theme', isLight ? 'light' : 'dark'); } catch(e){}
}
(function(){
  try {
    var saved = localStorage.getItem('learnify-theme');
    if (saved === 'light') {
      isLight = true;
      document.getElementById('htmlRoot').classList.add('light');
      var ic = document.getElementById('themeIcon');
      if (ic) ic.innerHTML = '☀️';
    }
  } catch(e){}
})();

/* COURSE CARD */
function courseCard(c) {
  var enrolled = myCourses.find(function(x){ return x.id === c.id; });
  var rows = c.subtopics.map(function(s) {
    return '<div class="subtopic-row"><div class="subtopic-icon">' + s.icon + '</div><div class="subtopic-body"><div class="subtopic-title">' + s.title + '<span class="subtopic-lessons">' + s.lessons + ' lessons</span></div><div class="subtopic-desc">' + s.desc + '</div></div></div>';
  }).join('');
  var enrollLabel = enrolled ? '✓ Enrolled' : 'Enroll';
  var ctaLabel = enrolled ? '✓ Enrolled &mdash; Go to Dashboard' : 'Enroll Now &mdash; ₹' + c.price.toLocaleString('en-IN');
  return '<div class="course-card" id="card-' + c.id + '">' +
    '<div class="course-thumb-grid" style="background:' + c.bg + '"><span style="font-size:60px">' + c.emoji + '</span>' +
    '<span class="course-badge badge-' + c.badge + '">' + c.badge.charAt(0).toUpperCase() + c.badge.slice(1) + '</span></div>' +
    '<div class="course-body">' +
      '<div class="course-meta"><span class="course-cat">' + c.cat + '</span><span style="color:#f5c518;font-size:13px;">⭐ ' + c.rating + '</span></div>' +
      '<div class="course-title-card">' + c.title + '</div>' +
      '<div class="course-instructor"><div class="avatar" style="background:linear-gradient(135deg,var(--accent),var(--accent3))">' + c.instructor.split(' ').map(function(w){return w[0];}).join('') + '</div><span>' + c.instructor + '</span></div>' +
      '<div class="course-meta-row"><span>👥 ' + c.students + '</span><span>⏱ ' + c.duration + '</span><span>📗 ' + c.level + '</span></div>' +
      '<div class="course-footer">' +
        '<div><span class="course-price">₹' + c.price.toLocaleString('en-IN') + '</span><span class="course-price-old">₹' + c.orig.toLocaleString('en-IN') + '</span></div>' +
        '<div style="display:flex;gap:7px;align-items:center;">' +
          '<button class="expand-btn" onclick="toggleSubtopics(' + c.id + ')"><svg id="expand-icon-' + c.id + '" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" style="transition:transform .3s"><path d="M6 9l6 6 6-6"/></svg> Curriculum</button>' +
          '<button class="course-enroll" id="enroll-' + c.id + '" onclick="enrollCourse(' + c.id + ')">' + enrollLabel + '</button>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="subtopics-panel" id="subtopics-' + c.id + '" style="display:none;">' +
      '<div class="subtopics-header"><span>📋 Course Curriculum</span><span style="font-size:12px;color:var(--muted)">' + c.lessons + ' lessons &middot; ' + c.duration + '</span></div>' +
      rows +
      '<button class="btn btn-primary" style="width:100%;justify-content:center;margin-top:16px;font-size:13px;" onclick="enrollCourse(' + c.id + ')">' + ctaLabel + '</button>' +
    '</div>' +
  '</div>';
}

function getFiltered() {
  var list = activeFilter === 'All' ? courses : courses.filter(function(c){ return c.cat === activeFilter; });
  if (activeSearch.length > 1) {
    var q = activeSearch.toLowerCase();
    list = list.filter(function(c) {
      return c.title.toLowerCase().indexOf(q) > -1 || c.cat.toLowerCase().indexOf(q) > -1 ||
        c.instructor.toLowerCase().indexOf(q) > -1 ||
        c.subtopics.some(function(s){ return s.title.toLowerCase().indexOf(q) > -1 || s.desc.toLowerCase().indexOf(q) > -1; });
    });
  }
  return list;
}

function renderCourses() {
  var grid = document.getElementById('coursesGrid');
  var list = getFiltered();
  if (!list.length) {
    grid.innerHTML = '<div style="color:var(--muted);grid-column:1/-1;text-align:center;padding:60px 20px;"><div style="font-size:40px;margin-bottom:12px">🔍</div><strong style="display:block;margin-bottom:8px;font-family:var(--font-head);font-size:18px;">No courses found</strong><p style="font-size:14px">Try a different keyword or <button onclick="clearSearch()" style="color:var(--accent);background:none;border:none;cursor:pointer;font-size:14px;font-family:var(--font-body);">clear search</button></p></div>';
    return;
  }
  grid.innerHTML = list.map(courseCard).join('');
}

function setFilter(btn, cat) {
  document.querySelectorAll('.filter-btn').forEach(function(b){ b.classList.remove('active'); });
  btn.classList.add('active');
  activeFilter = cat;
  renderCourses();
}

function filterCourses(cat) {
  activeSearch = '';
  document.getElementById('searchInput').value = '';
  document.getElementById('searchClear').style.display = 'none';
  document.getElementById('searchResultsBanner').classList.remove('visible');
  activeFilter = cat;
  document.querySelectorAll('.filter-btn').forEach(function(b){ b.classList.toggle('active', b.textContent.trim() === cat || (cat === 'All' && b.textContent.trim() === 'All')); });
  renderCourses();
  document.getElementById('courses').scrollIntoView({ behavior:'smooth' });
  showToast('Showing ' + cat + ' courses');
}

function toggleSubtopics(id) {
  var panel = document.getElementById('subtopics-' + id);
  var icon = document.getElementById('expand-icon-' + id);
  var card = document.getElementById('card-' + id);
  var isOpen = panel.style.display !== 'none';
  panel.style.display = isOpen ? 'none' : 'block';
  icon.style.transform = isOpen ? '' : 'rotate(180deg)';
  card.classList.toggle('expanded', !isOpen);
  if (!isOpen) setTimeout(function(){ card.scrollIntoView({ behavior:'smooth', block:'nearest' }); }, 50);
}

/* SEARCH */
var searchDebounce;
function handleSearch(val) {
  document.getElementById('searchClear').style.display = val.length ? 'flex' : 'none';
  clearTimeout(searchDebounce);
  searchDebounce = setTimeout(function() {
    if (val.length >= 2) { showDropdown(val); activeSearch = val; renderCourses(); updateBanner(); }
    else if (!val.length) { clearSearch(); }
    else { document.getElementById('searchDropdown').style.display = 'none'; }
  }, 280);
}

function showDropdown(val) {
  var dd = document.getElementById('searchDropdown');
  var q = val.toLowerCase();
  var hits = [];
  courses.forEach(function(c) {
    if (hits.length < 7 && c.title.toLowerCase().indexOf(q) > -1) hits.push({ label: c.emoji + ' ' + c.title, sub: c.cat, id: c.id, kw: '' });
    c.subtopics.forEach(function(s) {
      if (hits.length < 7 && (s.title.toLowerCase().indexOf(q) > -1 || s.desc.toLowerCase().indexOf(q) > -1))
        hits.push({ label: s.icon + ' ' + s.title, sub: 'in ' + c.title, id: c.id, kw: s.title });
    });
  });
  if (!hits.length) { dd.innerHTML = '<div class="dd-empty">No matches found</div>'; dd.style.display = 'block'; return; }
  dd.innerHTML = hits.map(function(h, i) {
    return '<div class="dd-item" onclick="selectResult(' + i + ')">' + '<span class="dd-label">' + h.label + '</span><span class="dd-cat">' + h.sub + '</span></div>';
  }).join('');
  dd._hits = hits;
  dd.style.display = 'block';
}

function selectResult(i) {
  var dd = document.getElementById('searchDropdown');
  var h = dd._hits[i];
  dd.style.display = 'none';
  var term = h.kw || courses.find(function(c){ return c.id === h.id; }).title;
  document.getElementById('searchInput').value = term;
  document.getElementById('searchClear').style.display = 'flex';
  activeSearch = term; activeFilter = 'All';
  renderCourses(); updateBanner();
  document.getElementById('courses').scrollIntoView({ behavior:'smooth' });
  if (h.kw) setTimeout(function(){ toggleSubtopics(h.id); }, 500);
}

function doSearch() {
  var val = document.getElementById('searchInput').value.trim();
  document.getElementById('searchDropdown').style.display = 'none';
  if (!val) return;
  activeSearch = val; activeFilter = 'All';
  renderCourses(); updateBanner();
  document.getElementById('courses').scrollIntoView({ behavior:'smooth' });
}

function searchKeydown(e) {
  if (e.key === 'Enter') doSearch();
  if (e.key === 'Escape') { clearSearch(); document.getElementById('searchDropdown').style.display = 'none'; }
}

function fillSearch(val) {
  document.getElementById('searchInput').value = val;
  document.getElementById('searchClear').style.display = 'flex';
  activeSearch = val; activeFilter = 'All';
  renderCourses(); updateBanner();
  document.getElementById('searchDropdown').style.display = 'none';
  document.getElementById('courses').scrollIntoView({ behavior:'smooth' });
}

function clearSearch() {
  document.getElementById('searchInput').value = '';
  document.getElementById('searchClear').style.display = 'none';
  document.getElementById('searchDropdown').style.display = 'none';
  activeSearch = '';
  renderCourses(); updateBanner();
}

function updateBanner() {
  var banner = document.getElementById('searchResultsBanner');
  var text = document.getElementById('searchResultsText');
  if (!activeSearch) { banner.classList.remove('visible'); return; }
  var count = getFiltered().length;
  text.textContent = count + ' result' + (count !== 1 ? 's' : '') + ' for "' + activeSearch + '"';
  banner.classList.add('visible');
}

document.addEventListener('click', function(e) {
  var wrap = document.getElementById('searchWrapper');
  if (wrap && !wrap.contains(e.target)) document.getElementById('searchDropdown').style.display = 'none';
});

/* ENROLL */
function enrollCourse(id) {
  if (!loggedIn) { openModal('login'); showToast('Please sign in to enroll'); return; }
  var course = courses.find(function(c){ return c.id === id; });
  if (!course) return;
  if (myCourses.find(function(c){ return c.id === id; })) { showToast('Already in your courses!'); openDash(); return; }
  myCourses.push(Object.assign({}, course, { progress:0, addedAt: new Date().toLocaleDateString('en-IN') }));
  renderDash(); renderCourses();
  showToast('"' + course.title.substring(0,30) + '..." added to My Courses!');
}

/* DASHBOARD */
function openDash() { renderDash(); document.getElementById('dashPanel').classList.add('open'); }
function closeDash() { document.getElementById('dashPanel').classList.remove('open'); }
function closeDashOutside(e) { if (e.target === document.getElementById('dashPanel')) closeDash(); }

function renderDash() {
  var list = document.getElementById('myCoursesList');
  var empty = document.getElementById('myCoursesEmpty');
  document.getElementById('dashCount').textContent = myCourses.length;
  document.getElementById('dashHours').textContent = (myCourses.length * 12) + 'h';
  document.getElementById('dashCerts').textContent = myCourses.filter(function(c){ return c.progress >= 100; }).length;
  var badge = document.getElementById('navBadge');
  if (badge) badge.textContent = myCourses.length || '';
  if (!myCourses.length) { list.style.display = 'none'; empty.style.display = 'block'; return; }
  empty.style.display = 'none'; list.style.display = 'flex';
  list.innerHTML = myCourses.map(function(c) {
    return '<div class="my-course-item"><div class="my-course-thumb" style="background:' + c.bg + '">' + c.emoji + '</div>' +
      '<div class="my-course-info"><div class="my-course-title">' + c.title + '</div>' +
      '<div class="my-course-meta">' + c.cat + ' &middot; Added ' + c.addedAt + '</div>' +
      '<div class="my-progress-track"><div class="my-progress-fill" style="width:' + c.progress + '%"></div></div>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;margin-top:6px;">' +
        '<span style="font-size:11px;color:var(--muted)">' + c.progress + '% complete</span>' +
        '<div style="display:flex;gap:6px;">' +
          '<button class="mc-btn mc-continue" onclick="progressCourse(' + c.id + ')">▶ Continue</button>' +
          '<button class="mc-btn mc-remove" onclick="removeCourse(' + c.id + ')">✕</button>' +
        '</div></div></div></div>';
  }).join('');
}

function progressCourse(id) {
  var c = myCourses.find(function(x){ return x.id === id; });
  if (!c) return;
  c.progress = Math.min(c.progress + 10, 100);
  renderDash();
  showToast(c.progress === 100 ? 'Course complete! Certificate earned!' : 'Progress: ' + c.progress + '%');
}

function removeCourse(id) {
  myCourses = myCourses.filter(function(c){ return c.id !== id; });
  renderDash(); renderCourses();
  showToast('Course removed from your list.');
}

/* AUTH */
function openModal(type) { document.getElementById('authModal').classList.add('open'); switchTab(type); }
function closeModal() { document.getElementById('authModal').classList.remove('open'); }
function closeModalOutside(e) { if (e.target === document.getElementById('authModal')) closeModal(); }
function switchTab(tab) {
  var isLogin = tab === 'login';
  document.getElementById('loginForm').style.display = isLogin ? '' : 'none';
  document.getElementById('signupForm').style.display = isLogin ? 'none' : '';
  document.getElementById('loginTab').classList.toggle('active', isLogin);
  document.getElementById('signupTab').classList.toggle('active', !isLogin);
  document.getElementById('modalTitle').textContent = isLogin ? 'Welcome Back' : 'Create Account';
  var err = document.getElementById('loginError');
  if (err) err.style.display = 'none';
}
function submitLogin() {
  var email = document.getElementById('loginEmail').value.trim();
  var pass = document.getElementById('loginPassword').value;
  var err = document.getElementById('loginError');
  if (email === 'student@learnify.com' && pass === 'learn123') {
    loggedIn = true; err.style.display = 'none'; closeModal(); updateNav(); showToast('Welcome back, Gyan prakash!');
  } else { err.style.display = 'block'; }
}
function submitSignup() { loggedIn = true; closeModal(); updateNav(); showToast('Account created! Welcome to Learnify!'); }
function logOut() { loggedIn = false; myCourses = []; closeDash(); updateNav(); renderCourses(); showToast('Signed out. See you soon!'); }
function updateNav() {
  document.getElementById('navSignIn').style.display = loggedIn ? 'none' : '';
  document.getElementById('navStartFree').style.display = loggedIn ? 'none' : '';
  document.getElementById('navMyCourses').style.display = loggedIn ? 'inline-flex' : 'none';
  document.getElementById('navUser').style.display = loggedIn ? 'flex' : 'none';
}

/* MISC */
function toggleMobile() { document.getElementById('mobileMenu').classList.toggle('open'); }
function subscribeEmail() {
  var email = document.getElementById('emailInput').value;
  if (!email || email.indexOf('@') < 0) { showToast('Please enter a valid email'); return; }
  document.getElementById('emailInput').value = '';
  showToast("You're in! Check your inbox.");
}
var toastTimer;
function showToast(msg) {
  clearTimeout(toastTimer);
  var t = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  t.classList.add('show');
  toastTimer = setTimeout(function(){ t.classList.remove('show'); }, 3200);
}
window.addEventListener('scroll', function() {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40);
  document.getElementById('scrollTop').classList.toggle('visible', window.scrollY > 400);
});
function animateCounters() {
  document.querySelectorAll('.counter').forEach(function(el) {
    var target = +el.dataset.target, current = 0, step = target / 60;
    var timer = setInterval(function() {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current).toLocaleString();
      if (current >= target) clearInterval(timer);
    }, 24);
  });
}
var obs = new IntersectionObserver(function(entries) {
  entries.forEach(function(e){ if(e.isIntersecting){ animateCounters(); obs.disconnect(); } });
}, { threshold:.3 });
var hs = document.querySelector('.hero-stats');
if (hs) obs.observe(hs);

function renderTestimonials() {
  var doubled = testimonials.concat(testimonials);
  document.getElementById('testiTrack').innerHTML = doubled.map(function(t) {
    return '<div class="testi-card"><div class="testi-stars">' + '⭐'.repeat(t.stars) + '</div><p class="testi-text">"' + t.text + '"</p>' +
      '<div class="testi-author"><div class="testi-avatar" style="background:var(--surface2);font-size:22px">' + t.emoji + '</div>' +
      '<div class="testi-info"><strong>' + t.name + '</strong><span>' + t.role + '</span></div></div></div>';
  }).join('');
}

renderCourses();
renderTestimonials();
setTimeout(function(){ var p = document.getElementById('heroProg'); if(p) p.style.width='68%'; }, 800);