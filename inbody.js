/* InBody tab for app.html: new measurement + body photos in the same entry,
   graphs over time, and a before/after comparison (numbers + photos).
   Uses the globals of app.html: sb, CP, t, $, esc, fd, fld, card, today, r1. */
(function () {
var BK = "inbody-photos",
SD = [["front", "من الأمام", "Front"], ["side", "من الجانب", "Side"], ["back", "من الخلف", "Back"]],
M = [["weight", "الوزن (كجم)", "Weight (kg)", 0], ["muscle", "كتلة العضلات (كجم)", "Muscle mass (kg)", 1], ["fat", "كتلة الدهون (كجم)", "Fat mass (kg)", -1], ["water_pct", "نسبة الماء %", "Water %", 0], ["water_kg", "وزن الماء (كجم)", "Water weight (kg)", 0]];

var css = document.createElement("style");
css.textContent = ".ib-up{position:relative;aspect-ratio:3/4;border:2px dashed var(--line);border-radius:10px;display:grid;place-items:center;text-align:center;color:var(--mu);font-size:14px;cursor:pointer;overflow:hidden;background:#0f0f12 center/cover no-repeat}.ib-up.has{border:2px solid var(--ok);color:#fff}.ib-up input{position:absolute;opacity:0;inset:0;width:100%;height:100%;cursor:pointer;min-height:0;padding:0;border:0}.ib-up span{background:rgba(0,0,0,.6);padding:2px 8px;border-radius:10px;position:absolute;bottom:6px}.ib-ch{background:#0f0f12;border:1px solid var(--line);border-radius:12px;padding:10px;margin-top:10px}.ib-ch svg{direction:ltr;display:block}.ib-cp,.ib-ph3{display:grid;gap:8px}.ib-cp{grid-template-columns:1fr 1fr;margin-top:6px}.ib-ph3{grid-template-columns:repeat(3,1fr)}.ib-cp img,.ib-ph3 img{width:100%;border-radius:8px;display:block;aspect-ratio:3/4;object-fit:cover;background:#000}.ib-no{aspect-ratio:3/4;border:1px dashed var(--line);border-radius:8px;display:grid;place-items:center;color:var(--mu)}.ib-dl{display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-top:1px dashed var(--line)}.ib-g{color:var(--ok)}.ib-b{color:#ff8b85}";
document.head.appendChild(css);

function nv(v) { return v === null || v === undefined || v === "" || !isFinite(+v) ? null : +v; }

async function load() {
  var C = CP, I = C.ib;
  var r = await sb.from("inbody_logs").select("*").eq("client_id", C.cid)
    .order("taken_on", { ascending: true }).order("created_at", { ascending: true });
  I.urls = {};
  if (r.error) { I.err = true; I.logs = []; return; }
  I.err = false; I.logs = r.data;
  var ps = [];
  r.data.forEach(function (l) { SD.forEach(function (s) { var p = (l.photos || {})[s[0]]; if (p) ps.push(p); }); });
  if (ps.length) {
    var u = await sb.storage.from(BK).createSignedUrls(ps, 3600);
    (u.data || []).forEach(function (x) { if (x.signedUrl) I.urls[x.path] = x.signedUrl; });
  }
  var n = r.data.length;
  I.a = n > 1 ? r.data[n - 2].id : null;
  I.b = n ? r.data[n - 1].id : null;
}

window.inbodyTab = async function () {
  var C = CP;
  C.ib = C.ib || { logs: null, urls: {}, form: false, files: {}, a: null, b: null };
  if (!C.ib.logs) {
    $("tb").innerHTML = card("", '<p class="mu">...</p>');
    await load();
    if (CP !== C || C.tab !== "inbody") return;
  }
  draw();
};

function chart(L, k, lab) {
  var p = L.filter(function (l) { return nv(l[k]) != null; }).map(function (l) { return { d: l.taken_on, v: +l[k] }; });
  var h = '<div class="ib-ch"><b>' + lab + '</b>';
  if (p.length < 2) {
    return h + '<p class="mu" style="margin:6px 0 0">' + (p.length ? r1(p[0].v) + " | " + fd(p[0].d) + " - " + t("أضف قياساً آخر لرؤية الرسم.", "add another measurement to see the graph.") : "-") + '</p></div>';
  }
  var W = 300, H = 124, vals = p.map(function (q) { return q.v; }), mn = Math.min.apply(null, vals), mx = Math.max.apply(null, vals);
  if (mx === mn) { mx += 1; mn -= 1; }
  var x = function (i) { return 20 + i * (W - 40) / (p.length - 1); };
  var y = function (v) { return H - 28 - (v - mn) * (H - 56) / (mx - mn); };
  var d = p.map(function (q, i) { return (i ? "L" : "M") + x(i).toFixed(1) + " " + y(q.v).toFixed(1); }).join("");
  var dots = p.map(function (q, i) {
    var lbl = (p.length <= 8 || i === 0 || i === p.length - 1) ? '<text x="' + x(i).toFixed(1) + '" y="' + (y(q.v) - 8).toFixed(1) + '" fill="#fff" font-size="11" text-anchor="middle">' + r1(q.v) + '</text>' : "";
    return '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(q.v).toFixed(1) + '" r="4" fill="#e10600"/>' + lbl;
  }).join("");
  var dates = '<text x="4" y="' + (H - 6) + '" fill="#9a9aa2" font-size="10" text-anchor="start">' + esc(fd(p[0].d)) + '</text><text x="' + (W - 4) + '" y="' + (H - 6) + '" fill="#9a9aa2" font-size="10" text-anchor="end">' + esc(fd(p[p.length - 1].d)) + '</text>';
  return h + '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="' + esc(lab) + '"><path d="' + d + '" fill="none" stroke="#e10600" stroke-width="2.5" stroke-linejoin="round"/>' + dots + dates + '</svg></div>';
}

function compare(A, B) {
  var I = CP.ib;
  var rows = M.map(function (m) {
    var a = nv(A[m[0]]), b = nv(B[m[0]]);
    if (a == null && b == null) return "";
    var dl = a != null && b != null ? r1(b - a) : null;
    var c = dl && m[3] ? (dl * m[3] > 0 ? "ib-g" : "ib-b") : "";
    return '<div class="ib-dl"><span>' + t(m[1], m[2]) + '</span><span class="ltr">' + (a == null ? "-" : r1(a)) + " \u2192 " + (b == null ? "-" : r1(b)) +
      (dl == null ? "" : ' <b class="' + c + '">(' + (dl > 0 ? "+" : "") + dl + ')</b>') + '</span></div>';
  }).join("");
  var ph = SD.map(function (s) {
    var pa = (A.photos || {})[s[0]], pb = (B.photos || {})[s[0]];
    if (!pa && !pb) return "";
    return '<div class="mu" style="margin-top:12px;font-weight:700">' + t(s[1], s[2]) + '</div><div class="ib-cp">' +
      [pa, pb].map(function (pth) {
        var u = pth && I.urls[pth];
        return u ? '<a href="' + esc(u) + '" target="_blank" rel="noopener"><img loading="lazy" alt="" src="' + esc(u) + '"></a>' : '<div class="ib-no">-</div>';
      }).join("") + '</div>';
  }).join("");
  return rows + (ph || '<p class="mu">' + t("لا توجد صور لهذين القياسين.", "No photos for these two measurements.") + '</p>');
}

function history(l) {
  var I = CP.ib;
  var line = M.map(function (m) { var v = nv(l[m[0]]); return v == null ? "" : t(m[1], m[2]) + ": <b>" + r1(v) + "</b>"; }).filter(Boolean).join(" | ");
  var th = SD.map(function (s) {
    var u = (l.photos || {})[s[0]] && I.urls[l.photos[s[0]]];
    return u ? '<a href="' + esc(u) + '" target="_blank" rel="noopener"><img loading="lazy" alt="' + esc(t(s[1], s[2])) + '" src="' + esc(u) + '"></a>' : "";
  }).join("");
  return '<div class="dayb"><div class="row sb"><b>' + fd(l.taken_on) + '</b><button class="ghost d" type="button" data-ib="del" data-id="' + l.id + '">' + t("حذف", "Delete") + '</button></div>' +
    (line ? '<p class="mu" style="margin:8px 0">' + line + '</p>' : "") + (l.note ? '<p class="mu">' + esc(l.note) + '</p>' : "") +
    (th ? '<div class="ib-ph3">' + th + '</div>' : "") + '</div>';
}

function draw() {
  var C = CP, I = C.ib, L = I.logs, n = L.length;
  var h = '<div class="row sb"><h2 style="margin:0;font-size:22px;font-weight:800">InBody</h2><button class="pill" type="button" data-ib="new">' + (I.form ? t("إغلاق", "Close") : t("+ قياس جديد", "+ New measurement")) + '</button></div>';
  if (I.err) h += '<div class="err">' + t("تعذّر تحميل القياسات.", "Could not load the measurements.") + '</div>';
  if (I.form) {
    var num = 'inputmode="decimal" step="0.1" min="0"';
    h += card(t("قياس InBody جديد", "New InBody measurement"),
      fld("ibd", t("التاريخ", "Date"), "date", today()) +
      '<div class="g2"><div>' + fld("ibw", t("الوزن (كجم)", "Weight (kg)"), "number", "", num) + '</div><div>' + fld("ibm", t("كتلة العضلات (كجم)", "Muscle mass (kg)"), "number", "", num) + '</div><div>' + fld("ibf", t("كتلة الدهون (كجم)", "Fat mass (kg)"), "number", "", num) + '</div><div>' + fld("ibp", t("نسبة الماء %", "Water %"), "number", "", num) + '</div><div>' + fld("ibk", t("وزن الماء (كجم)", "Water weight (kg)"), "number", "", num) + '</div></div>' +
      '<p class="mu">' + t("لو تركت وزن الماء فارغاً يُحسب من الوزن ونسبة الماء.", "If you leave water weight empty it is calculated from weight and water %.") + '</p>' +
      fld("ibn", t("ملاحظة (اختياري)", "Note (optional)"), "text", "") +
      '<div class="l">' + t("صور الجسم الجديدة (اختيارية)", "New body photos (optional)") + '</div><p class="mu" style="margin:0 0 8px">' + t("أضفها مع نفس القياس لتتم المقارنة بين الأرقام والصور.", "Add them with this measurement so numbers and photos can be compared.") + '</p>' +
      '<div class="ib-ph3">' + SD.map(function (s) { return '<label class="ib-up" id="ibl-' + s[0] + '"><input type="file" accept="image/*" data-ibf="' + s[0] + '"><span>' + t(s[1], s[2]) + '</span></label>'; }).join("") + '</div>' +
      '<div class="err" id="ib-err"></div><button class="main" type="button" data-ib="save">' + t("حفظ القياس", "Save measurement") + '</button>');
  } else if (!n) {
    h += card("", '<p class="mu">' + t("لا توجد قياسات بعد. اضغط \"+ قياس جديد\" وأضف قياس InBody مع صور الجسم.", "No measurements yet. Tap \"+ New measurement\" and add your InBody with body photos.") + '</p>');
  } else {
    if (n > 1) {
      var A = L.filter(function (l) { return l.id == I.a; })[0], B = L.filter(function (l) { return l.id == I.b; })[0];
      var opts = function (sel) { return L.map(function (l) { return '<option value="' + l.id + '"' + (l.id == sel ? " selected" : "") + '>' + esc(fd(l.taken_on)) + '</option>'; }).join(""); };
      h += card(t("مقارنة", "Compare"),
        '<div class="chips"><button type="button" data-ib="pv">' + t("السابق مقابل الأحدث", "Previous vs latest") + '</button><button type="button" data-ib="fl">' + t("الأول مقابل الأحدث", "First vs latest") + '</button></div>' +
        '<div class="g2"><div><label class="l" for="ib-sa">' + t("قبل", "Before") + '</label><select id="ib-sa" data-ibs="a">' + opts(I.a) + '</select></div><div><label class="l" for="ib-sb">' + t("بعد", "After") + '</label><select id="ib-sb" data-ibs="b">' + opts(I.b) + '</select></div></div>' +
        (A && B ? compare(A, B) : ""));
    }
    h += card(t("التقدم", "Progress"), M.filter(function (m) { return m[0] !== "water_pct"; }).concat([M[3]]).map(function (m) { return chart(L, m[0], t(m[1], m[2])); }).join(""));
    h += card(t("كل القياسات", "All measurements"), L.slice().reverse().map(history).join(""));
  }
  $("tb").innerHTML = h;
  bind();
}

function bind() {
  var C = CP, I = C.ib, tb = $("tb");
  tb.onclick = function (e) {
    var b = e.target.closest("button");
    if (!b || !b.dataset.ib) return;
    var a = b.dataset.ib, n = I.logs.length;
    if (a === "new") { I.form = !I.form; I.files = {}; draw(); }
    else if (a === "save") save(b);
    else if (a === "del") del(b.dataset.id);
    else if (a === "pv" && n > 1) { I.a = I.logs[n - 2].id; I.b = I.logs[n - 1].id; draw(); }
    else if (a === "fl" && n > 1) { I.a = I.logs[0].id; I.b = I.logs[n - 1].id; draw(); }
  };
  tb.onchange = function (e) {
    var el = e.target;
    if (el.dataset.ibs) { I[el.dataset.ibs] = el.value; draw(); }
    else if (el.dataset.ibf) {
      var f = el.files && el.files[0], lb = $("ibl-" + el.dataset.ibf);
      if (f && lb) { I.files[el.dataset.ibf] = f; lb.classList.add("has"); lb.style.backgroundImage = "url(" + URL.createObjectURL(f) + ")"; }
    }
  };
}

function shrink(f) {
  return new Promise(function (ok, no) {
    var u = URL.createObjectURL(f), im = new Image();
    im.onload = function () {
      var s = Math.min(1, 1280 / Math.max(im.width, im.height)), c = document.createElement("canvas");
      c.width = Math.round(im.width * s); c.height = Math.round(im.height * s);
      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      c.toBlob(function (bl) { URL.revokeObjectURL(u); bl ? ok(bl) : no(); }, "image/jpeg", 0.82);
    };
    im.onerror = function () { no(); };
    im.src = u;
  });
}

async function save(btn) {
  var C = CP, I = C.ib, g = function (i) { return $("f-" + i).value.trim(); }, err = $("ib-err");
  var d = g("ibd"), w = nv(g("ibw")), m = nv(g("ibm")), f = nv(g("ibf")), p = nv(g("ibp")), k = nv(g("ibk"));
  var sides = SD.map(function (s) { return s[0]; }).filter(function (s) { return I.files[s]; });
  if (!d || (w == null && m == null && f == null && p == null && k == null && !sides.length)) {
    err.textContent = t("اكتب التاريخ وقيمة واحدة على الأقل أو أضف صورة.", "Enter the date and at least one value, or add a photo.");
    return;
  }
  if (k == null && w != null && p != null) k = r1(w * p / 100);
  btn.disabled = true; err.textContent = t("جارٍ الحفظ والرفع...", "Saving and uploading...");
  var id = crypto.randomUUID(), ph = {}, up = [];
  try {
    for (var i = 0; i < sides.length; i++) {
      var bl = await shrink(I.files[sides[i]]), path = C.cid + "/" + id + "_" + sides[i] + ".jpg";
      var r = await sb.storage.from(BK).upload(path, bl, { contentType: "image/jpeg", upsert: false });
      if (r.error) throw r.error;
      ph[sides[i]] = path; up.push(path);
    }
    var ins = await sb.from("inbody_logs").insert({ id: id, client_id: C.cid, taken_on: d, weight: w, muscle: m, fat: f, water_pct: p, water_kg: k, note: g("ibn") || null, photos: ph });
    if (ins.error) throw ins.error;
  } catch (e) {
    if (up.length) sb.storage.from(BK).remove(up);
    btn.disabled = false;
    err.textContent = t("تعذّر الحفظ. تحقق من الاتصال وحاول مرة أخرى.", "Could not save. Check your connection and try again.");
    return;
  }
  if (CP !== C) return;
  I.logs = null; I.form = false; I.files = {};
  await window.inbodyTab();
}

async function del(id) {
  var C = CP, I = C.ib, l = I.logs.filter(function (x) { return x.id == id; })[0];
  if (!l || !confirm(t("حذف هذا القياس وصوره؟", "Delete this measurement and its photos?"))) return;
  var ps = SD.map(function (s) { return (l.photos || {})[s[0]]; }).filter(Boolean);
  if (ps.length) await sb.storage.from(BK).remove(ps);
  var r = await sb.from("inbody_logs").delete().eq("id", id);
  if (r.error) { alert(t("تعذّر الحذف.", "Could not delete.")); return; }
  I.logs = null;
  if (CP === C) await window.inbodyTab();
}
})();
