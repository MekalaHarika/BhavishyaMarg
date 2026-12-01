(() => {
    const data = window.BM_CAREERS || { after10: [], after12: [] };
    const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    function setup(prefix, items) {
        const search = document.getElementById(prefix + '-search'), area = document.getElementById(prefix + '-area'), grid = document.getElementById(prefix + '-grid'), count = document.getElementById(prefix + '-count');
        if (!grid) return;
        [...new Set(items.map(x => x.area))].sort().forEach(a => { const o = document.createElement('option'); o.value = a; o.textContent = a; area.appendChild(o) });
        function render() {
            const q = (search.value || '').toLowerCase().trim(), a = area.value; const filtered = items.filter(x => (!a || x.area === a) && (!q || JSON.stringify(x).toLowerCase().includes(q))); count.textContent = `Showing ${filtered.length} of ${items.length} options`;
            grid.innerHTML = filtered.map(x => `<article class="career-card"><span class="tag">${esc(x.stage || 'Explore')}</span><h3>${esc(x.title)}</h3><p><strong>${esc(x.area || 'Career area')}</strong></p><details><summary>Explore this pathway</summary><p>${esc(x.study || 'Explore recognised courses and training related to this field.')}</p>${x.entry ? `<p><strong>Entry route:</strong> ${esc(x.entry)}</p>` : ''}${x.skills ? `<p><strong>Useful skills:</strong> ${esc(x.skills)}</p>` : ''}<p><strong>Possible journey:</strong> ${esc(prefix === 'c10' ? 'Class 10 → compare recognised courses or trades → complete training and practical learning → explore an apprenticeship, entry-level role or eligible further study.' : 'Intermediate → check subject and entrance requirements → complete the required degree or professional training → gain supervised experience or registration where required → explore entry-level roles and specialisation.')}</p>${x.note ? `<p class="notice">${esc(x.note)}</p>` : ''}</details></article>`).join('') || '<p>No matching options. Try a different search.</p>';
        }
        search.addEventListener('input', render); area.addEventListener('change', render); render();
    }
    setup('c10', data.after10); setup('c12', data.after12);
})();
