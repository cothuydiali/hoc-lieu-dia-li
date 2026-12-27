/* BÀI TẬP TƯƠNG TÁC BÀI 16 – học sinh tự luyện ngay trong bài, chấm tại chỗ, KHÔNG gửi kết quả về Google Sheet.
   Mỗi thử thách nằm trong <div class="tt" data-tt="ma-thu-thach"></div> ở index.html. Nội dung đối chiếu SGK tr. 74–78. */
(function () {
  var KHO = "b16-tuong-tac";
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

  /* 1. Đọc biểu đồ tăng trưởng */
  TT["bieu-do"] = function (el) {
    var k = khung(el, "Đọc biểu đồ tăng trưởng GDP", "Chạm vào cột của một năm trên biểu đồ để trả lời.");
    var nam = ["2010", "2015", "2019", "2020"], a = [6.0, 1.1, 1.8, -6.3], b = [4.5, 3.0, 2.6, -3.3];
    var W = 440, H = 350, y0 = 160, s = 19, x0 = 34, w = (W - x0 - 10) / 4, vn = function (v) { return String(v.toFixed(1)).replace(".", ",").replace("-", "−"); };
    var g = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="tt-bd" role="group" aria-label="Biểu đồ cột tốc độ tăng trưởng GDP của Tây Nam Á và thế giới, 2010 đến 2020">';
    [-6, -3, 0, 3, 6].forEach(function (v) { var y = y0 - v * s; g += '<line x1="' + x0 + '" x2="' + (W - 8) + '" y1="' + y + '" y2="' + y + '" class="' + (v ? "luoi" : "goc") + '"/><text x="' + (x0 - 8) + '" y="' + (y + 5) + '" text-anchor="end" class="truc">' + String(v).replace("-", "−") + "</text>"; });
    g += '<text x="4" y="20" class="truc">%</text>';
    nam.forEach(function (n, i) {
      var x = x0 + i * w, cot = function (v, dx, lop) { var h = Math.abs(v) * s, y = v >= 0 ? y0 - h : y0; return '<rect x="' + (x + dx) + '" y="' + y + '" width="38" height="' + h + '" rx="3" class="' + lop + '"/><text x="' + (x + dx + 19) + '" y="' + (v >= 0 ? y - 7 : y + h + 18) + '" text-anchor="middle" class="gt">' + vn(v) + "</text>"; };
      g += '<g class="o-nam" data-ma="' + n + '" tabindex="0" role="button" aria-label="Năm ' + n + ': Tây Nam Á ' + vn(a[i]) + '%, thế giới ' + vn(b[i]) + '%"><rect x="' + (x + 3) + '" y="30" width="' + (w - 6) + '" height="' + (H - 36) + '" rx="10" class="nen"/>' + cot(a[i], w / 2 - 41, "c1") + cot(b[i], w / 2 + 3, "c2") + '<text x="' + (x + w / 2) + '" y="' + (H - 12) + '" text-anchor="middle" class="nam">' + n + "</text></g>";
    });
    k.vung.innerHTML = '<div class="tt-cg"><span><i class="m1"></i>Tây Nam Á</span><span><i class="m2"></i>Thế giới</span></div>' + g + '</svg><p class="mo" style="margin:4px 0 0">Tốc độ tăng trưởng GDP của Tây Nam Á và thế giới giai đoạn 2010 – 2020 (%). Nguồn: bảng 16.3, SGK tr. 75.</p>';
    var o = k.vung.querySelectorAll(".o-nam");
    chuoiHoi(el, k, [
      { q: "Năm nào Tây Nam Á tăng trưởng <b>nhanh hơn</b> thế giới?", a: "2010", gt: "Năm 2010: 6,0% so với 4,5%. Các năm sau đều thấp hơn thế giới." },
      { q: "Năm nào kinh tế Tây Nam Á tăng trưởng <b>âm</b>?", a: "2020", gt: "GDP giảm 6,3% do dịch bệnh, giá dầu biến động và bất ổn xã hội." },
      { q: "Năm nào chênh lệch giữa Tây Nam Á và thế giới <b>nhỏ nhất</b>?", a: "2019", gt: "2,6 − 1,8 = 0,8 điểm phần trăm; các năm khác từ 1,5 trở lên." }
    ], function (f) { o.forEach(function (x) { x.addEventListener("click", function () { f(x.dataset.ma); }); x.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { f(x.dataset.ma); e.preventDefault(); } }); }); },
      function (ma) { o.forEach(function (x) { x.classList.toggle("sang", x.dataset.ma === ma); }); });
  };

  /* 3. Chạm bản đồ công nghiệp (toạ độ % trên img/h16-3-cong-nghiep.jpg, 855×822) */
  TT["ban-do"] = function (el) {
    var k = khung(el, "Tìm trung tâm công nghiệp trên bản đồ", "Đọc gợi ý, rồi chạm vào đúng vòng tròn trung tâm công nghiệp trên hình 16.3.");
    var D = { "I-xtan-bun": [80, 58], "An-ca-ra": [146, 97], "Tbi-li-xi": [332, 72], "Ê-rê-van": [337, 110], "Ba-cu": [417, 122], "Tê-hê-ran": [452, 214], "Ca-bun": [762, 207], "Ten A-víp": [147, 278], "Bát-đa": [323, 265], "Cô-oét": [383, 350], "Ri-át": [360, 446], "Đô-ha": [449, 434], "Đu-bai": [530, 437], "Ma-xcát": [594, 473], "A-đen": [311, 690] };
    k.vung.innerHTML = '<div class="tt-bando"><img src="img/h16-3-cong-nghiep.jpg" alt="Bản đồ phân bố công nghiệp Tây Nam Á">' + Object.keys(D).map(function (t) { return '<button type="button" data-ma="' + t + '" aria-label="' + t + '" style="left:' + (D[t][0] / 8.55) + '%;top:' + (D[t][1] / 8.22) + '%"></button>'; }).join("") + "</div>";
    var o = k.vung.querySelectorAll("button");
    chuoiHoi(el, k, [
      { q: "Thành phố có quần đảo Cây Cọ nổi tiếng.", a: "Đu-bai", gt: "Đu-bai (Các Tiểu vương quốc A-rập Thống nhất), ven vịnh Péc-xích." },
      { q: "Cảng biển lớn của I-xra-en, ven Địa Trung Hải.", a: "Ten A-víp", gt: "Ten A-víp là một trong các cảng lớn của khu vực." },
      { q: "Trung tâm công nghiệp nằm sâu trong nội địa A-rập Xê-út.", a: "Ri-át", gt: "Ri-át nằm giữa bán đảo A-ráp, có cả năng lượng tái tạo." },
      { q: "Thành phố có sân bay lớn, ven biển Ca-xpi.", a: "Ba-cu", gt: "Ba-cu thuộc A-déc-bai-gian." },
      { q: "Cảng lớn ở phía nam Y-ê-men.", a: "A-đen", gt: "A-đen nằm gần lối vào Biển Đỏ." }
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
  TT["nong-san"] = function (el) {
    phanLoai(el, "Xếp nông sản vào đúng nhóm", "Chạm một thẻ, rồi chạm vào nhóm phù hợp.", ["Cây lương thực", "Cây công nghiệp", "Vật nuôi"],
      [["Lúa mì", 0], ["Lúa gạo", 0], ["Bông", 1], ["Ô-liu", 1], ["Cà phê", 1], ["Thuốc lá", 1], ["Bò", 2], ["Dê", 2], ["Cừu", 2]],
      "Bông chính là nguyên liệu cho ngành dệt, may ở mục sau.");
  };
  TT["giao-thong"] = function (el) {
    phanLoai(el, "Cảng biển hay sân bay?", "SGK nêu mỗi thành phố dưới đây là cảng lớn hay sân bay lớn của khu vực? Chạm một thẻ, rồi chạm vào nhóm.", ["Cảng biển lớn", "Sân bay lớn"],
      [["Ten A-víp (I-xra-en)", 0], ["Cô-oét (Cô-oét)", 0], ["I-xtan-bun (Thổ Nhĩ Kỳ)", 0], ["A-đen (Y-ê-men)", 0], ["Đu-bai (UAE)", 1], ["Đô-ha (Ca-ta)", 1], ["An-ca-ra (Thổ Nhĩ Kỳ)", 1], ["Ba-cu (A-déc-bai-gian)", 1]],
      "Hàng hải là thế mạnh, còn hàng không là loại hình giao thông chính trong khu vực.");
  };

  /* 2. Biểu hiện – nguyên nhân */
  TT["nguyen-nhan"] = function (el) {
    var k = khung(el, "Ghép biểu hiện với nguyên nhân", "Chạm một ô bên trái, rồi chạm nguyên nhân phù hợp bên phải.");
    var cap = [["Nông nghiệp kém phát triển", "Khí hậu khô hạn, ít đất canh tác"], ["Tăng trưởng GDP thất thường", "Bất ổn xã hội, giá dầu, dịch bệnh"], ["Chênh lệch giữa các nước lớn", "Dầu mỏ phân bố không đều, chính sách khác nhau"], ["Ca-ta, UAE bớt lệ thuộc dầu khí", "Đẩy mạnh kinh tế tri thức"]];
    var chon = null, con = cap.length, sai = 0;
    k.vung.innerHTML = '<div class="tt-noi"><div>' + cap.map(function (c, i) { return '<button type="button" class="t" data-i="' + i + '">' + c[0] + "</button>"; }).join("") + "</div><div>" + xao([0, 1, 2, 3]).map(function (i) { return '<button type="button" class="p" data-i="' + i + '">' + cap[i][1] + "</button>"; }).join("") + "</div></div>";
    var t = k.vung.querySelectorAll(".t"), p = k.vung.querySelectorAll(".p");
    t.forEach(function (b) { b.onclick = function () { if (b.classList.contains("xong")) return; chon = b; t.forEach(function (x) { x.classList.toggle("chon", x === b); }); }; });
    p.forEach(function (b) { b.onclick = function () {
      if (b.classList.contains("xong")) return;
      if (!chon) { k.bao("Em chạm một ô bên trái trước nhé."); return; }
      if (chon.dataset.i === b.dataset.i) { var so = '<i>' + (cap.length - con + 1) + "</i>"; [chon, b].forEach(function (x) { x.classList.remove("chon"); x.classList.add("xong"); x.insertAdjacentHTML("beforeend", so); }); chon = null; con--; k.bao("✓ Đúng rồi.", "d"); }
      else { sai++; k.bao("Chưa khớp. Em đọc lại bảng nguyên nhân phía trên nhé.", "s"); }
      if (!con) { k.bao(sai ? "Hoàn thành, em ghép nhầm " + sai + " lần." : "Hoàn thành, không sai lần nào!", "d"); if (sai <= 1) dat(el); nutLai(k, function () { TT[el.dataset.tt](el); tienDo(); }); }
    }; });
  };

  /* 6. Đúng/Sai liên tiếp */
  TT["dung-sai"] = function (el) {
    var k = khung(el, "Chuỗi Đúng/Sai", "Đọc nhanh từng nhận định và chọn Đúng hoặc Sai. Em giữ được chuỗi đúng dài bao nhiêu?");
    var ds = xao([
      ["Năm 2020, GDP Tây Nam Á chiếm 3,8% GDP toàn cầu.", 1, ""], ["Nông nghiệp chiếm hơn 40% cơ cấu kinh tế của khu vực.", 0, "Chỉ khoảng 10%, có xu hướng giảm."],
      ["Chăn thả là hình thức chăn nuôi phổ biến.", 1, ""], ["Công nghiệp thực phẩm rất phát triển nên khu vực ít phải nhập khẩu.", 0, "Ngành này chưa thực sự phát triển, phải nhập khẩu nhiều."],
      ["Dệt, may phát triển nhờ nguồn bông trong khu vực.", 1, ""], ["Đường sắt là loại hình giao thông chính trong khu vực.", 0, "Loại hình chính là đường hàng không."],
      ["Đối tác thương mại chủ yếu là các nước châu Á, EU, Hoa Kỳ.", 1, ""], ["Năm 2019, nước đón nhiều khách du lịch nhất khu vực là Y-ê-men.", 0, "Đứng đầu là Thổ Nhĩ Kỳ (45 triệu lượt)."],
      ["Thuỷ sản phát triển ở ven Địa Trung Hải, Biển Đỏ, vịnh Péc-xích.", 1, ""], ["GDP của các nước trong khu vực khá đồng đều.", 0, "Khác biệt rất lớn: Thổ Nhĩ Kỳ 720,0 tỉ USD, Y-ê-men 18,8 tỉ USD (2020)."]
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
