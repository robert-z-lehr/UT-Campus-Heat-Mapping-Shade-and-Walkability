// Show the same full-precision data as the map. Format only the visible cells.
const table = document.querySelector('#sessionTable table');
const search = document.querySelector('#searchTable');
const selected = new URLSearchParams(location.search).get('session');
const columns = Object.keys(campaign.stats.MEAN);
const sessions = campaign.sessions;

function appendRow(section, fields, tag = 'td') {
    const row = section.insertRow();
    for (const value of fields) {
        const cell = document.createElement(tag);
        cell.textContent = value ?? '—';
        row.append(cell);
    }
    return row;
}

function formatted(values) {
    return columns.map(key => values[key]?.toFixed(2));
}

document.querySelector('#tableTitle').textContent = sessions.length + ' reviewed sessions and campaign statistics';
appendRow(table.createTHead(), [
    '#', 'Exposure', 'Session ID', 'Instrument ID', 'Field notes',
    'Intersection', 'Latitude', 'Longitude', ...columns
], 'th');

const body = table.createTBody();
const rows = sessions.map((session, index) => {
    const row = appendRow(body, [
        String(index + 1), session.classification, session.sessionId, session.instrumentId,
        session.notes || '—', session.intersection, session.latitude, session.longitude,
        ...formatted(session.values)
    ]);
    if (session.id === selected) row.classList.add('selected-session');
    return row;
});

// Keep statistics separate from searchable observations to avoid counting them twice.
const footer = table.createTFoot();
for (const [label, values] of Object.entries(campaign.stats)) {
    const row = appendRow(footer, [label, ...formatted(values)]);
    row.cells[0].colSpan = 8;
}

function filterTable() {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    for (const row of rows) {
        row.hidden = !row.textContent.toLowerCase().includes(query);
        if (!row.hidden) visible++;
    }
    document.querySelector('#rowCount').textContent = `${visible} of ${rows.length} sessions`;
}
search.addEventListener('input', filterTable);
filterTable();

// Scroll within the table without moving the page away from the section heading.
const active = body.querySelector('.selected-session');
if (active) table.parentElement.scrollTop = active.offsetTop - table.tHead.offsetHeight;
