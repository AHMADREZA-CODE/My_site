/* Tailwind Runtime Theme Configuration */
if (typeof tailwind !== 'undefined') {
  tailwind.config = {
    theme: {
      extend: {
        fontFamily: {
          sans: ['Plus Jakarta Sans', 'sans-serif'],
          display: ['Space Grotesk', 'Plus Jakarta Sans', 'sans-serif'],
          serif: ['Instrument Serif', 'Georgia', 'serif'],
          mono: ['JetBrains Mono', 'monospace'],
          persian: ['Vazirmatn', 'sans-serif'],
        },
        colors: {
          void: '#050811',
          obsidian: '#090D16',
          deepblue: '#0A192F',
          midblue: '#0F294A',
          royal: '#1D4ED8',
          electric: '#2563EB',
          bright: '#3B82F6',
          glow: '#60A5FA',
          ice: '#93C5FD',
        }
      }
    }
  };
}

const BLOG_POSTS = [
  {
    day: 'POST 01',
    date: '2026-12-01',
    url: 'blog/post-01-foundations-of-agi.html',
    tag: 'AGI & Research',
    readTime: '4 min read',
    title: 'Foundations of General Intelligence: From Narrow Models to Reasoning Systems',
    persianSubtitle: 'مقاله پژوهشی اول: مبانی هوش مصنوعی عمومی (AGI) و معماری‌های استدلال‌گر — احمدرضا قاسمی چرمهینی',
    summary: 'Exploring why scaling statistical pattern matching alone is insufficient without structured world models, memory, and adaptive reasoning mechanisms.',
    content: [
      'Modern deep learning architectures demonstrate remarkable fluency across language and perception benchmarks, yet true general intelligence requires compositional reasoning, continual adaptation, and grounded world representations.',
      'In this research note, I outline the core architectural questions guiding my study toward Artificial General Intelligence (AGI) and Artificial Superintelligence (ASI) at Kohandaj University in Isfahan.'
    ]
  },
  {
    day: 'POST 02',
    date: '2026-11-30',
    url: 'blog/post-02-visual-perception-pipelines.html',
    tag: 'Computer Vision',
    readTime: '5 min read',
    title: 'Designing Real-Time Visual Understanding Pipelines with OpenCV & Deep Neural Networks',
    persianSubtitle: 'مقاله فنی دوم: پردازش تصویر و بینایی ماشین عمیق — احمدرضا قاسمی چرمهینی',
    summary: 'Notes on combining classical geometric image processing with modern object detection and segmentation backbones for robust environmental perception.',
    content: [
      'Reliable visual understanding begins before the neural network forward pass: illumination normalization, spatial calibration, and noise filtering directly impact downstream detection and segmentation accuracy.',
      'This entry documents practical experiments pairing OpenCV preprocessing pipelines with YOLO and convolutional feature extractors.'
    ]
  },
  {
    day: 'POST 03',
    date: '2026-11-29',
    url: 'blog/post-03-gods-hand-embodied-ai.html',
    tag: 'Deep Learning',
    readTime: '4 min read',
    title: "God's Hand Concept Note: Bridging AI Perception with Human-Environment Interaction",
    persianSubtitle: 'مقاله مفهومی پروژه دست خدا (God’s Hand): تعامل هوشمند انسان، هوش مصنوعی و محیط',
    summary: 'Conceptual architecture examining how multimodal perception and intelligent agents can interact naturally with people and physical surroundings.',
    content: [
      "God's Hand explores how artificial intelligence can step beyond isolated chat windows to perceive context, assist human intent, and collaborate seamlessly with the surrounding environment.",
      'By unifying computer vision, representation learning, and human-centered interface design, intelligent systems can become intuitive extensions of human capability.'
    ]
  }
];

const TOOLKIT_CATEGORIES = [
  {
    num: '01',
    filter: 'eng',
    title: 'Programming & Software Engineering',
    items: ['Python', 'C++', 'Java', 'JavaScript', 'Object-Oriented Programming', 'Data Structures', 'Algorithms', 'Problem Solving']
  },
  {
    num: '02',
    filter: 'ai',
    title: 'Artificial Intelligence & Machine Learning',
    items: ['Artificial Intelligence', 'Machine Learning', 'Supervised Learning', 'Unsupervised Learning', 'Reinforcement Learning', 'Model Evaluation', 'Feature Engineering', 'Predictive Modeling']
  },
  {
    num: '03',
    filter: 'ai',
    title: 'Deep Learning & Neural Networks',
    items: ['Deep Learning', 'Artificial Neural Networks', 'Convolutional Neural Networks (CNN)', 'Recurrent Neural Networks (RNN)', 'LSTM & GRU', 'Transformers', 'Model Training', 'Optimization']
  },
  {
    num: '04',
    filter: 'genai',
    title: 'Generative AI & LLM Engineering',
    items: ['Large Language Models (LLMs)', 'Generative AI', 'Prompt Engineering', 'Retrieval-Augmented Generation (RAG)', 'AI Agents', 'Embeddings', 'Fine-Tuning', 'LoRA', 'LangChain', 'LlamaIndex']
  },
  {
    num: '05',
    filter: 'genai',
    title: 'Natural Language Processing',
    items: ['Natural Language Processing (NLP)', 'Text Processing', 'Text Classification', 'Tokenization', 'Word Embeddings', 'Semantic Search', 'Language Models']
  },
  {
    num: '06',
    filter: 'vision',
    title: 'Computer Vision & Image Processing',
    items: ['Computer Vision', 'OpenCV', 'Image Processing', 'Object Detection', 'Image Segmentation', 'YOLO', 'Feature Extraction', 'Visual Recognition']
  },
  {
    num: '07',
    filter: 'vision',
    title: 'Data Science & Data Analysis',
    items: ['NumPy', 'Pandas', 'Matplotlib', 'Data Analysis', 'Data Preprocessing', 'Data Visualization', 'Statistical Analysis', 'Feature Engineering']
  },
  {
    num: '08',
    filter: 'eng',
    title: 'Backend Development & API Engineering',
    items: ['Backend Development', 'RESTful APIs', 'API Development', 'API Integration', 'Django', 'Flask', 'Software Architecture']
  },
  {
    num: '09',
    filter: 'eng',
    title: 'Databases & Data Management',
    items: ['SQL', 'PostgreSQL', 'MySQL', 'MongoDB', 'Database Design', 'Database Management', 'Data Modeling']
  },
  {
    num: '10',
    filter: 'eng',
    title: 'Development Tools & Infrastructure',
    items: ['Git', 'GitHub', 'Docker', 'Linux', 'Jupyter Notebook', 'VS Code', 'PyCharm', 'Conda', 'Development Environments']
  },
  {
    num: '11',
    filter: 'eng',
    title: 'Mathematics & Theoretical Foundations',
    items: ['Linear Algebra', 'Calculus', 'Probability', 'Statistics', 'Discrete Mathematics', 'Mathematical Optimization', 'Numerical Methods']
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReducedMotion = prefersReducedMotionQuery.matches;

  const toastEl = document.getElementById('toast');
  const toastMsgEl = document.getElementById('toast-msg');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl || !toastMsgEl) return;
    toastMsgEl.textContent = message;
    toastEl.classList.remove('translate-y-20', 'opacity-0');
    toastEl.classList.add('translate-y-0', 'opacity-100');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('translate-y-0', 'opacity-100');
      toastEl.classList.add('translate-y-20', 'opacity-0');
    }, 2600);
  }

  function copyTextSafely(text, successMsg, fallbackMsg) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => execFallbackCopy(text, successMsg, fallbackMsg)
      );
    } else {
      execFallbackCopy(text, successMsg, fallbackMsg);
    }
  }

  function execFallbackCopy(text, successMsg, fallbackMsg) {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    try {
      const ok = document.execCommand('copy');
      showToast(ok ? successMsg : fallbackMsg);
    } catch (err) {
      showToast(fallbackMsg);
    } finally {
      document.body.removeChild(temp);
    }
  }

  // Constellation Background Canvas
  const canvas = document.getElementById('constellation-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let nodes = [];
  let rafId = null;
  let width = 0;
  let height = 0;
  const pointer = { x: null, y: null };

  function createNodes(w, h) {
    const area = w * h;
    const count = Math.max(20, Math.min(64, Math.floor(area / 26000)));
    const list = [];
    for (let i = 0; i < count; i++) {
      list.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 1.1
      });
    }
    return list;
  }

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    nodes = createNodes(width, height);
    drawConstellationFrame(false);
  }

  function drawConstellationFrame(stepMotion) {
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, width, height);
    const maxDist = Math.min(155, Math.max(110, width * 0.11));
    const maxDistSq = maxDist * maxDist;

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (stepMotion) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      }

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dx = n.x - m.x;
        const dy = n.y - m.y;
        const dSq = dx * dx + dy * dy;
        if (dSq < maxDistSq) {
          const alpha = (1 - Math.sqrt(dSq) / maxDist) * 0.22;
          ctx.strokeStyle = `rgba(96, 165, 250, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();
        }
      }

      if (pointer.x !== null && pointer.y !== null) {
        const pdx = n.x - pointer.x;
        const pdy = n.y - pointer.y;
        const pDistSq = pdx * pdx + pdy * pdy;
        if (pDistSq < maxDistSq * 1.2) {
          const pAlpha = (1 - Math.sqrt(pDistSq) / (maxDist * 1.1)) * 0.35;
          ctx.strokeStyle = `rgba(147, 197, 253, ${pAlpha.toFixed(3)})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = 'rgba(96, 165, 250, 0.58)';
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function stopConstellation() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function loopConstellation() {
    if (document.hidden || prefersReducedMotion) {
      rafId = null;
      return;
    }
    drawConstellationFrame(true);
    rafId = requestAnimationFrame(loopConstellation);
  }

  function startConstellationIfAllowed() {
    if (!canvas || !ctx || document.hidden || prefersReducedMotion) return;
    if (rafId === null) {
      rafId = requestAnimationFrame(loopConstellation);
    }
  }

  if (canvas && ctx) {
    resizeCanvas();
    startConstellationIfAllowed();

    window.addEventListener('resize', resizeCanvas, { passive: true });
    window.addEventListener('pointermove', (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    }, { passive: true });
    window.addEventListener('pointerleave', () => {
      pointer.x = null;
      pointer.y = null;
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopConstellation();
      } else {
        startConstellationIfAllowed();
      }
    });
  }

  // Safe local asset probe (supports .png, .jpg, .jpeg, .webp)
  document.querySelectorAll('img[data-asset-base]').forEach((imgEl) => {
    const base = imgEl.getAttribute('data-asset-base');
    const fallback = imgEl.parentElement ? imgEl.parentElement.querySelector('.asset-fallback') : null;
    const initialSrc = imgEl.getAttribute('src');
    const extensions = ['png', 'jpg', 'jpeg', 'webp'];
    const candidates = [];

    if (initialSrc) {
      candidates.push(initialSrc);
    }
    extensions.forEach((ext) => {
      const pLower = `${base}.${ext}`;
      const pUpper = `${base}.${ext.toUpperCase()}`;
      if (!candidates.includes(pLower)) candidates.push(pLower);
      if (!candidates.includes(pUpper)) candidates.push(pUpper);
    });

    let idx = 0;

    const showLoadedImage = () => {
      imgEl.classList.remove('hidden');
      if (fallback) fallback.classList.add('hidden');
    };

    imgEl.onload = showLoadedImage;

    imgEl.onerror = () => {
      idx += 1;
      if (idx < candidates.length) {
        imgEl.src = candidates[idx];
      } else {
        imgEl.classList.add('hidden');
        if (fallback) fallback.classList.remove('hidden');
      }
    };

    if (imgEl.complete && imgEl.naturalWidth > 0) {
      showLoadedImage();
    } else if (candidates.length > 0) {
      imgEl.src = candidates[0];
    }
  });

  // Blog Cards & Quick Reader Modal
  const blogGrid = document.getElementById('blog-grid');
  const blogModal = document.getElementById('blog-reader-modal');
  const blogModalMeta = document.getElementById('blog-modal-meta');
  const blogModalTitle = document.getElementById('blog-modal-title');
  const blogModalFa = document.getElementById('blog-modal-fa');
  const blogModalBody = document.getElementById('blog-modal-body');
  const blogModalFile = document.getElementById('blog-modal-file');
  const blogModalDirectLink = document.getElementById('blog-modal-direct-link');
  const closeBlogModalBtn = document.getElementById('close-blog-modal-btn');
  let lastModalTrigger = null;

  function isOpenModal() {
    return Boolean(blogModal && !blogModal.classList.contains('hidden'));
  }

  function getFocusableInModal() {
    if (!blogModal) return [];
    return Array.from(
      blogModal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    );
  }

  function openBlogPreview(post, triggerEl) {
    if (!blogModal) return;
    lastModalTrigger = triggerEl || document.activeElement;
    if (blogModalMeta) blogModalMeta.textContent = `${post.day} · ${post.date} · ${post.tag} · ${post.readTime}`;
    if (blogModalTitle) blogModalTitle.textContent = post.title;
    if (blogModalFa) blogModalFa.textContent = post.persianSubtitle;
    if (blogModalBody) {
      blogModalBody.replaceChildren();
      post.content.forEach((paragraphText) => {
        const p = document.createElement('p');
        p.textContent = paragraphText;
        blogModalBody.appendChild(p);
      });
    }
    if (blogModalFile) blogModalFile.textContent = `GitHub Pages Path: /${post.url}`;
    if (blogModalDirectLink) blogModalDirectLink.setAttribute('href', post.url);
    blogModal.classList.remove('hidden');
    blogModal.classList.add('flex');
    if (closeBlogModalBtn) closeBlogModalBtn.focus();
  }

  function closeBlogPreview() {
    if (!isOpenModal()) return;
    blogModal.classList.add('hidden');
    blogModal.classList.remove('flex');
    if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
      lastModalTrigger.focus();
    }
    lastModalTrigger = null;
  }

  if (closeBlogModalBtn) closeBlogModalBtn.addEventListener('click', closeBlogPreview);
  if (blogModal) {
    blogModal.addEventListener('click', (e) => {
      if (e.target === blogModal) closeBlogPreview();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!isOpenModal()) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeBlogPreview();
      return;
    }
    if (e.key === 'Tab') {
      const focusables = getFocusableInModal();
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  function renderBlogPosts(tagFilter = 'all') {
    if (!blogGrid) return;
    const filtered = tagFilter === 'all'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.tag === tagFilter);

    const fragment = document.createDocumentFragment();

    filtered.forEach((post) => {
      const card = document.createElement('article');
      card.className = 'editorial-card rounded-2xl p-6 flex flex-col justify-between space-y-5';

      const topDiv = document.createElement('div');
      topDiv.className = 'space-y-3';

      const metaRow = document.createElement('div');
      metaRow.className = 'flex items-center justify-between gap-2 font-mono text-[11px]';

      const dayBadge = document.createElement('span');
      dayBadge.className = 'px-2.5 py-0.5 rounded bg-royal/30 border border-bright/35 text-ice';
      dayBadge.textContent = post.day;

      const dateSpan = document.createElement('span');
      dateSpan.className = 'text-slate-300';
      dateSpan.textContent = `${post.date} · ${post.readTime}`;

      metaRow.append(dayBadge, dateSpan);

      const h3 = document.createElement('h3');
      h3.className = 'font-display text-lg sm:text-xl font-bold text-slate-50 leading-snug';
      const titleLink = document.createElement('a');
      titleLink.href = post.url;
      titleLink.className = 'hover:text-glow transition-colors';
      titleLink.textContent = post.title;
      h3.appendChild(titleLink);

      const faP = document.createElement('p');
      faP.dir = 'rtl';
      faP.lang = 'fa';
      faP.className = 'font-persian text-xs text-ice leading-6';
      faP.textContent = post.persianSubtitle;

      const summaryP = document.createElement('p');
      summaryP.className = 'text-xs sm:text-sm text-slate-300 leading-relaxed';
      summaryP.textContent = post.summary;

      topDiv.append(metaRow, h3, faP, summaryP);

      const footerRow = document.createElement('div');
      footerRow.className = 'pt-4 border-t border-bright/15 flex items-center justify-between gap-3 font-mono text-xs';

      const quickBtn = document.createElement('button');
      quickBtn.type = 'button';
      quickBtn.className = 'text-slate-200 hover:text-glow transition-colors';
      quickBtn.textContent = 'Quick Read';
      quickBtn.addEventListener('click', () => openBlogPreview(post, quickBtn));

      const readLink = document.createElement('a');
      readLink.href = post.url;
      readLink.className = 'inline-flex items-center gap-1.5 text-glow hover:text-ice font-semibold transition-colors';
      const readText = document.createElement('span');
      readText.textContent = 'Read Article';
      const arrowSpan = document.createElement('span');
      arrowSpan.setAttribute('aria-hidden', 'true');
      arrowSpan.textContent = '↗';
      readLink.append(readText, arrowSpan);

      footerRow.append(quickBtn, readLink);
      card.append(topDiv, footerRow);
      fragment.appendChild(card);
    });

    blogGrid.replaceChildren(fragment);
  }

  renderBlogPosts('all');

  document.querySelectorAll('.blog-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.blog-filter-btn').forEach((b) => {
        b.classList.remove('bg-electric', 'text-white', 'font-medium');
        b.classList.add('bg-obsidian', 'border', 'border-bright/25', 'text-slate-300');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('bg-electric', 'text-white', 'font-medium');
      btn.classList.remove('bg-obsidian', 'border', 'border-bright/25', 'text-slate-300');
      btn.setAttribute('aria-pressed', 'true');
      renderBlogPosts(btn.getAttribute('data-blog-tag'));
    });
  });

  // Blog HTML Boilerplate Drawer
  const toggleTemplateBtn = document.getElementById('toggle-blog-template-btn');
  const templatePanel = document.getElementById('blog-template-panel');
  const templateChevron = document.getElementById('blog-template-chevron');
  const boilerplateCodeEl = document.getElementById('blog-boilerplate-code');
  const copyBoilerplateBtn = document.getElementById('copy-blog-boilerplate-btn');

  const BLOG_POST_BOILERPLATE = `<!DOCTYPE html>
<html lang="en" dir="ltr" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Blog Article | Ahmadreza Ghasemi Charmahini — احمدرضا قاسمی چرمهینی</title>
  <meta name="description" content="Blog article by Ahmadreza Ghasemi Charmahini (احمدرضا قاسمی چرمهینی) on Machine Learning, Deep Learning, and AGI." />
  <link rel="canonical" href="https://ahmadrezaghasemichermahini.ir/blog/post-XX.html" />
  <script src="https://cdn.tailwindcss.com"><\/script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Vazirmatn:wght@400;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../style.css" />
</head>
<body class="bg-void text-slate-100 min-h-screen px-5 sm:px-8 py-14 selection:bg-electric selection:text-white">
  <main class="max-w-3xl mx-auto space-y-6">
    <a href="../index.html#blog" class="text-xs font-mono text-glow hover:underline">&larr; Back to Blog</a>
    <header class="space-y-3 border-b border-bright/20 pb-6">
      <p class="text-xs font-mono text-glow">2026-12-02 · AI RESEARCH BLOG</p>
      <h1 class="text-3xl sm:text-4xl font-extrabold text-white">Blog Article Title</h1>
      <p dir="rtl" lang="fa" class="font-persian text-sm text-ice">
        احمدرضا قاسمی چرمهینی — عنوان فارسی مقاله بلاگ
      </p>
    </header>
    <article class="space-y-4 text-slate-300 leading-relaxed">
      <p>Write your blog article, experiment summary, or technical reflection here...</p>
    </article>
  </main>
</body>
</html>`;

  if (boilerplateCodeEl) boilerplateCodeEl.textContent = BLOG_POST_BOILERPLATE;

  if (toggleTemplateBtn && templatePanel && templateChevron) {
    toggleTemplateBtn.addEventListener('click', () => {
      const expanded = toggleTemplateBtn.getAttribute('aria-expanded') === 'true';
      toggleTemplateBtn.setAttribute('aria-expanded', String(!expanded));
      templatePanel.classList.toggle('hidden');
      templateChevron.textContent = expanded ? 'Expand +' : 'Collapse −';
    });
  }

  if (copyBoilerplateBtn) {
    copyBoilerplateBtn.addEventListener('click', () => {
      copyTextSafely(
        BLOG_POST_BOILERPLATE,
        'Copied GitHub Pages Blog HTML template',
        'Template ready to copy'
      );
    });
  }

  // Illustrative Activity Cadence Matrix
  const heatmapGrid = document.getElementById('heatmap-grid');
  const hoverInfo = document.getElementById('heatmap-hover-info');

  function renderHeatmap(days) {
    if (!heatmapGrid) return;
    const fragment = document.createDocumentFragment();
    const today = new Date();

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const iso = date.toISOString().slice(0, 10);

      const seed = (date.getDate() * 7 + date.getMonth() * 13 + i) % 11;
      const level = seed < 4 ? 0 : seed < 6 ? 1 : seed < 8 ? 2 : seed < 10 ? 3 : 4;

      const cell = document.createElement('button');
      cell.type = 'button';
      cell.ariaLabel = `Illustrative cadence cell for ${iso} (level ${level} of 4)`;
      cell.className = `w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-[3px] hm-${level} transition-transform hover:scale-125 focus:outline-none focus:ring-1 focus:ring-glow`;

      const updateInfo = () => {
        if (hoverInfo) hoverInfo.textContent = `${iso} — Illustrative cadence cell (non-live pattern)`;
      };
      cell.addEventListener('mouseenter', updateInfo);
      cell.addEventListener('focus', updateInfo);
      cell.addEventListener('click', updateInfo);

      fragment.appendChild(cell);
    }
    heatmapGrid.replaceChildren(fragment);
  }

  renderHeatmap(365);

  document.querySelectorAll('.range-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.range-tab').forEach((b) => {
        b.classList.remove('bg-electric', 'text-white', 'font-medium');
        b.classList.add('text-slate-300');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('bg-electric', 'text-white', 'font-medium');
      btn.classList.remove('text-slate-300');
      btn.setAttribute('aria-pressed', 'true');
      renderHeatmap(parseInt(btn.getAttribute('data-range'), 10));
    });
  });

  // Toolkit Cards & Filters
  const toolkitGrid = document.getElementById('toolkit-grid');

  function renderToolkit(filterKey = 'all') {
    if (!toolkitGrid) return;
    const list = filterKey === 'all'
      ? TOOLKIT_CATEGORIES
      : TOOLKIT_CATEGORIES.filter((c) => c.filter === filterKey);

    const fragment = document.createDocumentFragment();

    list.forEach((cat) => {
      const card = document.createElement('div');
      card.className = 'editorial-card rounded-2xl p-6';

      const topBar = document.createElement('div');
      topBar.className = 'flex items-center justify-between mb-3.5';

      const numSpan = document.createElement('span');
      numSpan.className = 'font-mono text-xs text-glow font-semibold';
      numSpan.textContent = cat.num;

      const lineDiv = document.createElement('div');
      lineDiv.className = 'h-px flex-1 mx-3 bg-bright/15';

      topBar.append(numSpan, lineDiv);

      const h3 = document.createElement('h3');
      h3.className = 'font-bold text-base text-slate-50 mb-4';
      h3.textContent = cat.title;

      const pillsWrap = document.createElement('div');
      pillsWrap.className = 'flex flex-wrap gap-2';

      cat.items.forEach((item) => {
        const pill = document.createElement('span');
        pill.className = 'skill-pill cursor-default px-2.5 py-1 rounded-lg bg-deepblue/80 border border-bright/25 font-mono text-[11px] text-slate-200 hover:border-glow hover:text-white';
        pill.textContent = item;
        pillsWrap.appendChild(pill);
      });

      card.append(topBar, h3, pillsWrap);
      fragment.appendChild(card);
    });

    toolkitGrid.replaceChildren(fragment);
  }

  renderToolkit('all');

  document.querySelectorAll('.tk-filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tk-filter').forEach((b) => {
        b.classList.remove('bg-electric', 'text-white', 'font-medium');
        b.classList.add('bg-obsidian', 'border', 'border-bright/25', 'text-slate-300');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('bg-electric', 'text-white', 'font-medium');
      btn.classList.remove('bg-obsidian', 'border', 'border-bright/25', 'text-slate-300');
      btn.setAttribute('aria-pressed', 'true');
      renderToolkit(btn.getAttribute('data-filter'));
    });
  });

  // Direct Email Copy Button
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      const targetEmail = copyEmailBtn.getAttribute('data-copy') || '';
      copyTextSafely(targetEmail, `Copied: ${targetEmail}`, 'Email ready to copy');
    });
  }

  // Mobile Drawer Navigation
  const mobileNavBtn = document.getElementById('mobile-nav-btn');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');

  if (mobileNavBtn && mobileDrawer) {
    mobileNavBtn.addEventListener('click', () => {
      const open = mobileNavBtn.getAttribute('aria-expanded') === 'true';
      mobileNavBtn.setAttribute('aria-expanded', String(!open));
      mobileDrawer.classList.toggle('hidden');
    });

    document.querySelectorAll('.mobile-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.add('hidden');
        mobileNavBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // GSAP Scroll & Hero Animations
  let motionInitialized = false;
  function initMotion() {
    if (motionInitialized || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined' || prefersReducedMotion) return;
    motionInitialized = true;
    gsap.registerPlugin(ScrollTrigger);

    gsap.from('.hero-reveal', {
      y: 22,
      opacity: 0,
      duration: 0.85,
      stagger: 0.1,
      ease: 'power3.out'
    });

    gsap.to('#hero-portrait-frame', {
      yPercent: 6,
      ease: 'none',
      scrollTrigger: {
        trigger: '#home',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    gsap.utils.toArray('.reveal-block').forEach((block) => {
      gsap.from(block, {
        y: 26,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: block,
          start: 'top 84%'
        }
      });
    });
  }

  if (typeof gsap !== 'undefined') {
    initMotion();
  } else {
    window.addEventListener('load', initMotion, { once: true });
  }

  const handleMotionChange = (e) => {
    prefersReducedMotion = e.matches;
    if (prefersReducedMotion) {
      stopConstellation();
      if (canvas && ctx) ctx.clearRect(0, 0, width, height);
    } else {
      resizeCanvas();
      startConstellationIfAllowed();
      initMotion();
    }
  };

  if (typeof prefersReducedMotionQuery.addEventListener === 'function') {
    prefersReducedMotionQuery.addEventListener('change', handleMotionChange);
  }
});
