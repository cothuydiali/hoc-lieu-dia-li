/* BÀI TẬP TƯƠNG TÁC BÀI 16 (LỚP 12) – học sinh tự luyện ngay trong bài, chấm tại chỗ, KHÔNG gửi kết quả về Google Sheet.
   Mỗi thử thách nằm trong <div class="tt" data-tt="ma-thu-thach"></div> ở index.html. Nội dung đối chiếu bài giảng pptx của cô. */
(function () {
  var KHO = "b16l12-tuong-tac";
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

  /* 2. Đọc biểu đồ cơ cấu theo thành phần kinh tế (hình 16.1) */
  TT["bieu-do"] = function (el) {
    var k = khung(el, "Đọc biểu đồ thành phần kinh tế", "Chạm vào cặp cột của một khu vực kinh tế trên biểu đồ để trả lời.");
    var ten = ["Nhà nước", "Ngoài Nhà nước", "Vốn nước ngoài"], a = [20.9, 27.7, 51.4], b = [7.4, 34.1, 58.5];
    var W = 440, H = 340, y0 = 290, s = 3.9, x0 = 44, w = (W - x0 - 8) / 3, vn = function (v) { return v.toFixed(1).replace(".", ","); };
    var g = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="tt-bd" role="group" aria-label="Biểu đồ cột tỉ trọng giá trị sản xuất công nghiệp theo thành phần kinh tế, năm 2010 và năm 2024">';
    [0, 20, 40, 60].forEach(function (v) { var y = y0 - v * s; g += '<line x1="' + x0 + '" x2="' + (W - 6) + '" y1="' + y + '" y2="' + y + '" class="' + (v ? "luoi" : "goc") + '"/><text x="' + (x0 - 6) + '" y="' + (y + 5) + '" text-anchor="end" class="truc">' + v + "</text>"; });
    ten.forEach(function (n, i) {
      var x = x0 + i * w, cot = function (v, dx, lop) { var h = v * s, y = y0 - h; return '<rect x="' + (x + dx) + '" y="' + y + '" width="44" height="' + h + '" rx="2" class="' + lop + '"/><text x="' + (x + dx + 22) + '" y="' + (y - 6) + '" text-anchor="middle" class="gt" style="font-size:15px">' + vn(v) + "</text>"; };
      g += '<g class="o-nam" data-ma="' + n + '" tabindex="0" role="button" aria-label="' + n + ': năm 2010 ' + vn(a[i]) + '%, năm 2024 ' + vn(b[i]) + '%"><rect x="' + (x + 2) + '" y="22" width="' + (w - 4) + '" height="' + (H - 26) + '" rx="10" class="nen"/>' + cot(a[i], w / 2 - 47, "c1") + cot(b[i], w / 2 + 3, "c2") + '<text x="' + (x + w / 2) + '" y="' + (H - 18) + '" text-anchor="middle" class="nam" style="font-size:15.5px">' + n + "</text></g>";
    });
    k.vung.innerHTML = '<div class="tt-cg"><span><i class="m1"></i>Năm 2010</span><span><i class="m2"></i>Năm 2024</span></div>' + g + '</svg><p class="mo" style="margin:4px 0 0">Tỉ trọng giá trị sản xuất công nghiệp nước ta theo thành phần kinh tế (%). Nguồn: hình 16.1, Cục Thống kê.</p>';
    var o = k.vung.querySelectorAll(".o-nam");
    chuoiHoi(el, k, [
      { q: "Khu vực nào là khu vực <b>duy nhất giảm</b> tỉ trọng?", a: "Nhà nước", gt: "Giảm từ 20,9% xuống 7,4%, tức giảm 13,5 điểm phần trăm." },
      { q: "Khu vực nào chiếm <b>hơn một nửa</b> giá trị sản xuất công nghiệp trong cả hai năm?", a: "Vốn nước ngoài", gt: "51,4% năm 2010 và 58,5% năm 2024." },
      { q: "Năm 2024, khu vực nào chiếm <b>khoảng một phần ba</b>?", a: "Ngoài Nhà nước", gt: "Chiếm 34,1%, tăng 6,4 điểm phần trăm so với năm 2010." },
      { q: "Khu vực nào tăng <b>nhiều điểm phần trăm nhất</b>?", a: "Vốn nước ngoài", gt: "Tăng 58,5 − 51,4 = 7,1 điểm phần trăm; khu vực ngoài Nhà nước tăng 6,4." }
    ], function (f) { o.forEach(function (x) { x.addEventListener("click", function () { f(x.dataset.ma); }); x.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { f(x.dataset.ma); e.preventDefault(); } }); }); },
      function (ma) { o.forEach(function (x) { x.classList.toggle("sang", x.dataset.ma === ma); }); });
  };

  /* 3. Chạm lược đồ 6 vùng (đường nét trong ban-do.js) */
  TT["ban-do"] = function (el) {
    var k = khung(el, "Tìm vùng trên lược đồ", "Đọc gợi ý, rồi chạm vào đúng vùng trên lược đồ.");
    var D = BAN_DO_B16, T = { TDMN: ["Trung du và miền núi phía Bắc", 208, 32], DBSH: ["Đồng bằng sông Hồng", 200, 112], BTB: ["Bắc Trung Bộ", 190, 190], NTB: ["Duyên hải Nam Trung Bộ và Tây Nguyên", 8, 318], DNB: ["Đông Nam Bộ", 30, 402], DBSCL: ["Đồng bằng sông Cửu Long", 14, 538] };
    var cham = function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="2.4"/>'; };
    k.vung.innerHTML = '<svg class="tt-vn" viewBox="0 0 476 580" role="group" aria-label="Lược đồ 6 vùng kinh tế nước ta, có quần đảo Hoàng Sa và quần đảo Trường Sa"><path class="dat" d="' + D.DAT + '"/>' +
      Object.keys(T).map(function (m) { return '<path class="v" data-ma="' + m + '" d="' + D[m] + '" tabindex="0" role="button" aria-label="' + T[m][0] + '"/>'; }).join("") +
      Object.keys(T).map(function (m) { return m === "NTB" ? '<text x="36" y="318">Duyên hải</text><text x="36" y="336">Nam Trung Bộ</text><text x="36" y="354">và Tây Nguyên</text>' : '<text x="' + T[m][1] + '" y="' + T[m][2] + '">' + T[m][0] + "</text>"; }).join("") +
      '<text class="bien" x="330" y="338" text-anchor="middle">Biển Đông</text>' + D.HS.map(cham).join("") + D.TS.map(cham).join("") +
      '<text class="dao" x="338" y="282" text-anchor="middle">QĐ. Hoàng Sa (Việt Nam)</text><text class="dao" x="384" y="388" text-anchor="middle">QĐ. Trường Sa (Việt Nam)</text></svg>' +
      '<p class="mo" style="margin:4px 0 0">Lược đồ 6 vùng theo Nghị quyết 306/NQ-CP (2025), mang tính minh hoạ.</p>';
    var o = k.vung.querySelectorAll(".v");
    chuoiHoi(el, k, [
      { q: "Vùng có tỉ trọng giá trị sản xuất công nghiệp <b>lớn nhất cả nước năm 2024</b>.", a: "DBSH", gt: "Đồng bằng sông Hồng chiếm 36,5%, vượt Đông Nam Bộ (34,9%)." },
      { q: "Vùng <b>giảm tỉ trọng mạnh nhất</b> từ năm 2010 đến năm 2024.", a: "DNB", gt: "Đông Nam Bộ giảm từ 53,3% xuống 34,9%, nhưng vẫn là vùng công nghiệp lớn thứ hai." },
      { q: "Vùng miền núi có tỉ trọng năm 2024 <b>gấp hơn 2 lần</b> năm 2010, có Thái Nguyên phát triển mạnh công nghiệp.", a: "TDMN", gt: "Trung du và miền núi phía Bắc tăng từ 5,2% lên 10,9%." },
      { q: "Vùng có tỉ trọng <b>nhỏ nhất</b> trong cả hai năm, có trung tâm công nghiệp mới Vũng Áng.", a: "BTB", gt: "Bắc Trung Bộ chiếm 2,4% năm 2010 và 5,0% năm 2024." },
      { q: "Vùng có khu lọc dầu và thép <b>Dung Quất</b> (Quảng Ngãi).", a: "NTB", gt: "Tỉ trọng của vùng giảm nhẹ từ 8,0% xuống 6,4%." }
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
  /* 1. Bốn nhóm ngành */
  TT["nhom-nganh"] = function (el) {
    phanLoai(el, "Xếp vào đúng nhóm ngành", "Chạm một hoạt động, rồi chạm vào nhóm ngành công nghiệp phù hợp.", ["Chế biến, chế tạo", "Khai khoáng", "Sản xuất, phân phối điện, khí đốt...", "Cung cấp nước, xử lí rác thải, nước thải"],
      [["May quần áo", 0], ["Lắp ráp điện thoại", 0], ["Lọc dầu", 0], ["Khai thác than", 1], ["Khai thác dầu thô", 1], ["Nhà máy điện gió", 2], ["Nhà máy nước sạch", 3], ["Xử lí nước thải", 3]],
      "Khai thác dầu thô là khai khoáng, còn lọc dầu là chế biến, chế tạo.");
  };
  /* 5. Tăng hay giảm tỉ trọng */
  TT["tang-giam"] = function (el) {
    phanLoai(el, "Tỉ trọng tăng hay giảm?", "Xếp từng đối tượng theo thay đổi tỉ trọng trong giá trị sản xuất công nghiệp nước ta, năm 2024 so với năm 2010.", ["Tăng tỉ trọng", "Giảm tỉ trọng"],
      [["Chế biến, chế tạo", 0], ["Khai khoáng", 1], ["Kinh tế Nhà nước", 1], ["Khu vực có vốn đầu tư nước ngoài", 0], ["Kinh tế ngoài Nhà nước", 0], ["Đồng bằng sông Hồng", 0], ["Đông Nam Bộ", 1], ["Trung du và miền núi phía Bắc", 0], ["Đồng bằng sông Cửu Long", 1]],
      "Em nhớ: tỉ trọng giảm không có nghĩa là giá trị sản xuất giảm.");
  };

  /* 4. Hiện tượng – giải thích */
  TT["vi-sao"] = function (el) {
    var k = khung(el, "Vì sao như vậy?", "Chạm một ô bên trái, rồi chạm lời giải thích phù hợp bên phải.");
    var cap = [["Tăng tỉ trọng chế biến, chế tạo, giảm khai khoáng", "Tái cấu trúc ngành theo hướng công nghiệp hoá, hiện đại hoá"], ["Tăng tỉ trọng khu vực có vốn đầu tư nước ngoài", "Chính sách kinh tế mở, kinh tế thị trường"], ["Tăng tỉ trọng điện gió, điện mặt trời", "Hướng tới phát triển bền vững"], ["Có thêm trung tâm công nghiệp ở miền núi, Tây Nguyên", "Cơ sở hạ tầng ở các vùng được cải thiện"]];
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
      ["Chế biến, chế tạo là nhóm có nhiều ngành nhất.", 1, "Có 24 trong tổng số 34 ngành."], ["Tỉ trọng ngành khai khoáng đang tăng lên.", 0, "Giảm từ 10,2% (2010) xuống 3,2% (2024)."],
      ["Sản xuất điện chuyển dịch theo hướng tăng tỉ trọng năng lượng tái tạo.", 1, ""], ["Công nghiệp hỗ trợ là ngành khai thác khoáng sản.", 0, "Công nghiệp hỗ trợ sản xuất nguyên liệu, vật liệu, linh kiện và phụ tùng."],
      ["Năm 2024, khu vực có vốn đầu tư nước ngoài chiếm hơn một nửa giá trị sản xuất công nghiệp.", 1, "Chiếm 58,5%."], ["Tỉ trọng khu vực kinh tế Nhà nước tăng nhanh nhất.", 0, "Khu vực này giảm từ 20,9% xuống 7,4%."],
      ["Năm 2024, Đồng bằng sông Hồng có tỉ trọng công nghiệp lớn nhất cả nước.", 1, "Chiếm 36,5%."], ["Đông Nam Bộ giảm tỉ trọng nên giá trị sản xuất công nghiệp chắc chắn giảm.", 0, "Tỉ trọng giảm chỉ cho thấy vùng tăng chậm hơn mức chung, chưa kết luận được về giá trị."],
      ["Khu công nghiệp, khu chế xuất là hình thức tổ chức lãnh thổ công nghiệp mới.", 1, ""], ["Các trung tâm công nghiệp mới chỉ xuất hiện ở Đông Nam Bộ.", 0, "Có thêm ở miền núi phía Bắc, Tây Nguyên, ven biển miền Trung."]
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
