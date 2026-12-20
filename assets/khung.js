/* KHUNG CHUNG – tự chèn thanh tên trường, nút Trang chủ, chân trang; cung cấp hàm mã QR.
   Đặt <script src="(đường dẫn)/assets/khung.js"></script> ngay sau thẻ <body>. Cần assets/config.js nạp trước hoặc sau đều được. */
(function () {
  var me = document.currentScript;
  var GOC = new URL("../", me.src).href;               // thư mục gốc của trang web
  var CH = function () { return (typeof CAU_HINH !== "undefined" && CAU_HINH) || window.CAU_HINH || {}; };
  var laTrangChu = /^(index\.html)?$/.test(location.href.replace(GOC, "").split(/[?#]/)[0]);
  var NHA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h5v-6h4v6h5V9.5"/></svg>';
  var DIA_CAU = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/></svg>';

  function ten() { var c = CH(); return { truong: c.TRUONG || "Trường THPT Nguyễn Duy Hiệu", noi: c.DIA_PHUONG || "TP. Đà Nẵng", gv: c.GIAO_VIEN || "", nam: c.NAM_HOC || "" }; }

  var t = ten();
  var thanh = document.createElement("div");
  thanh.className = "k-thanh";
  thanh.innerHTML = '<div class="k-trong"><a class="k-logo" href="' + GOC + '" aria-label="Trang chủ">' + DIA_CAU + '</a>' +
    '<a class="k-truong" href="' + GOC + '"><b></b><span></span></a>' +
    '<a class="k-nha' + (laTrangChu ? " dang" : "") + '" href="' + GOC + '" title="Về trang chủ">' + NHA + '<span>Trang chủ</span></a></div>';
  document.body.insertBefore(thanh, document.body.firstChild);

  var noi = document.createElement("a");
  noi.className = "k-nha-noi"; noi.href = GOC; noi.title = "Về trang chủ"; noi.setAttribute("aria-label", "Về trang chủ"); noi.innerHTML = NHA;
  if (!laTrangChu && !document.body.hasAttribute("data-khong-nut-noi")) {
    document.body.appendChild(noi);
    window.addEventListener("scroll", function () { noi.classList.toggle("hien", window.scrollY > 400); }, { passive: true });
  }

  function dien() {
    var t = ten();
    thanh.querySelector(".k-truong b").textContent = t.truong;
    thanh.querySelector(".k-truong span").textContent = t.noi + (t.gv ? " · Môn Địa lí – " + t.gv : "");
    var c = document.querySelector(".k-chan");
    if (c) {
      c.querySelector(".k-ten").textContent = t.truong + " – " + t.noi;
      c.querySelector(".k-gv").textContent = "Học liệu Địa lí" + (t.gv ? " · " + t.gv : "") + (t.nam ? " · Năm học " + t.nam : "");
      var lh = c.querySelector(".k-lh"), cc = CH();
      lh.innerHTML = "";
      if (cc.DIEN_THOAI) lh.insertAdjacentHTML("beforeend", '📞 ĐT/Zalo: <a href="tel:' + cc.DIEN_THOAI.replace(/\D/g, "") + '"></a><br>');
      if (cc.EMAIL) lh.insertAdjacentHTML("beforeend", '✉️ Email: <a href="mailto:' + cc.EMAIL + '"></a>');
      var aa = lh.querySelectorAll("a"); if (cc.DIEN_THOAI) aa[0].textContent = cc.DIEN_THOAI; if (cc.EMAIL) aa[aa.length - 1].textContent = cc.EMAIL;
      c.querySelector(".k-bq").textContent = "© " + new Date().getFullYear() + " " + (t.gv || "") + " – " + t.truong + ". Nội dung, video và bài tập thuộc bản quyền của tác giả; hình, bảng số liệu trích SGK Địa lí – Kết nối tri thức. Vui lòng ghi rõ nguồn khi chia sẻ.";
    }
  }
  document.addEventListener("DOMContentLoaded", function () {
    if (!document.body.hasAttribute("data-khong-chan")) {
      var c = document.createElement("footer"); c.className = "k-chan";
      c.innerHTML = '<div class="k-trong"><div><b class="k-ten"></b><br><span class="k-gv"></span></div><div class="k-lh"></div><div class="k-bq"></div></div>';
      document.body.appendChild(c);
    }
    dien();
  });
  dien();

  /* ---- Mã QR ---- */
  // Địa chỉ đầy đủ của một trang trong web (đường dẫn tính từ thư mục gốc). Mở file trên máy thì dùng địa chỉ GitHub trong config.
  window.diaChiTrang = function (duong) {
    var goc = location.protocol === "file:" && CH().TRANG_WEB ? CH().TRANG_WEB.replace(/\/?$/, "/") : GOC;
    return new URL(duong || "", goc).href;
  };
  window.anhQR = function (url, co) {
    if (typeof qrcode === "undefined") return "";
    var q = qrcode(0, "M"); q.addData(url); q.make(); return q.createDataURL(co || 8, 2);
  };
  var nen;
  window.moQR = function (url, tieuDe, moTa) {
    if (!nen) {
      nen = document.createElement("div"); nen.className = "k-qr-nen";
      nen.innerHTML = '<div class="k-qr-hop" role="dialog" aria-modal="true"><h3></h3><p></p><img alt="Mã QR"><div class="k-link"></div><button type="button">Đóng</button></div>';
      document.body.appendChild(nen);
      nen.addEventListener("click", function (e) { if (e.target === nen || e.target.tagName === "BUTTON") nen.classList.remove("hien"); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") nen.classList.remove("hien"); });
    }
    nen.querySelector("h3").textContent = tieuDe || "Quét mã để mở trang";
    nen.querySelector("p").textContent = moTa || "Mở Camera hoặc Zalo trên điện thoại, hướng vào mã.";
    nen.querySelector("img").src = anhQR(url, 12);
    nen.querySelector(".k-link").textContent = url;
    nen.classList.add("hien");
  };
})();
