// Match by notebook column name so column reordering cannot swap measurements.
const measurements = [
    ['Air temperature (°C)', 'Air temperature'],
    ['Globe temperature (°C)', 'Globe temperature'],
    ['WBGT (°C)', 'WBGT']
].map(([key, label]) => ({
    key, label,
    min: campaign.stats.MIN[key],
    max: campaign.stats.MAX[key],
    mean: campaign.stats.MEAN[key],
    sd: campaign.stats.STD[key]
}));

// Treat field notes and instrument labels as text even when they contain markup.
function escapeHTML(value) {
    const span = document.createElement('span');
    span.textContent = value;
    return span.innerHTML;
}

function fmt(value) {
    return Number.isFinite(value) ? value.toFixed(2) : '—';
}

function metricChart(stat,sessionValue){
    // Fit the whiskers and standard deviation band to a 304-unit SVG.
    const low = Math.min(stat.min, stat.mean - stat.sd);
    const high = Math.max(stat.max, stat.mean + stat.sd);
    const pad = Math.max((high - low) * 0.08, 0.4);
    const x = value => 14 + (value - low + pad) * 276 / (high - low + 2 * pad);
    const a = x(stat.min);
    const b = x(stat.max);
    const mu = x(stat.mean);
    const sd0 = x(stat.mean - stat.sd);
    const sd1 = x(stat.mean + stat.sd);
    const selected = x(sessionValue);
    return `<div class="metric">
        <div class="metric-heading">
        <strong>${escapeHTML(stat.label)}</strong>
        <span>Session: ${fmt(sessionValue)}°C</span>
        </div>
        <svg class="popup-svg" viewBox="0 0 304 62" role="img" aria-label="${escapeHTML(stat.label)}: minimum ${fmt(stat.min)}, maximum ${fmt(stat.max)}, mean ${fmt(stat.mean)}, standard deviation ${fmt(stat.sd)}, selected session ${fmt(sessionValue)} degrees Celsius">
        <line x1="${a}" y1="27" x2="${b}" y2="27" stroke="#8496a0" stroke-width="3"/>
        <line x1="${a}" y1="17" x2="${a}" y2="37" stroke="#8496a0" stroke-width="2"/>
        <line x1="${b}" y1="17" x2="${b}" y2="37" stroke="#8496a0" stroke-width="2"/>
        <rect x="${sd0}" y="15" width="${Math.max(sd1-sd0,0)}" height="24" rx="4" fill="#a9c9d9" opacity=".75"/>
        <line x1="${mu}" y1="10" x2="${mu}" y2="42" stroke="#246283" stroke-width="2.5"/>
        <circle cx="${selected}" cy="27" r="6.7" fill="#d67438" stroke="white" stroke-width="1.6"/>
        <text x="${a}" y="55" fill="#526775" font-size="9" text-anchor="start">${fmt(stat.min)}</text>
        <text x="${b}" y="55" fill="#526775" font-size="9" text-anchor="end">${fmt(stat.max)}</text>
        </svg>
        <div class="metric-foot">
        <span>Mean ${fmt(stat.mean)}°C</span>
        <span>SD ${fmt(stat.sd)}°C</span>
        </div>
        </div>`;
}

// Preserve the three original comparisons and the field record.
function popupContent(s){
    const group = s.classification;
    const chart = measurements.map(stat => metricChart(stat, s.values[stat.key])).join('');
    const detailURL = 'visuals.html?session=' + encodeURIComponent(s.id) + '#session-table';
    return `<div class="session-popup">
        <h3>Session summary</h3>
        <div class="session-meta">${escapeHTML(s.sessionId)}<br>Instrument ${escapeHTML(s.instrumentId)}</div>
        <span class="session-badge">${escapeHTML(group)}</span>
        <div class="legend-popup">
        <span>
        <i class="pop-dot" style="background:#d67438">
        </i>Selected session mean</span>
        <span>
        <i class="pop-dot" style="background:#246283">
        </i>Overall mean</span>
        <span>
        <i style="width:12px;height:9px;background:#a9c9d9;display:inline-block">
        </i>± 1 SD</span>
        <span>
        <i style="width:14px;height:3px;background:#8496a0;display:inline-block">
        </i>Min–max</span>
        </div>${chart}<div class="popup-notes">
        <b>Field notes:</b> ${escapeHTML(s.notes || 'None recorded.')}</div>
        <a class="popup-link" href="${detailURL}">View full ${campaign.sessions.length}-session results table</a>
        </div>`;
}
