/* LÕI PHIẾU LUYỆN TẬP – dùng chung cho trang học sinh và màn hình chiếu */
var MAU_CAP = ["#1f6f50", "#3b6fd1", "#c2410c", "#8e44ad", "#0e7490", "#b8860b"];
function PHIEU_LUYEN_TAP(p) { window.PHIEU = p; }
function taiPhieu(id) {
  return new Promise(function (ok, loi) {
    if (!/^[a-z0-9-]+$/.test(id || "")) return loi("Mã phiếu không hợp lệ");
    var s = document.createElement("script");
    s.src = "phieu/" + id + ".js?v=" + Date.now();
    s.onload = function () { ok(window.PHIEU); };
    s.onerror = function () { loi("Không tìm thấy phiếu " + id); };
    document.head.appendChild(s);
  });
}
function xao(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function chuCai(i) { return "abcdefghij"[i]; }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

/* Danh sách ý của phiếu: id, nhãn ngắn (cho GV), đáp án đúng */
function danhSachY(P) {
  var ds = [];
  P.cau.forEach(function (c, i) {
    var so = i + 1;
    if (c.loai === "dien") {
      var k = 0, re = /\[\[(.+?)\]\]/g, m;
      while ((m = re.exec(c.doan))) ds.push({ id: so + chuCai(k), cau: i, nhan: "Câu " + so + " – chỗ trống " + (++k), dung: m[1] });
    } else if (c.loai === "noi") {
      c.cap.forEach(function (cp, k) { ds.push({ id: so + chuCai(k), cau: i, nhan: "Câu " + so + " – nối “" + cp[0] + "”", dung: cp[1] }); });
    } else if (c.loai === "phanloai") {
      c.muc.forEach(function (mc, k) { ds.push({ id: so + chuCai(k), cau: i, nhan: "Câu " + so + " – “" + mc[0] + "”", dung: c.nhom[mc[1]] }); });
    } else if (c.loai === "sapxep") {
      ds.push({ id: String(so), cau: i, nhan: "Câu " + so + " – sắp xếp", dung: c.thuTu.join(" > ") });
    }
  });
  return ds;
}
/* Chi tiết gửi Sheet: "1a=Đ; 1b=S:GDP; 4=S:Hoa Kỳ>Việt Nam>..." */
function maHoaChiTiet(kq) { return kq.map(function (y) { return y.id + "=" + (y.dung ? "Đ" : "S:" + (y.chon || "(bỏ trống)").replace(/[;=]/g, ",")); }).join("; "); }
function giaiMaChiTiet(s) {
  var o = {};
  String(s || "").split(";").forEach(function (t) {
    var i = t.indexOf("="); if (i < 0) return;
    var id = t.slice(0, i).trim(), v = t.slice(i + 1).trim();
    o[id] = v === "Đ" ? { dung: true } : { dung: false, chon: v.replace(/^S:/, "") };
  });
  return o;
}

/* Google Sheet hay tự đổi lớp "11/9" thành ngày (9/11 hoặc 11/9). Đổi ngược lại thành "ngày/tháng" theo giờ Việt Nam. */
function chuanLop(v) {
  var s = String(v == null ? "" : v).trim();
  if (!/^\d{4}-\d{2}-\d{2}T/.test(s)) return s;
  var d = new Date(new Date(s).getTime() + 7 * 3600 * 1000);
  return isNaN(d) ? s : d.getUTCDate() + "/" + (d.getUTCMonth() + 1);
}
