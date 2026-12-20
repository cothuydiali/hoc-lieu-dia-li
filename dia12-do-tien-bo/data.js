/* =========================================================
   ĐO TIẾN BỘ TRƯỚC – SAU · ĐỊA LÍ 12 · HỌC KÌ 1 (2026-2027)
   Hai đề SONG SONG, cùng ma trận "10.3-Dia 12-HK1-NH26-27.docx"
   (phần trắc nghiệm: 12 câu nhiều lựa chọn + 2 câu Đúng/Sai + 4 câu trả lời ngắn).
   Câu cùng số thứ tự ở hai đề đo cùng một yêu cầu cần đạt, cùng mức độ,
   nhưng khác nội dung/số liệu. Không trùng câu nào trong đề cương ôn tập.
   ---------------------------------------------------------
   Link cho học sinh:
     Đo trước (buổi ôn đầu):  dia12-do-tien-bo/?de=truoc
     Đo sau   (buổi ôn cuối): dia12-do-tien-bo/?de=sau
   Kết quả về trang KetQua: cột Bài = dia12-do-tien-bo, cột Đề = do-truoc / do-sau.
   Mã câu: T = đề trước, S = đề sau; T1-5 và S1-5 cùng vị trí ma trận (Phần I câu 5).
   Cách sửa đáp án:
   - Phần I:   a = số thứ tự phương án đúng (0 = A, 1 = B, 2 = C, 3 = D)
   - Phần II:  mỗi ý có a: true (Đúng) hoặc false (Sai)
   - Phần III: a = đáp số
   ========================================================= */

const BAI = {
  id: "dia12-do-tien-bo",
  tieuDe: "Kiểm tra đánh giá – Địa lí 12",

  // Vị trí trong ma trận (dùng cho bảng so sánh câu/ý sai nhiều trước – sau)
  maTran: {
    "1-1": "Bài 1 · Vị trí địa lí (Biết)",
    "1-2": "Bài 2 · Biểu hiện khí hậu nhiệt đới ẩm gió mùa (Biết)",
    "1-3": "Bài 2 · Ảnh hưởng của khí hậu đến sản xuất nông nghiệp (Hiểu)",
    "1-4": "Bài 3 · Phân hoá thiên nhiên Bắc – Nam (Biết)",
    "1-5": "Bài 7 · Đặc điểm dân số, phân bố dân cư (Biết)",
    "1-6": "Bài 8 · Đặc điểm nguồn lao động (Biết)",
    "1-7": "Bài 11 · Các bộ phận của cơ cấu kinh tế (Biết)",
    "1-8": "Bài 12 · Thế mạnh, hạn chế phát triển nông nghiệp (Biết)",
    "1-9": "Bài 13 · Thế mạnh phát triển thuỷ sản, lâm nghiệp (Biết)",
    "1-10": "Bài 14 · Trang trại – đặc điểm phát triển (Hiểu)",
    "1-11": "Bài 14 · Trang trại – cơ cấu, ý nghĩa (Hiểu)",
    "1-12": "Bài 16 · Nhận dạng biểu đồ cơ cấu công nghiệp (Hiểu)",
    "2-1a": "Bài 7, 9 · Bảng số liệu dân số – thành thị: đọc xu hướng",
    "2-1b": "Bài 9 · Tính và so sánh tỉ lệ dân thành thị",
    "2-1c": "Bài 9 · So sánh tốc độ tăng trưởng",
    "2-1d": "Bài 9 · Ảnh hưởng của đô thị hoá",
    "2-2a": "Bài 11 · Bảng cơ cấu kinh tế: đọc xu hướng giảm",
    "2-2b": "Bài 11 · Bộ phận chiếm tỉ trọng lớn nhất",
    "2-2c": "Bài 11 · So sánh mức thay đổi tỉ trọng",
    "2-2d": "Bài 11 · Giải thích sự chuyển dịch",
    "3-1": "Bài 7 · Tính mật độ dân số (Vận dụng)",
    "3-2": "Bài 9 · Tính tỉ lệ dân thành thị (Vận dụng)",
    "3-3": "Bài 12 · Tính năng suất lúa (Vận dụng)",
    "3-4": "Bài 13 · Tính tốc độ tăng trưởng sản lượng thuỷ sản (Vận dụng)"
  },

  deCoDinh: {
    /* =============================== ĐỀ ĐO TRƯỚC =============================== */
    truoc: {
      ten: "Bài kiểm tra đầu vào – Địa lí 12 (Học kì 1)",
      moTa: "18 câu · khoảng 20–25 phút · làm trước khi ôn tập để cô biết em đang ở đâu.",
      ghiChu: "Bài gồm 12 câu nhiều lựa chọn, 2 câu Đúng/Sai, 4 câu trả lời ngắn. Em làm hết sức mình, không cần lo về điểm – bài này giúp cô biết phần nào cần ôn kĩ.",
      anDapAn: true,
      p1: [
        { id:"T1-1", cd:"Tự nhiên", q:"Vị trí địa lí của nước ta",
          o:["nằm ở rìa phía tây bán đảo Đông Dương.","nằm trong vùng nội chí tuyến bán cầu Bắc.","tiếp giáp với Ấn Độ Dương ở phía nam.","nằm hoàn toàn trong vùng ôn đới gió mùa."], a:1,
          gt:"Nước ta nằm hoàn toàn trong vùng nội chí tuyến bán cầu Bắc, ở rìa đông bán đảo Đông Dương, giáp Biển Đông." },
        { id:"T1-2", cd:"Tự nhiên", q:"Biểu hiện của tính chất nhiệt đới trong khí hậu nước ta là",
          o:["lượng mưa lớn, độ ẩm không khí cao.","có hai mùa gió hoạt động trong năm.","tổng bức xạ lớn, nhiệt độ trung bình năm cao.","có mùa đông lạnh ở miền Bắc."], a:2,
          gt:"Tính nhiệt đới: tổng bức xạ lớn, cán cân bức xạ dương, nhiệt độ trung bình năm cao. Mưa, ẩm là biểu hiện của tính ẩm." },
        { id:"T1-3", cd:"Tự nhiên", q:"Khí hậu nhiệt đới ẩm gió mùa tạo thuận lợi cho sản xuất nông nghiệp nước ta chủ yếu ở việc",
          o:["thâm canh, tăng vụ, đa dạng hoá cây trồng.","chỉ trồng cây ôn đới cho năng suất cao.","sản xuất ổn định, không bị thiên tai.","phát triển đồng cỏ chăn nuôi quy mô lớn."], a:0,
          gt:"Nhiệt ẩm dồi dào → cây trồng sinh trưởng quanh năm, có thể thâm canh, tăng vụ, đa dạng hoá cây trồng, vật nuôi." },
        { id:"T1-4", cd:"Tự nhiên", q:"Khí hậu của phần lãnh thổ phía Nam nước ta (từ dãy Bạch Mã trở vào) có đặc điểm",
          o:["nhiệt đới ẩm gió mùa có mùa đông lạnh.","cận nhiệt đới gió mùa, mưa quanh năm.","cận xích đạo gió mùa, nóng quanh năm.","ôn đới gió mùa, có mùa đông lạnh."], a:2,
          gt:"Phía Nam: khí hậu cận xích đạo gió mùa, nóng quanh năm, có mùa mưa và mùa khô." },
        { id:"T1-5", cd:"Dân cư – Đô thị", q:"Đặc điểm dân số nước ta hiện nay là",
          o:["quy mô lớn, nhiều thành phần dân tộc.","quy mô nhỏ, ít thành phần dân tộc.","dân số giảm nhanh, cơ cấu dân số già.","phân bố đồng đều giữa các vùng."], a:0,
          gt:"Dân số nước ta đông (khoảng 100 triệu người), có 54 dân tộc." },
        { id:"T1-6", cd:"Dân cư – Đô thị", q:"Đặc điểm nguồn lao động nước ta hiện nay là",
          o:["số lượng ít, chủ yếu có trình độ cao.","dồi dào, chất lượng ngày càng được nâng lên.","giảm liên tục qua các năm.","tập trung chủ yếu ở vùng núi."], a:1,
          gt:"Nguồn lao động dồi dào, tăng nhanh; chất lượng ngày càng được nâng lên nhưng chưa đồng đều." },
        { id:"T1-7", cd:"Cơ cấu kinh tế", q:"Cơ cấu kinh tế theo thành phần kinh tế của nước ta gồm",
          o:["nông nghiệp, công nghiệp, dịch vụ.","vùng kinh tế, khu công nghiệp, đô thị.","Nhà nước, ngoài Nhà nước, có vốn đầu tư nước ngoài.","trồng trọt, chăn nuôi, dịch vụ nông nghiệp."], a:2,
          gt:"Theo thành phần: kinh tế Nhà nước, kinh tế ngoài Nhà nước, khu vực có vốn đầu tư nước ngoài." },
        { id:"T1-8", cd:"Nông – lâm – thuỷ sản", q:"Thế mạnh về tự nhiên đối với phát triển nông nghiệp nước ta là",
          o:["khí hậu ôn hoà, ít thiên tai.","đất đai chủ yếu là đất đen thảo nguyên.","nguồn nước khan hiếm quanh năm.","khí hậu nhiệt đới ẩm gió mùa, đất đai đa dạng."], a:3,
          gt:"Khí hậu nhiệt đới ẩm gió mùa, đất (phù sa, feralit) đa dạng, nguồn nước dồi dào là thế mạnh tự nhiên." },
        { id:"T1-9", cd:"Nông – lâm – thuỷ sản", q:"Thế mạnh tự nhiên để phát triển ngành thuỷ sản nước ta là",
          o:["vùng biển rộng, nhiều ngư trường, bãi triều, đầm phá.","mạng lưới sông ngòi thưa thớt.","khí hậu ôn đới, nước biển lạnh quanh năm.","không chịu ảnh hưởng của bão."], a:0,
          gt:"Vùng biển rộng, nhiều ngư trường lớn; nhiều bãi triều, đầm phá, rừng ngập mặn thuận lợi nuôi trồng." },
        { id:"T1-10", cd:"Nông – lâm – thuỷ sản", q:"Trang trại ở nước ta phát triển chủ yếu gắn liền với",
          o:["sản xuất tự cung tự cấp.","sản xuất hàng hoá.","khai thác khoáng sản.","kinh tế hộ nhỏ lẻ, phân tán."], a:1,
          gt:"Trang trại là hình thức sản xuất hàng hoá quy mô tương đối lớn trong nông nghiệp." },
        { id:"T1-11", cd:"Nông – lâm – thuỷ sản", q:"Loại trang trại chiếm tỉ lệ lớn nhất ở nước ta hiện nay là trang trại",
          o:["trồng trọt.","nuôi trồng thuỷ sản.","tổng hợp.","chăn nuôi."], a:3,
          gt:"Trang trại chăn nuôi chiếm tỉ lệ cao nhất, tiếp đến là trang trại trồng trọt." },
        { id:"T1-12", cd:"Công nghiệp", q:`Cho bảng số liệu: <b>CƠ CẤU GIÁ TRỊ SẢN XUẤT CÔNG NGHIỆP PHÂN THEO NGÀNH CỦA NƯỚC TA</b> <i>(Đơn vị: %)</i>
          <table><tr><th>Ngành</th><th>2010</th><th>2021</th></tr>
          <tr><td>Khai khoáng</td><td>10,4</td><td>3,3</td></tr>
          <tr><td>Chế biến, chế tạo</td><td>83,4</td><td>90,8</td></tr>
          <tr><td>Sản xuất, phân phối điện, khí đốt…</td><td>5,5</td><td>5,4</td></tr>
          <tr><td>Cung cấp nước, xử lí rác thải, nước thải</td><td>0,7</td><td>0,5</td></tr></table>
          Theo bảng số liệu, để thể hiện cơ cấu giá trị sản xuất công nghiệp phân theo ngành của nước ta năm 2010 và năm 2021, dạng biểu đồ nào sau đây thích hợp nhất?`,
          o:["Đường.","Miền.","Tròn.","Kết hợp."], a:2,
          gt:"Thể hiện cơ cấu, ít năm (1–2 năm) → biểu đồ tròn." }
      ],
      p2: [
        { id:"T2-1", cd:"Dân cư – Đô thị", q:`Cho bảng số liệu: <b>SỐ DÂN VÀ SỐ DÂN THÀNH THỊ CỦA NƯỚC TA</b> <i>(Đơn vị: triệu người)</i>
          <table><tr><th>Năm</th><th>2010</th><th>2015</th><th>2021</th></tr>
          <tr><td>Tổng số dân</td><td>87,0</td><td>92,2</td><td>98,5</td></tr>
          <tr><td>Số dân thành thị</td><td>26,5</td><td>31,1</td><td>36,6</td></tr></table>`,
          y:[ {t:"Số dân thành thị nước ta tăng liên tục giai đoạn 2010 – 2021.", a:true},
              {t:"Năm 2021, tỉ lệ dân thành thị của nước ta đạt trên 40%.", a:false},
              {t:"Số dân thành thị tăng nhanh hơn tổng số dân.", a:true},
              {t:"Quá trình đô thị hoá ở nước ta chỉ mang lại tác động tích cực, không gây sức ép về việc làm, nhà ở và môi trường.", a:false} ],
          gt:"b) 36,6 ÷ 98,5 × 100 ≈ 37,2% < 40%. c) Thành thị 36,6 ÷ 26,5 ≈ 138%; tổng số dân 98,5 ÷ 87,0 ≈ 113%. d) Đô thị hoá còn gây sức ép việc làm, nhà ở, ô nhiễm, ùn tắc." },
        { id:"T2-2", cd:"Cơ cấu kinh tế", q:`Cho bảng số liệu: <b>CƠ CẤU GDP PHÂN THEO KHU VỰC KINH TẾ CỦA NƯỚC TA</b> <i>(Đơn vị: %)</i>
          <table><tr><th>Khu vực</th><th>2010</th><th>2021</th></tr>
          <tr><td>Nông, lâm nghiệp và thuỷ sản</td><td>15,4</td><td>12,4</td></tr>
          <tr><td>Công nghiệp và xây dựng</td><td>33,0</td><td>37,9</td></tr>
          <tr><td>Dịch vụ</td><td>40,6</td><td>40,9</td></tr>
          <tr><td>Thuế sản phẩm trừ trợ cấp sản phẩm</td><td>11,0</td><td>8,8</td></tr></table>`,
          y:[ {t:"Tỉ trọng khu vực nông, lâm nghiệp và thuỷ sản giảm.", a:true},
              {t:"Khu vực dịch vụ luôn chiếm tỉ trọng lớn nhất trong GDP.", a:true},
              {t:"Tỉ trọng khu vực dịch vụ tăng nhiều hơn khu vực công nghiệp và xây dựng.", a:false},
              {t:"Sự chuyển dịch trên phù hợp với xu hướng công nghiệp hoá, hiện đại hoá đất nước.", a:true} ],
          gt:"c) Dịch vụ tăng 0,3 điểm %, công nghiệp – xây dựng tăng 4,9 điểm % → Sai." }
      ],
      p3: [
        { id:"T3-1", cd:"Dân cư – Đô thị", q:"Năm 2022, nước ta có diện tích 331 345 km², số dân 99,5 triệu người. Tính mật độ dân số nước ta năm 2022 <i>(làm tròn kết quả đến hàng đơn vị của người/km²)</i>.", a:"300", dv:"người/km²",
          gt:"99 500 000 ÷ 331 345 ≈ 300,3 → 300 người/km²." },
        { id:"T3-2", cd:"Dân cư – Đô thị", q:"Năm 2021, nước ta có 98,5 triệu người, trong đó số dân thành thị là 36,6 triệu người. Tính tỉ lệ dân thành thị của nước ta năm 2021 <i>(làm tròn kết quả đến số thập phân thứ nhất của %)</i>.", a:"37,2", dv:"%",
          gt:"36,6 ÷ 98,5 × 100 ≈ 37,16 → 37,2%." },
        { id:"T3-3", cd:"Nông – lâm – thuỷ sản", q:"Năm 2021, diện tích lúa của nước ta là 7 238,9 nghìn ha, sản lượng lúa là 43 852,6 nghìn tấn. Tính năng suất lúa của nước ta năm 2021 <i>(làm tròn kết quả đến số thập phân thứ nhất của tạ/ha)</i>.", a:"60,6", dv:"tạ/ha",
          gt:"43 852,6 ÷ 7 238,9 ≈ 6,058 tấn/ha = 60,6 tạ/ha." },
        { id:"T3-4", cd:"Nông – lâm – thuỷ sản", q:"Sản lượng thuỷ sản nuôi trồng của nước ta năm 2010 là 2 728,3 nghìn tấn, năm 2021 là 4 855,4 nghìn tấn. Lấy năm 2010 = 100%, tính tốc độ tăng trưởng sản lượng thuỷ sản nuôi trồng năm 2021 <i>(làm tròn kết quả đến hàng đơn vị của %)</i>.", a:"178", dv:"%",
          gt:"4 855,4 ÷ 2 728,3 × 100 ≈ 177,96 → 178%." }
      ]
    },

    /* =============================== ĐỀ ĐO SAU =============================== */
    sau: {
      ten: "Bài kiểm tra sau ôn tập – Địa lí 12 (Học kì 1)",
      moTa: "18 câu · khoảng 20–25 phút · làm sau khi ôn tập để em và cô thấy mình đã tiến bộ thế nào.",
      ghiChu: "Bài gồm 12 câu nhiều lựa chọn, 2 câu Đúng/Sai, 4 câu trả lời ngắn – cùng cấu trúc với bài kiểm tra đầu vào.",
      anDapAn: true,
      p1: [
        { id:"S1-1", cd:"Tự nhiên", q:"Nước ta nằm ở",
          o:["phía tây bán đảo Trung Ấn, giáp Ấn Độ Dương.","rìa đông bán đảo Đông Dương, gần trung tâm khu vực Đông Nam Á.","trung tâm lục địa Á – Âu, xa biển.","phía bắc chí tuyến Bắc, trong vùng ôn đới."], a:1,
          gt:"Việt Nam nằm ở rìa đông bán đảo Đông Dương, gần trung tâm khu vực Đông Nam Á." },
        { id:"S1-2", cd:"Tự nhiên", q:"Biểu hiện của tính chất ẩm trong khí hậu nước ta là",
          o:["nhiệt độ trung bình năm trên 20°C.","tổng số giờ nắng trong năm lớn.","có mùa đông lạnh ở miền Bắc.","lượng mưa lớn, độ ẩm không khí cao, cân bằng ẩm luôn dương."], a:3,
          gt:"Tính ẩm: lượng mưa lớn (1 500 – 2 000 mm/năm), độ ẩm không khí cao (trên 80%), cân bằng ẩm luôn dương." },
        { id:"S1-3", cd:"Tự nhiên", q:"Tính thất thường của khí hậu nhiệt đới ẩm gió mùa gây khó khăn chủ yếu cho sản xuất nông nghiệp nước ta trong việc",
          o:["bố trí mùa vụ và phòng chống thiên tai.","mở rộng diện tích đất trồng trọt.","đa dạng hoá cơ cấu cây trồng.","đưa giống mới vào sản xuất."], a:0,
          gt:"Thời tiết thất thường, nhiều thiên tai (bão, lũ, hạn…) → khó khăn trong bố trí mùa vụ, phòng chống thiên tai, dịch bệnh." },
        { id:"S1-4", cd:"Tự nhiên", q:"Cảnh quan tiêu biểu của phần lãnh thổ phía Bắc nước ta (từ dãy Bạch Mã trở ra) là đới rừng",
          o:["cận xích đạo gió mùa.","xích đạo quanh năm nóng ẩm.","nhiệt đới ẩm gió mùa.","ôn đới gió mùa trên núi."], a:2,
          gt:"Phía Bắc: đới rừng nhiệt đới ẩm gió mùa; phía Nam: đới rừng cận xích đạo gió mùa." },
        { id:"S1-5", cd:"Dân cư – Đô thị", q:"Dân cư nước ta hiện nay phân bố",
          o:["đồng đều giữa đồng bằng và miền núi.","chưa hợp lí, tập trung đông ở đồng bằng.","tập trung chủ yếu ở vùng núi.","chủ yếu trên các đảo ven bờ."], a:1,
          gt:"Dân cư phân bố chưa hợp lí: đông ở đồng bằng, ven biển, đô thị; thưa ở miền núi." },
        { id:"S1-6", cd:"Dân cư – Đô thị", q:"Hạn chế của nguồn lao động nước ta hiện nay là",
          o:["số lượng ít, tăng chậm.","thiếu cần cù, sáng tạo.","không có kinh nghiệm sản xuất.","tỉ lệ lao động đã qua đào tạo còn thấp."], a:3,
          gt:"Lao động đông, cần cù nhưng tỉ lệ lao động đã qua đào tạo, có chuyên môn kĩ thuật còn thấp." },
        { id:"S1-7", cd:"Cơ cấu kinh tế", q:"Cơ cấu kinh tế theo ngành của nước ta gồm các khu vực",
          o:["Nhà nước, tập thể, tư nhân.","đồng bằng, trung du, miền núi.","nông, lâm, thuỷ sản; công nghiệp, xây dựng; dịch vụ.","trong nước và có vốn đầu tư nước ngoài."], a:2,
          gt:"Theo ngành: khu vực nông, lâm, thuỷ sản; khu vực công nghiệp, xây dựng; khu vực dịch vụ." },
        { id:"S1-8", cd:"Nông – lâm – thuỷ sản", q:"Hạn chế về tự nhiên đối với phát triển nông nghiệp nước ta là",
          o:["thiên tai, sâu bệnh, thời tiết thất thường.","đất đai kém đa dạng.","thiếu nguồn nước tưới quanh năm.","khí hậu lạnh quanh năm."], a:0,
          gt:"Thiên tai (bão, lũ, hạn hán…), sâu bệnh, dịch bệnh và thời tiết thất thường là hạn chế chính." },
        { id:"S1-9", cd:"Nông – lâm – thuỷ sản", q:"Thế mạnh tự nhiên để phát triển ngành lâm nghiệp nước ta là",
          o:["rừng chủ yếu là rừng ôn đới lá kim.","đất đai chủ yếu là đồng bằng.","diện tích rừng lớn, nhiều loài cây có giá trị.","khí hậu khô hạn quanh năm."], a:2,
          gt:"Diện tích đồi núi và rừng lớn (độ che phủ khoảng 42%), nhiều loài gỗ, lâm sản có giá trị." },
        { id:"S1-10", cd:"Nông – lâm – thuỷ sản", q:"Trang trại chăn nuôi chiếm tỉ lệ cao nhất ở nước ta chủ yếu do",
          o:["diện tích đất trồng trọt rất lớn.","nhu cầu thị trường về thịt, trứng, sữa ngày càng tăng.","ít chịu tác động của dịch bệnh.","không cần vốn đầu tư."], a:1,
          gt:"Nhu cầu tiêu thụ sản phẩm chăn nuôi trong nước và xuất khẩu tăng nhanh → trang trại chăn nuôi phát triển mạnh." },
        { id:"S1-11", cd:"Nông – lâm – thuỷ sản", q:"Ý nghĩa chủ yếu của phát triển trang trại đối với nông thôn nước ta là",
          o:["làm giảm diện tích đất canh tác.","hạn chế ứng dụng khoa học kĩ thuật.","giảm nhu cầu vốn đầu tư.","thúc đẩy sản xuất hàng hoá, tạo việc làm, tăng thu nhập."], a:3,
          gt:"Trang trại thúc đẩy sản xuất hàng hoá, tận dụng tài nguyên, tạo thêm việc làm, tăng thu nhập, cải thiện hạ tầng nông thôn." },
        { id:"S1-12", cd:"Công nghiệp", q:`Cho bảng số liệu: <b>CƠ CẤU GIÁ TRỊ SẢN XUẤT CÔNG NGHIỆP PHÂN THEO THÀNH PHẦN KINH TẾ CỦA NƯỚC TA</b> <i>(Đơn vị: %)</i>
          <table><tr><th>Năm</th><th>2010</th><th>2015</th><th>2018</th><th>2021</th></tr>
          <tr><td>Nhà nước</td><td>22,3</td><td>16,3</td><td>11,0</td><td>8,6</td></tr>
          <tr><td>Ngoài Nhà nước</td><td>34,9</td><td>32,8</td><td>31,6</td><td>30,2</td></tr>
          <tr><td>Có vốn đầu tư nước ngoài</td><td>42,8</td><td>50,9</td><td>57,4</td><td>61,2</td></tr></table>
          Theo bảng số liệu, để thể hiện sự chuyển dịch cơ cấu giá trị sản xuất công nghiệp phân theo thành phần kinh tế của nước ta giai đoạn 2010 – 2021, dạng biểu đồ nào sau đây thích hợp nhất?`,
          o:["Đường.","Tròn.","Miền.","Kết hợp."], a:2,
          gt:"Thể hiện cơ cấu/chuyển dịch cơ cấu qua nhiều năm (từ 3–4 năm trở lên) → biểu đồ miền." }
      ],
      p2: [
        { id:"S2-1", cd:"Dân cư – Đô thị", q:`Cho bảng số liệu: <b>SỐ DÂN VÀ SỐ DÂN THÀNH THỊ CỦA NƯỚC TA</b> <i>(Đơn vị: triệu người)</i>
          <table><tr><th>Năm</th><th>2005</th><th>2012</th><th>2023</th></tr>
          <tr><td>Tổng số dân</td><td>82,4</td><td>88,8</td><td>100,3</td></tr>
          <tr><td>Số dân thành thị</td><td>22,3</td><td>28,3</td><td>38,2</td></tr></table>`,
          y:[ {t:"Tổng số dân nước ta tăng liên tục giai đoạn 2005 – 2023.", a:true},
              {t:"Năm 2023, tỉ lệ dân thành thị của nước ta còn dưới 35%.", a:false},
              {t:"Số dân thành thị tăng nhanh hơn số dân nông thôn.", a:true},
              {t:"Đô thị hoá không có vai trò trong việc tạo việc làm và tăng thu nhập cho người lao động.", a:false} ],
          gt:"b) 38,2 ÷ 100,3 × 100 ≈ 38,1% > 35%. c) Thành thị 38,2 ÷ 22,3 ≈ 171%; nông thôn (62,1 ÷ 60,1) ≈ 103%. d) Đô thị hoá tạo nhiều việc làm, tăng thu nhập, thúc đẩy chuyển dịch cơ cấu kinh tế." },
        { id:"S2-2", cd:"Cơ cấu kinh tế", q:`Cho bảng số liệu: <b>CƠ CẤU GDP PHÂN THEO THÀNH PHẦN KINH TẾ CỦA NƯỚC TA</b> <i>(Đơn vị: %)</i>
          <table><tr><th>Thành phần</th><th>2010</th><th>2021</th></tr>
          <tr><td>Kinh tế Nhà nước</td><td>29,3</td><td>21,2</td></tr>
          <tr><td>Kinh tế ngoài Nhà nước</td><td>43,0</td><td>50,1</td></tr>
          <tr><td>Khu vực có vốn đầu tư nước ngoài</td><td>15,2</td><td>20,0</td></tr>
          <tr><td>Thuế sản phẩm trừ trợ cấp sản phẩm</td><td>12,5</td><td>8,7</td></tr></table>`,
          y:[ {t:"Tỉ trọng kinh tế Nhà nước giảm.", a:true},
              {t:"Kinh tế ngoài Nhà nước luôn chiếm tỉ trọng lớn nhất trong GDP.", a:true},
              {t:"Tỉ trọng khu vực có vốn đầu tư nước ngoài tăng nhiều hơn kinh tế ngoài Nhà nước.", a:false},
              {t:"Sự chuyển dịch trên phù hợp với nền kinh tế thị trường và chính sách mở cửa, hội nhập.", a:true} ],
          gt:"c) Có vốn đầu tư nước ngoài tăng 4,8 điểm %, ngoài Nhà nước tăng 7,1 điểm % → Sai." }
      ],
      p3: [
        { id:"S3-1", cd:"Dân cư – Đô thị", q:"Năm 2023, nước ta có diện tích 331 345 km², số dân 100,3 triệu người. Tính mật độ dân số nước ta năm 2023 <i>(làm tròn kết quả đến hàng đơn vị của người/km²)</i>.", a:"303", dv:"người/km²",
          gt:"100 300 000 ÷ 331 345 ≈ 302,7 → 303 người/km²." },
        { id:"S3-2", cd:"Dân cư – Đô thị", q:"Năm 2023, nước ta có 100,3 triệu người, trong đó số dân thành thị là 38,2 triệu người. Tính tỉ lệ dân thành thị của nước ta năm 2023 <i>(làm tròn kết quả đến số thập phân thứ nhất của %)</i>.", a:"38,1", dv:"%",
          gt:"38,2 ÷ 100,3 × 100 ≈ 38,09 → 38,1%." },
        { id:"S3-3", cd:"Nông – lâm – thuỷ sản", q:"Năm 2023, diện tích lúa của nước ta là 7 118,9 nghìn ha, sản lượng lúa là 43 497,6 nghìn tấn. Tính năng suất lúa của nước ta năm 2023 <i>(làm tròn kết quả đến số thập phân thứ nhất của tạ/ha)</i>.", a:"61,1", dv:"tạ/ha",
          gt:"43 497,6 ÷ 7 118,9 ≈ 6,110 tấn/ha = 61,1 tạ/ha." },
        { id:"S3-4", cd:"Nông – lâm – thuỷ sản", q:"Sản lượng thuỷ sản khai thác của nước ta năm 2010 là 2 414,4 nghìn tấn, năm 2021 là 3 937,1 nghìn tấn. Lấy năm 2010 = 100%, tính tốc độ tăng trưởng sản lượng thuỷ sản khai thác năm 2021 <i>(làm tròn kết quả đến hàng đơn vị của %)</i>.", a:"163", dv:"%",
          gt:"3 937,1 ÷ 2 414,4 × 100 ≈ 163,07 → 163%." }
      ]
    }
  }
};
