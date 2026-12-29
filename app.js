// ---------- Setup ----------
const app = document.getElementById('app');
const about = document.getElementById('about');
const links = document.querySelectorAll('.nav-link');
const SITE_NAME = document.querySelector('.brand-name').textContent;
const TAB_NAMES = { cooking: 'Cooking', baking: 'Baking' };

// Every recipe in one list, each remembering which tab and section it belongs to
const allRecipes = Object.entries(RECIPES).flatMap(([tab, sections]) =>
  sections.flatMap(s => s.recipes.map(r => ({ ...r, tab, section: s.section })))
);

const countIn = tab => RECIPES[tab].reduce((n, s) => n + s.recipes.length, 0);
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const countLabel = n => (n ? plural(n, 'recipe') : 'Coming soon');

function escapeHtml(text) {
  return String(text ?? '').replace(/[&<>"']/g, c => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
}

function photo(r, label) {
  return r.image
    ? `<img src="${escapeHtml(r.image)}" alt="${escapeHtml(r.title)}" loading="lazy">`
    : `<div class="ph"><span>${label}</span></div>`;
}

// ---------- Cooking / Baking tabs ----------
function cardHtml(r) {
  return `
    <a class="card" href="#/recipe/${encodeURIComponent(r.id)}">
      <div class="card-media">${photo(r, 'Photo')}</div>
      <div class="card-body">
        <h3 class="card-title">${escapeHtml(r.title)}</h3>
        <p class="card-desc">${escapeHtml(r.description)}</p>
        <p class="card-meta"><span>Prep ${escapeHtml(r.prep)}</span><span>${escapeHtml(r.yield)}</span></p>
      </div>
    </a>`;
}

function renderTab(tab) {
  const sections = RECIPES[tab];

  app.innerHTML = `
    <header class="page-head">
      <p class="kicker">${countLabel(countIn(tab))}</p>
      <h1 class="display">${TAB_NAMES[tab]}</h1>
      <p class="lede">${escapeHtml(TAB_INTROS[tab])}</p>
      <nav class="jump" aria-label="Jump to a section">
        ${sections.map((s, i) => `
          <button class="jump-link" data-jump="section-${i}">${escapeHtml(s.section)}${s.recipes.length ? `<sup>${s.recipes.length}</sup>` : ''}</button>
        `).join('')}
      </nav>
    </header>

    ${sections.map((s, i) => `
      <section class="shelf" id="section-${i}">
        <div class="shelf-head">
          <h2>${escapeHtml(s.section)}</h2>
          <span>${countLabel(s.recipes.length)}</span>
        </div>
        ${s.recipes.length
          ? `<div class="grid">${s.recipes.map(cardHtml).join('')}</div>`
          : `<p class="shelf-empty">Recipes coming soon.</p>`}
      </section>
    `).join('')}`;

  app.querySelectorAll('[data-jump]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.jump).scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  document.title = `${TAB_NAMES[tab]} | ${SITE_NAME}`;
}

// ---------- Single recipe page ----------
function renderRecipe(id) {
  const r = allRecipes.find(x => x.id === id);
  if (!r) {
    app.innerHTML = `
      <div class="empty">
        <h1 class="display">Recipe not found</h1>
        <p>It may have been renamed or removed.</p>
        <a href="#/about" class="btn">Back to the start</a>
      </div>`;
    document.title = `Not found | ${SITE_NAME}`;
    return null;
  }

  app.innerHTML = `
    <a class="back" href="#/${r.tab}">&larr; ${TAB_NAMES[r.tab]}</a>

    <div class="recipe-top">
      <header class="recipe-head">
        <p class="kicker">${TAB_NAMES[r.tab]} / ${escapeHtml(r.section)}</p>
        <h1 class="display">${escapeHtml(r.title)}</h1>
        <p class="lede">${escapeHtml(r.description)}</p>
        <dl class="facts">
          <div><dt>Prep</dt><dd>${escapeHtml(r.prep)}</dd></div>
          <div><dt>Cook</dt><dd>${escapeHtml(r.cook)}</dd></div>
          <div><dt>Yield</dt><dd>${escapeHtml(r.yield)}</dd></div>
        </dl>
        <button class="btn" id="print">Print recipe</button>
      </header>
      <figure class="recipe-photo">${photo(r, 'Recipe photo')}</figure>
    </div>

    <div class="recipe-body">
      <aside class="ingredients">
        <h2>Ingredients</h2>
        <p class="hint">Tick them off as you go.</p>
        <ul class="ing-list">
          ${r.ingredients.map(ing => `
            <li><label><input type="checkbox"><span>${escapeHtml(ing)}</span></label></li>
          `).join('')}
        </ul>
      </aside>

      <section class="method">
        <h2>Method</h2>
        <p class="hint">Tap a step to mark it done.</p>
        <ol class="steps">
          ${r.steps.map(step => `
            <li tabindex="0" role="button" aria-pressed="false"><p>${escapeHtml(step)}</p></li>
          `).join('')}
        </ol>

        ${r.notes && r.notes.length ? `
          <div class="notes">
            <h3>Notes</h3>
            <ul>${r.notes.map(n => `<li>${escapeHtml(n)}</li>`).join('')}</ul>
          </div>` : ''}
      </section>
    </div>`;

  document.getElementById('print').addEventListener('click', () => window.print());

  app.querySelectorAll('.steps li').forEach(li => {
    const toggle = () => li.setAttribute('aria-pressed', String(li.classList.toggle('done')));
    li.addEventListener('click', toggle);
    li.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
  });

  document.title = `${r.title} | ${SITE_NAME}`;
  return r.tab;
}

// ---------- Page switching (#/about, #/cooking, #/baking, #/recipe/<id>) ----------
function route() {
  const [, view, id] = location.hash.split('/');
  let active = 'about';

  if (view === 'recipe') active = renderRecipe(decodeURIComponent(id || ''));
  else if (TAB_NAMES[view]) { renderTab(view); active = view; }
  else document.title = SITE_NAME;

  const showAbout = active === 'about';
  about.hidden = !showAbout;
  app.hidden = showAbout;

  links.forEach(l => {
    const on = l.dataset.nav === active;
    l.classList.toggle('active', on);
    if (on) l.setAttribute('aria-current', 'page');
    else l.removeAttribute('aria-current');
  });

  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();

// ---------- About page counts & footer year ----------
document.querySelectorAll('[data-count]').forEach(el => (el.textContent = countLabel(countIn(el.dataset.count))));
document.getElementById('year').textContent = new Date().getFullYear();
