/* PHIẾU MẪU – Bài 1 Địa lí 11 (nội dung chung cả 3 bộ sách; cô sửa theo giáo án).
   Cách viết:
   - dien     : chỗ trống viết [[đáp án]]; "nhieu" = từ gây nhiễu thêm vào ngân hàng từ.
   - noi      : "cap" = các cặp đúng [vế trái, vế phải]; "nhieu" = vế phải thừa.
   - phanloai : "nhom" = tên các nhóm; mỗi mục ghi số thứ tự nhóm đúng (0 = nhóm đầu).
   - sapxep   : "thuTu" = thứ tự đúng (trang tự xáo trộn khi hiện cho HS).
   Mỗi chỗ trống / cặp nối / mục phân loại = 1 ý; câu sắp xếp = 1 ý. */
PHIEU_LUYEN_TAP({
  id: "dia11-b1",
  bai: "luyen-tap",
  ten: "LT cuối bài – Bài 1. Các nhóm nước",
  lop: "Địa lí 11",
  phut: 6,
  cau: [
    {
      loai: "dien",
      yeuCau: "Chạm vào chỗ trống, rồi chạm từ thích hợp bên dưới.",
      doan: "Để phân biệt các nhóm nước, người ta dựa vào ba chỉ tiêu chính: tổng thu nhập quốc gia bình quân đầu người ([[GNI/người]]), cơ cấu kinh tế và chỉ số phát triển con người ([[HDI]]). Ở các nước phát triển, khu vực [[dịch vụ]] chiếm tỉ trọng cao nhất trong cơ cấu kinh tế.",
      nhieu: ["GDP", "FDI", "nông nghiệp", "công nghiệp"]
    },
    {
      loai: "noi",
      yeuCau: "Chạm 1 ô bên trái, rồi chạm ô bên phải để nối.",
      cap: [
        ["HDI", "Tổng hợp tuổi thọ, giáo dục và thu nhập"],
        ["GNI/người", "Mức thu nhập bình quân của người dân"],
        ["Cơ cấu kinh tế", "Tỉ trọng nông nghiệp, công nghiệp, dịch vụ"]
      ],
      nhieu: ["Tốc độ tăng dân số hằng năm"]
    },
    {
      loai: "phanloai",
      yeuCau: "Mỗi đặc điểm thuộc nhóm nước nào?",
      nhom: ["Phát triển", "Đang phát triển"],
      muc: [
        ["Tuổi thọ trung bình cao, dân số già", 0],
        ["Tỉ trọng nông nghiệp trong GDP còn khá cao", 1],
        ["Đầu tư lớn cho nghiên cứu và phát triển (R&D)", 0]
      ]
    },
    {
      loai: "sapxep",
      yeuCau: "Xếp các nước theo GNI/người từ CAO xuống THẤP (chạm lần lượt).",
      thuTu: ["Hoa Kỳ", "Trung Quốc", "Việt Nam", "Ấn Độ"]
    }
  ]
});
