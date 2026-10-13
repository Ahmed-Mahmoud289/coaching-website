/* extras-app.js - add to app.html right before </body>:  <script src="/extras-app.js"></script>
   Adds: weight graph per exercise, completion bar (100% / 70%), coach-only InBody + graphs. */
(function () {
var COL = ["#e10600", "#4aa3ff", "#ffc83d", "#2fbf71"];
var sty = document.createElement("style");
sty.textContent = ".seg{display:flex;gap:8px;align-items:center;margin-top:10px;flex-wrap:wrap}.dnb{background:var(--card);border:2px solid var(--line);border-radius:20px;padding:6px 18px;min-height:40px}.dnb.on{background:var(--ok);border-color:var(--ok);color:#04210f;font-weight:800}.dnb:disabled{opacity:.75}.gr{margin-top:8px;direction:ltr}.gr svg{width:100%;height:auto;display:block}.lgd{display:flex;gap:12px;flex-wrap:wrap;font-size:13px;color:var(--mu);direction:ltr}.lgd i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-inline-end:4px}details.pg summary{cursor:pointer;margin-top:10px;font-weight:700}.ibt{width:100%;border-collapse:collapse;font-size:13px}.ibt td,.ibt th{padding:6px 4px;border-top:1px dashed var(--line);text-align:center}";
document.head.appendChild(sty);

/* ---------- generic line chart (inline SVG) ---------- */
function chart(labels, series, unit, xt) {
  var W = 320, H = 190, l = 38, r = 10, tp = 16, b = 34, vals = [];
  series.forEach(function (s) { s.v.forEach(function (v) { if (v != null) vals.push(v); }); });
  if (!vals.length) return "";
  var mn = Math.min.apply(null, vals), mx = Math.max.apply(null, vals);
  if (mn == mx) { mn -= 1; mx += 1; }
  var pad = (mx - mn) * 0.1; mn = Math.max(0, mn - pad); mx += pad;
  var n = labels.length;
  var X = function (i) { return l + (n > 1 ? i * (W - l - r) / (n - 1) : (W - l - r) / 2); };
  var Y = function (v) { return tp + (mx - v) * (H - tp - b) / (mx - mn); };
  var g = '<text x="2" y="10" fill="#9a9aa2" font-size="10">' + esc(unit) + '</text>';
  for (var k = 0; k <= 4; k++) {
    var v = mn + (mx - mn) * k / 4, y = Y(v);
    g += '<line x1="' + l + '" x2="' + (W - r) + '" y1="' + y + '" y2="' + y + '" stroke="#2a2a30"/><text x="' + (l - 4) + '" y="' + (y + 4) + '" text-anchor="end" fill="#9a9aa2" font-size="10">' + (Math.round(v * 10) / 10) + '</text>';
  }
  var step = Math.ceil(n / 6);
  labels.forEach(function (lb, i) {
    if (i % step == 0 || i == n - 1) g += '<text x="' + X(i) + '" y="' + (H - 18) + '" text-anchor="middle" fill="#9a9aa2" font-size="10">' + esc(lb) + '</text>';
  });
  g += '<text x="' + (W / 2) + '" y="' + (H - 3) + '" text-anchor="middle" fill="#9a9aa2" font-size="10">' + esc(xt) + '</text>';
  series.forEach(function (s, si) {
    var c = COL[si % 4], d = "", dots = "", pen = 0;
    s.v.forEach(function (v, i) {
      if (v == null) { pen = 0; return; }
      d += (pen ? "L" : "M") + X(i) + "," + Y(v); pen = 1;
      dots += '<circle cx="' + X(i) + '" cy="' + Y(v) + '" r="3.5" fill="' + c + '"><title>' + esc(labels[i]) + ": " + v + " " + esc(unit) + '</title></circle>';
    });
    g += '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="2"/>' + dots;
  });
  var lg = series.length > 1 ? '<div class="lgd">' + series.map(function (s, i) { return '<span><i style="background:' + COL[i % 4] + '"></i>' + esc(s.n) + '</span>'; }).join("") + '</div>' : "";
  return '<div class="gr"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img">' + g + '</svg>' + lg + '</div>';
}

/* ---------- exercise weight graph + completion bar ---------- */
function exSeries(ex) {
  var by = {};
  Object.keys(CP.logs).forEach(function (k) {
    var r = CP.logs[k];
    if (r.day_id == CP.day && r.ex_id == ex) { var w = num(r.weight); if (w > 0) by[r.week] = Math.max(by[r.week] || 0, w); }
  });
  var ws = Object.keys(by).map(Number).sort(function (a, b) { return a - b; });
  return { l: ws.map(function (w) { return t("أ", "W") + w; }), v: ws.map(function (w) { return by[w]; }) };
}
function paintG(el) {
  if (!el || !CP) return;
  var bt = el.querySelector("[data-v]"), tg = el.querySelector("[data-g]");
  if (!bt || !tg) return;
  var s = exSeries(bt.dataset.v);
  tg.innerHTML = s.l.length ? chart(s.l, [{ n: "kg", v: s.v }], "kg", t("الأسبوع", "Week")) : '<p class="mu">' + t("اكتب وزناً ليظهر الرسم البياني.", "Enter a weight to see the graph.") + '</p>';
}
function decorate() {
  var C = CP;
  if (!C || !C.done) return;
  [].forEach.call(document.querySelectorAll("#tb .ex"), function (el) {
    var bt = el.querySelector("[data-v]"); if (!bt) return;
    [].forEach.call(el.querySelectorAll(".dn,.pg"), function (o) { o.remove(); });
    var ex = bt.dataset.v, cur = C.done[C.wk + "|" + C.day + "|" + ex] || 0;
    var h = '<div class="dn"><div class="seg"><span class="mu">' + t("نسبة إنجاز التمرين:", "Exercise completed:") + '</span>' +
      [70, 100].map(function (p) { return '<button type="button" class="dnb' + (cur == p ? " on" : "") + '" data-dn="' + esc(ex) + ':' + p + '"' + (C.admin ? " disabled" : "") + '>' + p + '%</button>'; }).join("") +
      '</div><div class="pb"><i style="width:' + cur + '%;background:var(--ok)"></i></div>' +
      (cur ? "" : '<p class="mu" style="margin:4px 0 0">' + t("لا تختر شيئاً لو لم تتمرن.", "Select nothing if you did not train.") + '</p>') + '</div>' +
      '<details class="pg" open><summary>' + t("📈 تطور الوزن", "📈 Weight progress") + '</summary><div data-g></div></details>';
    el.insertAdjacentHTML("beforeend", h);
    paintG(el);
  });
}
async function loadDone() {
  var cid = CP.cid; CP.done = {};
  var r = await sb.from("workout_done").select("*").eq("client_id", cid);
  (r.data || []).forEach(function (x) { CP.done[x.week + "|" + x.day_id + "|" + x.ex_id] = x.pct; });
  if (CP && CP.cid == cid && CP.tab == "train") decorate();
}
var _train = window.train;
window.train = function () {
  _train();
  if (!CP || CP.edit || !document.querySelector("#tb .ex")) return;
  if (!CP.done) loadDone(); else decorate();
};
document.addEventListener("click", async function (e) {
  var b = e.target.closest("[data-dn]");
  if (!b || !CP || CP.admin || !CP.done) return;
  var p = b.dataset.dn.split(":"), ex = p[0], pc = +p[1], k = CP.wk + "|" + CP.day + "|" + ex;
  var key = { client_id: CP.cid, week: CP.wk, day_id: CP.day, ex_id: ex }, old = CP.done[k], r;
  if (old == pc) { delete CP.done[k]; r = await sb.from("workout_done").delete().match(key); }
  else { CP.done[k] = pc; r = await sb.from("workout_done").upsert(Object.assign({ pct: pc, updated_at: new Date().toISOString() }, key), { onConflict: "client_id,week,day_id,ex_id" }); }
  if (r.error) { if (old) CP.done[k] = old; else delete CP.done[k]; }
  decorate();
});
var pt;
document.addEventListener("input", function (e) {
  if (e.target.dataset.e == null || !CP || CP.admin) return;
  var el = e.target.closest(".ex"); clearTimeout(pt);
  pt = setTimeout(function () { paintG(el); }, 900);
});

/* ---------- InBody (coach edits, client views) ---------- */
var _det = window.details;
window.details = function () { _det(); if (CP && !CP.edit) ibLoad(); };
async function ibLoad() {
  var cid = CP.cid;
  if (!CP.ib) { var r = await sb.from("inbody_records").select("*").eq("client_id", cid).order("date"); CP.ib = r.error ? [] : r.data; }
  if (CP && CP.cid == cid) ibDraw();
}
function ibDraw() {
  var C = CP, tb = $("tb");
  if (!tb || C.tab != "details" || C.edit) return;
  var o = $("ibc"); if (o) o.remove();
  var R = C.ib || [], lb = R.map(function (r) { return r.date.slice(2); });
  var col = function (k) { return R.map(function (r) { return r[k] == null ? null : +r[k]; }); };
  var inf = function (k, lab) { return '<div><label class="l" for="ib-' + k + '">' + lab + '</label><input id="ib-' + k + '" inputmode="decimal"></div>'; };
  var h = '<section class="card" id="ibc"><h2>InBody</h2>';
  if (C.admin) {
    h += '<div class="g2"><div><label class="l" for="ib-date">' + t("التاريخ", "Date") + '</label><input id="ib-date" type="date" value="' + today() + '"></div>' +
      inf("weight_kg", t("الوزن (كجم)", "Weight (kg)")) + inf("muscle_kg", t("كتلة العضلات (كجم)", "Muscle mass (kg)")) +
      inf("fat_kg", t("كتلة الدهون (كجم)", "Fat mass (kg)")) + inf("water_kg", t("وزن الماء (كجم)", "Water weight (kg)")) +
      inf("water_pct", t("نسبة الماء %", "Water %")) + '</div><p class="mu">' + t("لو كتبت وزن الماء أو نسبته مع الوزن، يُحسب الآخر تلقائياً. نفس التاريخ يُحدّث القراءة.", "Enter water weight or water %, with the weight, and the other is calculated. Saving the same date updates that reading.") + '</p><div class="err" id="ibe"></div><button class="main" id="ibs" type="button">' + t("حفظ القراءة", "Save the reading") + '</button>';
  }
  if (!R.length) h += '<p class="mu">' + t("لا توجد قراءات InBody بعد.", "No InBody readings yet.") + '</p>';
  else {
    h += chart(lb, [{ n: t("الوزن", "Weight"), v: col("weight_kg") }, { n: t("العضلات", "Muscle"), v: col("muscle_kg") }, { n: t("الدهون", "Fat"), v: col("fat_kg") }], "kg", t("التاريخ", "Date"));
    h += chart(lb, [{ n: t("وزن الماء", "Water weight"), v: col("water_kg") }], "kg", t("التاريخ", "Date"));
    h += chart(lb, [{ n: t("نسبة الماء", "Water %"), v: col("water_pct") }], "%", t("التاريخ", "Date"));
    var pc = function (a, w) { return a != null && w ? " (" + r1(a / w * 100) + "%)" : ""; }, d = function (x) { return x == null ? "-" : x; };
    h += '<div style="overflow-x:auto;margin-top:12px"><table class="ibt"><tr><th>' + t("التاريخ", "Date") + '</th><th>' + t("الوزن", "Weight") + '</th><th>' + t("عضلات", "Muscle") + '</th><th>' + t("دهون", "Fat") + '</th><th>' + t("ماء", "Water") + '</th>' + (C.admin ? '<th></th>' : '') + '</tr>' +
      R.slice().reverse().map(function (r) {
        return '<tr><td>' + esc(r.date) + '</td><td>' + d(r.weight_kg) + '</td><td>' + d(r.muscle_kg) + pc(r.muscle_kg, r.weight_kg) + '</td><td>' + d(r.fat_kg) + pc(r.fat_kg, r.weight_kg) + '</td><td>' + d(r.water_kg) + (r.water_pct != null ? " (" + r.water_pct + "%)" : "") + '</td>' + (C.admin ? '<td><button class="x" style="width:36px;height:36px" data-ibd="' + esc(r.date) + '" aria-label="delete">\u00d7</button></td>' : '') + '</tr>';
      }).join("") + '</table></div>';
  }
  tb.insertAdjacentHTML("beforeend", h + '</section>');
  if (!C.admin) return;
  $("ibs").onclick = async function () {
    var v = function (k) { var x = $("ib-" + k).value.trim(); return x === "" ? null : Number(x); }, dt = $("ib-date").value;
    var rec = { client_id: C.cid, date: dt, weight_kg: v("weight_kg"), muscle_kg: v("muscle_kg"), fat_kg: v("fat_kg"), water_kg: v("water_kg"), water_pct: v("water_pct"), updated_at: new Date().toISOString() };
    var any = ["weight_kg", "muscle_kg", "fat_kg", "water_kg", "water_pct"].some(function (k) { return rec[k] != null && !isNaN(rec[k]); });
    if (!dt || !any) { $("ibe").textContent = t("اكتب التاريخ وقيمة واحدة على الأقل.", "Enter the date and at least one value."); return; }
    if (rec.weight_kg) {
      if (rec.water_kg != null && rec.water_pct == null) rec.water_pct = r1(rec.water_kg / rec.weight_kg * 100);
      else if (rec.water_pct != null && rec.water_kg == null) rec.water_kg = r1(rec.water_pct * rec.weight_kg / 100);
    }
    var r = await sb.from("inbody_records").upsert(rec, { onConflict: "client_id,date" });
    if (r.error) { $("ibe").textContent = t("تعذّر الحفظ. هل شغّلت schema-update.sql؟", "Could not save. Did you run schema-update.sql?"); return; }
    C.ib = C.ib.filter(function (x) { return x.date != dt; }); C.ib.push(rec);
    C.ib.sort(function (a, b) { return a.date < b.date ? -1 : 1; }); ibDraw();
  };
  [].forEach.call(document.querySelectorAll("[data-ibd]"), function (bt) {
    bt.onclick = async function () {
      if (!confirm(t("حذف هذه القراءة؟", "Delete this reading?"))) return;
      var dt = bt.dataset.ibd, r = await sb.from("inbody_records").delete().match({ client_id: C.cid, date: dt });
      if (!r.error) { C.ib = C.ib.filter(function (x) { return x.date != dt; }); ibDraw(); }
    };
  });
}
})();
