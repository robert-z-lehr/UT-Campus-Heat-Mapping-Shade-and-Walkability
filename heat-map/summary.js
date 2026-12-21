// Both overview pages use the same campaign as the markers and results table.
const { sessions, counts, stats } = campaign;

function addTile(container, value, label) {
    const tile = document.createElement('div');
    tile.className = 'tile';
    const count = document.createElement('strong');
    count.textContent = value.toLocaleString('en-US');
    tile.append(count, label);
    document.querySelector(container).append(tile);
}

addTile('#counts', counts.files, 'Campaign CSV files');
addTile('#counts', counts.original, 'Original sessions');
addTile('#counts', sessions.length, 'Retained sessions');
addTile('#counts', counts.readings, 'Retained readings');
for (const label of ['Sun', 'Shade', 'Unknown']) {
    addTile('#groups', sessions.filter(s => s.classification === label).length, label);
}

for (const [label, value] of Object.entries(stats.MEAN)) {
    const row = document.querySelector('#means').insertRow();
    row.insertCell().textContent = label;
    row.insertCell().textContent = value?.toFixed(2) ?? '—';
}
const located = sessions.filter(s => s.latitude !== null && s.longitude !== null);
document.querySelector('#coverage').textContent =
    `${located.length} of ${sessions.length} retained sessions have recorded coordinates.`;
