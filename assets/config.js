/* ====== CẤU HÌNH CHUNG – cô chỉ cần sửa file này ======
   SCRIPT_URL: dán đường link "Ứng dụng web" (Web app URL) lấy được
   sau khi triển khai Apps Script trong Google Sheet của cô.
   Để trống "" thì trang vẫn chạy, chỉ không gửi điểm về Sheet. */
const CAU_HINH = {
  SCRIPT_URL: "https://script.google.com/macros/s/AKfycbzWLcz0Iq5XttgtawhV6zKBV1kFKss5rDgLGXcfGo-hLe2VpdXHcSiJhztaU3O4SxCZ/exec",
  // Link Ứng dụng web của Apps Script NỘP BÀI THỰC HÀNH (khác link ở trên). Để trống "" thì trang nộp bài báo đang cài đặt.
  NOP_BAI_URL: "https://script.google.com/macros/s/AKfycby_DKPvjFKhzQFZmDgi4qjxXTI1N73epWR6cbZxFcJXWMubZpFGeulQ3OGsBXSnufx7og/exec",
  GIAO_VIEN: "Cô Lê Thị Thanh Thủy",
  TRUONG: "Trường THPT Nguyễn Duy Hiệu",
  DIA_PHUONG: "TP. Đà Nẵng",
  NAM_HOC: "2026 – 2027",
  // Liên hệ hiện ở chân mọi trang (để "" nếu không muốn hiện)
  DIEN_THOAI: "0762.516438",
  EMAIL: "lttthuyso4bt@gmail.com",
  // Địa chỉ trang web trên GitHub (dùng để tạo mã QR khi mở trang ngay trên máy tính)
  TRANG_WEB: "https://cothuydiali.github.io/hoc-lieu-dia-li/",

  // Gợi ý trong ô "Lớp" (học sinh vẫn gõ được lớp khác). Sửa cho đúng các lớp cô dạy.
  LOP: ["11/9", "11/11", "11/12", "11/13", "12/14"],

  // Danh sách bài học hiện trên trang chủ, tự xếp vào khu vực Lớp 10 / 11 / 12 theo ô "lop".
  // Thêm bài mới: thêm 1 dòng + 1 thư mục cùng tên với id.
  //   loai:   "Bài học" hoặc "Ôn tập" (nhãn trên thẻ)
  //   lamBai: trang làm bài tập (mã QR trỏ vào đây). Bỏ trống nếu bài chưa có bài tập.
  //   tracNghiem: (không bắt buộc) trang trắc nghiệm của bài, hiện thêm nút "Trắc nghiệm" trên thẻ.
  //   anh:    (không bắt buộc) ảnh nền nhỏ trên thẻ bài ở trang chủ.
  BAI_HOC: [
    { id: "dia11-b15-tay-nam-a", lop: "Lớp 11", loai: "Bài học", ten: "Bài 15. Tây Nam Á",
      moTa: "Vị trí địa lí, tự nhiên, dân cư, xã hội · 4 video mở rộng · phiếu luyện tập cuối bài.",
      lamBai: "luyen-tap/?p=dia11-tay-nam-a", anh: "dia11-b15-tay-nam-a/img/h15-1-tu-nhien.jpg" },
    { id: "dia11-b16-kinh-te-tay-nam-a", lop: "Lớp 11", loai: "Bài học", ten: "Bài 16. Kinh tế khu vực Tây Nam Á",
      moTa: "Tình hình kinh tế, nông nghiệp, công nghiệp, dịch vụ · 4 video · 6 thử thách tương tác · phiếu luyện tập · 40 câu trắc nghiệm.",
      lamBai: "luyen-tap/?p=dia11-b16", tracNghiem: "dia11-b16-kinh-te-tay-nam-a/trac-nghiem.html",
      anh: "dia11-b16-kinh-te-tay-nam-a/img/h16-4-dao-cay-co.jpg" },
    { id: "dia11-b17-dau-khi-tay-nam-a", lop: "Lớp 11", loai: "Bài học", ten: "Bài 17. Thực hành: Báo cáo về dầu khí Tây Nam Á",
      moTa: "Trữ lượng, khai thác, xuất khẩu dầu khí · khung viết báo cáo · 2 video · 6 thử thách tương tác · phiếu luyện tập · 40 câu trắc nghiệm.",
      lamBai: "luyen-tap/?p=dia11-b17", tracNghiem: "dia11-b17-dau-khi-tay-nam-a/trac-nghiem.html",
      anh: "dia11-b17-dau-khi-tay-nam-a/img/bia-bai-17.jpg" },
    { id: "dia11-on-tap-hk1", lop: "Lớp 11", loai: "Ôn tập", ten: "Ôn tập học kì 1",
      moTa: "Mỹ La-tinh · EU · Đông Nam Á · ASEAN · Kĩ năng số liệu – biểu đồ. 55 câu theo cấu trúc đề mới.",
      lamBai: "dia11-on-tap-hk1/" },
    { id: "dia12-b14-to-chuc-lanh-tho-nong-nghiep", lop: "Lớp 12", loai: "Bài học", ten: "Bài 14. Tổ chức lãnh thổ nông nghiệp",
      moTa: "Trang trại, khu nông nghiệp công nghệ cao, vùng chuyên canh · 4 video · 6 thử thách tương tác · phiếu luyện tập · 40 câu trắc nghiệm.",
      lamBai: "luyen-tap/?p=dia12-b14", tracNghiem: "dia12-b14-to-chuc-lanh-tho-nong-nghiep/trac-nghiem.html",
      anh: "dia12-b14-to-chuc-lanh-tho-nong-nghiep/img/bia-bai-14.jpg" },
    { id: "dia12-b16-chuyen-dich-co-cau-cong-nghiep", lop: "Lớp 12", loai: "Bài học", ten: "Bài 16. Chuyển dịch cơ cấu ngành công nghiệp",
      moTa: "Chuyển dịch theo ngành, theo thành phần kinh tế, theo lãnh thổ · 4 video · 6 thử thách tương tác · phiếu luyện tập · 40 câu trắc nghiệm.",
      lamBai: "luyen-tap/?p=dia12-b16", tracNghiem: "dia12-b16-chuyen-dich-co-cau-cong-nghiep/trac-nghiem.html",
      anh: "dia12-b16-chuyen-dich-co-cau-cong-nghiep/img/bia-bai-16.jpg" },
    { id: "dia12-b17-mot-so-nganh-cong-nghiep", lop: "Lớp 12", loai: "Bài học", ten: "Bài 17. Một số ngành công nghiệp",
      moTa: "Than, dầu khí, điện, điện tử, thực phẩm, đồ uống, dệt may, giày dép · 6 video · 6 thử thách tương tác · phiếu luyện tập · 40 câu trắc nghiệm.",
      lamBai: "luyen-tap/?p=dia12-b17", tracNghiem: "dia12-b17-mot-so-nganh-cong-nghiep/trac-nghiem.html",
      anh: "dia12-b17-mot-so-nganh-cong-nghiep/img/bia-bai-17.jpg" },
    { id: "dia12-on-tap-hk1", lop: "Lớp 12", loai: "Ôn tập", ten: "Ôn tập học kì 1",
      moTa: "Vị trí, thiên nhiên · Dân cư, lao động · Chuyển dịch cơ cấu kinh tế · Nông – lâm – thuỷ sản · Công nghiệp · Kĩ năng số liệu. 37 câu theo cấu trúc đề mới.",
      lamBai: "dia12-on-tap-hk1/" }
  ]
};
