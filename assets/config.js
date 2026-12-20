/* ====== CẤU HÌNH CHUNG – cô chỉ cần sửa file này ======
   SCRIPT_URL: dán đường link "Ứng dụng web" (Web app URL) lấy được
   sau khi triển khai Apps Script trong Google Sheet của cô.
   Để trống "" thì trang vẫn chạy, chỉ không gửi điểm về Sheet. */
const CAU_HINH = {
  SCRIPT_URL: "https://script.google.com/macros/s/AKfycbzWLcz0Iq5XttgtawhV6zKBV1kFKss5rDgLGXcfGo-hLe2VpdXHcSiJhztaU3O4SxCZ/exec",
  GIAO_VIEN: "Cô Lê Thị Thanh Thủy",
  TRUONG: "Trường THPT Nguyễn Duy Hiệu",

  // Gợi ý trong ô "Lớp" (học sinh vẫn gõ được lớp khác). Sửa cho đúng các lớp cô dạy.
  LOP: ["11/9", "11/11", "11/12", "11/13"],

  // Danh sách bài học hiện trên trang chủ. Thêm bài mới: thêm 1 dòng + 1 thư mục cùng tên.
  BAI_HOC: [
    { id: "dia11-b15-tay-nam-a", lop: "Lớp 11", ten: "Bài 15. Tây Nam Á",
      moTa: "Vị trí địa lí, tự nhiên, dân cư, xã hội · 4 video mở rộng · phiếu luyện tập cuối bài." },
    { id: "dia11-on-tap-hk1", lop: "Lớp 11", ten: "Ôn tập học kì 1",
      moTa: "Mỹ La-tinh · EU · Đông Nam Á · ASEAN · Kĩ năng số liệu – biểu đồ. 55 câu theo cấu trúc đề mới." },
    { id: "luyen-tap", lop: "Lớp 11", ten: "Luyện tập cuối bài",
      moTa: "Phiếu 5–7 phút sau mỗi bài: điền từ, nối cột, phân loại, sắp xếp." }
  ]
};
