/* Khung trình chiếu slide + menu dọc. Web chỉ giữ slide nội dung/kết luận (bỏ trò chơi, phiếu trống, đồng hồ, slide 1 video cũ, 36 cảm ơn, 37/41/42 điền khuyết). Slide là ảnh slide/01.jpg … (xuất từ giáo án PowerPoint).
   <div class="slide" data-tu="5" data-den="11"></div>  hoặc  data-tu="23-27,37-42" */
(function () {
  var ten = function (n) { return "slide/" + (n < 10 ? "0" : "") + n + ".jpg"; };
  function danhSach(el) {
    var t = el.dataset.tu, d = +el.dataset.den, ds = [];
    if (/[-,]/.test(t)) t.split(",").forEach(function (k) { var a = k.split("-"), x = +a[0], y = +(a[1] || a[0]); for (var i = x; i <= y; i++) ds.push(i); });
    else for (var i = +t; i <= d; i++) ds.push(i);
    return ds;
  }
  function tao(el, ds) {
    var k = 0;
    el.innerHTML = '<img alt="Slide bài giảng"><div class="vung-trai" title="Slide trước"></div><div class="vung-phai" title="Slide sau"></div>' +
      '<div class="dk"><button class="truoc" aria-label="Slide trước">‹ Trước</button><span class="dem"></span><button class="sau" aria-label="Slide sau">Sau ›</button><button class="toan" title="Toàn màn hình">⛶</button></div>';
    var img = el.querySelector("img"), dem = el.querySelector(".dem");
    function ve() { img.src = ten(ds[k]); dem.textContent = "Slide " + (k + 1) + " / " + ds.length; if (ds[k + 1]) new Image().src = ten(ds[k + 1]); }
    function di(b) { k = Math.max(0, Math.min(ds.length - 1, k + b)); ve(); }
    el.querySelector(".truoc").onclick = el.querySelector(".vung-trai").onclick = function () { di(-1); };
    el.querySelector(".sau").onclick = el.querySelector(".vung-phai").onclick = function () { di(1); };
    el.querySelector(".toan").onclick = function () { if (document.fullscreenElement) document.exitFullscreen(); else (el.requestFullscreen || el.webkitRequestFullscreen).call(el); };
    el.tabIndex = 0;
    el.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") { di(1); e.preventDefault(); }
      if (e.key === "ArrowLeft" || e.key === "PageUp") { di(-1); e.preventDefault(); }
    });
    var x0 = null;
    el.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    el.addEventListener("touchend", function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) di(dx < 0 ? 1 : -1); x0 = null; });
    ve();
    return el;
  }
  document.querySelectorAll(".slide").forEach(function (el) { tao(el, danhSach(el)); });

  // Trình chiếu cả bài: khung ẩn, mở toàn màn hình
  var ca = document.createElement("div"); ca.className = "slide"; ca.style.display = "none"; document.body.appendChild(ca);
  var tat = []; document.querySelectorAll("main .slide").forEach(function (el) { tat = tat.concat(danhSach(el)); });   // đúng các slide đã chọn, theo thứ tự mục
  tao(ca, tat);
  document.addEventListener("fullscreenchange", function () { if (!document.fullscreenElement) ca.style.display = "none"; });
  var nut = document.getElementById("chieu-ca-bai");
  if (nut) nut.onclick = function () { ca.style.display = ""; (ca.requestFullscreen || ca.webkitRequestFullscreen).call(ca); ca.focus(); };

  // Menu: tô mục đang xem
  var links = [].slice.call(document.querySelectorAll('#menu a[href^="#"]'));
  var muc = links.map(function (a) { return document.querySelector(a.getAttribute("href")); });
  function capNhat() {
    var y = window.scrollY + (window.innerWidth < 1000 ? 70 : 40), chon = 0;
    muc.forEach(function (m, i) { if (m && m.getBoundingClientRect().top + window.scrollY <= y) chon = i; });
    links.forEach(function (a, i) { a.classList.toggle("dang", i === chon); });
    var a = links[chon]; if (a && window.innerWidth < 1000) a.scrollIntoView({ block: "nearest", inline: "center" });
  }
  window.addEventListener("scroll", capNhat, { passive: true }); capNhat();
})();
