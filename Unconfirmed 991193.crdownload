/* food-lib.js - add to diet.html right before </body>:  <script src="/food-lib.js"></script>
   Adds an "Add from the food list" box inside every meal: Carbs / Fruits / Vegetables.
   Pick a food + grams: protein, carbs, fats and calories are filled automatically.
   Values are per 100 g: [English, Arabic, protein, carbs, fats]. Edit or add foods freely. */
(function () {
var F = {
  carbs: [
    ["Whole grain bread", "عيش حبة كاملة", 12.5, 43, 3.5],
    ["Brown toast", "توست أسمر (براون توست)", 11.5, 44, 3.5],
    ["Seed bread", "عيش سيد بريد (بالبذور)", 12, 38, 8],
    ["Basmati rice (cooked)", "أرز بسمتي (مطبوخ)", 3.5, 25.2, 0.4],
    ["Basmati rice (raw)", "أرز بسمتي (نيء)", 8.5, 78, 0.5]
  ],
  fruits: [
    ["Banana", "موز", 1.1, 22.8, 0.3], ["Apple", "تفاح", 0.3, 13.8, 0.2], ["Orange", "برتقال", 0.9, 11.8, 0.1],
    ["Strawberry", "فراولة", 0.7, 7.7, 0.3], ["Grapes", "عنب", 0.7, 18, 0.2], ["Mango", "مانجو", 0.8, 15, 0.4],
    ["Watermelon", "بطيخ", 0.6, 7.6, 0.2], ["Dates", "بلح / تمر", 1.8, 75, 0.2], ["Pomegranate", "رمان", 1.7, 18.7, 1.2],
    ["Guava", "جوافة", 2.6, 14.3, 1], ["Peach", "خوخ", 0.9, 9.5, 0.3], ["Pear", "كمثرى", 0.4, 15.2, 0.1],
    ["Pineapple", "أناناس", 0.5, 13.1, 0.1], ["Figs", "تين", 0.8, 19.2, 0.3]
  ],
  veg: [
    ["Cucumber", "خيار", 0.7, 3.6, 0.1], ["Tomato", "طماطم", 0.9, 3.9, 0.2], ["Lettuce", "خس", 1.4, 2.9, 0.2],
    ["Broccoli", "بروكلي", 2.8, 7, 0.4], ["Carrot", "جزر", 0.9, 9.6, 0.2], ["Zucchini", "كوسة", 1.2, 3.1, 0.3],
    ["Spinach", "سبانخ", 2.9, 3.6, 0.4], ["Bell pepper", "فلفل رومي", 1, 6, 0.3], ["Cauliflower", "قرنبيط", 1.9, 5, 0.3],
    ["Green beans", "فاصوليا خضراء", 1.8, 7, 0.2], ["Eggplant", "باذنجان", 1, 6, 0.2], ["Okra", "بامية", 1.9, 7.5, 0.2],
    ["Cabbage", "كرنب", 1.3, 5.8, 0.1], ["Mushrooms", "عيش الغراب", 3.1, 3.3, 0.3]
  ]
};
var CAT = [["carbs", "الكربوهيدرات", "Carbs"], ["fruits", "الفاكهة", "Fruits"], ["veg", "الخضروات", "Vegetables"]];

function nm(x) { return L == "ar" ? x[1] : x[0]; }
function pick(i) {
  return '<div class="it fl"><div class="l" style="margin-top:0">' + t("إضافة من قائمة الأطعمة", "Add from the food list") + '</div>' +
    '<div class="g2"><select data-fc aria-label="category">' + CAT.map(function (c) { return '<option value="' + c[0] + '">' + (L == "ar" ? c[1] : c[2]) + '</option>'; }).join("") + '</select>' +
    '<select data-ff aria-label="food"></select></div>' +
    '<div class="g2" style="margin-top:8px"><input data-fg inputmode="decimal" value="100" aria-label="grams" placeholder="' + t("الوزن بالجرام", "Grams") + '">' +
    '<button class="ghost" style="margin:0" data-fa="' + i + '" type="button">' + t("+ أضف", "+ Add") + '</button></div><div class="mt" data-fp></div></div>';
}
function fill(box) {
  var c = box.querySelector("[data-fc]").value;
  box.querySelector("[data-ff]").innerHTML = F[c].map(function (x, k) { return '<option value="' + k + '">' + nm(x) + '</option>'; }).join("");
  preview(box);
}
function sel(box) { return F[box.querySelector("[data-fc]").value][+box.querySelector("[data-ff]").value]; }
function calc(box) {
  var x = sel(box), g = num(box.querySelector("[data-fg]").value);
  if (!x) return null;
  var p = x[2] * g / 100, c = x[3] * g / 100, f = x[4] * g / 100;
  return { g: g, p: r1(p), c: r1(c), f: r1(f), k: r0(4 * p + 4 * c + 9 * f) };
}
function preview(box) {
  var v = calc(box), e = box.querySelector("[data-fp]");
  e.innerHTML = v ? '<i>' + v.k + ' kcal</i><i class="pc">' + t("بروتين ", "P ") + v.p + 'g</i><i class="cc">' + t("كارب ", "C ") + v.c + 'g</i><i class="fc">' + t("دهون ", "F ") + v.f + 'g</i>' : "";
}
function inject() {
  if (typeof cv != "undefined" && cv) return;
  [].forEach.call(document.querySelectorAll("#meals .meal"), function (m) {
    var b = m.querySelector("[data-ai]");
    if (b && !m.querySelector(".fl")) { b.insertAdjacentHTML("beforebegin", pick(b.dataset.ai)); fill(m.querySelector(".fl")); }
  });
}
document.addEventListener("change", function (e) {
  var box = e.target.closest && e.target.closest(".fl"); if (!box) return;
  if (e.target.hasAttribute("data-fc")) fill(box); else preview(box);
});
document.addEventListener("input", function (e) {
  var box = e.target.closest && e.target.closest(".fl"); if (box) preview(box);
});
document.addEventListener("click", function (e) {
  var b = e.target.closest("[data-fa]"); if (!b) return;
  var box = b.closest(".fl"), v = calc(box), x = sel(box);
  if (!v || !v.g) return;
  var m = P.meals[+b.dataset.fa];
  var it = { f: v.g + " g " + nm(x) + " (" + v.k + " kcal)", p: String(v.p), c: String(v.c), fa: String(v.f) };
  var blank = m.items.length == 1 && !m.items[0].f && !num(m.items[0].p) && !num(m.items[0].c) && !num(m.items[0].fa);
  if (blank) m.items[0] = it; else m.items.push(it);
  persist(); build();
});
var _build = window.build;
window.build = function () { _build(); inject(); };
if (P && !location.hash.match(/^#p=/)) build();
})();
