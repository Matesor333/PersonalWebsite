// Markup shared by the deck and the case-study page. Loads after i18n.js so labels are already localised.
window.R = (() => {
    const t = I18N.t;
    const val = v => (typeof v === 'string' ? v : `<span class="tbd">${t('js.tbd', 'TBD')} · ${v.tbd}</span>`);
    const chips = a => a.map(s => `<li class="chip">${val(s)}</li>`).join('');
    const link = ([t, h]) => `<a class="arrow-link" href="${h}" target="_blank" rel="noopener noreferrer">${t}<span aria-hidden="true">↗</span></a>`;

    // `page` = on the case-study page itself: no card header (the hero carries the name) and no link back to itself.
    const venture = (v, page) => {
        const links = page ? v.links.filter(l => !l[1].endsWith('project-details.html')) : v.links;
        return `
        <article class="venture" data-r>
            ${page ? '' : `<header class="venture-head">
                <h3>${v.name}</h3>
                <p class="venture-meta"><span>${val(v.role)}</span><span class="status">${v.status}</span></p>
            </header>`}
            <div class="venture-body">
                <div class="venture-text">
                    <dl>
                        <dt>${t('js.problem', 'Problem')}</dt><dd>${v.biz.problem}</dd>
                        <dt>${t('js.users', 'Users')}</dt><dd>${val(v.biz.users)}</dd>
                        <dt>${t('js.decisions', 'Decisions')}</dt><dd><ul class="plain">${v.biz.decisions.map(d => `<li>${d}</li>`).join('')}</ul></dd>
                        <dt>${t('js.outcome', 'Outcome')}</dt><dd><ul class="plain inline">${v.biz.outcome.map(o => `<li>${val(o)}</li>`).join('')}</ul></dd>
                        <dt class="r-build">${t('js.builtwith', 'Built with')}</dt><dd class="r-build">${v.build.stack.length ? `<ul class="chips">${chips(v.build.stack)}</ul>` : ''}<p class="contrib">${v.build.contribution}</p></dd>
                    </dl>
                    ${links.length ? `<p class="venture-links">${links.map(link).join('')}</p>` : ''}
                </div>
                ${v.media ? `<div class="venture-media">${v.media.video
                    ? `<video src="${v.media.video}" muted loop playsinline preload="none" aria-label="${v.media.alt}"></video>`
                    : `<img src="${v.media.img}" alt="${v.media.alt}" loading="lazy">`}</div>` : ''}
            </div>
        </article>`;
    };
    // A course's own written report (PDF).
    const report = c => c.report ? `
        <p class="report">${c.reportNote}</p>
        <p><a class="pill-btn" href="${c.report}" target="_blank" rel="noopener noreferrer" data-reader="${c.name}">${t('js.report.cta', 'Read the report (PDF)')}</a></p>` : '';

    // Reports open in a reader on the same page. Phones and browsers without a built-in PDF viewer
    // can't show a multi-page PDF in a frame, so there the link just opens normally.
    let reader;
    document.addEventListener('click', e => {
        const a = e.target.closest('a[data-reader]');
        if (!a || !navigator.pdfViewerEnabled || matchMedia('(pointer: coarse)').matches || e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        if (!reader) {
            reader = document.createElement('dialog');
            reader.className = 'zoom reader';
            reader.innerHTML = `<button type="button" class="zoom-close" aria-label="${t('js.close', 'Close')}">×</button>
                <h3></h3><p><a class="arrow-link" target="_blank" rel="noopener noreferrer">${t('js.report.tab', 'Open in new tab')}<span aria-hidden="true">↗</span></a></p>`;
            reader.addEventListener('click', ev => { if (ev.target === reader || ev.target.closest('.zoom-close')) reader.close(); });
            document.body.append(reader);
        }
        // a fresh frame each time: changing an existing frame's src would add to the Back button history
        reader.querySelector('iframe')?.remove();
        const frame = document.createElement('iframe');
        frame.title = a.dataset.reader;
        frame.src = a.getAttribute('href');
        reader.querySelector('h3').textContent = a.dataset.reader;
        reader.querySelector('p a').href = a.getAttribute('href');
        reader.append(frame);
        reader.showModal();
    });
    return {val, chips, link, venture, report};
})();
