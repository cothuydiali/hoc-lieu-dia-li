/* BÀI TẬP TƯƠNG TÁC BÀI 14 (LỚP 12) – học sinh tự luyện ngay trong bài, chấm tại chỗ, KHÔNG gửi kết quả về Google Sheet.
   Mỗi thử thách nằm trong <div class="tt" data-tt="ma-thu-thach"></div> ở index.html. Nội dung đối chiếu bài giảng pptx của cô. */
(function () {
  var KHO = "b14-tuong-tac";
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

  /* 1. Đọc biểu đồ số lượng trang trại (bảng 14) */
  TT["bieu-do"] = function (el) {
    var k = khung(el, "Đọc biểu đồ số lượng trang trại", "Chạm vào cột của một loại trang trại trên biểu đồ để trả lời.");
    var ten = ["Trồng trọt", "Chăn nuôi", "Thuỷ sản", "Khác"], a = [8635, 6267, 4440, 736], b = [8035, 14256, 2979, 841];
    var W = 440, H = 340, y0 = 290, s = 0.0165, x0 = 60, w = (W - x0 - 8) / 4, vn = function (v) { return String(v).replace(/(\d)(?=(\d{3})+$)/g, "$1 "); };
    var g = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="tt-bd" role="group" aria-label="Biểu đồ cột số lượng trang trại nước ta theo lĩnh vực, năm 2011 và năm 2024">';
    [0, 5000, 10000, 15000].forEach(function (v) { var y = y0 - v * s; g += '<line x1="' + x0 + '" x2="' + (W - 6) + '" y1="' + y + '" y2="' + y + '" class="' + (v ? "luoi" : "goc") + '"/><text x="' + (x0 - 5) + '" y="' + (y + 5) + '" text-anchor="end" class="truc">' + vn(v) + "</text>"; });
    ten.forEach(function (n, i) {
      var x = x0 + i * w, cot = function (v, dx, lop) { var h = v * s, y = y0 - h; return '<rect x="' + (x + dx) + '" y="' + y + '" width="38" height="' + h + '" rx="2" class="' + lop + '"/><text x="' + (x + dx + 19) + '" y="' + (y - 6) + '" text-anchor="middle" class="gt" style="font-size:13px">' + vn(v) + "</text>"; };
      g += '<g class="o-nam" data-ma="' + n + '" tabindex="0" role="button" aria-label="' + n + ': năm 2011 ' + vn(a[i]) + ', năm 2024 ' + vn(b[i]) + '"><rect x="' + (x + 2) + '" y="22" width="' + (w - 4) + '" height="' + (H - 26) + '" rx="10" class="nen"/>' + cot(a[i], w / 2 - 41, "c1") + cot(b[i], w / 2 + 3, "c2") + '<text x="' + (x + w / 2) + '" y="' + (H - 18) + '" text-anchor="middle" class="nam" style="font-size:15.5px">' + n + "</text></g>";
    });
    k.vung.innerHTML = '<div class="tt-cg"><span><i class="m1"></i>Năm 2011</span><span><i class="m2"></i>Năm 2024</span></div>' + g + '</svg><p class="mo" style="margin:4px 0 0">Số lượng trang trại nước ta phân theo lĩnh vực hoạt động (trang trại). Nguồn: bảng 14, Cục Thống kê.</p>';
    var o = k.vung.querySelectorAll(".o-nam");
    chuoiHoi(el, k, [
      { q: "Năm <b>2011</b>, loại trang trại nào có số lượng nhiều nhất?", a: "Trồng trọt", gt: "Năm 2011 trồng trọt dẫn đầu với 8 635 trang trại (43,0%)." },
      { q: "Loại trang trại nào tăng <b>hơn 2 lần</b> từ năm 2011 đến năm 2024?", a: "Chăn nuôi", gt: "14 256 : 6 267 ≈ 2,3 lần." },
      { q: "Loại trang trại nào <b>giảm nhiều nhất</b> về số lượng?", a: "Thuỷ sản", gt: "Giảm 1 461 trang trại; trồng trọt giảm 600." },
      { q: "Loại nào tăng về số lượng nhưng <b>giảm về tỉ trọng</b>?", a: "Khác", gt: "Tăng từ 736 lên 841 nhưng tỉ trọng giảm từ 3,7% xuống 3,2%, vì tổng số trang trại tăng nhanh hơn." }
    ], function (f) { o.forEach(function (x) { x.addEventListener("click", function () { f(x.dataset.ma); }); x.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { f(x.dataset.ma); e.preventDefault(); } }); }); },
      function (ma) { o.forEach(function (x) { x.classList.toggle("sang", x.dataset.ma === ma); }); });
  };

  /* 3. Chạm lược đồ 6 vùng (đường nét trong ban-do.js) */
  TT["ban-do"] = function (el) {
    var k = khung(el, "Tìm vùng trên lược đồ", "Đọc gợi ý, rồi chạm vào đúng vùng trên lược đồ.");
    var D = BAN_DO_B14, T = { TDMN: ["Trung du và miền núi Bắc Bộ", 208, 32], DBSH: ["Đồng bằng sông Hồng", 200, 112], BTB: ["Bắc Trung Bộ", 190, 190], NTB: ["Nam Trung Bộ", 74, 335], DNB: ["Đông Nam Bộ", 30, 402], DBSCL: ["Đồng bằng sông Cửu Long", 14, 538] };
    var cham = function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="2.4"/>'; };
    k.vung.innerHTML = '<svg class="tt-vn" viewBox="0 0 476 580" role="group" aria-label="Lược đồ 6 vùng kinh tế nước ta, có quần đảo Hoàng Sa và quần đảo Trường Sa"><path class="dat" d="' + D.DAT + '"/>' +
      Object.keys(T).map(function (m) { return '<path class="v" data-ma="' + m + '" d="' + D[m] + '" tabindex="0" role="button" aria-label="' + T[m][0] + '"/>'; }).join("") +
      Object.keys(T).map(function (m) { return '<text x="' + T[m][1] + '" y="' + T[m][2] + '">' + T[m][0] + "</text>"; }).join("") +
      '<text class="bien" x="330" y="338" text-anchor="middle">Biển Đông</text>' + D.HS.map(cham).join("") + D.TS.map(cham).join("") +
      '<text class="dao" x="338" y="282" text-anchor="middle">QĐ. Hoàng Sa (Việt Nam)</text><text class="dao" x="384" y="388" text-anchor="middle">QĐ. Trường Sa (Việt Nam)</text></svg>' +
      '<p class="mo" style="margin:4px 0 0">Lược đồ 6 vùng theo Nghị quyết 306/NQ-CP (2025), mang tính minh hoạ. Nam Trung Bộ ở đây gồm cả Tây Nguyên.</p>';
    var o = k.vung.querySelectorAll(".v");
    chuoiHoi(el, k, [
      { q: "Vùng phía Bắc tập trung nhiều trang trại nhất: đất nông nghiệp lớn, dân cư đông, thị trường rộng.", a: "DBSH", gt: "Đồng bằng sông Hồng cùng với Đồng bằng sông Cửu Long là hai vùng nhiều trang trại nhất." },
      { q: "Vùng chuyên canh lớn về cây lương thực, cây ăn quả và nuôi trồng thuỷ sản.", a: "DBSCL", gt: "Đồng bằng sông Cửu Long có cả ba loại vùng chuyên canh này." },
      { q: "Vùng có nhiều cà phê nhất cả nước, tập trung ở Đắk Lắk, Lâm Đồng, Gia Lai.", a: "NTB", gt: "Nam Trung Bộ và Tây Nguyên có hơn 90% diện tích cà phê cả nước." },
      { q: "Vùng chuyên canh cây công nghiệp lớn: đất badan, khí hậu cận xích đạo, có TP. Hồ Chí Minh.", a: "DNB", gt: "Đông Nam Bộ còn có lao động trình độ, hạ tầng khá hoàn thiện." },
      { q: "Vùng miền núi ở phía Bắc có cả chuyên canh cây công nghiệp và cây ăn quả.", a: "TDMN", gt: "Trung du và miền núi Bắc Bộ." }
    ], function (f) { o.forEach(function (x) { x.addEventListener("click", function () { f(x.dataset.ma); }); x.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { f(x.dataset.ma); e.preventDefault(); } }); }); },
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
  TT["hai-hinh-thuc"] = function (el) {
    phanLoai(el, "Trang trại hay khu công nghệ cao?", "Chạm một thẻ, rồi chạm vào hình thức phù hợp.", ["Trang trại", "Khu nông nghiệp công nghệ cao"],
      [["Một người chủ độc lập", 0], ["Tự chủ sản xuất theo nhu cầu thị trường", 0], ["Nhiều nhất ở hai đồng bằng lớn", 0], ["Nhà nước quy hoạch, thành lập", 1], ["Đào tạo nhân lực, ươm tạo doanh nghiệp", 1], ["Nghiên cứu, thử nghiệm, trình diễn", 1], ["Hạt nhân đổi mới công nghệ", 1]],
      "Trồng rau trong nhà kính chưa đủ để gọi là khu nông nghiệp công nghệ cao.");
  };
  TT["tinh-huong"] = function (el) {
    phanLoai(el, "Đây là hình thức nào?", "Đọc từng tình huống rồi xếp vào đúng hình thức tổ chức lãnh thổ nông nghiệp.", ["Trang trại", "Khu nông nghiệp công nghệ cao", "Vùng chuyên canh"],
      [["Ông An tự bỏ vốn, thuê đất nuôi 5 000 con heo để bán", 0], ["Bà Bình làm chủ 10 ha cam, thuê thêm người hái", 0], ["Nơi có phòng nuôi cấy mô, lớp dạy nghề, khu trình diễn", 1], ["88 ha ở Củ Chi, TP. Hồ Chí Minh, chuyển giao giống mới", 1], ["Cà phê trồng tập trung trên đất badan ở Tây Nguyên", 2], ["Lúa gạo sản xuất tập trung ở Đồng bằng sông Cửu Long", 2]],
      "Mẹo nhớ: trang trại nhìn vào người chủ, khu công nghệ cao nhìn vào chức năng, vùng chuyên canh nhìn vào lãnh thổ.");
  };

  /* 4. Hiện tượng – giải thích */
  TT["vi-sao"] = function (el) {
    var k = khung(el, "Vì sao như vậy?", "Chạm một ô bên trái, rồi chạm lời giải thích phù hợp bên phải.");
    var cap = [["Trang trại tập trung ở hai đồng bằng lớn", "Đất nông nghiệp lớn, dân đông, thị trường rộng"], ["Khu công nghệ cao đặt ở TP. Hồ Chí Minh", "Hạ tầng và khoa học – công nghệ thuận lợi"], ["Đông Nam Bộ chuyên canh cây công nghiệp", "Đất badan, khí hậu cận xích đạo, lao động có kinh nghiệm"], ["Vùng chuyên canh gắn với nhà máy chế biến", "Giảm chi phí vận chuyển, tăng giá trị nông sản"]];
    var chon = null, con = cap.length, sai = 0;
    k.vung.innerHTML = '<div class="tt-noi"><div>' + cap.map(function (c, i) { return '<button type="button" class="t" data-i="' + i + '">' + c[0] + "</button>"; }).join("") + "</div><div>" + xao([0, 1, 2, 3]).map(function (i) { return '<button type="button" class="p" data-i="' + i + '">' + cap[i][1] + "</button>"; }).join("") + "</div></div>";
    var t = k.vung.querySelectorAll(".t"), p = k.vung.querySelectorAll(".p");
    t.forEach(function (b) { b.onclick = function () { if (b.classList.contains("xong")) return; chon = b; t.forEach(function (x) { x.classList.toggle("chon", x === b); }); }; });
    p.forEach(function (b) { b.onclick = function () {
      if (b.classList.contains("xong")) return;
      if (!chon) { k.bao("Em chạm một ô bên trái trước nhé."); return; }
      if (chon.dataset.i === b.dataset.i) { var so = '<i>' + (cap.length - con + 1) + "</i>"; [chon, b].forEach(function (x) { x.classList.remove("chon"); x.classList.add("xong"); x.insertAdjacentHTML("beforeend", so); }); chon = null; con--; k.bao("✓ Đúng rồi.", "d"); }
      else { sai++; k.bao("Chưa khớp. Em xem lại phần Ghi nhớ phía trên nhé.", "s"); }
      if (!con) { k.bao(sai ? "Hoàn thành, em ghép nhầm " + sai + " lần." : "Hoàn thành, không sai lần nào!", "d"); if (sai <= 1) dat(el); nutLai(k, function () { TT[el.dataset.tt](el); tienDo(); }); }
    }; });
  };

  /* 6. Đúng/Sai liên tiếp */
  TT["dung-sai"] = function (el) {
    var k = khung(el, "Chuỗi Đúng/Sai", "Đọc nhanh từng nhận định và chọn Đúng hoặc Sai. Em giữ được chuỗi đúng dài bao nhiêu?");
    var ds = xao([
      ["Trang trại hoạt động tự chủ để sản xuất hàng hoá.", 1, ""], ["Trang trại chỉ có ở hai đồng bằng lớn.", 0, "Trang trại phát triển rộng khắp cả nước, nhiều nhất ở hai đồng bằng lớn."],
      ["Năm 2024, trang trại chăn nuôi chiếm hơn một nửa số trang trại.", 1, "Chiếm 54,6%."], ["Từ năm 2011 đến năm 2024, số trang trại trồng trọt tăng.", 0, "Giảm từ 8 635 xuống 8 035."],
      ["Khu nông nghiệp công nghệ cao có ranh giới xác định.", 1, ""], ["Khu nông nghiệp công nghệ cao chỉ sản xuất, không nghiên cứu.", 0, "Khu này kết hợp nghiên cứu, trình diễn, đào tạo với sản xuất."],
      ["Vùng chuyên canh dựa trên điều kiện sinh thái của từng địa phương.", 1, ""], ["Đồng bằng sông Hồng là vùng chuyên canh cây công nghiệp lớn nhất.", 0, "Đồng bằng sông Hồng chuyên canh cây lương thực, thực phẩm."],
      ["Vùng chuyên canh nên gắn với công nghiệp chế biến.", 1, ""], ["Mở rộng vùng chuyên canh cây công nghiệp lâu năm làm tăng xói mòn đất.", 0, "Ngược lại, cây lâu năm làm tăng độ che phủ, giảm xói mòn."]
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
