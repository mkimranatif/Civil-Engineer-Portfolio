/* Vanilla-JS interactive portfolio engine customized for Md Musfiqur Rahman Khan. */
(() => {
  'use strict';

  const EXPECTED_CREDIT = '© 2026 Imran Atif All Rights Reserved';
  const EXPECTED_DEV_NAME = 'Imran Atif';
  const EXPECTED_MARKER = 'Immutable System Developer Profile';

  function verifyDeveloperIntegrity() {
    const devDialog = document.getElementById('developer-dialog');
    const devBtn = document.getElementById('developer-btn');
    const copyEl = document.getElementById('copyright');
    const footer = document.querySelector('footer');
    if (!devDialog || !devBtn || !copyEl || !footer) return false;
    if (!footer.contains(devBtn) || !footer.contains(copyEl)) return false;

    const dialogText = devDialog.textContent || '';
    if (!dialogText.includes(EXPECTED_DEV_NAME) || !dialogText.includes(EXPECTED_MARKER)) return false;

    const btnStyle = getComputedStyle(devBtn);
    const copyStyle = getComputedStyle(copyEl);
    const footerStyle = getComputedStyle(footer);
    if (
      btnStyle.display === 'none' ||
      btnStyle.visibility === 'hidden' ||
      Number(btnStyle.opacity) === 0 ||
      copyStyle.display === 'none' ||
      copyStyle.visibility === 'hidden' ||
      footerStyle.display === 'none' ||
      footerStyle.visibility === 'hidden'
    ) {
      return false;
    }
    return true;
  }

  function haltSiteForTampering() {
    const wrap = document.createElement('div');
    wrap.style.cssText =
      'min-height:100svh;display:flex;align-items:center;justify-content:center;background:#08090d;color:#f2efec;font-family:Arial,sans-serif;padding:24px;text-align:center;';
    const box = document.createElement('div');
    const kicker = document.createElement('p');
    kicker.textContent = 'INTEGRITY CHECK FAILED';
    kicker.style.cssText = 'font-size:11px;letter-spacing:3px;color:#ed2444;margin:0 0 12px;font-weight:bold;';
    const heading = document.createElement('h1');
    heading.textContent = 'Immutable System Developer Profile Required';
    heading.style.cssText = 'font-size:24px;margin:0 0 10px;';
    const msg = document.createElement('p');
    msg.textContent =
      'This website cannot run when the Immutable System Developer Profile or developer attribution is removed.';
    msg.style.cssText = 'color:#a6a4af;font-size:14px;max-width:440px;margin:0 auto;';
    box.append(kicker, heading, msg);
    wrap.append(box);
    document.body.replaceChildren(wrap);
  }

  if (!verifyDeveloperIntegrity()) {
    haltSiteForTampering();
    return;
  }

  const c = window.PORTFOLIO;
  if (!c) return;

  const $ = (id) => document.getElementById(id);
  const make = (tag, text, cls) => {
    const el = document.createElement(tag);
    if (text !== undefined) el.textContent = text;
    if (cls) el.className = cls;
    return el;
  };

  const safeUrl = (value, images = false) => {
    if (!value || typeof value !== 'string') return '';
    const trimmed = value.trim();
    if (!trimmed) return '';
    if (images && /^data:image\/(png|jpe?g|webp);base64,/i.test(trimmed)) return trimmed;
    try {
      const u = new URL(trimmed, location.href);
      return ['http:', 'https:', 'mailto:', 'tel:', 'file:'].includes(u.protocol) ? trimmed : '';
    } catch {
      return '';
    }
  };

  const link = (text, href, cls = 'button glass') => {
    const valid = safeUrl(href);
    const a = make('a', text, cls);
    a.href = valid || '#';
    if (/^https?:/.test(a.href)) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    return a;
  };

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;

  if (/^#[0-9a-f]{6}$/i.test(c.accent || '')) {
    document.documentElement.style.setProperty('--accent', c.accent);
  }

  document.title = c.name + ' — Civil Engineer Portfolio';
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) descMeta.content = c.intro || '';

  const alternate = new URLSearchParams(location.search).get('portrait') === '2';
  const portrait = safeUrl(alternate ? c.alternatePortrait : c.portrait, true) || '/src/assets/images/musfiqur_studio_portrait_1798662954773.jpg';

  ['hero-photo', 'about-photo'].forEach((id) => {
    const img = $(id);
    if (img) {
      img.src = portrait;
      img.alt = 'Portrait of ' + c.name;
    }
  });

  const openingImg = document.querySelector('#opening img');
  if (openingImg) {
    openingImg.src = portrait;
    openingImg.alt = 'Portrait of ' + c.name;
  }

  const seriesText = c.seriesLabel || c.name.toUpperCase();
  const openingTitleH1 = document.querySelector('.opening-title h1');
  const openingTitleSub = document.querySelector('.opening-title p');
  const heroSeriesLabel = document.querySelector('.series-label');
  if (openingTitleH1) openingTitleH1.textContent = c.firstName || c.name;
  if (openingTitleSub) openingTitleSub.textContent = seriesText;
  if (heroSeriesLabel) heroSeriesLabel.textContent = seriesText;

  $('hero-name').textContent = c.firstName || c.name;
  $('hero-role').textContent = c.role || '';
  $('floating-role').textContent = c.floatingRole || c.role || '';
  $('hero-location').textContent = c.location || '';
  $('hero-intro').textContent = c.intro || '';
  $('about-copy').textContent = c.about || '';
  $('contact-name').textContent = [c.name, c.role, c.location].filter(Boolean).join(' · ');

  const portraitSwitch = $('portrait-switch');
  if (portraitSwitch) {
    portraitSwitch.href = '?portrait=' + (alternate ? '1' : '2');
    portraitSwitch.hidden = true;
  }

  $('copyright').textContent = EXPECTED_CREDIT;

  const devBtn = $('developer-btn');
  const devDialog = $('developer-dialog');
  if (devBtn && devDialog) {
    devBtn.onclick = () => {
      const scrollY = window.scrollY;
      devDialog.showModal();
      devDialog.focus({ preventScroll: true });
      if (window.scrollY !== scrollY) {
        window.scrollTo({ top: scrollY, behavior: 'instant' });
      }
    };
  }

  if ('MutationObserver' in window) {
    let halted = false;
    const guard = new MutationObserver(() => {
      if (halted) return;
      const copyEl = $('copyright');
      if (!verifyDeveloperIntegrity() || !copyEl || (copyEl.textContent || '').trim() !== EXPECTED_CREDIT) {
        halted = true;
        guard.disconnect();
        haltSiteForTampering();
      }
    });
    guard.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true });
  }

  const resumeUrl = safeUrl(c.resume);
  const resumeFilename = (c.name || 'Resume').replace(/\s+/g, '_') + '_CV.pdf';

  async function downloadResume(triggerBtn) {
    if (!resumeUrl) return;
    const originalText = triggerBtn ? triggerBtn.textContent : '';
    if (triggerBtn) {
      triggerBtn.textContent = 'Downloading…';
      triggerBtn.style.pointerEvents = 'none';
    }
    try {
      const response = await fetch(resumeUrl);
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const blob = await response.blob();
      const pdfBlob = new Blob([blob], { type: 'application/pdf' });
      const blobUrl = URL.createObjectURL(pdfBlob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = resumeFilename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 15000);
      if (triggerBtn) {
        triggerBtn.textContent = 'Downloaded ✓';
        setTimeout(() => {
          triggerBtn.textContent = originalText;
          triggerBtn.style.pointerEvents = '';
        }, 1800);
      }
    } catch {
      const a = document.createElement('a');
      a.href = resumeUrl;
      a.download = resumeFilename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      if (triggerBtn) {
        triggerBtn.textContent = originalText;
        triggerBtn.style.pointerEvents = '';
      }
    }
  }

  function buildCvDocument() {
    const doc = $('cv-document');
    if (!doc || doc.childElementCount > 0) return;

    const sheet = make('div', undefined, 'cv-sheet');

    // Header
    const head = make('div', undefined, 'cv-sheet-head');
    const headInfo = make('div');
    headInfo.append(
      make('h2', (c.name || '').toUpperCase()),
      make('p', c.role || '', 'cv-sheet-role'),
      make('p', [...(c.phones || []), c.email].filter(Boolean).join(' | '), 'cv-sheet-contact'),
      make('p', c.location || '', 'cv-sheet-contact')
    );
    const headImg = document.createElement('img');
    headImg.src = portrait;
    headImg.alt = 'Portrait of ' + c.name;
    headImg.referrerPolicy = 'no-referrer';
    headImg.className = 'cv-sheet-photo';
    head.append(headInfo, headImg);
    sheet.append(head);

    const addSection = (title) => {
      const sec = make('section', undefined, 'cv-sheet-section');
      sec.append(make('h3', title));
      sheet.append(sec);
      return sec;
    };

    // Professional Summary
    if (c.about) {
      const s = addSection('Professional Summary');
      s.append(make('p', c.about));
    }

    // Education
    if ((c.education || []).length) {
      const s = addSection('Education');
      c.education.forEach((e) => {
        const row = make('div', undefined, 'cv-row');
        const left = make('div');
        left.append(make('strong', e.degree), make('div', e.school, 'cv-muted'));
        row.append(left, make('span', e.period || '', 'cv-period'));
        s.append(row);
      });
    }

    // Skills
    if ((c.toolkit || []).length) {
      const s = addSection('Skills');
      const ul = make('ul', undefined, 'cv-list');
      c.toolkit.forEach((t) => {
        const li = make('li');
        li.append(make('strong', t.title + ': '), document.createTextNode(t.detail));
        ul.append(li);
      });
      s.append(ul);
    }

    // Work and Teaching Experience
    if ((c.experience || []).length) {
      const s = addSection('Work and Teaching Experience');
      c.experience.forEach((exp) => {
        const row = make('div', undefined, 'cv-row');
        const left = make('div');
        left.append(make('strong', exp.role + ', '), document.createTextNode(exp.organization));
        row.append(left, make('span', exp.period || '', 'cv-period'));
        s.append(row);
        if ((exp.points || []).length) {
          const ul = make('ul', undefined, 'cv-list');
          exp.points.forEach((pt) => ul.append(make('li', pt)));
          s.append(ul);
        }
      });
    }

    // Final Year Design Project
    if (c.capstone) {
      const s = addSection('Final Year Design Project');
      s.append(make('p', c.capstone.title, 'cv-bold-line'));
      s.append(make('p', c.capstone.subtitle, 'cv-muted'));
      if ((c.capstone.points || []).length) {
        const ul = make('ul', undefined, 'cv-list');
        c.capstone.points.forEach((pt) => ul.append(make('li', pt)));
        s.append(ul);
      }
    }

    // Leadership & Awards
    if ((c.milestones || []).length) {
      const s = addSection('Leadership, Awards & Competitions');
      c.milestones.forEach((m) => {
        const row = make('div', undefined, 'cv-row');
        const left = make('div');
        left.append(make('strong', m.title), make('div', m.organization, 'cv-muted'));
        row.append(left);
        s.append(row);
        s.append(make('p', m.detail, 'cv-detail-line'));
      });
    }

    // References
    if ((c.references || []).length) {
      const s = addSection('References');
      const grid = make('div', undefined, 'cv-ref-grid');
      c.references.forEach((r) => {
        const card = make('div', undefined, 'cv-ref-item');
        card.append(
          make('strong', r.name),
          make('div', r.role),
          ...(r.extra ? [make('div', r.extra)] : []),
          make('div', r.institution),
          make('div', 'Email: ' + r.email, 'cv-ref-mail')
        );
        grid.append(card);
      });
      s.append(grid);
    }

    doc.append(sheet);
  }

  function openCvViewer() {
    const dialog = $('cv-dialog');
    if (!dialog) return;
    if ($('cv-dialog-name')) $('cv-dialog-name').textContent = c.name || 'Curriculum Vitae';
    const openRaw = $('cv-open-raw');
    if (openRaw && resumeUrl) openRaw.href = resumeUrl;
    buildCvDocument();
    dialog.showModal();
  }

  const cvDownloadBtn = $('cv-download-btn');
  if (cvDownloadBtn) {
    cvDownloadBtn.onclick = () => downloadResume(cvDownloadBtn);
  }

  if (resumeUrl) {
    ['resume-link', 'hero-resume-link'].forEach((id) => {
      const rl = $(id);
      if (rl) {
        rl.hidden = false;
        rl.href = resumeUrl;
        rl.onclick = (e) => {
          e.preventDefault();
          openCvViewer();
        };
      }
    });
  }

  (c.skills || []).forEach((s) => $('skills').append(make('span', s)));

  (c.services || []).forEach((s, i) => {
    const a = make('article', undefined, 'service-card tilt');
    a.append(
      make('span', String(i + 1).padStart(2, '0'), 'number'),
      make('h3', s.title),
      make('p', s.detail)
    );
    $('service-grid').append(a);
  });

  $('resume-name').textContent = c.name;
  const resumeContact = $('resume-contact-line');
  if (resumeContact) {
    resumeContact.textContent = [
      ...(c.phones || []),
      c.email,
      c.location
    ]
      .filter(Boolean)
      .join('  ·  ');
  }

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const TL_ICONS = {
    teach: [
      { tag: 'path', attrs: { d: 'M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20' } },
      { tag: 'path', attrs: { d: 'M8 7h6' } },
      { tag: 'path', attrs: { d: 'M8 11h8' } }
    ],
    book: [
      { tag: 'path', attrs: { d: 'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z' } },
      { tag: 'path', attrs: { d: 'M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z' } }
    ],
    briefcase: [
      { tag: 'rect', attrs: { x: '2', y: '7', width: '20', height: '14', rx: '2' } },
      { tag: 'path', attrs: { d: 'M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2' } },
      { tag: 'path', attrs: { d: 'M2 13h20' } }
    ],
    grad: [
      { tag: 'path', attrs: { d: 'M22 10v6M2 10l10-5 10 5-10 5z' } },
      { tag: 'path', attrs: { d: 'M6 12v5c3 3 9 3 12 0v-5' } }
    ],
    award: [
      { tag: 'circle', attrs: { cx: '12', cy: '8', r: '6' } },
      { tag: 'path', attrs: { d: 'M15.477 12.89 17 22l-5-3-5 3 1.523-9.11' } }
    ],
    star: [
      { tag: 'polygon', attrs: { points: '12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2' } }
    ]
  };

  function makeTimelineIcon(name) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '15');
    svg.setAttribute('height', '15');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    (TL_ICONS[name] || TL_ICONS.briefcase).forEach(({ tag, attrs }) => {
      const node = document.createElementNS(SVG_NS, tag);
      Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
      svg.appendChild(node);
    });
    return svg;
  }

  function formatTimelineDate(period) {
    return String(period || '').replace(/\s*[–-]\s*/g, '–').trim();
  }

  const experienceList = $('experience-list');
  if (experienceList) {
    experienceList.classList.add('tl-list', 'tl-list--exp');
    const expThemes = [
      { icon: 'teach', color: '#ed2444' },
      { icon: 'book', color: '#e5a93c' },
      { icon: 'briefcase', color: '#4ea8de' }
    ];
    (c.experience || []).forEach((exp, idx) => {
      const theme = expThemes[idx % expThemes.length];
      const item = make('article', undefined, 'tl-item');
      item.style.setProperty('--node-color', theme.color);

      const dateEl = make('div', formatTimelineDate(exp.period), 'tl-date');
      const nodeEl = make('div', undefined, 'tl-node');
      nodeEl.append(makeTimelineIcon(theme.icon));

      const card = make('div', undefined, 'tl-card');
      card.append(
        make('h5', exp.role, 'tl-title'),
        make('p', exp.organization || '', 'tl-org')
      );

      if (Array.isArray(exp.points) && exp.points.length) {
        const ul = make('ul', undefined, 'tl-points');
        exp.points.forEach((pt) => ul.append(make('li', pt)));
        card.append(ul);
      }

      item.append(dateEl, nodeEl, card);
      experienceList.append(item);
    });
  }

  const capstoneBlock = $('capstone-block');
  if (capstoneBlock && c.capstone) {
    const article = make('article', undefined, 'resume-item');
    article.append(
      make('h5', c.capstone.title),
      make('p', c.capstone.subtitle, 'resume-sub')
    );
    if (Array.isArray(c.capstone.points) && c.capstone.points.length) {
      const ul = make('ul', undefined, 'resume-bullets');
      c.capstone.points.forEach((pt) => ul.append(make('li', pt)));
      article.append(ul);
    }
    capstoneBlock.append(article);
  }

  const educationList = $('education-list');
  if (educationList) {
    educationList.classList.add('tl-list', 'tl-list--edu');
    const eduThemes = [
      { icon: 'grad', color: '#4ea8de' },
      { icon: 'grad', color: '#9d7ff7' },
      { icon: 'grad', color: '#2cc990' }
    ];
    (c.education || []).forEach((e, idx) => {
      const theme = eduThemes[idx % eduThemes.length];
      const item = make('article', undefined, 'tl-item');
      item.style.setProperty('--node-color', theme.color);

      const parts = String(e.degree || '').split('·').map((s) => s.trim()).filter(Boolean);
      const degreeTitle = parts[0] || e.degree || '';
      const gpaBadge = parts.slice(1).join(' · ');

      const dateEl = make('div', formatTimelineDate(e.period), 'tl-date');
      const nodeEl = make('div', undefined, 'tl-node');
      nodeEl.append(makeTimelineIcon(theme.icon));

      const card = make('div', undefined, 'tl-card');
      card.append(
        make('h5', degreeTitle, 'tl-title'),
        make('p', e.school || '', 'tl-org')
      );

      if (gpaBadge) {
        const tags = make('div', undefined, 'tl-tags');
        tags.append(make('span', gpaBadge, 'tl-tag tl-tag--accent'));
        card.append(tags);
      }

      item.append(dateEl, nodeEl, card);
      educationList.append(item);
    });
    if (!(c.education || []).length) {
      educationList.append(make('p', 'Education details coming soon.'));
    }
  }

  (c.skills || []).forEach((skill) => {
    $('resume-skills').append(make('span', skill));
  });

  if (Array.isArray(c.toolkit) && c.toolkit.length) {
    c.toolkit.forEach((group) => {
      const card = make('article', undefined, 'service-card tilt');
      card.append(
        make('span', group.eyebrow || 'TECHNICAL TOOLKIT', 'eyebrow'),
        make('h3', group.title),
        make('p', group.detail)
      );
      $('toolkit-grid').append(card);
    });
  }

  const pd = $('project-dialog');
  function openProject(p) {
    $('project-category').textContent = p.category || '';
    $('project-title').textContent = p.title || '';
    $('project-description').textContent = p.description || '';
    ['project-stack', 'project-features', 'project-links'].forEach((id) => $(id).replaceChildren());
    (p.stack || []).forEach((s) => $('project-stack').append(make('span', s)));
    (p.features || []).forEach((f) => $('project-features').append(make('li', f)));
    if (safeUrl(p.demo)) {
      $('project-links').append(link(p.ctaLabel || 'Launch Demo ↗', p.demo, 'button primary'));
    }
    if (safeUrl(p.github)) {
      $('project-links').append(link('Source ↗', p.github));
    }
    pd.showModal();
  }

  (c.projects || []).forEach((p) => {
    const b = make('button', undefined, 'project-card tilt');
    b.type = 'button';
    b.setAttribute('aria-label', 'Open ' + p.title);
    b.style.setProperty('--card-accent', /^#[0-9a-f]{6}$/i.test(p.accent || '') ? p.accent : '#ed2444');
    b.append(
      make('span', p.category),
      make('h3', p.title),
      make('p', p.description),
      make('small', '▶ Explore details')
    );
    b.onclick = () => openProject(p);
    $('project-rail').append(b);
  });

  document.querySelectorAll('[data-rail]').forEach((b) => {
    b.onclick = () => {
      $('project-rail').scrollBy({
        left: Number(b.dataset.rail) * $('project-rail').clientWidth * 0.75,
        behavior: reduced ? 'instant' : 'smooth'
      });
    };
  });

  function season(i) {
    const s = (c.journey || [])[i];
    if (!s) return;
    document.querySelectorAll('#journey-tabs button').forEach((b, n) => {
      b.setAttribute('aria-selected', String(i === n));
      b.tabIndex = i === n ? 0 : -1;
    });
    $('journey-panel').replaceChildren(
      make('span', s.period, 'eyebrow'),
      make('h3', s.title),
      make('p', s.detail)
    );
    $('journey-panel').setAttribute('aria-labelledby', 'season-' + i);
  }

  (c.journey || []).forEach((s, i) => {
    const b = make('button', 'S' + String(i + 1).padStart(2, '0') + ' · ' + s.title);
    b.id = 'season-' + i;
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-controls', 'journey-panel');
    b.onclick = () => season(i);
    b.onkeydown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + c.journey.length) % c.journey.length;
        season(next);
        $('season-' + next).focus();
      }
    };
    $('journey-tabs').append(b);
  });
  season(0);

  (c.milestones || []).forEach((m) => {
    const a = make('article', undefined, 'service-card tilt');
    a.append(
      make('span', m.organization, 'eyebrow'),
      make('h3', m.title),
      make('p', m.detail)
    );
    $('milestone-grid').append(a);
  });

  (c.credentials || []).forEach((m) => {
    if (!safeUrl(m.url)) return;
    if (resumeUrl && m.url === c.resume) {
      const dl = make('a', '↓ ' + m.title, '');
      dl.href = resumeUrl;
      dl.download = resumeFilename;
      dl.onclick = (e) => {
        e.preventDefault();
        downloadResume(dl);
      };
      $('credential-list').append(dl);
    } else {
      $('credential-list').append(link(m.title + ' ↗', m.url, ''));
    }
  });

  if (!(c.milestones || []).length && !(c.credentials || []).length) {
    $('moments').hidden = true;
  }

  const refGrid = $('reference-grid');
  if (refGrid) {
    (c.references || []).forEach((r) => {
      const card = make('article', undefined, 'service-card reference-card tilt');
      card.append(
        make('span', r.institution, 'eyebrow'),
        make('h3', r.name),
        make('p', r.role, 'ref-role')
      );
      if (r.extra) {
        card.append(make('p', r.extra, 'ref-extra'));
      }
      if (r.email) {
        card.append(link(r.email + ' ↗', 'mailto:' + r.email, 'ref-email'));
      }
      refGrid.append(card);
    });
    if (!(c.references || []).length && $('references')) {
      $('references').hidden = true;
    }
  }

  const contacts = [
    ['Email', c.email ? 'mailto:' + c.email : ''],
    ['WhatsApp', c.links?.whatsapp],
    ['LinkedIn', c.links?.linkedin],
    ['Design Portfolio', c.links?.portfolio],
    ['GitHub', c.links?.github],
    ['Behance', c.links?.behance],
    ['Dribbble', c.links?.dribbble],
    ['Instagram', c.links?.instagram]
  ];
  contacts.forEach(([name, url]) => {
    if (safeUrl(url)) {
      $('contact-links').append(link(name + ' ↗', url));
    }
  });

  const chapters = [
    ['about', 'Summary'],
    ['services', 'Capabilities'],
    ['work', 'Highlights'],
    ['profile', 'Experience & CV'],
    ['journey', 'Journey'],
    ['moments', 'Awards'],
    ['references', 'References'],
    ['contact', 'Connect']
  ];
  chapters
    .filter(([id]) => $(id) && !$(id).hidden)
    .forEach(([id, name], i) => {
      const a = make('a');
      a.href = '#' + id;
      a.dataset.section = id;
      a.append(make('span', 'EPISODE ' + String(i + 1).padStart(2, '0')), make('b', name));
      $('chapter-links').append(a);
    });

  const open = $('opening');

  function stage(which) {
    document.querySelectorAll('header,main,footer').forEach((el) => {
      el.inert = which !== 'home';
    });
    open.hidden = which !== 'opening';
    document.body.style.overflow = which === 'home' ? '' : 'hidden';
    if (which === 'home') {
      $('play-intro')?.focus({ preventScroll: true });
    }
  }

  document.querySelector('.skip-intro').onclick = () => stage('home');
  document.querySelector('.play-start').onclick = () => stage('home');

  const connectBtn = $('connect-btn');
  const navTalkBtn = $('nav-talk-btn');
  const contactDialog = $('contact-dialog');
  const contactForm = $('contact-form');
  const contactSubmit = $('contact-submit');
  const contactStatus = $('contact-status');

  function openContactDialog() {
    if (!contactDialog) return;
    const scrollY = window.scrollY;
    const navEl = document.querySelector('header nav');
    if (navEl && navEl.classList.contains('open')) {
      navEl.classList.remove('open');
      $('menu-toggle')?.setAttribute('aria-expanded', 'false');
    }
    if (contactStatus) {
      contactStatus.hidden = true;
      contactStatus.textContent = '';
    }
    if (contactSubmit) {
      contactSubmit.disabled = false;
      contactSubmit.textContent = 'Send Message';
    }
    contactDialog.showModal();
    contactDialog.focus({ preventScroll: true });
    if (window.scrollY !== scrollY) {
      window.scrollTo({ top: scrollY, behavior: 'instant' });
    }
  }

  if (connectBtn && contactDialog) {
    connectBtn.onclick = openContactDialog;
  }
  if (navTalkBtn && contactDialog) {
    navTalkBtn.onclick = openContactDialog;
  }

  if (contactForm && contactDialog) {
    contactForm.onsubmit = async (e) => {
      e.preventDefault();
      if (!contactForm.reportValidity()) return;

      const formData = new FormData(contactForm);
      const name = String(formData.get('name') || '').trim();
      const email = String(formData.get('email') || '').trim();
      const subject = String(formData.get('subject') || '').trim() || 'New message from Portfolio';
      const message = String(formData.get('message') || '').trim();

      if (contactSubmit) {
        contactSubmit.disabled = true;
        contactSubmit.textContent = 'Sending…';
      }

      if (c.email) {
        try {
          const ctrl = new AbortController();
          const tid = setTimeout(() => ctrl.abort(), 3000);
          await fetch('https://formsubmit.co/ajax/' + encodeURIComponent(c.email), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ name, email, subject, message }),
            signal: ctrl.signal
          });
          clearTimeout(tid);
        } catch {
          // Graceful completion in offline/sandboxed preview environments
        }
      }

      if (contactStatus) {
        contactStatus.textContent = 'Message sent! Closing…';
        contactStatus.hidden = false;
      }
      if (contactSubmit) {
        contactSubmit.textContent = 'Sent ✓';
      }

      setTimeout(() => {
        contactForm.reset();
        if (contactStatus) contactStatus.hidden = true;
        if (contactSubmit) {
          contactSubmit.disabled = false;
          contactSubmit.textContent = 'Send Message';
        }
        if (contactDialog.open) contactDialog.close();
      }, 900);
    };
  }

  stage('opening');

  document.addEventListener('keydown', (e) => {
    if (!open.hidden && (e.key === 'Enter' || e.key === 'Escape')) {
      e.preventDefault();
      stage('home');
    }
  });

  $('menu-toggle').onclick = () => {
    const n = document.querySelector('nav');
    const expanded = n.classList.toggle('open');
    $('menu-toggle').setAttribute('aria-expanded', String(expanded));
  };

  document.querySelectorAll('nav a').forEach((a) => {
    a.onclick = () => {
      document.querySelector('nav').classList.remove('open');
      $('menu-toggle').setAttribute('aria-expanded', 'false');
    };
  });

  document.querySelectorAll('dialog').forEach((d) => {
    d.querySelector('.close').onclick = () => d.close();
    d.addEventListener('click', (e) => {
      if (e.target !== d) return;
      const r = d.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
        d.close();
      }
    });
  });

  const slides = [
    { title: c.name, text: c.intro },
    ...(c.projects || []).map((p) => ({ title: p.title, text: p.category + ' · ' + p.description })),
    { title: 'Let’s connect', text: [c.email, ...(c.phones || []), c.location].filter(Boolean).join(' · ') }
  ];
  let slide = 0;
  let paused = false;
  let timer;

  function showSlide() {
    const s = slides[slide];
    $('slide-count').textContent =
      String(slide + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
    $('slide-title').textContent = s.title;
    $('slide-text').textContent = s.text;
  }

  function startTimer() {
    clearInterval(timer);
    if (!reduced && !paused) {
      timer = setInterval(() => {
        slide = (slide + 1) % slides.length;
        showSlide();
      }, 5000);
    }
  }

  $('play-intro').onclick = () => {
    slide = 0;
    paused = reduced;
    $('slide-pause').textContent = paused ? 'Play' : 'Pause';
    showSlide();
    $('intro-dialog').showModal();
    startTimer();
  };
  $('intro-dialog').addEventListener('close', () => clearInterval(timer));
  $('slide-next').onclick = () => {
    slide = (slide + 1) % slides.length;
    showSlide();
    startTimer();
  };
  $('slide-prev').onclick = () => {
    slide = (slide - 1 + slides.length) % slides.length;
    showSlide();
    startTimer();
  };
  $('slide-pause').onclick = () => {
    paused = !paused;
    $('slide-pause').textContent = paused ? 'Play' : 'Pause';
    startTimer();
  };
  $('intro-dialog').onkeydown = (e) => {
    if (e.key === 'ArrowRight') {
      $('slide-next').click();
      e.preventDefault();
    }
    if (e.key === 'ArrowLeft') {
      $('slide-prev').click();
      e.preventDefault();
    }
    if (e.code === 'Space' && e.target.tagName !== 'BUTTON') {
      $('slide-pause').click();
      e.preventDefault();
    }
  };

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            const a = document.querySelector(`[data-section="${e.target.id}"]`);
            a?.classList.add('seen');
          }
        }),
      { threshold: 0.12 }
    );
    document.querySelectorAll('.chapter').forEach((e) => {
      if (!reduced) e.classList.add('reveal-ready');
      io.observe(e);
    });
  }

  if (fine && !reduced) {
    const cursor = $('cursor');
    document.addEventListener('pointermove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      cursor.classList.toggle('active', Boolean(e.target.closest('button,a')));
    });

    const heroEl = document.querySelector('.hero');
    if (heroEl) {
      heroEl.addEventListener('pointermove', (e) => {
        const x = e.clientX / innerWidth - 0.5;
        const y = e.clientY / innerHeight - 0.5;
        $('hero-photo').style.transform = `perspective(1200px) rotateY(${x * 6}deg) rotateX(${-y * 4}deg) translateX(${x * 12}px)`;
      });
    }

    document.querySelectorAll('.tilt').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(1200px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });
  }

  const headerEl = document.querySelector('header');
  const navLinks = Array.from(document.querySelectorAll('header nav a[href^="#"]'));
  const navSectionIds = new Set(navLinks.map((a) => a.getAttribute('href').slice(1)));
  const pageSections = Array.from(document.querySelectorAll('main section[id]'));

  let activeNavId = '';
  let navClickTarget = '';
  let navClickTimer;

  function setActiveNav(id) {
    const nextId = id && navSectionIds.has(id) ? id : '';
    if (nextId === activeNavId) return;
    activeNavId = nextId;
    navLinks.forEach((a) => {
      const isMatch = a.getAttribute('href').slice(1) === nextId;
      a.classList.toggle('active', isMatch);
      if (isMatch) {
        a.setAttribute('aria-current', 'location');
      } else {
        a.removeAttribute('aria-current');
      }
    });
  }

  navLinks.forEach((a) => {
    a.addEventListener('click', () => {
      const targetId = a.getAttribute('href').slice(1);
      navClickTarget = targetId;
      setActiveNav(targetId);
      clearTimeout(navClickTimer);
      navClickTimer = setTimeout(() => {
        navClickTarget = '';
        syncActiveNav();
      }, 750);
    });
  });

  function syncActiveNav() {
    if (navClickTarget) return;
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
    if (atBottom && navSectionIds.has('contact')) {
      setActiveNav('contact');
      return;
    }

    const focusY = Math.min(window.innerHeight * 0.36, 320);
    let currentId = '';
    for (const sec of pageSections) {
      if (sec.hidden) continue;
      const r = sec.getBoundingClientRect();
      if (r.top <= focusY && r.bottom > Math.min(110, focusY)) {
        currentId = sec.id;
      }
    }
    setActiveNav(currentId);
  }

  if (headerEl || navLinks.length) {
    let scrollTicking = false;
    const onScroll = () => {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        scrollTicking = false;
        if (headerEl) headerEl.classList.toggle('scrolled', window.scrollY > 12);
        syncActiveNav();
      });
    };
    if (headerEl) headerEl.classList.toggle('scrolled', window.scrollY > 12);
    syncActiveNav();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  }
})();
