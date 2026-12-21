// A missing location rules out a marker, but never a session statistic.
const mapped = campaign.sessions.filter(session =>
    Number.isFinite(session.latitude) && Number.isFinite(session.longitude)
);
const total = campaign.sessions.length;
document.querySelector('#overview').textContent =
    `Click any of the ${mapped.length} mapped sessions to compare its means with all ${total} eligible sessions. ` +
    `${total - mapped.length} sessions lack coordinates and appear only in the table and statistics.`;
document.querySelector('#map').setAttribute('aria-label', `UT campus map with ${mapped.length} sessions`);

// Both the legend and markers use the reviewed exposure label.
const colors = { Sun: 'red', Shade: 'blue', Unknown: 'gray' };
for (const [label, color] of Object.entries(colors)) {
    const item = document.createElement('span');
    const dot = document.createElement('i');
    dot.className = 'dot';
    dot.style.background = color;
    item.append(dot, label);
    document.querySelector('#legend').append(item);
}

const map = L.map('map').setView([30.286, -97.737], 15);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
    maxZoom: 19
}).addTo(map);

const bounds = [];
for (const session of mapped) {
    const position = [session.latitude, session.longitude];
    bounds.push(position);
    const marker = L.circleMarker(position, {
        radius: 7, color: '#222', weight: 1,
        fillColor: colors[session.classification], fillOpacity: 0.84
    }).addTo(map);
    marker.bindPopup(() => popupContent(session), {
        maxWidth: 380, minWidth: Math.min(320, map.getSize().x - 54), autoPan: true
    });
    marker.bindTooltip(escapeHTML(session.sessionId + ' — ' + session.classification), { sticky: true });
}
if (bounds.length) map.fitBounds(bounds, { padding: [20, 20], maxZoom: 19 });
