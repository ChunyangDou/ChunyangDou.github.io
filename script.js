/* ============================================================
   Bilingual i18n, Theme Toggle & Publication Filter
   ============================================================ */

const translations = {
  zh: {
    pageTitle: '窦春阳 | Chunyang Dou — 学术主页',
    brandName: '窦春阳',
    brandSub: 'Chunyang Dou',
    navAbout: '简介',
    navResearch: '研究方向',
    navPublications: '学术论文',
    navConferences: '学术会议',
    navEducation: '教育经历',

    location: '中国 · 安徽合肥',
    eyebrow: '数学 · 图论与组合',
    fullName: '窦春阳',
    altName: 'Chunyang Dou',
    role: '理学博士研究生（硕博连读） · 安徽大学数学科学学院',
    advisor: '导师：彭兴 教授',
    bio: '我目前是安徽大学数学科学学院的硕博连读博士研究生，师从彭兴教授。我的研究兴趣集中在<strong>图论与组合数学</strong>，尤其是<strong>极值图论中与圈相关的极值问题</strong>，涵盖 Turán 问题、广义 Turán 问题（如三角形计数）、谱 Turán 问题以及 Ramsey 数等方向。',
    copyEmail: '复制邮箱',

    metricPublished: '已发表论文',
    metricPreprints: '评审中预印本',
    metricConferences: '参与学术会议',

    researchTitle: '研究方向',
    researchSubtitle: '图与组合 · Graph Theory & Combinatorics',
    res1Title: '圈相关极值图论问题',
    res1Desc: '研究含限定团数与周长、禁止特定圈结构及其扩展图时的最大边数与 Turán 数问题。',
    res2Title: '广义 Turán 与三角形计数',
    res2Desc: '研究在禁止轮图（wheels）或路悬挂图（suspensions of paths）等子图条件下图中三角形的最大个数。',
    res3Title: '谱极值图论与 Ramsey 理论',
    res3Desc: '探索平衡树悬挂图的谱 Turán 问题，以及 4-圈与书图（book graph）之间的 Ramsey 数。',

    pubTitle: '学术论文',
    authorshipNote: '注：按数学领域惯例，论文作者署名均按姓名字母顺序排列。',
    filterAll: '全部 (6)',
    filterPublished: '已发表 (2)',
    filterPreprint: '预印本 / 评审中 (4)',
    pubGroupPublished: '已发表论文',
    pubGroupPreprint: '已完成及评审中论文（Preprints）',

    confTitle: '学术会议',
    conf1Name: '第十二届全国组合数学与图论大会',
    conf1Loc: '中国 · 山东淄博',
    conf2Name: '第十三届海峡两岸图论与组合数学会议',
    conf2Loc: '中国 · 浙江杭州',
    conf3Name: '中国运筹学会图论组合分会 2025 学术年会',
    conf3Loc: '中国 · 山东烟台',
    conf4Name: '中国工业与应用数学学会图论组合及应用专委会 2024 学术年会',
    conf4Loc: '中国 · 广东广州',

    eduTitle: '教育经历',
    edu1Date: '2022.09 – 至今',
    edu1School: '安徽大学 · 数学科学学院',
    edu1Degree: '理学博士（硕博连读），数学专业 · 导师：彭兴教授',
    edu2School: '陕西师范大学',
    edu2Degree: '学士',

    footerName: '窦春阳 (Chunyang Dou)',
    footerNote: '托管于 GitHub Pages · 最后更新：2026 年 12 月',
    visitorLabel: '访客人数与来源地区统计',

    toastEmailCopied: '邮箱已复制到剪贴板',
    toastCopyFailed: '复制失败，请手动复制'
  },

  en: {
    pageTitle: 'Chunyang Dou | 窦春阳 — Academic Homepage',
    brandName: 'Chunyang Dou',
    brandSub: '窦春阳',
    navAbout: 'About',
    navResearch: 'Research',
    navPublications: 'Publications',
    navConferences: 'Conferences',
    navEducation: 'Education',

    location: 'Hefei, Anhui, China',
    eyebrow: 'Mathematics · Graph Theory & Combinatorics',
    fullName: 'Chunyang Dou',
    altName: '窦春阳',
    role: 'Ph.D. Candidate in Mathematics (Combined M.S.–Ph.D.) · School of Mathematical Sciences, Anhui University',
    advisor: 'Advisor: Prof. Xing Peng',
    bio: 'I am a Ph.D. candidate in the combined M.S.–Ph.D. program at the School of Mathematical Sciences, Anhui University, advised by Prof. Xing Peng. My research lies in <strong>Graph Theory and Combinatorics</strong>, with a particular focus on <strong>cycle-related problems in Extremal Graph Theory</strong>, including Turán numbers, generalized Turán problems (triangle counting), spectral Turán problems, and Ramsey theory.',
    copyEmail: 'Copy Email',

    metricPublished: 'Published Papers',
    metricPreprints: 'Preprints Under Review',
    metricConferences: 'Academic Conferences',

    researchTitle: 'Research Interests',
    researchSubtitle: 'Graph Theory & Combinatorics',
    res1Title: 'Cycle-Related Extremal Problems',
    res1Desc: 'Investigating maximum edge counts and Turán numbers for graphs with bounded clique number and circumference, as well as forbidden cycle extensions.',
    res2Title: 'Generalized Turán & Triangle Counting',
    res2Desc: 'Determining the maximum number of triangles in graphs forbidding substructures such as wheels or suspensions of paths.',
    res3Title: 'Spectral Turán & Ramsey Theory',
    res3Desc: 'Studying spectral Turán problems for suspensions of balanced trees and Ramsey numbers of 4-cycles versus book graphs.',

    pubTitle: 'Publications',
    authorshipNote: 'Note: In accordance with mathematical convention, authors are listed in alphabetical order.',
    filterAll: 'All (6)',
    filterPublished: 'Published (2)',
    filterPreprint: 'Preprints (4)',
    pubGroupPublished: 'Published Papers',
    pubGroupPreprint: 'Preprints & Under Review',

    confTitle: 'Conferences',
    conf1Name: 'The 12th National Conference on Combinatorics and Graph Theory',
    conf1Loc: 'Zibo, Shandong, China',
    conf2Name: 'The 13th Cross-Strait Conference on Graph Theory and Combinatorics',
    conf2Loc: 'Hangzhou, Zhejiang, China',
    conf3Name: '2025 Annual Conference of the Graph Theory and Combinatorics Branch, ORSC',
    conf3Loc: 'Yantai, Shandong, China',
    conf4Name: '2024 Annual Conference of the Activity Group on Graph Theory, Combinatorics and Applications, CSIAM',
    conf4Loc: 'Guangzhou, Guangdong, China',

    eduTitle: 'Education',
    edu1Date: '2022.09 – Present',
    edu1School: 'School of Mathematical Sciences, Anhui University',
    edu1Degree: 'Ph.D. Candidate in Mathematics (Combined M.S.–Ph.D. Program) · Advisor: Prof. Xing Peng',
    edu2School: 'Shaanxi Normal University',
    edu2Degree: "Bachelor's Degree",

    footerName: 'Chunyang Dou (窦春阳)',
    footerNote: 'Hosted on GitHub Pages · Last updated: December 2026',
    visitorLabel: 'Visitors by Region',

    toastEmailCopied: 'Email copied to clipboard',
    toastCopyFailed: 'Failed to copy, please copy manually'
  }
};

let currentLang = localStorage.getItem('lang') || 'zh';

function applyLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'zh';
  localStorage.setItem('lang', currentLang);

  const dict = translations[currentLang];
  document.documentElement.lang = currentLang === 'en' ? 'en' : 'zh-CN';
  document.title = dict.pageTitle;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      if (key === 'bio') {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    }
  });

  document.querySelectorAll('.lang-option').forEach((opt) => {
    opt.classList.toggle('is-active', opt.getAttribute('data-lang') === currentLang);
  });
}

// Toast helper
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2200);
}

async function copyText(text, successKey) {
  const dict = translations[currentLang];
  try {
    await navigator.clipboard.writeText(text);
    showToast(dict[successKey]);
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast(dict[successKey]);
    } catch {
      showToast(dict.toastCopyFailed);
    }
    document.body.removeChild(textarea);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Initialize language
  applyLanguage(currentLang);

  // Language switcher
  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'zh' ? 'en' : 'zh');
    });
  }

  // Theme switcher
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
      }
    });
  }

  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Copy email
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      copyText(copyEmailBtn.getAttribute('data-email'), 'toastEmailCopied');
    });
  }

  // Publication category filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const pubGroups = document.querySelectorAll('.pub-group');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      pubGroups.forEach((group) => {
        const groupType = group.getAttribute('data-group');
        group.hidden = filter !== 'all' && groupType !== filter;
      });
    });
  });

  // Active navigation scroll spy & click highlight
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav a'));

  function setActiveNav(id) {
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
    });
  }

  let isClickScrolling = false;
  let clickLockTimer = null;

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const href = link.getAttribute('href') || '';
      if (href.startsWith('#')) {
        setActiveNav(href.slice(1));
        isClickScrolling = true;
        clearTimeout(clickLockTimer);
        clickLockTimer = setTimeout(() => {
          isClickScrolling = false;
        }, 700);
      }
    });
  });

  function updateActiveNav() {
    if (isClickScrolling || sections.length === 0) return;

    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
    if (atBottom) {
      setActiveNav(sections[sections.length - 1].id);
      return;
    }

    let currentId = sections[0].id;
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= 140) {
        currentId = sec.id;
      }
    }
    setActiveNav(currentId);
  }

  let scrollTicking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(() => {
          updateActiveNav();
          scrollTicking = false;
        });
        scrollTicking = true;
      }
    },
    { passive: true }
  );

  // Initialize active nav item on page load
  const initialHash = window.location.hash.replace('#', '');
  if (initialHash && sections.some((s) => s.id === initialHash)) {
    setActiveNav(initialHash);
  } else {
    updateActiveNav();
  }
});
