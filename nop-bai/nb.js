/* LÕI NỘP BÀI THỰC HÀNH – dùng chung cho trang học sinh (index.html) và trang chấm (cham.html) */
var $ = function (id) { return document.getElementById(id); };
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function linkAnToan(s) { return /^https?:\/\//i.test(s || "") ? s : ""; }
function ngayGio(iso) {
  var d = new Date(iso); if (!iso || isNaN(d)) return "";
  return d.toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit", year: "numeric" });
}
function hanNop(s) { return s ? new Date(s + ":00+07:00") : null; }
function coTep(b) { return b >= 1048576 ? (b / 1048576).toFixed(1).replace(".", ",") + " MB" : Math.max(1, Math.round(b / 1024)) + " KB"; }
function soVN(x) { return String(x).replace(".", ","); }

/* Gọi Apps Script. Lỗi do người dùng (e.dung) thì báo ngay; lỗi mạng thì tự thử lại. */
async function goi(du, soLan) {
  var url = CAU_HINH.NOP_BAI_URL, loi;
  for (var i = 0; i < (soLan || 1); i++) {
    if (i) await new Promise(function (r) { setTimeout(r, 1500 * i + Math.random() * 1500); });
    try {
      var tra = du.action === "dsBai" ? await fetch(url + "?action=dsBai")
        : await fetch(url, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(du) });
      var kq = JSON.parse(await tra.text());
      if (kq.ok) return kq;
      loi = new Error(kq.loi || "Có lỗi xảy ra"); loi.dung = kq.dung;
      if (kq.dung) throw loi;
    } catch (e) {
      if (e.dung) throw e;
      loi = loi && e === loi ? loi : new Error(e instanceof SyntaxError ? "Máy chủ Google trả lời không đúng, thử lại sau ít phút" : "Không kết nối được, kiểm tra mạng rồi thử lại");
    }
  }
  throw loi;
}
