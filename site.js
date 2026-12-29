const load = () => fetch('/data/artworks.json')
  .then(response => {
    if (!response.ok) throw new Error(`artworks.json ${response.status}`);
    return response.json();
  })
  .then(data => data.artworks || []);

function loadError(root, subject, panel = false) {
  root.innerHTML = `<section class="load-error${panel ? ' snap-panel' : ''}" role="alert"><p class="muted">${subject} couldn’t be loaded. Check your connection and try again.</p><p class="mono"><a href="${esc(location.href)}">Try again</a> · <a href="/">Return to the portfolio</a></p></section>`;
}
const esc = (value = '') => String(value).replace(/[&<>'"]/g, character => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  "'": '&#39;',
  '"': '&quot;'
}[character]));

const normalizeSeries = (value = '') => String(value).trim();
const paragraphs = (value = '') => esc(value)
  .split(/\n{2,}/)
  .filter(Boolean)
  .map(paragraph => `<p>${paragraph.replace(/\n/g, '<br>')}</p>`)
  .join('');

const seriesStories = {
  'Faces and Shadows': {
    eyebrow: 'Painted image · suspended drawing · projected shadow',
    statement: 'Faces and Shadows begins with a drawn or painted face and a second drawing made as a transparent filament construction. Suspended from the wall and lit from a deliberate angle, the construction throws another portrait onto the receiving surface. One origin produces two images that remain related but do not entirely agree. The light is not presentation around the work; it is one of its materials.',
    sectionLabel: 'How the work is made',
    sections: [
      {
        title: 'Image',
        text: 'A painted face establishes the first reading: direct, physical, and held on the surface.'
      },
      {
        title: 'Object',
        text: 'A second drawing is built by hand in transparent filament and suspended away from the wall.'
      },
      {
        title: 'Light',
        text: 'A precisely placed light completes the work by projecting a second, altered face.'
      }
    ],
    galleryLabel: 'The sequences',
    galleryCopy: 'Move through successive painted images, filament constructions, and the shadows that complete them.',
    noteLabel: 'Installation note',
    note: 'The angle, distance, and focus of the light determine the scale and sharpness of the projected face. The work should be encountered—and documented—both as a physical construction and under its intended light.'
  },
  'Split Fields': {
    eyebrow: 'Divided color · joined likeness · unstable symmetry',
    statement: 'Split Fields uses color as a structural force. Warm and cool planes divide the face, but the portrait remains held together by the gaze, the dark contour, and small passages where one side leaks into the other. Each work is less a stable likeness than a negotiation between competing versions of the same person.',
    sectionLabel: 'Chromatic structure',
    sections: [
      {
        title: 'Divide',
        text: 'A central break establishes two distinct color climates within one face.'
      },
      {
        title: 'Temperature',
        text: 'Warm and cool passages carry mood as strongly as the drawn features.'
      },
      {
        title: 'Rejoin',
        text: 'Contour, gaze, and repeated marks pull the divided portrait back into a single presence.'
      }
    ],
    galleryLabel: 'Works in the series',
    galleryCopy: 'Three portraits testing how much division a face can hold without losing its identity.'
  },
  Inversions: {
    eyebrow: 'Turned image · displaced anatomy · interior pressure',
    statement: 'Inversions begins by turning the portrait away from its expected orientation. Eyes, mouths, hair, and surrounding marks are then allowed to reorganize into another kind of figure. The works hover between mask, body, and interior landscape; recognition arrives, breaks apart, and returns in a changed form.',
    sectionLabel: 'Formal structure',
    sections: [
      {
        title: 'Turn',
        text: 'Rotation interrupts the viewer’s first, habitual reading of the face.'
      },
      {
        title: 'Reconstruct',
        text: 'Facial features become independent shapes that can migrate, double, or exchange roles.'
      },
      {
        title: 'Pressure',
        text: 'Dense color and line make the portrait feel compressed from both inside and outside.'
      }
    ],
    galleryLabel: 'Works in the series',
    galleryCopy: 'Turned and reconstructed heads in which features refuse a single stable position.'
  },
  Witnesses: {
    eyebrow: 'Frontal address · vigilance · encounter',
    statement: 'Witnesses gathers figures whose gaze is the primary event. Their faces are exaggerated, guarded, comic, or severe, yet each insists on looking back. The viewer is not given a neutral subject to observe; the encounter remains reciprocal, and sometimes uncomfortable.',
    sectionLabel: 'Ways of looking',
    sections: [
      {
        title: 'Gaze',
        text: 'Eyes hold the composition and establish an immediate relationship with the viewer.'
      },
      {
        title: 'Distance',
        text: 'The close framing removes most context and makes looking itself the subject.'
      },
      {
        title: 'Character',
        text: 'Line, color, and distortion create presence without resolving the figure into biography.'
      }
    ],
    galleryLabel: 'Works in the series',
    galleryCopy: 'Portraits united by their insistence on returning the viewer’s attention.'
  },
  'Light States': {
    eyebrow: 'One painting \u00b7 two conditions \u00b7 switched light',
    statement: 'Light States pairs paintings made on translucent paper with the light that passes through them. Each work exists in two conditions: front-lit, where the sheet reads as a pale drawing, and backlit, where the surface darkens and colors that were quiet become forceful. Neither state is the final image; the work is the interval between them.',
    sectionLabel: 'Two conditions',
    sections: [
      {
        title: 'Surface',
        text: 'Front-lit, the painting is read the ordinary way \u2014 marks resting on a pale sheet.'
      },
      {
        title: 'Switch',
        text: 'The light moves behind the paper and the support itself becomes the source.'
      },
      {
        title: 'Reversal',
        text: 'Values invert: pale passages darken, buried color comes forward, and a second image appears.'
      }
    ],
    galleryLabel: 'Works in the series',
    galleryCopy: 'Paired translucent paintings, each shown with the light off and on.'
  },
  'Open Fields': {
    eyebrow: 'Atmosphere · suspended marks · emerging form',
    statement: 'Open Fields begins with color before there is a figure. In some works the paint is dragged and piled on until the surface runs hot. In others it thins to a wash with a few raised marks. A face may surface, or it may not. The work stays open between abstraction and recognition.',
    sectionLabel: 'Field structure',
    sections: [
      {
        title: 'Gather',
        text: 'Color builds up through layers, thick or thin, with no outline to hold it.'
      },
      {
        title: 'Interrupt',
        text: 'Knife marks, ridges and raised dots break the surface and change its scale.'
      },
      {
        title: 'Emerge',
        text: 'Something close to an image appears, and the painting stops before naming it.'
      }
    ],
    galleryLabel: 'Works in the series',
    galleryCopy: 'Studies in color, atmosphere, and gesture, from large abstract fields to forms that have not yet settled into a face.'
  }
};

const homepageSeries = [
  {
    name: 'Open Fields',
    number: '01',
    line: 'Color comes first, and recognition may follow.'
  },
  {
    name: 'Faces and Shadows',
    number: '02',
    line: 'One face becomes image, object, and projected double.'
  },
  {
    name: 'Light States',
    number: '03',
    line: 'Paintings that change when the light moves behind them.'
  },
  {
    name: 'Split Fields',
    number: '04',
    line: 'Portraits held together across competing fields of color.'
  },
  {
    name: 'Inversions',
    number: '05',
    line: 'Faces turned until anatomy becomes an interior landscape.'
  },
  {
    name: 'Witnesses',
    number: '06',
    line: 'Figures whose gaze makes looking a reciprocal act.'
  },
  {
    name: 'Works on Paper',
    number: '07',
    line: 'Heads drawn and painted on loose sheets.'
  },
  {
    name: 'Objects',
    number: '08',
    line: 'Wire, helmets, a lit mask and a standing figure.'
  },
  {
    name: 'Patterns',
    number: '09',
    line: 'Lines and blocks of color brought forward on a dark ground.'
  },
  {
    name: 'Collage',
    number: '10',
    line: 'Cut images joined by paint.'
  }
];

// Earlier titles that turned out to be stages of one painting now lead to that painting.
const movedWorks = { 'red-on-green': 'inversion-study', 'live-wire': 'inversion-study', auburn: 'red-witness', speaker: 'night-caller' };
const facts = work => [work.medium, work.year].filter(Boolean).map(esc).join(' · ');

const idForSeries = (series = '') => `series-${normalizeSeries(series).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`;
const rotationClass = work => Number(work.rotation) % 360 === 180 ? ' is-rotated' : '';

function setBacklight(image, frame) {
  const measure = () => {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 32;
      const context = canvas.getContext('2d', { willReadFrequently: true });
      context.drawImage(image, 0, 0, 32, 32);
      const pixels = context.getImageData(0, 0, 32, 32).data;
      let luminance = 0;
      let visible = 0;

      for (let i = 0; i < pixels.length; i += 4) {
        if (pixels[i + 3] < 24) continue;
        luminance += .2126 * pixels[i] + .7152 * pixels[i + 1] + .0722 * pixels[i + 2];
        visible++;
      }

      const average = visible ? luminance / visible : 128;
      const darkness = Math.max(0, Math.min(1, 1 - average / 255));
      frame.style.setProperty('--glow-opacity', (.13 + darkness * .34).toFixed(3));
      frame.classList.toggle('is-dark', average < 118);
    } catch {
      frame.style.setProperty('--glow-opacity', '.25');
    }
  };

  image.complete ? measure() : image.addEventListener('load', measure, { once: true });
}

function lazyGlow(panel, feed) {
  const glow = panel.querySelector('.art-glow');
  const reveal = () => {
    if (!glow.dataset.src || glow.src) return;
    glow.src = glow.dataset.src;
    glow.removeAttribute('data-src');
  };

  if (navigator.connection?.saveData) return;
  if (!('IntersectionObserver' in window)) {
    panel.querySelector('.art-image').addEventListener('load', reveal, { once: true });
    return;
  }

  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    reveal();
    observer.disconnect();
  }, { root: feed, rootMargin: '125% 0px' });

  observer.observe(panel);
}

async function home() {
  const feed = document.querySelector('#work-feed');
  let works;
  try {
    works = (await load()).filter(work => work.featured !== false);
  } catch {
    loadError(feed, 'The portfolio', true);
    return;
  }

  const configured = homepageSeries
    .map(series => ({ ...series, works: works.filter(work => normalizeSeries(work.series) === series.name) }))
    .filter(series => series.works.length);
  const configuredNames = new Set(configured.map(series => series.name));
  const additionalNames = [...new Set(works.map(work => normalizeSeries(work.series)).filter(name => name && !configuredNames.has(name)))];
  const groups = configured.concat(additionalNames.map((name, index) => ({
    name,
    number: String(configured.length + index + 1).padStart(2, '0'),
    line: 'A current group of related works.',
    works: works.filter(work => normalizeSeries(work.series) === name)
  })));
  const ungrouped = works.filter(work => !normalizeSeries(work.series));
  if (ungrouped.length) groups.push({
    name: 'Current Works',
    number: String(groups.length + 1).padStart(2, '0'),
    line: 'Individual works and studies.',
    works: ungrouped
  });

  let artworkIndex = 0;
  const appendWorkPanel = (work, group, groupIndex, opening = false) => {
    const workPanel = document.createElement('section');
    workPanel.className = `work-panel snap-panel${opening ? ' opening-work' : ''}`;
    if (opening) workPanel.id = 'opening-work';
    const priority = artworkIndex === 0 ? 'eager' : 'lazy';
    const fetchPriority = artworkIndex === 0 ? ' fetchpriority="high"' : '';
    workPanel.innerHTML = `<a class="art-link" href="/work.html?id=${encodeURIComponent(work.slug)}"><figure><div class="art-frame"><img class="art-glow${rotationClass(work)}" data-src="${esc(work.image)}" alt="" aria-hidden="true" loading="lazy" decoding="async"><img class="art-image${rotationClass(work)}" src="${esc(work.image)}" alt="${esc(work.alt)}" loading="${priority}" decoding="async"${fetchPriority}></div><figcaption><span class="art-title">${esc(work.title)}</span><span class="art-meta mono"><span class="art-series">${esc(group.name)} · ${String(groupIndex + 1).padStart(2, '0')} / ${String(group.works.length).padStart(2, '0')}</span><span class="art-year">${esc(work.year)}</span><span>${esc(work.medium)}</span><span class="art-open">Open work ↗</span></span></figcaption></figure></a>`;
    feed.append(workPanel);
    setBacklight(workPanel.querySelector('.art-image'), workPanel.querySelector('.art-frame'));
    lazyGlow(workPanel, feed);
    artworkIndex++;
  };

  const openingWork = works.find(work => work.slug === 'hot');
  const openingGroup = openingWork && groups.find(group => group.works.some(work => work.slug === openingWork.slug));
  if (openingWork && openingGroup) {
    appendWorkPanel(openingWork, openingGroup, openingGroup.works.findIndex(work => work.slug === openingWork.slug), true);
  }

  groups.forEach(group => {
    const story = seriesStories[group.name];
    const panel = document.createElement('section');
    const panelId = idForSeries(group.name);
    const previewSource = group.name === 'Faces and Shadows'
      ? [works.find(item => item.slug === 'the-watchman'), ...group.works].filter(Boolean).slice(0, 3)
      : group.works.slice(0, 3);
    const previews = previewSource.map((work, index) => `<span class="series-preview-card" style="--preview-index:${index}"><img class="series-preview-image${rotationClass(work)}" src="${esc(work.image)}" alt="" loading="lazy" decoding="async"></span>`).join('');
    panel.className = 'series-panel snap-panel';
    panel.id = panelId;
    panel.dataset.seriesNumber = group.number;
    panel.setAttribute('aria-labelledby', `${panelId}-title`);
    panel.innerHTML = `<div class="series-home-copy"><span class="mono series-number">Series ${esc(group.number)} · ${group.works.length} ${group.works.length === 1 ? 'work' : 'works'}</span><h2 id="${panelId}-title">${esc(group.name)}</h2><p class="series-home-line">${esc(group.line)}</p>${story ? `<div class="series-home-statement">${paragraphs(story.statement)}</div>` : ''}<span class="mono series-continue">Continue into the series ↓</span></div><div class="series-preview" aria-hidden="true">${previews}</div>`;
    feed.append(panel);

    group.works.forEach((work, groupIndex) => {
      appendWorkPanel(work, group, groupIndex);
    });
  });
}

function documentationItem(item) {
  const file = String(item.file || '');
  const label = item.label || 'Documentation';
  const extension = file.split('?')[0].split('.').pop().toLowerCase();

  if (['jpg', 'jpeg', 'png', 'webp', 'avif', 'gif'].includes(extension)) {
    return `<figure class="document-card"><a href="${esc(file)}" target="_blank" rel="noopener"><img src="${esc(file)}" alt="${esc(label)}" loading="lazy" decoding="async"></a><figcaption>${esc(label)}</figcaption></figure>`;
  }

  if (['mp4', 'webm', 'mov'].includes(extension)) {
    return `<figure class="document-card"><video controls preload="metadata" playsinline><source src="${esc(file)}"></video><figcaption>${esc(label)}</figcaption></figure>`;
  }

  return `<a class="document-link mono" href="${esc(file)}" target="_blank" rel="noopener">${esc(label)} ↗</a>`;
}

function seriesStory(work, works) {
  const seriesName = normalizeSeries(work.series);
  const story = seriesStories[seriesName];
  if (!story) return '';

  const related = works.filter(item => normalizeSeries(item.series) === seriesName);
  const sections = story.sections.map((step, index) => `<div class="process-step"><span class="mono">0${index + 1}</span><h3>${esc(step.title)}</h3><p>${esc(step.text)}</p></div>`).join('');
  const seriesWorks = related.map(item => `<a class="series-card${item.slug === work.slug ? ' current-work' : ''}" href="/work.html?id=${encodeURIComponent(item.slug)}"${item.slug === work.slug ? ' aria-current="page"' : ''}><span class="series-card-image"><img class="series-card-art${rotationClass(item)}" src="${esc(item.image)}" alt="${esc(item.alt)}" loading="lazy" decoding="async"></span><span class="series-card-copy"><strong>${esc(item.title)}</strong><span class="mono">${facts(item)}</span></span></a>`).join('');
  const note = story.note ? `<p class="installation-note"><span class="mono">${esc(story.noteLabel)}</span>${esc(story.note)}</p>` : '';

  return `<section class="series-story" aria-labelledby="series-story-title"><div class="series-intro"><div><span class="mono">Series study</span><h2 id="series-story-title">${esc(seriesName)}</h2><p class="series-eyebrow">${esc(story.eyebrow)}</p></div><div class="series-statement">${paragraphs(story.statement)}</div></div><div class="process-grid" aria-label="${esc(story.sectionLabel)}">${sections}</div><div class="series-pair"><div class="section-heading"><span class="mono">${esc(story.galleryLabel)}</span><p>${esc(story.galleryCopy)}</p></div><div class="series-grid">${seriesWorks}</div></div>${note}</section>`;
}

async function detail() {
  const root = document.querySelector('#work-detail');
  const asked = new URLSearchParams(location.search).get('id');
  const id = movedWorks[asked] || asked;
  let works;
  try {
    works = await load();
  } catch {
    loadError(root, 'This work');
    return;
  }
  const work = works.find(item => item.slug === id);

  if (!work) {
    document.title = 'Work not found — Lauri Moyle — #NotFormlessNotVoid';
    root.innerHTML = '<p class="muted">Work not found. <a href="/">Return to the portfolio.</a></p>';
    return;
  }

  document.title = `${work.title} — Lauri Moyle — #NotFormlessNotVoid`;
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.href = `https://laurimoyle.art/work.html?id=${encodeURIComponent(work.slug)}`;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = `${work.title} — ${work.medium}, ${work.year}. ${work.alt}`.slice(0, 300);
  const documents = (work.documentation || []).filter(item => item.file).map(documentationItem).join('');
  const stages = (work.stages || []).filter(item => item.file);
  const stageSection = stages.length > 1 ? `<section class="documentation stages" aria-labelledby="stages-title"><div class="section-heading"><h2 id="stages-title">Stages</h2><p>One work, photographed as it changed.</p></div><div class="documentation-grid stage-grid">${stages.map(documentationItem).join('')}</div></section>` : '';
  const individualStatement = work.statement ? `<div class="statement">${paragraphs(work.statement)}</div>` : '';
  const backHref = work.series ? `/#${idForSeries(work.series)}` : '/';
  root.innerHTML = `<p class="detail-back"><a class="mono" href="${backHref}">\u2190 Back to all work</a></p><article><div class="detail-image"><img class="detail-art${rotationClass(work)}" src="${esc(work.image)}" alt="${esc(work.alt)}" decoding="async" fetchpriority="high"></div><div class="detail-copy"><span class="mono">${facts(work)}</span><h1>${esc(work.title)}</h1>${work.series ? `<p class="series">${esc(normalizeSeries(work.series))}</p>` : ''}${individualStatement}</div></article>${stageSection}${seriesStory(work, works)}${documents ? `<section class="documentation" aria-labelledby="documentation-title"><div class="section-heading"><h2 id="documentation-title">Documentation</h2><p>Process, installation, and supporting material.</p></div><div class="documentation-grid">${documents}</div></section>` : ''}`;

  const backLink = root.querySelector('.detail-back a');
  if (backLink) backLink.addEventListener('click', event => {
    if (history.length > 1 && document.referrer.startsWith(location.origin)) {
      event.preventDefault();
      history.back();
    }
  });
}

function contact() {
  const form = document.querySelector('#contact-form');
  if (!form) return;
  const status = document.querySelector('#form-status');

  form.addEventListener('submit', async event => {
    event.preventDefault();
    status.textContent = 'Sending…';
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      });
      if (!response.ok) throw new Error();
      form.reset();
      status.textContent = 'Thank you. Your message has been sent.';
    } catch {
      status.innerHTML = 'The form could not send. Please email <a href="mailto:Lauri@claimworth.art">Lauri@claimworth.art</a>.';
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.body.dataset.page === 'home') home();
  if (document.body.dataset.page === 'work') detail();
  contact();
});
