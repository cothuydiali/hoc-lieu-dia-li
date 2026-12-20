/* =========================================================
   BỘ MÁY ÔN TẬP – dùng chung cho mọi bài (đọc dữ liệu từ biến BAI)
   Chấm điểm theo cấu trúc đề THPT mới:
   - Phần I: 0,25 đ/câu
   - Phần II: đúng 1 ý 0,1 đ; 2 ý 0,25 đ; 3 ý 0,5 đ; 4 ý 1 đ
   - Phần III: 0,25 đ/câu
   Điểm quy về thang 10.
   ========================================================= */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const KY = ["A", "B", "C", "D"];
  const DIEM_P2 = [0, 0.1, 0.25, 0.5, 1];
  const KHO_CHO = "dl_chua_gui";
  let hs = null, de = null, batDau = 0, demGio = null;
  // Đề cố định (đo trước / đo sau): trang có BAI.deCoDinh, chọn đề bằng ?de=truoc | ?de=sau
  let coDinh = null, maCoDinh = "";

  /* ---------- tiện ích ---------- */
  const tron = (x, n = 2) => Math.round(x * 10 ** n) / 10 ** n;
  const vn = (x) => String(tron(x)).replace(".", ",");
  const tronSo = (arr) => arr.slice().sort(() => Math.random() - 0.5);
  const soHoa = (s) => {
    if (s == null) return NaN;
    s = String(s).trim().replace(/\s/g, "").replace(/[^0-9,.\-]/g, "");
    // "7.272" (dấu chấm phân nghìn) hoặc "5,09" (dấu phẩy thập phân)
    if (s.includes(",") && s.includes(".")) s = s.replace(/\./g, "").replace(",", ".");
    else s = s.replace(",", ".");
    return s === "" ? NaN : Number(s);
  };
  const khop = (traLoi, dapAn) => {
    const a = soHoa(traLoi), b = soHoa(dapAn);
    if (isNaN(a) || isNaN(b)) return false;
    if (Math.abs(a - b) < 1e-9) return true;
    // "7.272" có thể là 7272 viết kiểu phân nghìn
    const a2 = soHoa(String(traLoi).replace(/\./g, ""));
    return Math.abs(a2 - b) < 1e-9 && /^\d{1,3}(\.\d{3})+$/.test(String(traLoi).trim());
  };
  const thoiGian = (giay) => `${Math.floor(giay / 60)}:${String(giay % 60).padStart(2, "0")}`;
  const nhung = (url) => {
    if (!url) return "";
    const yt = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
    if (yt) return `<div class="video"><iframe src="https://www.youtube.com/embed/${yt[1]}" allowfullscreen loading="lazy"></iframe></div>`;
    return `<div class="video"><video src="${url}" controls preload="metadata"></video></div>`;
  };

  /* ---------- gửi về Google Sheet (có hàng đợi khi mất mạng) ---------- */
  async function gui(goi) {
    if (!CAU_HINH.SCRIPT_URL) return "khong";
    try {
      await fetch(CAU_HINH.SCRIPT_URL, { method: "POST", mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(goi) });
      return "ok";
    } catch (e) {
      const ds = JSON.parse(localStorage.getItem(KHO_CHO) || "[]");
      ds.push(goi); localStorage.setItem(KHO_CHO, JSON.stringify(ds));
      return "cho";
    }
  }
  async function guiLai() {
    if (!CAU_HINH.SCRIPT_URL) return;
    let ds = [];
    try { ds = JSON.parse(localStorage.getItem(KHO_CHO) || "[]"); } catch (e) {}
    if (!ds.length) return;
    localStorage.removeItem(KHO_CHO);
    for (const g of ds) await gui(g);
  }

  /* ---------- màn hình bắt đầu ---------- */
  function veBatDau() {
    if (BAI.deCoDinh) return veBatDauCoDinh();
    document.title = BAI.tieuDe;
    $("#tieu-de").textContent = BAI.tieuDe;
    $("#mo-ta").textContent = BAI.moTa;
    const n1 = BAI.p1.length, n2 = BAI.p2.length, n3 = BAI.p3.length, L = BAI.deLuyen;
    $("#ds-lop").innerHTML = CAU_HINH.LOP.map((l) => `<option value="${l}">`).join("");
    $("#chon-de").innerHTML = [
      ["luyen", "Đề luyện ngẫu nhiên", `${L.p1 + L.p2 + L.p3} câu theo cấu trúc đề kiểm tra (${L.p1} + ${L.p2} + ${L.p3})`],
      ["p1", "Phần I – Nhiều lựa chọn", `${n1} câu`],
      ["p2", "Phần II – Đúng/Sai", `${n2} câu`],
      ["p3", "Phần III – Trả lời ngắn", `${n3} câu`],
      ["tatca", "Toàn bộ đề cương", `${n1 + n2 + n3} câu`]
    ].map(([v, t, m], i) => `<label><input type="radio" name="de" value="${v}" ${i ? "" : "checked"}><div><b>${t}</b><span>${m}</span></div></label>`).join("");
    $("#on-nhanh").innerHTML = BAI.onNhanh.map((o) =>
      `<details class="on"><summary>${o.cd}</summary>${nhung(o.video)}<ul>${o.y.map((x) => `<li>${x}</li>`).join("")}</ul></details>`).join("");
    try {
      const cu = JSON.parse(localStorage.getItem("dl_hs") || "null");
      if (cu) { $("#ho-ten").value = cu.hoTen; $("#lop").value = cu.lop; }
    } catch (e) {}
    $("#bat-dau").onclick = batDauLam;
    guiLai();
  }

  function veBatDauCoDinh() {
    maCoDinh = (new URLSearchParams(location.search).get("de") || "").toLowerCase();
    coDinh = BAI.deCoDinh[maCoDinh] || null;
    document.title = coDinh ? coDinh.ten : BAI.tieuDe;
    $("#tieu-de").textContent = coDinh ? coDinh.ten : BAI.tieuDe;
    $("#mo-ta").textContent = coDinh ? coDinh.moTa : "";
    $("#ds-lop").innerHTML = CAU_HINH.LOP.map((l) => `<option value="${l}">`).join("");
    if (coDinh && $("#ghi-chu-de")) $("#ghi-chu-de").innerHTML = coDinh.ghiChu || "";
    try {
      const cu = JSON.parse(localStorage.getItem("dl_hs") || "null");
      if (cu) { $("#ho-ten").value = cu.hoTen; $("#lop").value = cu.lop; }
    } catch (e) {}
    if (!coDinh) {
      $("#bat-dau").disabled = true;
      $("#loi").textContent = "Em quét mã QR cô đưa để vào đúng bài kiểm tra nhé.";
    } else if (localStorage.getItem("dl_da_nop_" + BAI.id + "_" + maCoDinh)) {
      $("#loi").textContent = "Máy này đã nộp bài này rồi. Cô chỉ tính lần nộp đầu tiên của mỗi bạn.";
    }
    $("#bat-dau").onclick = batDauLam;
    guiLai();
  }

  function batDauLam() {
    const hoTen = $("#ho-ten").value.trim().replace(/\s+/g, " ");
    const lop = $("#lop").value.trim().toUpperCase().replace(/\s/g, "");
    const htChon = $("input[name=ht]:checked");
    const hinhThuc = htChon ? htChon.value : "Trên lớp";
    const deChon = $("input[name=de]:checked");
    const loai = coDinh ? "do-" + maCoDinh : deChon.value;
    if (hoTen.split(" ").length < 2) return ($("#loi").textContent = "Em nhập đầy đủ họ và tên nhé.");
    if (!lop) return ($("#loi").textContent = "Em nhập lớp nhé (ví dụ 11/2).");
    hs = { hoTen, lop, hinhThuc };
    localStorage.setItem("dl_hs", JSON.stringify({ hoTen, lop }));
    const L = BAI.deLuyen || {};
    if (coDinh) { de = { loai, p1: coDinh.p1 || [], p2: coDinh.p2 || [], p3: coDinh.p3 || [] }; return veDe(); }
    de = { loai,
      p1: loai === "luyen" ? tronSo(BAI.p1).slice(0, L.p1) : ["p1", "tatca"].includes(loai) ? BAI.p1 : [],
      p2: loai === "luyen" ? tronSo(BAI.p2).slice(0, L.p2) : ["p2", "tatca"].includes(loai) ? BAI.p2 : [],
      p3: loai === "luyen" ? tronSo(BAI.p3).slice(0, L.p3) : ["p3", "tatca"].includes(loai) ? BAI.p3 : [] };
    if (loai === "luyen") ["p1", "p2", "p3"].forEach((p) => de[p].sort((a, b) => soThu(a.id) - soThu(b.id)));
    veDe();
  }
  const soThu = (id) => Number(id.split("-")[1]);

  /* ---------- màn hình làm bài ---------- */
  function veDe() {
    $("#man-dau").hidden = true; $("#man-lam").hidden = false; $("#man-kq").hidden = true; $("#nop").hidden = false;
    $("#thanh-ten").textContent = `${hs.hoTen} · ${hs.lop}`;
    let h = "", stt = 0;
    if (de.p1.length) {
      h += `<div class="phan-tieu">Phần I. Trắc nghiệm nhiều phương án lựa chọn</div>`;
      de.p1.forEach((c) => { stt++; h += `<div class="cau" id="c-${c.id}"><span class="cd">${c.cd}</span>
        <div class="de"><span class="so">Câu ${stt}.</span>${c.q}</div>${c.img ? `<img src="${c.img}" alt="">` : ""}
        <div class="pa">${c.o.map((o, i) => `<label><input type="radio" name="${c.id}" value="${i}"><span class="ky">${KY[i]}.</span><span>${o}</span></label>`).join("")}</div></div>`; });
    }
    if (de.p2.length) {
      h += `<div class="phan-tieu">Phần II. Trắc nghiệm đúng – sai</div>`;
      de.p2.forEach((c) => { stt++; h += `<div class="cau" id="c-${c.id}"><span class="cd">${c.cd}</span>
        <div class="de"><span class="so">Câu ${stt}.</span>${c.q}</div>${c.img ? `<img src="${c.img}" alt="Biểu đồ">` : ""}
        <table class="ds">${c.y.map((y, i) => `<tr><td>${"abcd"[i]})</td><td>${y.t}</td><td class="chon2"><span class="dsn">
          <label><input type="radio" name="${c.id}-${i}" value="1">Đúng</label><label><input type="radio" name="${c.id}-${i}" value="0">Sai</label></span></td></tr>`).join("")}</table></div>`; });
    }
    if (de.p3.length) {
      h += `<div class="phan-tieu">Phần III. Trắc nghiệm trả lời ngắn</div>`;
      de.p3.forEach((c) => { stt++; h += `<div class="cau" id="c-${c.id}"><span class="cd">${c.cd}</span>
        <div class="de"><span class="so">Câu ${stt}.</span>${c.q}</div>${c.img ? `<img src="${c.img}" alt="Biểu đồ">` : ""}
        <div class="tl"><input type="text" inputmode="decimal" autocomplete="off" name="${c.id}" placeholder="Đáp số"><span>${c.dv || ""}</span></div></div>`; });
    }
    $("#de").innerHTML = h;
    $("#de").oninput = $("#de").onchange = capNhatTien;
    $("#nop").onclick = nopBai;
    capNhatTien();
    batDau = Date.now();
    clearInterval(demGio);
    demGio = setInterval(() => ($("#dong-ho").textContent = thoiGian(Math.round((Date.now() - batDau) / 1000))), 1000);
    window.scrollTo(0, 0);
  }

  function daLam() {
    let xong = 0, tong = 0;
    de.p1.forEach((c) => { tong++; if ($(`input[name="${c.id}"]:checked`)) xong++; });
    de.p2.forEach((c) => c.y.forEach((_, i) => { tong++; if ($(`input[name="${c.id}-${i}"]:checked`)) xong++; }));
    de.p3.forEach((c) => { tong++; if ($(`input[name="${c.id}"]`).value.trim()) xong++; });
    return { xong, tong };
  }
  function capNhatTien() {
    const { xong, tong } = daLam();
    $("#tien").style.width = (100 * xong / tong) + "%";
    $("#dem").textContent = `${xong}/${tong}`;
  }

  /* ---------- chấm & hiện kết quả ---------- */
  function nopBai() {
    const { xong, tong } = daLam();
    if (xong < tong && !confirm(`Em còn ${tong - xong} ô chưa làm. Vẫn nộp bài?`)) return;
    clearInterval(demGio);
    const giay = Math.round((Date.now() - batDau) / 1000);
    let diem = 0, toiDa = 0; const chiTiet = [], theoCD = {}, theoPhan = { I: [0, 0], II: [0, 0], III: [0, 0] };
    const cong = (cd, d, m) => { theoCD[cd] = theoCD[cd] || [0, 0]; theoCD[cd][0] += d; theoCD[cd][1] += m; };

    de.p1.forEach((c) => {
      const el = $(`input[name="${c.id}"]:checked`), chon = el ? +el.value : -1, dung = chon === c.a;
      const d = dung ? 0.25 : 0; diem += d; toiDa += 0.25; theoPhan.I[0] += d; theoPhan.I[1] += 0.25; cong(c.cd, d, 0.25);
      chiTiet.push(`${c.id}:${dung ? 1 : 0}`);
      const o = $(`#c-${c.id}`); o.classList.add(dung ? "dung" : "sai");
      o.querySelectorAll(".pa label").forEach((lb, i) => { if (i === c.a) lb.classList.add("la-dap-an"); else if (i === chon) lb.classList.add("chon-sai"); });
      o.insertAdjacentHTML("beforeend", `<div class="giai"><b>Đáp án: ${KY[c.a]}</b>${chon < 0 ? " · <i>em chưa chọn</i>" : ""}${c.gt ? " — " + c.gt : ""}</div>`);
    });
    de.p2.forEach((c) => {
      let so = 0; const bit = [];
      c.y.forEach((y, i) => {
        const el = $(`input[name="${c.id}-${i}"]:checked`), dung = el && (el.value === "1") === y.a;
        if (dung) so++; bit.push(dung ? 1 : 0);
        const td = $(`#c-${c.id} .ds tr:nth-child(${i + 1}) td.chon2`);
        td.insertAdjacentHTML("beforeend", `<span class="danh-dau ${dung ? "d" : "s"}">${dung ? "✓" : "✗ " + (y.a ? "Đúng" : "Sai")}</span>`);
      });
      const d = DIEM_P2[so]; diem += d; toiDa += 1; theoPhan.II[0] += d; theoPhan.II[1] += 1; cong(c.cd, d, 1);
      chiTiet.push(`${c.id}:${bit.join("")}`);
      const o = $(`#c-${c.id}`); o.classList.add(so === 4 ? "dung" : so === 0 ? "sai" : "mot-phan");
      o.insertAdjacentHTML("beforeend", `<div class="giai"><b>Đáp án: ${c.y.map((y, i) => "abcd"[i] + ") " + (y.a ? "Đ" : "S")).join("  ")}</b> · em đúng ${so}/4 ý = ${vn(d)} điểm${c.gt ? "<br>" + c.gt : ""}</div>`);
    });
    de.p3.forEach((c) => {
      const tl = $(`input[name="${c.id}"]`).value, dung = khop(tl, c.a);
      const d = dung ? 0.25 : 0; diem += d; toiDa += 0.25; theoPhan.III[0] += d; theoPhan.III[1] += 0.25; cong(c.cd, d, 0.25);
      chiTiet.push(`${c.id}:${dung ? 1 : 0}`);
      const o = $(`#c-${c.id}`); o.classList.add(dung ? "dung" : "sai");
      o.querySelector("input").readOnly = true;
      o.insertAdjacentHTML("beforeend", `<div class="giai"><b>Đáp số: ${c.a} ${c.dv || ""}</b>${dung ? "" : tl ? ` · em ghi: ${tl.replace(/</g, "")}` : " · <i>em chưa làm</i>"}<br>${c.gt || ""}</div>`);
    });
    document.querySelectorAll("#de input[type=radio]").forEach((x) => (x.disabled = true));

    const d10 = tron(diem / toiDa * 10);
    const goi = { bai: BAI.id, hoTen: hs.hoTen, lop: hs.lop, hinhThuc: hs.hinhThuc, de: de.loai,
      diem: d10, diemGoc: tron(diem), toiDa: tron(toiDa), giay, chiTiet: chiTiet.join(";") };
    veKetQua(d10, theoPhan, theoCD, giay);
    if (coDinh) {
      localStorage.setItem("dl_da_nop_" + BAI.id + "_" + maCoDinh, "1");
      $("#lam-lai").style.display = "none"; $("#nop").style.display = "none";
      if (coDinh.anDapAn) {   // bài đo: không hiện đáp án để bạn khác chưa nộp không thấy
        $("#de").innerHTML = `<div class="the"><p class="mo" style="margin:0">Bài đã nộp. Cô sẽ chữa bài cho cả lớp sau khi mọi bạn nộp xong.</p></div>`;
        const xem = document.querySelector('#ket-qua a[href="#de"]'); if (xem) xem.style.display = "none";
        const h2 = document.querySelector("#ket-qua h2"); if (h2) h2.textContent = "Em đã nộp bài!";
      }
    }
    $("#trang-thai").className = "trang-thai cho"; $("#trang-thai").textContent = "Đang gửi kết quả cho cô…";
    gui(goi).then((kq) => {
      const t = $("#trang-thai");
      if (kq === "ok") { t.className = "trang-thai ok"; t.textContent = "✓ Đã gửi kết quả cho cô."; }
      else if (kq === "cho") { t.className = "trang-thai loi"; t.textContent = "Chưa gửi được (mất mạng). Kết quả đã lưu trên máy, sẽ tự gửi lại khi em mở lại trang."; }
      else { t.className = "trang-thai cho"; t.textContent = "Chế độ thử: chưa kết nối Google Sheet nên kết quả chưa được gửi."; }
    });
  }

  function veKetQua(d10, theoPhan, theoCD, giay) {
    $("#man-kq").hidden = false;
    const loiKhen = d10 >= 8 ? "Rất tốt!" : d10 >= 6.5 ? "Khá lắm!" : d10 >= 5 ? "Đạt yêu cầu – cố thêm chút nữa!" : "Em xem lại phần giải thích và làm lại nhé!";
    const dongPhan = Object.entries(theoPhan).filter(([, v]) => v[1]).map(([k, v]) => `<tr><td>Phần ${k}</td><td>${vn(v[0])} / ${vn(v[1])}</td></tr>`).join("");
    const dongCD = Object.entries(theoCD).map(([k, v]) => `<tr><td>${k}</td><td>${Math.round(100 * v[0] / v[1])}%</td></tr>`).join("");
    $("#ket-qua").innerHTML = `<div class="diem-to">
      <div class="vong" style="--p:${d10 * 10}"><div><span><b>${vn(d10)}</b><br><small>điểm / 10</small></span></div></div>
      <div><h2 style="margin:0">${loiKhen}</h2><div class="mo">${hs.hoTen} · Lớp ${hs.lop} · làm trong ${thoiGian(giay)}</div>
        <table class="bang-nho" style="margin-top:8px">${dongPhan}</table></div>
      <div><div class="mo" style="font-weight:700">Tỉ lệ điểm theo chủ đề</div><table class="bang-nho">${dongCD}</table></div></div>
      <div id="trang-thai" class="trang-thai"></div>
      <div class="nut-hang khong-in"><button class="nut" id="lam-lai">Làm đề khác</button><a class="nut phu" href="#de">Xem lại từng câu ↓</a></div>`;
    $("#lam-lai").onclick = () => { $("#man-lam").hidden = true; $("#man-kq").hidden = true; $("#man-dau").hidden = false; window.scrollTo(0, 0); };
    $("#nop").hidden = true;
    $("#man-kq").scrollIntoView({ behavior: "smooth" });
  }

  document.addEventListener("DOMContentLoaded", veBatDau);
})();
