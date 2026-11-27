// charts.js — small SVG chart builders. No library, no network: every chart
// is drawn from the series in data.js and inserted as inline SVG.

function chartColors() {
  return {
    line: "#0e7c7b",
    line2: "#c97b2d",
    bar: "#14506e",
    barAlt: "#7fb3b2",
    grid: "#d8d3c8",
    axis: "#5c5648",
  };
}

function fmtTick(v, decimals) {
  if (Math.abs(v) >= 1000) return String(Math.round(v));
  return v.toFixed(decimals === undefined ? 1 : decimals);
}

// Draw a line chart of one series over KNSO.years.
// opts: { width, height, decimals, fill (area under line), second (optional
// second series object {values, color}), ymin, ymax }
function lineChart(series, opts) {
  const o = opts || {};
  const w = o.width || 720;
  const h = o.height || 300;
  const padL = 52, padR = 14, padT = 26, padB = 30;
  const years = KNSO.years;
  const all = series.values.concat(o.second ? o.second.values : []);
  let lo = o.ymin !== undefined ? o.ymin : Math.min.apply(null, all);
  let hi = o.ymax !== undefined ? o.ymax : Math.max.apply(null, all);
  if (lo > 0 && lo / hi > 0.6) lo = lo * 0.92;
  if (lo < 0) lo = Math.min(lo, 0);
  const span = hi - lo || 1;
  const x = (i) => padL + (i * (w - padL - padR)) / (years.length - 1);
  const y = (v) => padT + ((hi - v) / span) * (h - padT - padB);
  const c = chartColors();
  let s = '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Line chart: ' +
    series.label + ', ' + years[0] + ' to ' + years[years.length - 1] + '">';
  for (let g = 0; g <= 4; g++) {
    const gv = lo + (span * g) / 4;
    const gy = y(gv);
    s += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + gy.toFixed(1) +
      '" stroke="' + c.grid + '" stroke-width="1"/>';
    s += '<text x="' + (padL - 8) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="' + c.axis + '">' +
      fmtTick(gv, o.decimals) + '</text>';
  }
  for (let i = 0; i < years.length; i++) {
    s += '<text x="' + x(i).toFixed(1) + '" y="' + (h - 8) + '" text-anchor="middle" font-size="11" fill="' + c.axis + '">' + years[i] + '</text>';
  }
  function pathFor(values) {
    let d = "";
    for (let i = 0; i < values.length; i++) {
      d += (i === 0 ? "M" : "L") + x(i).toFixed(1) + "," + y(values[i]).toFixed(1) + " ";
    }
    return d;
  }
  if (o.fill !== false) {
    s += '<path d="' + pathFor(series.values) + 'L' + x(years.length - 1).toFixed(1) + ',' + y(lo).toFixed(1) +
      ' L' + x(0).toFixed(1) + ',' + y(lo).toFixed(1) + ' Z" fill="' + c.line + '" opacity="0.10"/>';
  }
  s += '<path d="' + pathFor(series.values) + '" fill="none" stroke="' + c.line + '" stroke-width="2.5" stroke-linejoin="round"/>';
  if (o.second) {
    s += '<path d="' + pathFor(o.second.values) + '" fill="none" stroke="' + c.line2 + '" stroke-width="2.5" stroke-linejoin="round"/>';
  }
  for (let i = 0; i < series.values.length; i++) {
    s += '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(series.values[i]).toFixed(1) + '" r="3.2" fill="#ffffff" stroke="' + c.line + '" stroke-width="2"/>';
  }
  const last = series.values.length - 1;
  s += '<text x="' + (x(last) - 4).toFixed(1) + '" y="' + (y(series.values[last]) - 10).toFixed(1) +
    '" text-anchor="end" font-size="12" font-weight="700" fill="' + c.line + '">' +
    fmtTick(series.values[last], o.decimals) + ' ' + series.unit + '</text>';
  s += '</svg>';
  return s;
}

// Draw a horizontal bar chart from [{label, value}] pairs.
function barChart(rows, opts) {
  const o = opts || {};
  const w = o.width || 720;
  const rowH = o.rowHeight || 34;
  const h = rows.length * rowH + 34;
  const padL = o.labelWidth || 210;
  const padR = 70;
  const max = Math.max.apply(null, rows.map((r) => r.value));
  const c = chartColors();
  let s = '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Bar chart">';
  rows.forEach((r, i) => {
    const y = 8 + i * rowH;
    const bw = ((w - padL - padR) * r.value) / max;
    const color = o.alt && i % 2 === 1 ? c.barAlt : c.bar;
    s += '<text x="' + (padL - 10) + '" y="' + (y + 15) + '" text-anchor="end" font-size="12" fill="#2b2620">' + r.label + '</text>';
    s += '<rect x="' + padL + '" y="' + y + '" width="' + bw.toFixed(1) + '" height="20" rx="3" fill="' + color + '"/>';
    s += '<text x="' + (padL + bw + 8).toFixed(1) + '" y="' + (y + 15) + '" font-size="12" font-weight="700" fill="#2b2620">' +
      (o.format ? o.format(r.value) : fmtTick(r.value, 1)) + '</text>';
  });
  s += '<text x="' + padL + '" y="' + (h - 8) + '" font-size="11" fill="' + c.axis + '">' + (o.unitNote || "") + '</text>';
  s += '</svg>';
  return s;
}

// Draw a vertical column chart (used for GDP growth, where negatives matter).
function columnChart(series, opts) {
  const o = opts || {};
  const w = o.width || 720;
  const h = o.height || 280;
  const padL = 44, padR = 10, padT = 26, padB = 30;
  const years = KNSO.years;
  const lo = Math.min(0, Math.min.apply(null, series.values) * 1.15);
  const hi = Math.max.apply(null, series.values) * 1.15;
  const span = hi - lo;
  const slot = (w - padL - padR) / years.length;
  const bw = Math.min(34, slot * 0.6);
  const y = (v) => padT + ((hi - v) / span) * (h - padT - padB);
  const c = chartColors();
  let s = '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Column chart: ' + series.label + '">';
  s += '<line x1="' + padL + '" y1="' + y(0).toFixed(1) + '" x2="' + (w - padR) + '" y2="' + y(0).toFixed(1) + '" stroke="' + c.axis + '" stroke-width="1"/>';
  for (let i = 0; i < years.length; i++) {
    const v = series.values[i];
    const x = padL + i * slot + (slot - bw) / 2;
    const top = y(Math.max(v, 0));
    const bottom = y(Math.min(v, 0));
    const fill = v < 0 ? "#b3402e" : c.line;
    s += '<rect x="' + x.toFixed(1) + '" y="' + top.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(1, bottom - top).toFixed(1) + '" rx="2" fill="' + fill + '"/>';
    s += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (v < 0 ? bottom + 14 : top - 6).toFixed(1) + '" text-anchor="middle" font-size="10.5" fill="' + c.axis + '">' + v.toFixed(1) + '</text>';
    s += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (h - 8) + '" text-anchor="middle" font-size="11" fill="' + c.axis + '">' + years[i] + '</text>';
  }
  s += '</svg>';
  return s;
}
