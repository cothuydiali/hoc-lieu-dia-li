/* =========================================================
   TRẮC NGHIỆM BÀI 17. VẤN ĐỀ DẦU KHÍ CỦA KHU VỰC TÂY NAM Á – ĐỊA LÍ 11 (Kết nối tri thức)
   Số liệu và đáp án đối chiếu SGK tr. 79–80; số liệu thế giới và từng nước: Tập đoàn dầu khí BP.
   ---------------------------------------------------------
   Cách sửa đáp án:
   - Phần I:   a = số thứ tự phương án đúng (0 = A, 1 = B, 2 = C, 3 = D)
   - Phần II:  mỗi ý có a: true (Đúng) hoặc false (Sai)
   - Phần III: a = đáp số (viết dấu phẩy hay dấu chấm đều được)
   ========================================================= */

const BAI = {
  id: "dia11-b17-dau-khi-tay-nam-a",
  tieuDe: "Trắc nghiệm Bài 17. Dầu khí của khu vực Tây Nam Á",
  moTa: "40 câu theo cấu trúc đề mới: nhiều lựa chọn · đúng/sai · trả lời ngắn",
  // Đề luyện lấy ngẫu nhiên, đúng cấu trúc đề kiểm tra
  deLuyen: { p1: 12, p2: 2, p3: 4 },

  onNhanh: [
    { cd: "Tài nguyên dầu khí", video: "https://youtu.be/PKLyj98l3Rs", y: [
      "Năm 2020: dầu mỏ 113,2 tỉ tấn (46,3% thế giới), khí tự nhiên 75,8 nghìn tỉ m³ (40,3% thế giới), đều lớn nhất thế giới.",
      "Tập trung quanh vịnh Péc-xích. Dầu mỏ: A-rập Xê-út, I-ran, I-rắc, Cô-oét, Các Tiểu vương quốc A-rập Thống nhất. Khí tự nhiên: I-ran, Ca-ta."
    ]},
    { cd: "Khai thác, xuất khẩu", video: "", y: [
      "Dầu mỏ: khai thác 1 297,3 triệu tấn (31,1% thế giới), xuất khẩu 874,9 triệu tấn (41,5% thế giới).",
      "Khí tự nhiên: khai thác 686,6 tỉ m³, xuất khẩu 134,6 tỉ m³.",
      "Khoảng 67% dầu mỏ khai thác được dành cho xuất khẩu; khí tự nhiên chỉ khoảng 20%."
    ]},
    { cd: "Tổ chức, tác động", video: "https://youtu.be/T6ouplEEJ38", y: [
      "OPEC thành lập năm 1960, kiểm soát giá dầu bằng cách điều chỉnh giá và hạn ngạch sản xuất.",
      "GCC ra đời năm 1981, gồm sáu quốc gia ở bán đảo A-ráp.",
      "Vận chuyển dầu qua các tuyến hẹp, nông (Hoóc-mút, Xuy-ê, Biển Đỏ, vịnh Péc-xích) dễ gây tràn dầu."
    ]},
    { cd: "Viết báo cáo", video: "", y: [
      "Thứ tự: tài nguyên (trữ lượng, phân bố), rồi khai thác (sản lượng, phân bố, xuất khẩu).",
      "Mỗi ý cần nhận định, số liệu, giải thích. Số liệu phải có đơn vị, năm và nguồn."
    ]},
    { cd: "Kĩ năng", video: "", y: [
      "Tỉ trọng (%) = bộ phận ÷ tổng × 100.",
      "Đổi đơn vị trước khi tính: 1 tỉ tấn = 1 000 triệu tấn; 1 nghìn tỉ m³ = 1 000 tỉ m³."
    ]}
  ],

  /* ---------------- PHẦN I: 0,25 điểm/câu ---------------- */
  p1: [
    { id:"P1-1", cd:"Tài nguyên dầu khí", q:"Năm 2020, tổng trữ lượng dầu mỏ của khu vực Tây Nam Á là",
      o:["75,8 tỉ tấn.","113,2 tỉ tấn.","244,4 tỉ tấn.","874,9 tỉ tấn."], a:1,
      gt:"Bảng 17, SGK tr. 79. 244,4 tỉ tấn là trữ lượng của cả thế giới." },
    { id:"P1-2", cd:"Tài nguyên dầu khí", q:"Năm 2020, tổng trữ lượng khí tự nhiên của khu vực Tây Nam Á là",
      o:["134,6 nghìn tỉ m³.","686,6 nghìn tỉ m³.","113,2 nghìn tỉ m³.","75,8 nghìn tỉ m³."], a:3,
      gt:"Bảng 17, SGK tr. 79." },
    { id:"P1-3", cd:"Tài nguyên dầu khí", q:"Dầu mỏ ở Tây Nam Á được phát hiện đầu tiên vào năm 1908 tại quốc gia nào?",
      o:["I-ran.","I-rắc.","Cô-oét.","A-rập Xê-út."], a:0,
      gt:"SGK tr. 80: phát hiện đầu tiên ở I-ran, sau đó ở nhiều nơi khác trong khu vực." },
    { id:"P1-4", cd:"Tài nguyên dầu khí", q:"Dầu mỏ và khí tự nhiên của Tây Nam Á tập trung nhiều nhất ở",
      o:["ven Địa Trung Hải.","ven Biển Đen.","quanh vịnh Péc-xích.","phía nam Y-ê-men."], a:2 },
    { id:"P1-5", cd:"Tài nguyên dầu khí", q:"Quốc gia nào sau đây có trữ lượng dầu mỏ lớn nhất khu vực Tây Nam Á (năm 2020)?",
      o:["I-ran.","A-rập Xê-út.","Cô-oét.","Ô-man."], a:1,
      gt:"A-rập Xê-út khoảng 298 tỉ thùng, I-ran 158, Cô-oét 102 tỉ thùng (BP)." },
    { id:"P1-6", cd:"Tài nguyên dầu khí", q:"Hai quốc gia có trữ lượng khí tự nhiên lớn nhất khu vực Tây Nam Á là",
      o:["Cô-oét và I-rắc.","Thổ Nhĩ Kỳ và Y-ê-men.","A-rập Xê-út và Ô-man.","I-ran và Ca-ta."], a:3,
      gt:"I-ran 32,1 và Ca-ta 24,7 nghìn tỉ m³ (BP, 2020), đứng thứ hai và thứ ba thế giới." },
    { id:"P1-7", cd:"Tài nguyên dầu khí", q:"So với thế giới, trữ lượng dầu mỏ của khu vực Tây Nam Á (năm 2020) chiếm",
      o:["gần một nửa.","khoảng một phần mười.","khoảng một phần năm.","hơn ba phần tư."], a:0,
      gt:"113,2 ÷ 244,4 × 100 ≈ 46,3%." },
    { id:"P1-8", cd:"Tài nguyên dầu khí", q:"Theo SGK, dầu mỏ càng trở nên quan trọng từ đầu thế kỉ XX vì",
      o:["các nước ngừng sử dụng than đá.","khí tự nhiên đã cạn kiệt.","các phương tiện dùng nhiên liệu như xe hơi trở nên phổ biến.","nông nghiệp cần nhiều phân bón hơn."], a:2,
      gt:"SGK tr. 80: phát hiện dầu mỏ cùng thời điểm với việc phổ biến các phương tiện dùng nhiên liệu như xe hơi." },

    { id:"P1-9", cd:"Khai thác, xuất khẩu", q:"Năm 2020, sản lượng dầu mỏ khai thác của khu vực Tây Nam Á là",
      o:["874,9 triệu tấn.","686,6 triệu tấn.","1 297,3 triệu tấn.","4 165,1 triệu tấn."], a:2,
      gt:"Bảng 17, SGK tr. 79. 4 165,1 triệu tấn là sản lượng của cả thế giới." },
    { id:"P1-10", cd:"Khai thác, xuất khẩu", q:"Quốc gia khai thác nhiều dầu mỏ nhất khu vực Tây Nam Á năm 2020 là",
      o:["I-rắc.","I-ran.","Ca-ta.","A-rập Xê-út."], a:3,
      gt:"A-rập Xê-út khai thác 519,6 triệu tấn, khoảng 40% sản lượng của khu vực (BP)." },
    { id:"P1-11", cd:"Khai thác, xuất khẩu", q:"Dầu mỏ của khu vực Tây Nam Á được xuất khẩu chủ yếu dưới dạng",
      o:["dầu thô.","nhựa tổng hợp.","xăng thành phẩm.","phân bón."], a:0 },
    { id:"P1-12", cd:"Khai thác, xuất khẩu", q:"Từ nơi khai thác, dầu mỏ của Tây Nam Á được chuyển tới các cảng xuất khẩu chủ yếu bằng",
      o:["đường hàng không.","đường ống.","đường sông.","đường sắt cao tốc."], a:1 },
    { id:"P1-13", cd:"Khai thác, xuất khẩu", q:"Nhận xét nào sau đây đúng với bảng 17 về dầu mỏ của Tây Nam Á năm 2020?",
      o:["Xuất khẩu nhiều hơn khai thác.","Toàn bộ dầu khai thác được dùng trong khu vực.","Phần lớn dầu khai thác được dành cho xuất khẩu.","Lượng xuất khẩu chưa bằng một nửa lượng khai thác."], a:2,
      gt:"874,9 ÷ 1 297,3 × 100 ≈ 67%." },
    { id:"P1-14", cd:"Khai thác, xuất khẩu", q:"Tỉ lệ xuất khẩu so với khai thác của khí tự nhiên thấp hơn dầu mỏ chủ yếu do",
      o:["khí tự nhiên không có giá trị kinh tế.","khí khó vận chuyển hơn và được dùng nhiều trong khu vực.","các nước cấm bán khí tự nhiên ra nước ngoài.","trữ lượng khí tự nhiên của khu vực rất ít."], a:1,
      gt:"Khí cần đường ống hoặc phải hoá lỏng; các nước trong khu vực dùng nhiều khí để phát điện, lọc nước biển." },
    { id:"P1-15", cd:"Khai thác, xuất khẩu", q:"Điều kiện nào sau đây giúp Tây Nam Á khai thác được nhiều dầu mỏ?",
      o:["Trữ lượng lớn, nhiều mỏ gần cảng.","Khí hậu ôn hoà, mưa nhiều.","Địa hình hoàn toàn bằng phẳng.","Mạng lưới sông ngòi dày đặc."], a:0 },
    { id:"P1-16", cd:"Khai thác, xuất khẩu", q:"Dựa vào hình 16.3, nhóm nước nào sau đây có kí hiệu khai thác dầu mỏ?",
      img:"img/h16-3-cong-nghiep.jpg",
      o:["Gru-di-a, Li-băng.","Síp, I-xra-en.","Y-ê-men, Gioóc-đa-ni.","I-rắc, Cô-oét."], a:3,
      gt:"Kí hiệu khai thác dầu mỏ có ở I-rắc, I-ran, Cô-oét, A-rập Xê-út, Các Tiểu vương quốc A-rập Thống nhất, Ô-man..." },

    { id:"P1-17", cd:"Tổ chức, tác động", q:"Tổ chức các nước xuất khẩu dầu mỏ có tên viết tắt là",
      o:["ASEAN.","GCC.","OPEC.","WTO."], a:2 },
    { id:"P1-18", cd:"Tổ chức, tác động", q:"OPEC kiểm soát giá dầu bằng cách",
      o:["điều chỉnh giá dầu và hạn ngạch sản xuất.","cấm các nước khác khai thác dầu.","mua lại toàn bộ dầu của thế giới.","bỏ thuế nhập khẩu xăng dầu."], a:0,
      gt:"SGK tr. 80." },
    { id:"P1-19", cd:"Tổ chức, tác động", q:"Hội đồng Hợp tác Vùng Vịnh (GCC) gồm sáu quốc gia ở",
      o:["bán đảo Tiểu Á.","bán đảo A-ráp.","vùng Cáp-ca.","ven Địa Trung Hải."], a:1,
      gt:"A-rập Xê-út, Các Tiểu vương quốc A-rập Thống nhất, Ba-ranh, Cô-oét, Ô-man và Ca-ta." },
    { id:"P1-20", cd:"Tổ chức, tác động", q:"Tàu chở dầu qua eo biển Hoóc-mút, kênh Xuy-ê có nguy cơ gây tràn dầu cao chủ yếu do",
      o:["nước biển ở đây rất ấm.","tuyến đường quá dài.","không có cảng biển nào gần đó.","tuyến đường hẹp và nông, dễ va chạm, mắc cạn."], a:3,
      gt:"SGK tr. 80." },
    { id:"P1-21", cd:"Tổ chức, tác động", q:"Hạn chế lớn nhất của nền kinh tế dựa nhiều vào dầu khí là",
      o:["không thu được ngoại tệ.","không cần lao động nước ngoài.","tăng trưởng phụ thuộc vào biến động giá dầu.","không thể phát triển giao thông."], a:2 },
    { id:"P1-22", cd:"Viết báo cáo", q:"Theo gợi ý của SGK, phần “Đặc điểm tài nguyên dầu mỏ và khí tự nhiên” gồm các ý",
      o:["trữ lượng, phân bố.","sản lượng, xuất khẩu.","giá dầu, đối tác.","dân cư, lao động."], a:0,
      gt:"SGK tr. 79. Sản lượng khai thác, phân bố, xuất khẩu thuộc phần 2." },
    { id:"P1-23", cd:"Viết báo cáo", q:"Khi dẫn một số liệu trong báo cáo, em cần ghi kèm",
      o:["tên người đánh máy.","đơn vị, năm và nguồn.","số trang của báo cáo.","màu sắc của biểu đồ."], a:1 },
    { id:"P1-24", cd:"Viết báo cáo", q:"Để so sánh sản lượng dầu mỏ của năm nước Tây Nam Á trong cùng năm 2020, dạng biểu đồ thích hợp nhất là",
      o:["biểu đồ đường.","biểu đồ miền.","biểu đồ kết hợp.","biểu đồ cột."], a:3,
      gt:"So sánh giá trị của nhiều đối tượng trong một năm: dùng biểu đồ cột (hoặc thanh ngang)." }
  ],

  /* ---------------- PHẦN II: tối đa 1 điểm/câu ---------------- */
  p2: [
    { id:"P2-1", cd:"Khai thác, xuất khẩu", q:`Cho bảng số liệu: TRỮ LƯỢNG VÀ TÌNH HÌNH SẢN XUẤT DẦU MỎ, KHÍ TỰ NHIÊN CỦA KHU VỰC TÂY NAM Á NĂM 2020
      <table><tr><th></th><th>Tổng trữ lượng</th><th>Sản lượng khai thác</th><th>Sản lượng xuất khẩu</th></tr>
      <tr><td>Dầu mỏ</td><td>113,2 tỉ tấn</td><td>1 297,3 triệu tấn</td><td>874,9 triệu tấn</td></tr>
      <tr><td>Khí tự nhiên</td><td>75,8 nghìn tỉ m³</td><td>686,6 tỉ m³</td><td>134,6 tỉ m³</td></tr></table>
      <i>(Nguồn: Tập đoàn dầu khí BP, 2022)</i>`,
      y:[ { t:"Khoảng hai phần ba sản lượng dầu mỏ khai thác được dành cho xuất khẩu.", a:true },
          { t:"Phần lớn khí tự nhiên khai thác được dành cho xuất khẩu.", a:false },
          { t:"Nếu giữ mức khai thác năm 2020, trữ lượng dầu mỏ đã biết đủ dùng trong khoảng 87 năm.", a:true },
          { t:"Có thể cộng trực tiếp sản lượng dầu mỏ và khí tự nhiên trong bảng để có tổng sản lượng dầu khí.", a:false } ],
      gt:"a) 874,9 ÷ 1 297,3 ≈ 67%. b) Sai: 134,6 ÷ 686,6 ≈ 20%. c) 113 200 ÷ 1 297,3 ≈ 87 năm. d) Sai: hai loại khác đơn vị (tấn và m³)." },
    { id:"P2-2", cd:"Kĩ năng", q:`Cho bảng số liệu: DẦU MỎ CỦA KHU VỰC TÂY NAM Á VÀ THẾ GIỚI NĂM 2020
      <table><tr><th></th><th>Trữ lượng (tỉ tấn)</th><th>Khai thác (triệu tấn)</th><th>Xuất khẩu (triệu tấn)</th></tr>
      <tr><td>Tây Nam Á</td><td>113,2</td><td>1 297,3</td><td>874,9</td></tr>
      <tr><td>Thế giới</td><td>244,4</td><td>4 165,1</td><td>2 108,6</td></tr></table>
      <i>(Nguồn: Tập đoàn dầu khí BP)</i>`,
      y:[ { t:"Tỉ trọng của Tây Nam Á trong trữ lượng cao hơn tỉ trọng trong sản lượng khai thác.", a:true },
          { t:"Tây Nam Á chiếm hơn một nửa lượng dầu mỏ xuất khẩu của thế giới.", a:false },
          { t:"Tỉ lệ xuất khẩu so với khai thác của Tây Nam Á cao hơn mức chung của thế giới.", a:true },
          { t:"Biểu đồ tròn thích hợp để thể hiện tỉ trọng của Tây Nam Á trong trữ lượng dầu mỏ thế giới.", a:true } ],
      gt:"a) 46,3% so với 31,1%. b) Sai: 41,5%. c) Tây Nam Á khoảng 67%, thế giới khoảng 51%." },
    { id:"P2-3", cd:"Khai thác, xuất khẩu", q:`Cho bảng số liệu: SẢN LƯỢNG DẦU MỎ CỦA MỘT SỐ NƯỚC TÂY NAM Á NĂM 2020 (triệu tấn)
      <table><tr><th>Nước</th><th>A-rập Xê-út</th><th>I-rắc</th><th>CTVQ A-rập Thống nhất</th><th>I-ran</th><th>Cô-oét</th></tr>
      <tr><td>Sản lượng</td><td>519,6</td><td>202,0</td><td>165,6</td><td>142,7</td><td>130,1</td></tr></table>
      <i>(Nguồn: Tập đoàn dầu khí BP. Toàn khu vực: 1 297,3 triệu tấn)</i>`,
      y:[ { t:"Sản lượng của A-rập Xê-út lớn hơn tổng sản lượng của I-rắc và Các Tiểu vương quốc A-rập Thống nhất.", a:true },
          { t:"I-ran có trữ lượng đứng thứ hai khu vực nên sản lượng cũng đứng thứ hai.", a:false },
          { t:"Năm nước trong bảng chiếm gần 90% sản lượng dầu mỏ của khu vực.", a:true },
          { t:"Biểu đồ đường là dạng thích hợp nhất để so sánh sản lượng của năm nước.", a:false } ],
      gt:"a) 202,0 + 165,6 = 367,6 < 519,6. b) Sai: I-ran đứng thứ tư trong bảng. c) 1 160,0 ÷ 1 297,3 ≈ 89,4%. d) Sai: nên dùng biểu đồ cột." },
    { id:"P2-4", cd:"Tổ chức, tác động", q:`Đọc thông tin sau: “Năm 1960, một nhóm các quốc gia sản xuất dầu mỏ, bao gồm I-ran, I-rắc, A-rập Xê-út và Cô-oét đã thành lập một tổ chức để điều phối chính sách bán các sản phẩm xăng dầu có tên gọi là Tổ chức các nước xuất khẩu dầu mỏ (OPEC). Mục đích của OPEC là giúp các thành viên kiểm soát giá dầu trên toàn thế giới bằng cách điều chỉnh giá dầu và hạn ngạch sản xuất.” <i>(SGK Địa lí 11, tr. 80)</i>`,
      y:[ { t:"Bốn nước Tây Nam Á có tên trong đoạn thông tin tham gia thành lập OPEC.", a:true },
          { t:"Khi OPEC giảm hạn ngạch sản xuất, giá dầu thế giới có xu hướng tăng.", a:true },
          { t:"Ca-ta là một trong các nước thành lập OPEC năm 1960.", a:false },
          { t:"Đến nay Ca-ta vẫn là thành viên của OPEC.", a:false } ],
      gt:"b) Nguồn cung giảm trong khi nhu cầu chưa đổi thì giá có xu hướng tăng. c) Sai: Ca-ta gia nhập năm 1961. d) Sai: Ca-ta rời OPEC từ tháng 1/2019." },
    { id:"P2-5", cd:"Tổ chức, tác động", q:`Đọc thông tin sau: “Việc khai thác và vận chuyển dầu luôn tiềm ẩn nguy cơ tràn dầu… Nhiều tàu chở dầu hoạt động ở các tuyến đường thuỷ hẹp và nông như Biển Đỏ, kênh Xuy-ê, vịnh Péc-xích và eo biển Hoóc-mút có nguy cơ tràn dầu do va chạm hoặc mắc cạn.” <i>(SGK Địa lí 11, tr. 80)</i>`,
      y:[ { t:"Tràn dầu gây hại cho sinh vật biển, nghề cá và du lịch.", a:true },
          { t:"Eo biển Hoóc-mút là lối ra bằng đường biển của vịnh Péc-xích.", a:true },
          { t:"Kênh Xuy-ê nối Biển Đỏ với Biển Đen.", a:false },
          { t:"Chỉ cần dùng đường ống thay tàu biển là không còn nguy cơ ô nhiễm do dầu.", a:false } ],
      gt:"c) Sai: kênh Xuy-ê nối Biển Đỏ với Địa Trung Hải. d) Sai: đường ống vẫn có thể rò rỉ, việc khai thác cũng có thể gây tràn dầu." },
    { id:"P2-6", cd:"Viết báo cáo", q:`Trong báo cáo, một nhóm viết: “Tây Nam Á có 113,2 triệu tấn dầu mỏ, chiếm gần một nửa trữ lượng thế giới.”`,
      y:[ { t:"Câu văn có lỗi về đơn vị của số liệu.", a:true },
          { t:"Nhóm nên bổ sung năm và nguồn của số liệu.", a:true },
          { t:"Ý này thuộc phần “Việc khai thác dầu mỏ và khí tự nhiên”.", a:false },
          { t:"Nếu số liệu do công cụ AI đưa ra thì không cần kiểm tra lại.", a:false } ],
      gt:"a) Đúng là 113,2 tỉ tấn. c) Sai: trữ lượng thuộc phần đặc điểm tài nguyên. d) Sai: luôn đối chiếu với SGK hoặc nguồn gốc." }
  ],

  /* ---------------- PHẦN III: 0,25 điểm/câu ---------------- */
  p3: [
    { id:"P3-1", cd:"Kĩ năng", q:"Năm 2020, trữ lượng dầu mỏ của Tây Nam Á là 113,2 tỉ tấn, của thế giới là 244,4 tỉ tấn. Tây Nam Á chiếm bao nhiêu % <i>(làm tròn đến một chữ số thập phân)</i>?", a:"46,3", dv:"%",
      gt:"113,2 ÷ 244,4 × 100 ≈ 46,3%." },
    { id:"P3-2", cd:"Kĩ năng", q:"Năm 2020, trữ lượng khí tự nhiên của Tây Nam Á là 75,8 nghìn tỉ m³, của thế giới là 188,1 nghìn tỉ m³. Tây Nam Á chiếm bao nhiêu % <i>(làm tròn đến một chữ số thập phân)</i>?", a:"40,3", dv:"%",
      gt:"75,8 ÷ 188,1 × 100 ≈ 40,3%." },
    { id:"P3-3", cd:"Kĩ năng", q:"Năm 2020, thế giới khai thác 4 165,1 triệu tấn dầu mỏ, trong đó Tây Nam Á khai thác 1 297,3 triệu tấn. Tây Nam Á chiếm bao nhiêu % <i>(làm tròn đến một chữ số thập phân)</i>?", a:"31,1", dv:"%",
      gt:"1 297,3 ÷ 4 165,1 × 100 ≈ 31,1%." },
    { id:"P3-4", cd:"Kĩ năng", q:"Năm 2020, thế giới xuất khẩu 2 108,6 triệu tấn dầu thô, trong đó Tây Nam Á xuất khẩu 874,9 triệu tấn. Tây Nam Á chiếm bao nhiêu % <i>(làm tròn đến một chữ số thập phân)</i>?", a:"41,5", dv:"%",
      gt:"874,9 ÷ 2 108,6 × 100 ≈ 41,5%." },
    { id:"P3-5", cd:"Kĩ năng", q:"Năm 2020, Tây Nam Á khai thác 1 297,3 triệu tấn dầu mỏ và xuất khẩu 874,9 triệu tấn. Lượng dầu không xuất khẩu là bao nhiêu triệu tấn <i>(làm tròn đến hàng đơn vị)</i>?", a:"422", dv:"triệu tấn",
      gt:"1 297,3 − 874,9 = 422,4 → 422 triệu tấn." },
    { id:"P3-6", cd:"Kĩ năng", q:"Năm 2020, Tây Nam Á khai thác 686,6 tỉ m³ khí tự nhiên và xuất khẩu 134,6 tỉ m³. Lượng xuất khẩu bằng bao nhiêu % lượng khai thác <i>(làm tròn đến hàng đơn vị)</i>?", a:"20", dv:"%",
      gt:"134,6 ÷ 686,6 × 100 ≈ 19,6 → 20%." },
    { id:"P3-7", cd:"Kĩ năng", q:"Năm 2020, A-rập Xê-út khai thác 519,6 triệu tấn dầu mỏ, toàn khu vực Tây Nam Á khai thác 1 297,3 triệu tấn. A-rập Xê-út chiếm bao nhiêu % <i>(làm tròn đến hàng đơn vị)</i>?", a:"40", dv:"%",
      gt:"519,6 ÷ 1 297,3 × 100 ≈ 40%." },
    { id:"P3-8", cd:"Kĩ năng", q:"Năm 2020, A-rập Xê-út khai thác 519,6 triệu tấn dầu mỏ, I-rắc khai thác 202,0 triệu tấn. Sản lượng của A-rập Xê-út gấp bao nhiêu lần I-rắc <i>(làm tròn đến một chữ số thập phân)</i>?", a:"2,6", dv:"lần",
      gt:"519,6 ÷ 202,0 ≈ 2,6 lần." },
    { id:"P3-9", cd:"Kĩ năng", q:"Trữ lượng dầu mỏ của Tây Nam Á là 113,2 tỉ tấn, sản lượng khai thác năm 2020 là 1 297,3 triệu tấn. Nếu giữ nguyên mức khai thác này thì trữ lượng đủ dùng trong bao nhiêu năm <i>(làm tròn đến hàng đơn vị)</i>?", a:"87", dv:"năm",
      gt:"113,2 tỉ tấn = 113 200 triệu tấn; 113 200 ÷ 1 297,3 ≈ 87 năm." },
    { id:"P3-10", cd:"Kĩ năng", q:"Năm 2020, trữ lượng khí tự nhiên của I-ran là 32,1 nghìn tỉ m³, của Ca-ta là 24,7 nghìn tỉ m³, của toàn khu vực Tây Nam Á là 75,8 nghìn tỉ m³. Hai nước này chiếm bao nhiêu % trữ lượng của khu vực <i>(làm tròn đến hàng đơn vị)</i>?", a:"75", dv:"%",
      gt:"(32,1 + 24,7) ÷ 75,8 × 100 ≈ 74,9 → 75%." }
  ]
};
