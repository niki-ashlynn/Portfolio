document.addEventListener('DOMContentLoaded', () => {
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

    const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
    const tags = arr => arr.map(t => `<span>${esc(t)}</span>`).join('');

    // Homepage project cards and filters
    const grid = document.getElementById('projectGrid');
    if (grid) {
        const render = (filter = 'all') => {
            grid.innerHTML = projects
                .filter(p => filter === 'all' || p.category === filter)
                .map((p, i) => `
                    <article class="project-card">
                        ${p.image ? `
                            <div class="project-photo-container">
                                <img src="${esc(p.image)}" alt="${esc(p.title)} screenshot"
                                    class="project-thumbnail" loading="lazy">
                            </div>
                        ` : `
                            <div class="project-image image-${esc(p.category)}">
                                <span class="project-icon">${esc(p.icon)}</span>
                                <span class="image-label">${esc(p.label)}</span>
                                <span class="image-number">0${i + 1} / WORK</span>
                            </div>
                        `}
                        <div class="project-body">
                            <div class="project-meta">${esc(p.label)} · ${esc(p.year)}</div>
                            <h3>${esc(p.title)}</h3>
                            <p>${esc(p.description)}</p>
                            <div class="tags">${tags(p.tools.slice(0, 3))}</div>
                            <a class="card-link" href="project.html?id=${encodeURIComponent(p.id)}">
                                Read More <span>→</span>
                            </a>
                        </div>
                    </article>
                `).join('');
        };
        render();
        document.querySelectorAll('.filter').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter').forEach(b => {
                    b.classList.remove('active');
                    b.setAttribute('aria-pressed', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-pressed', 'true');
                render(btn.dataset.filter);
            });
        });
    }

    // Individual project pages
    const detail = document.getElementById('projectDetail');
    if (!detail) return;
    const id = new URLSearchParams(location.search).get('id');
    const p = projects.find(x => x.id === id);
    if (!p) {
        detail.innerHTML = `<div class="panel"><h1>Project not found</h1>
            <p>Please return to the project gallery.</p>
            <a class="btn primary" href="index.html#projects">View Projects</a></div>`;
        return;
    }
    document.title = `${p.title} | Thiri Myat Thwe`;
    const list = items => `<ul>${items.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
    const section = (title, body) => `<section class="detail-section"><h2>${title}</h2>${body}</section>`;
    const github = p.github && /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/.test(p.github)
        ? `<a class="btn primary" target="_blank" rel="noopener noreferrer" href="${esc(p.github)}">View GitHub Repository ↗</a>` : '';
    const screenshot = p.image ? section('Project Screenshot', `
        <figure class="project-screenshot">
            <a href="${esc(p.image)}" target="_blank" rel="noopener noreferrer">
                <img src="${esc(p.image)}" alt="${esc(p.title)} screenshot" class="detail-image" loading="lazy">
            </a>
            <figcaption>${esc(p.title)} — Click to enlarge</figcaption>
        </figure>
    `) : '';
    detail.innerHTML = `
        <div class="detail-hero">
            <span class="eyebrow">${esc(p.label)} · ${esc(p.year)}</span>
            <h1>${esc(p.title)}</h1>
            <p>${esc(p.description)}</p>
            <div class="tags">${tags(p.tools)}</div>
        </div>
        <div class="detail-grid">
            <div class="detail-sections">
                ${section('Project Overview', `<p>${esc(p.overview)}</p>`)}
                ${screenshot}
                ${section('The Problem', `<p>${esc(p.problem)}</p>`)}
                ${section('Development Process', list(p.process))}
                ${section('Key Features', list(p.features))}
                ${section('Project Outcomes', `<p>${esc(p.outcome)}</p>`)}
            </div>
            <aside class="detail-sidebar">
                <div class="panel">
                    <span class="eyebrow">PROJECT AT A GLANCE</span>
                    <div class="sidebar-line"><small>YEAR</small><strong>${esc(p.year)}</strong></div>
                    <div class="sidebar-line"><small>CATEGORY</small><strong>${esc(p.label)}</strong></div>
                    <div class="sidebar-line"><small>TOOLS</small><div class="tags">${tags(p.tools)}</div></div>
                    <div class="sidebar-actions">${github}<a class="btn outline" href="index.html#projects">← All Projects</a></div>
                </div>
            </aside>
        </div>`;
});
