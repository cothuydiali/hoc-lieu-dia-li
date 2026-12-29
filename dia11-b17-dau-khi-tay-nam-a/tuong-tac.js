/* BÀI TẬP TƯƠNG TÁC BÀI 17 – học sinh tự luyện ngay trong bài, chấm tại chỗ, KHÔNG gửi kết quả về Google Sheet.
   Mỗi thử thách nằm trong <div class="tt" data-tt="ma-thu-thach"></div> ở index.html. Nội dung đối chiếu SGK tr. 79–80. */
(function () {
  var KHO = "b17-tuong-tac";
  var xong = {}; try { xong = JSON.parse(localStorage.getItem(KHO) || "{}"); } catch (e) {}
  var xao = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var TT = {};

  function khung(el, ten, yeuCau) {
    el.innerHTML = '<div class="tt-dau"><span class="tt-nhan">Thử sức</span><b>' + ten + '</b><span class="tt-dat" hidden>✓ Đã đạt</span></div><p class="tt-yc">' + yeuCau + '</p><div class="tt-vung"></div><p class="tt-bao" role="status" aria-live="polite"></p>';
    return { vung: el.querySelector(".tt-vung"), bao: function (t, k) { var b = el.querySelector(".tt-bao"); b.className = "tt-bao " + (k || ""); b.innerHTML = t; } };
  }
  function dat(el) { xong[el.dataset.tt] = 1; try { localStorage.setItem(KHO, JSON.stringify(xong)); } catch (e) {} tienDo(); }
  function tienDo() {
    var ds = document.querySelectorAll(".tt"), n = 0;
    ds.forEach(function (el) { var c = !!xong[el.dataset.tt]; if (c) n++; var d = el.querySelector(".tt-dat"); if (d) d.hidden = !c; });
    document.querySelectorAll(".tt-tien").forEach(function (t) {
      t.innerHTML = '<span>Thử sức trong bài: <b>' + n + '/' + ds.length + '</b></span><i><u style="width:' + (100 * n / ds.length) + '%"></u></i>'; });
  }
  function nutLai(k, ham) { var b = document.createElement("button"); b.type = "button"; b.className = "nut phu tt-lai"; b.textContent = "Làm lại"; b.onclick = ham; k.vung.appendChild(b); }

  /* Chuỗi câu hỏi: chạm vào 1 đối tượng để trả lời; sai 2 lần thì chỉ đáp án */
  function chuoiHoi(el, k, cau, ganCham, danhDau) {
    var i = 0, sai = 0, lanDau = 0, khoa = false, de = document.createElement("div"); de.className = "tt-hoi"; k.vung.insertBefore(de, k.vung.firstChild);
    function hoi() { sai = 0; khoa = false; danhDau(null); de.innerHTML = "<span>" + (i + 1) + "/" + cau.length + "</span> " + cau[i].q; }
    ganCham(function (ma) {
      if (khoa || i >= cau.length) return;
      var c = cau[i];
      if (ma === c.a || sai >= 1) {
        var dung = ma === c.a; if (dung && !sai) lanDau++;
        khoa = true; danhDau(c.a); k.bao((dung ? "✓ Đúng. " : "Đáp án là chỗ đang tô sáng. ") + c.gt + ' <button type="button" class="tt-tiep">' + (i + 1 < cau.length ? "Câu tiếp →" : "Xem kết quả") + "</button>", dung ? "d" : "s");
        el.querySelector(".tt-tiep").onclick = function () {
          i++; if (i < cau.length) { k.bao(""); hoi(); return; }
          danhDau(null); de.innerHTML = "Em trả lời đúng ngay lần đầu <b>" + lanDau + "/" + cau.length + "</b> câu.";
          k.bao(lanDau === cau.length ? "Tuyệt vời! Em đọc rất tốt." : "Em bấm “Làm lại” để luyện thêm nhé.", lanDau === cau.length ? "d" : "");
          if (lanDau >= cau.length - 1) dat(el); nutLai(k, function () { TT[el.dataset.tt](el); tienDo(); });
        };
      } else { sai++; k.bao("Chưa đúng, em thử lại một lần nữa nhé.", "s"); }
    });
    hoi();
  }

  /* Đọc biểu đồ tỉ trọng */
  TT["bieu-do"] = function (el) {
    var k = khung(el, "Đọc biểu đồ: Tây Nam Á trong ngành dầu mỏ thế giới", "Chạm vào một cột trên biểu đồ để trả lời.");
    var ten = ["Trữ lượng", "Khai thác", "Xuất khẩu"], a = [46.3, 31.1, 41.5];
    var W = 440, H = 340, y0 = 290, s = 5, x0 = 40, w = (W - x0 - 10) / 3, vn = function (v) { return String(v.toFixed(1)).replace(".", ","); };
    var g = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="tt-bd" role="group" aria-label="Biểu đồ cột tỉ trọng của Tây Nam Á trong trữ lượng, khai thác và xuất khẩu dầu mỏ thế giới năm 2020">';
    [0, 10, 20, 30, 40, 50].forEach(function (v) { var y = y0 - v * s; g += '<line x1="' + x0 + '" x2="' + (W - 8) + '" y1="' + y + '" y2="' + y + '" class="' + (v ? "luoi" : "goc") + '"/><text x="' + (x0 - 8) + '" y="' + (y + 5) + '" text-anchor="end" class="truc">' + v + "</text>"; });
    g += '<text x="8" y="20" class="truc">%</text>';
    ten.forEach(function (n, i) {
      var x = x0 + i * w, h = a[i] * s;
      g += '<g class="o-nam" data-ma="' + n + '" tabindex="0" role="button" aria-label="' + n + ': ' + vn(a[i]) + '%"><rect x="' + (x + 3) + '" y="26" width="' + (w - 6) + '" height="' + (H - 30) + '" rx="10" class="nen"/><rect x="' + (x + w / 2 - 32) + '" y="' + (y0 - h) + '" width="64" height="' + h + '" rx="3" class="c2"/><text x="' + (x + w / 2) + '" y="' + (y0 - h - 7) + '" text-anchor="middle" class="gt">' + vn(a[i]) + '</text><text x="' + (x + w / 2) + '" y="' + (H - 22) + '" text-anchor="middle" class="nam">' + n + "</text></g>";
    });
    k.vung.innerHTML = g + '</svg><p class="mo" style="margin:4px 0 0">Tỉ trọng của Tây Nam Á trong trữ lượng, sản lượng khai thác và xuất khẩu dầu mỏ của thế giới năm 2020 (%). Nguồn: BP.</p>';
    var o = k.vung.querySelectorAll(".o-nam");
    chuoiHoi(el, k, [
      { q: "Chỉ tiêu nào Tây Nam Á chiếm tỉ trọng <b>cao nhất</b>?", a: "Trữ lượng", gt: "113,2 trong 244,4 tỉ tấn, tức 46,3%, gần một nửa thế giới." },
      { q: "Chỉ tiêu nào Tây Nam Á chiếm <b>gần một phần ba</b> thế giới?", a: "Khai thác", gt: "1 297,3 trong 4 165,1 triệu tấn, tức 31,1%." },
      { q: "Chỉ tiêu nào ứng với con số <b>874,9 triệu tấn</b>?", a: "Xuất khẩu", gt: "874,9 trong 2 108,6 triệu tấn, tức 41,5%." }
    ], function (f) { o.forEach(function (x) { x.addEventListener("click", function () { f(x.dataset.ma); }); x.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { f(x.dataset.ma); e.preventDefault(); } }); }); },
      function (ma) { o.forEach(function (x) { x.classList.toggle("sang", x.dataset.ma === ma); }); });
  };

  /* 3. Chạm bản đồ công nghiệp (toạ độ % trên img/h16-3-cong-nghiep.jpg, 855×822) */
  TT["ban-do"] = function (el) {
    var k = khung(el, "Tìm trên bản đồ", "Đọc gợi ý, rồi chạm vào đúng vòng tròn trên hình 16.3.");
    var D = { "I-rắc": [318, 312], "I-ran": [560, 250], "Cô-oét": [383, 350], "A-rập Xê-út": [330, 535], "Ca-ta": [449, 434], "Ô-man": [585, 512], "Y-ê-men": [362, 640], "Thổ Nhĩ Kỳ": [205, 125], "Eo biển Hoóc-mút": [551, 404], "Kênh Xuy-ê": [105, 302], "Biển Đỏ": [172, 470] };
    k.vung.innerHTML = '<div class="tt-bando"><img src="img/h16-3-cong-nghiep.jpg" alt="Bản đồ phân bố công nghiệp Tây Nam Á">' + Object.keys(D).map(function (t) { return '<button type="button" data-ma="' + t + '" aria-label="Điểm ' + (Object.keys(D).indexOf(t) + 1) + '" style="left:' + (D[t][0] / 8.55) + '%;top:' + (D[t][1] / 8.22) + '%"></button>'; }).join("") + "</div>";
    var o = k.vung.querySelectorAll("button");
    chuoiHoi(el, k, [
      { q: "Nước phát hiện dầu mỏ đầu tiên trong khu vực, năm 1908.", a: "I-ran", gt: "I-ran cũng là nước có trữ lượng khí tự nhiên lớn nhất Tây Nam Á." },
      { q: "Nước có trữ lượng và sản lượng dầu mỏ lớn nhất khu vực.", a: "A-rập Xê-út", gt: "Trữ lượng 298 tỉ thùng, khai thác 519,6 triệu tấn (2020)." },
      { q: "Nước nhỏ ven vịnh Péc-xích, có trữ lượng khí tự nhiên đứng thứ ba thế giới.", a: "Ca-ta", gt: "Ca-ta có 24,7 nghìn tỉ m³ khí, sau Liên bang Nga và I-ran." },
      { q: "Lối ra duy nhất bằng đường biển của vịnh Péc-xích.", a: "Eo biển Hoóc-mút", gt: "Eo biển Hoóc-mút nối vịnh Péc-xích với vịnh Ô-man." },
      { q: "Tuyến đường thuỷ nhân tạo nối Biển Đỏ với Địa Trung Hải.", a: "Kênh Xuy-ê", gt: "Kênh Xuy-ê hẹp và nông nên tàu chở dầu dễ mắc cạn." }
    ], function (f) { o.forEach(function (x) { x.onclick = function () { f(x.dataset.ma); }; }); },
      function (ma) { o.forEach(function (x) { x.classList.toggle("sang", x.dataset.ma === ma); }); });
  };

  /* Phân loại: chọn thẻ rồi chọn nhóm */
  function phanLoai(el, ten, yc, nhom, the, khen) {
    var k = khung(el, ten, yc), chon = null, con = the.length, sai = 0;
    k.vung.innerHTML = '<div class="tt-kho">' + xao(the.map(function (_, i) { return i; })).map(function (i) { return '<button type="button" data-i="' + i + '">' + the[i][0] + "</button>"; }).join("") + '</div><div class="tt-gio">' + nhom.map(function (n, j) { return '<div class="gio" data-j="' + j + '" tabindex="0" role="button" aria-label="Nhóm ' + n + '"><b>' + n + "</b><div></div></div>"; }).join("") + "</div>";
    var ds = k.vung.querySelectorAll(".tt-kho button");
    ds.forEach(function (b) { b.onclick = function () { chon = b; ds.forEach(function (x) { x.classList.toggle("chon", x === b); }); k.bao("Bây giờ em chạm vào nhóm phù hợp."); }; });
    k.vung.querySelectorAll(".gio").forEach(function (g) {
      function bo() {
        if (!con) return;
        if (!chon) { k.bao("Em chọn một thẻ phía trên trước nhé."); return; }
        var t = the[+chon.dataset.i];
        if (t[1] === +g.dataset.j) { var s = document.createElement("span"); s.textContent = t[0]; g.querySelector("div").appendChild(s); chon.remove(); chon = null; con--; k.bao("✓ Đúng rồi.", "d"); }
        else { sai++; k.bao("“" + t[0] + "” không thuộc nhóm “" + nhom[+g.dataset.j] + "”. Em chọn lại nhé.", "s"); }
        if (!con) { k.bao((sai ? "Hoàn thành, em chọn nhầm " + sai + " lần. " : "Hoàn thành, không sai lần nào! ") + khen, "d"); if (sai <= 2) dat(el); nutLai(k, function () { TT[el.dataset.tt](el); tienDo(); }); }
      }
      g.onclick = bo; g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { bo(); e.preventDefault(); } });
    });
  }
  TT["dau-hay-khi"] = function (el) {
    phanLoai(el, "Số liệu của dầu mỏ hay khí tự nhiên?", "Dựa vào bảng 17: chạm một thẻ, rồi chạm vào nhóm phù hợp.", ["Dầu mỏ", "Khí tự nhiên"],
      [["Trữ lượng 113,2 tỉ tấn", 0], ["Khai thác 1 297,3 triệu tấn", 0], ["Xuất khẩu 874,9 triệu tấn", 0], ["Trữ lượng 75,8 nghìn tỉ m³", 1], ["Khai thác 686,6 tỉ m³", 1], ["Xuất khẩu 134,6 tỉ m³", 1]],
      "Mẹo nhớ: dầu mỏ tính bằng tấn, khí tự nhiên tính bằng m³. Không cộng hai loại với nhau.");
  };
  TT["xep-y"] = function (el) {
    phanLoai(el, "Ý này viết ở phần nào của báo cáo?", "Chạm một thẻ, rồi chạm vào phần phù hợp trong đề cương.", ["1. Tài nguyên", "2. Khai thác", "3. Tác động"],
      [["Trữ lượng dầu mỏ chiếm 46,3% thế giới", 0], ["Tài nguyên tập trung quanh vịnh Péc-xích", 0], ["Khí tự nhiên nhiều nhất ở I-ran, Ca-ta", 0], ["Sản lượng dầu mỏ 1 297,3 triệu tấn", 1], ["Xuất khẩu chủ yếu dưới dạng dầu thô", 1], ["A-rập Xê-út khai thác nhiều dầu nhất", 1], ["Tăng trưởng kinh tế phụ thuộc giá dầu", 2], ["Nguy cơ tràn dầu, ô nhiễm biển", 2]],
      "Em đã có khung ý cho cả ba phần, giờ viết thành đoạn văn.");
  };

  /* Ghép mốc thời gian – sự kiện */
  TT["moc-thoi-gian"] = function (el) {
    var k = khung(el, "Ghép mốc thời gian với sự kiện", "Chạm một năm bên trái, rồi chạm sự kiện phù hợp bên phải.");
    var cap = [["1908", "Phát hiện dầu mỏ đầu tiên ở I-ran"], ["1960", "Thành lập OPEC"], ["1961", "Ca-ta gia nhập OPEC"], ["1981", "Thành lập Hội đồng Hợp tác Vùng Vịnh (GCC)"]];
    var chon = null, con = cap.length, sai = 0;
    k.vung.innerHTML = '<div class="tt-noi"><div>' + cap.map(function (c, i) { return '<button type="button" class="t" data-i="' + i + '">' + c[0] + "</button>"; }).join("") + "</div><div>" + xao([0, 1, 2, 3]).map(function (i) { return '<button type="button" class="p" data-i="' + i + '">' + cap[i][1] + "</button>"; }).join("") + "</div></div>";
    var t = k.vung.querySelectorAll(".t"), p = k.vung.querySelectorAll(".p");
    t.forEach(function (b) { b.onclick = function () { if (b.classList.contains("xong")) return; chon = b; t.forEach(function (x) { x.classList.toggle("chon", x === b); }); }; });
    p.forEach(function (b) { b.onclick = function () {
      if (b.classList.contains("xong")) return;
      if (!chon) { k.bao("Em chạm một ô bên trái trước nhé."); return; }
      if (chon.dataset.i === b.dataset.i) { var so = '<i>' + (cap.length - con + 1) + "</i>"; [chon, b].forEach(function (x) { x.classList.remove("chon"); x.classList.add("xong"); x.insertAdjacentHTML("beforeend", so); }); chon = null; con--; k.bao("✓ Đúng rồi.", "d"); }
      else { sai++; k.bao("Chưa khớp. Em xem lại slide OPEC và GCC phía trên nhé.", "s"); }
      if (!con) { k.bao(sai ? "Hoàn thành, em ghép nhầm " + sai + " lần." : "Hoàn thành, không sai lần nào!", "d"); if (sai <= 1) dat(el); nutLai(k, function () { TT[el.dataset.tt](el); tienDo(); }); }
    }; });
  };

  /* 6. Đúng/Sai liên tiếp */
  TT["dung-sai"] = function (el) {
    var k = khung(el, "Chuỗi Đúng/Sai", "Đọc nhanh từng nhận định và chọn Đúng hoặc Sai. Em giữ được chuỗi đúng dài bao nhiêu?");
    var ds = xao([
      ["Năm 2020, Tây Nam Á có trữ lượng dầu mỏ lớn nhất thế giới.", 1, ""], ["Tây Nam Á khai thác hơn một nửa sản lượng dầu mỏ thế giới.", 0, "Chỉ chiếm 31,1%, gần một phần ba."],
      ["Khoảng hai phần ba lượng dầu mỏ khai thác được dành cho xuất khẩu.", 1, "874,9 ÷ 1 297,3 ≈ 67%."], ["Tỉ lệ xuất khẩu so với khai thác của khí tự nhiên cao hơn dầu mỏ.", 0, "Khí tự nhiên khoảng 20%, dầu mỏ khoảng 67%."],
      ["Dầu mỏ của khu vực tập trung quanh vịnh Péc-xích.", 1, ""], ["Dầu mỏ ở Tây Nam Á được phát hiện đầu tiên tại Cô-oét.", 0, "Đầu tiên ở I-ran, năm 1908."],
      ["OPEC điều chỉnh giá dầu và hạn ngạch sản xuất để kiểm soát giá dầu.", 1, ""], ["GCC là tổ chức của tất cả các nước Tây Nam Á.", 0, "GCC chỉ gồm sáu nước ở bán đảo A-ráp."],
      ["Tàu chở dầu qua các tuyến hẹp, nông có nguy cơ gây tràn dầu.", 1, ""], ["Khi viết báo cáo, chỉ cần ghi số liệu, không cần ghi năm và nguồn.", 0, "Số liệu phải kèm đơn vị, năm và nguồn."]
    ]), i = 0, dung = 0, chuoi = 0, max = 0;
    function ve() {
      k.vung.innerHTML = '<div class="tt-ds"><div class="tt-hoi"><span>' + (i + 1) + "/" + ds.length + '</span> Chuỗi đúng: <b>' + chuoi + '</b></div><p>' + ds[i][0] + '</p><div class="hai"><button type="button" data-v="1">Đúng</button><button type="button" data-v="0">Sai</button></div></div>';
      k.vung.querySelectorAll(".hai button").forEach(function (b) { b.onclick = function () {
        var c = ds[i], ok = +b.dataset.v === c[1]; if (ok) { dung++; chuoi++; max = Math.max(max, chuoi); } else chuoi = 0;
        i++; var loi = (ok ? "✓ Chính xác. " : "✗ Nhận định này " + (c[1] ? "đúng" : "sai") + ". ") + "“" + c[0] + "” " + c[2];
        if (i < ds.length) { ve(); k.bao(loi, ok ? "d" : "s"); return; }
        k.vung.innerHTML = '<div class="tt-ds"><p>Em đúng <b>' + dung + "/" + ds.length + "</b> nhận định, chuỗi dài nhất <b>" + max + "</b>.</p></div>"; k.bao(loi, ok ? "d" : "s");
        if (dung >= 8) dat(el); nutLai(k, function () { TT[el.dataset.tt](el); tienDo(); });
      }; });
    }
    ve();
  };

  document.querySelectorAll(".tt").forEach(function (el) { TT[el.dataset.tt](el); });
  tienDo();
})();
