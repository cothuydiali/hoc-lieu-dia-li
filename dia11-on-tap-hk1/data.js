/* =========================================================
   NGÂN HÀNG CÂU HỎI – ÔN TẬP HỌC KÌ 1 – ĐỊA LÍ 11 (2026-2027)
   Nguồn: "IN 26-27 ÔN TẬP HỌC KÌ 1 L11.docx" của cô Thủy.
   Đáp án đã đối chiếu với file ĐÁP ÁN của cô (19/12/2026)
   ---------------------------------------------------------
   Cách sửa đáp án:
   - Phần I:   a = số thứ tự phương án đúng (0 = A, 1 = B, 2 = C, 3 = D)
   - Phần II:  mỗi ý có a: true (Đúng) hoặc false (Sai)
   - Phần III: a = đáp số (viết dấu phẩy hay dấu chấm đều được)
   ========================================================= */

const BAI = {
  id: "dia11-on-tap-hk1",
  tieuDe: "Ôn tập học kì 1 – Địa lí 11",
  moTa: "Mỹ La-tinh · Liên minh châu Âu · Đông Nam Á · ASEAN · Kĩ năng bảng số liệu, biểu đồ",
  // Cấu trúc "Đề luyện" lấy ngẫu nhiên, đúng ma trận đề cuối kì của trường
  deLuyen: { p1: 12, p2: 2, p3: 4 },

  // Ôn nhanh kiến thức (video: dán link YouTube hoặc tên file .mp4 trong thư mục video/ khi có)
  onNhanh: [
    { cd: "Mỹ La-tinh", video: "", y: [
      "Lãnh thổ trải dài trên nhiều vĩ độ → nhiều đới, kiểu khí hậu; Amazon thuộc khí hậu xích đạo, rừng mưa nhiệt đới lớn nhất thế giới.",
      "Hoang mạc A-ta-ca-ma là nơi khô hạn nhất khu vực.",
      "Tỉ lệ dân thành thị rất cao (khoảng 81% năm 2020) nhưng đô thị hoá tự phát → thất nghiệp, thiếu nhà ở, khu ổ chuột."
    ]},
    { cd: "EU", video: "", y: [
      "Thị trường chung: tự do lưu thông hàng hoá, con người, dịch vụ, tiền vốn.",
      "Đồng Ơ-rô (1999): tăng sức cạnh tranh, xoá rủi ro chuyển đổi tiền tệ; không phải mọi thành viên đều dùng Ơ-rô.",
      "Các cơ quan chính: Hội đồng châu Âu, Nghị viện châu Âu, Hội đồng EU, Uỷ ban châu Âu, Toà án công lí, Ngân hàng trung ương châu Âu."
    ]},
    { cd: "Đông Nam Á", video: "", y: [
      "11 quốc gia; giáp Thái Bình Dương và Ấn Độ Dương; cầu nối lục địa Á – Âu với Ô-xtrây-li-a.",
      "Biển đảo: nhiều đồi núi, núi lửa (vành đai lửa Thái Bình Dương); khí hậu nóng ẩm, đất phong phú → nông nghiệp nhiệt đới, lúa nước.",
      "Dân số đông, tập trung ở đồng bằng châu thổ, ven biển; cơ cấu kinh tế: giảm khu vực I, tăng khu vực II và III."
    ]},
    { cd: "ASEAN", video: "", y: [
      "Thành lập năm 1967 (Băng Cốc); Việt Nam gia nhập năm 1995.",
      "Mục tiêu: hợp tác kinh tế, văn hoá, giữ hoà bình, ổn định khu vực."
    ]},
    { cd: "Kĩ năng", video: "", y: [
      "Tỉ trọng (%) = bộ phận ÷ tổng × 100. Mật độ dân số = số dân ÷ diện tích.",
      "Cán cân xuất nhập khẩu = xuất khẩu − nhập khẩu (dương: xuất siêu, âm: nhập siêu).",
      "Chọn biểu đồ: cơ cấu 1 năm → tròn; tốc độ tăng trưởng, nhiều năm → đường; so sánh quy mô → cột; 2 đại lượng khác đơn vị → kết hợp."
    ]}
  ],

  /* ---------------- PHẦN I: 0,25 điểm/câu ---------------- */
  p1: [
    { id:"P1-1", cd:"EU", q:"Liên minh châu Âu được thành lập <b>không</b> nhằm mục đích nào sau đây?",
      o:["Lưu thông hàng hóa.","Lưu thông con người.","Lưu thông vũ khí hạt nhân.","Lưu thông tiền vốn."], a:2,
      gt:"Thị trường chung EU gồm 4 tự do lưu thông: hàng hoá, con người, dịch vụ, tiền vốn." },
    { id:"P1-2", cd:"EU", q:"Nhiều vấn đề về kinh tế và chính trị ở các quốc gia châu Âu <b>không</b> phải do",
      o:["Chính phủ các nước đưa ra quyết định.","Hội đồng châu Âu quyết định.","Ủy ban Liên minh châu Âu quyết định.","Hội đồng bộ trưởng EU quyết định."], a:0,
      gt:"Nhiều vấn đề quan trọng do các cơ quan chung của EU quyết định, không do chính phủ từng nước." },
    { id:"P1-3", cd:"EU", q:"Việc sử dụng đồng tiền chung (Ơ-rô) trong EU có vai trò",
      o:["nâng cao sức cạnh tranh của thị trường chung châu Âu.","làm tăng rủi ro khi chuyển đổi tiền tệ.","làm cho việc chuyển giao vốn trong EU trở nên khó khăn hơn.","công tác kế toán của các doanh nghiệp đa quốc gia trở nên phức tạp."], a:0,
      gt:"Ơ-rô xoá rủi ro chuyển đổi tiền tệ, thuận lợi chuyển vốn, nâng sức cạnh tranh." },
    { id:"P1-4", cd:"Đông Nam Á", q:"Đông Nam Á tiếp giáp với các đại dương nào sau đây?",
      o:["Thái Bình Dương và Ấn Độ Dương.","Đại Tây Dương và Nam Đại Dương.","Ấn Độ Dương và Đại Tây Dương.","Ấn Độ Dương và Bắc Băng Dương."], a:0 },
    { id:"P1-5", cd:"Đông Nam Á", q:"Đông Nam Á là cầu nối lục địa",
      o:["Á - Âu với lục địa Ô-xtrây-li-a.","Phi với lục địa Ô-xtrây-li-a.","Nam Mĩ với lục địa Ô-xtrây-li-a.","Phi với lục địa Á - Âu."], a:0 },
    { id:"P1-6", cd:"Đông Nam Á", q:"Khu vực Đông Nam Á bao gồm có",
      o:["12 quốc gia.","11 quốc gia.","10 quốc gia.","13 quốc gia."], a:1 },
    { id:"P1-7", cd:"Đông Nam Á", q:"Cây trồng truyền thống và quan trọng ở các nước Đông Nam Á là",
      o:["hồ tiêu.","lúa nước.","cà phê.","cao su."], a:1 },
    { id:"P1-8", cd:"Đông Nam Á", q:"Quốc gia nào sau đây ở khu vực Đông Nam Á <b>không</b> tiếp giáp với biển?",
      o:["Bru-nây.","Lào.","Đông Ti-mo.","Thái Lan."], a:1 },
    { id:"P1-9", cd:"ASEAN", q:"Việt Nam chính thức gia nhập ASEAN vào năm",
      o:["1967.","1984.","1995.","1997."], a:2 },
    { id:"P1-10", cd:"ASEAN", q:"Hiệp hội các nước Đông Nam Á được thành lập vào thời gian nào sau đây?",
      o:["1967.","1977.","1995.","1997."], a:0 },
    { id:"P1-11", cd:"Đông Nam Á", q:"Khu vực Đông Nam Á có điều kiện tự nhiên nào sau đây thuận lợi để phát triển nền nông nghiệp nhiệt đới?",
      o:["Khí hậu nóng ẩm, hệ đất trồng phong phú, mạng lưới sông ngòi dày đặc.","Vùng biển rộng lớn giàu tiềm năng, tài nguyên biển giàu có khoáng sản.","Hoạt động của gió mùa với một mùa đông lạnh, khí hậu phân hóa đa dạng.","Địa hình đồi núi chiếm ưu thế nhưng chủ yếu đồi núi thấp, nhiều sông lớn."], a:0 },
    { id:"P1-12", cd:"Đông Nam Á", q:"Biểu hiện nào sau đây chứng tỏ dân cư ở Đông Nam Á phân bố không đều?",
      o:["Dân cư tập trung đông ở Đông Nam Á lục địa, thưa ở Đông Nam Á biển đảo.","Mật độ dân số cao hơn mức trung bình của toàn thế giới và ở một số khu vực.","Dân cư tập trung đông ở đồng bằng châu thổ của các sông lớn, vùng ven biển.","Dân cư thưa thớt ở một số vùng đất đỏ badan, đặc biệt là ở Việt Nam và Lào."], a:2 },
    { id:"P1-13", cd:"Đông Nam Á", q:"Khu vực Đông Nam Á biển đảo có dạng địa hình chủ yếu nào sau đây?",
      o:["Đồng bằng rộng lớn.","Núi và cao nguyên.","Các thung lũng rộng.","Đồi núi và núi lửa."], a:3 },
    { id:"P1-14", cd:"Đông Nam Á", q:"Khó khăn về tự nhiên của khu vực Đông Nam Á trong phát triển kinh tế là",
      o:["có địa hình núi hiểm trở.","không có đồng bằng lớn.","lượng mưa trong năm nhỏ.","xuất hiện nhiều thiên tai."], a:3 },
    { id:"P1-15", cd:"Đông Nam Á", q:"Cơ cấu kinh tế ở các nước Đông Nam Á đang có sự thay đổi theo xu hướng nào dưới đây?",
      o:["Tăng tỉ trọng khu vực I, giảm tỉ trọng khu vực II và III.","Tăng tỉ trọng khu vực II, giảm tỉ trọng khu vực I và III.","Giảm tỉ trọng khu vực I, tăng tỉ trọng khu vực III và II.","Giảm tỉ trọng khu vực I và II, giảm tỉ trọng khu vực III."], a:2 },
    { id:"P1-16", cd:"Kĩ năng", q:`Cho bảng số liệu: TỈ LỆ DÂN THÀNH THỊ KHU VỰC MỸ LA-TINH QUA CÁC NĂM
      <table><tr><th>Năm</th><th>1950</th><th>1960</th><th>1970</th><th>1980</th><th>1990</th><th>2000</th><th>2010</th><th>2020</th></tr>
      <tr><td>Tỉ lệ (%)</td><td>40,0</td><td>49,5</td><td>57,3</td><td>64,5</td><td>70,5</td><td>75,3</td><td>78,4</td><td>81,1</td></tr></table>
      Loại biểu đồ nào sau đây thích hợp nhất thể hiện tỉ lệ dân thành thị khu vực Mỹ La-tinh qua các năm?`,
      o:["Kết hợp.","Đường.","Tròn.","Cột."], a:3, gt:"Theo đáp án của tổ: biểu đồ cột (thể hiện tỉ lệ của một đối tượng qua các năm)." },
    { id:"P1-17", cd:"Kĩ năng", q:`Cho bảng số liệu: TỐC ĐỘ TĂNG GDP CỦA KHU VỰC MỸ LA-TINH, GIAI ĐOẠN 1961 – 2020
      <table><tr><th>Năm</th><th>1961</th><th>1980</th><th>2000</th><th>2010</th><th>2020</th></tr>
      <tr><td>Tốc độ tăng GDP (%)</td><td>6,2</td><td>6,7</td><td>3,6</td><td>6,4</td><td>-6,7</td></tr></table>
      Để thể hiện tốc độ tăng GDP của khu vực Mỹ La-tinh giai đoạn 1961 – 2020, có thể vẽ được loại biểu đồ nào sau đây?`,
      o:["Cột, tròn.","Cột, đường.","Miền, đường.","Đường, tròn."], a:1 },
    { id:"P1-18", cd:"Kĩ năng", q:`Cho bảng số liệu: TỈ LỆ GIA TĂNG DÂN SỐ TỰ NHIÊN CỦA CHÂU LỤC VÀ THẾ GIỚI NĂM 2017
      <table><tr><th></th><th>Thế giới</th><th>Châu Phi</th><th>Châu Mỹ</th><th>Châu Á</th><th>Châu Âu</th><th>Châu Đại Dương</th></tr>
      <tr><td>Tỉ lệ (%)</td><td>1,2</td><td>2,6</td><td>0,8</td><td>1,1</td><td>0,0</td><td>0,9</td></tr></table>
      Để thể hiện tỉ lệ gia tăng dân số tự nhiên của châu lục và thế giới năm 2017, biểu đồ nào sau đây thích hợp nhất?`,
      o:["Cột.","Đường.","Tròn.","Miền."], a:0, gt:"So sánh nhiều đối tượng trong 1 năm → cột." },
    { id:"P1-19", cd:"Kĩ năng", q:`Cho bảng số liệu: TỔNG SẢN PHẨM TRONG NƯỚC THEO GIÁ HIỆN HÀNH CỦA CÁC NHÓM NƯỚC (tỉ USD)
      <table><tr><th>Năm</th><th>2010</th><th>2013</th><th>2014</th><th>2016</th></tr>
      <tr><td>Thu nhập thấp</td><td>293</td><td>383</td><td>413</td><td>404</td></tr>
      <tr><td>Thu nhập trung bình</td><td>20 459</td><td>27 278</td><td>28 293</td><td>26 897</td></tr>
      <tr><td>Thu nhập cao</td><td>45 207</td><td>49 346</td><td>50 360</td><td>48 561</td></tr></table>
      Để thể hiện <b>tốc độ tăng trưởng</b> GDP của các nhóm nước trên qua các năm, biểu đồ nào sau đây thích hợp nhất?`,
      o:["Cột.","Đường.","Tròn.","Miền."], a:1, gt:"Từ khoá “tốc độ tăng trưởng” → biểu đồ đường." },
    { id:"P1-20", cd:"Kĩ năng", q:`Cho bảng số liệu: QUY MÔ GDP CỦA MỘT SỐ QUỐC GIA, NĂM 2021
      <table><tr><th>Quốc gia</th><th>Ca-na-đa</th><th>CHLB Đức</th><th>Bra-xin</th><th>In-đô-nê-xi-a</th></tr>
      <tr><td>GDP (tỉ USD)</td><td>1 990,9</td><td>4 223,1</td><td>1 609,0</td><td>1 186,1</td></tr></table>
      Để thể hiện quy mô GDP của một số quốc gia năm 2021, biểu đồ nào sau đây thích hợp nhất?`,
      o:["Tròn.","Kết hợp.","Cột.","Miền."], a:2 },
    { id:"P1-21", cd:"Kĩ năng", q:`Cho bảng: TỔNG DÂN SỐ VÀ DÂN SỐ THÀNH THỊ CỦA CHI-LÊ, NĂM 2022 (triệu người)
      <table><tr><td>Tổng dân số</td><td>19,8</td></tr><tr><td>Dân số thành thị</td><td>17,4</td></tr></table>
      Tỉ lệ dân thành thị của Chi-lê năm 2022 là`,
      o:["12,1%.","87,9%.","70,2%.","37,2%."], a:1, gt:"17,4 ÷ 19,8 × 100 ≈ 87,9%." },
    { id:"P1-22", cd:"Đông Nam Á", q:"Đông Nam Á có truyền thống văn hóa phong phú đa dạng là do",
      o:["có dân số đông, nhiều quốc gia.","nằm tiếp giáp giữa các đại dương lớn.","vị trí cầu nối giữa lục địa Á - Âu và lục địa Ô-xtrây-li-a.","là nơi giao thoa của nhiều nền văn hóa lớn."], a:3 },
    { id:"P1-23", cd:"Đông Nam Á", q:"Điều kiện tự nhiên thuận lợi để phát triển nền nông nghiệp nhiệt đới ở Đông Nam Á là",
      o:["Khí hậu nóng ẩm, hệ đất trồng phong phú, mạng lưới sông ngòi dày đặc.","Vùng biển rộng lớn giàu tiềm năng (trừ Lào).","Hoạt động của gió mùa với một mùa đông lạnh thực sự.","Địa hình đồi núi chiếm ưu thế và có sự phân hóa của khí hậu."], a:0 },
    { id:"P1-24", cd:"Đông Nam Á", q:"Tỉ suất gia tăng dân số tự nhiên của nhiều nước Đông Nam Á hiện nay có xu hướng giảm chủ yếu do",
      o:["thực hiện tốt chính sách dân số.","trình độ dân trí được nâng cao.","tâm lí xã hội có nhiều thay đổi.","nông nghiệp cần ít lao động hơn."], a:0 },
    { id:"P1-25", cd:"Đông Nam Á", q:"Đông Nam Á có nhiều núi lửa đang hoạt động do",
      o:["nằm trên đường di cư nhiều loài.","giáp vành đai lửa Thái Bình Dương.","nằm trong vành đai sinh khoáng.","có gió mùa điển hình của châu Á."], a:1, gt:"Núi lửa hình thành ở vùng tiếp giáp các mảng kiến tạo – vành đai lửa Thái Bình Dương. Vành đai sinh khoáng giải thích sự giàu khoáng sản." }
  ],

  /* ------- PHẦN II: Đúng/Sai – đúng 1 ý 0,1đ; 2 ý 0,25đ; 3 ý 0,5đ; 4 ý 1đ ------- */
  p2: [
    { id:"P2-1", cd:"Mỹ La-tinh", q:"Cho thông tin sau: <i>Lãnh thổ Mỹ La-tinh rộng lớn và trải dài trên nhiều vĩ độ nên khu vực này có nhiều đới và kiểu khí hậu khác nhau. Đới khí hậu xích đạo và cận xích đạo nằm ở quần đảo Ăng-ti, đồng bằng La-nốt và đồng bằng A-ma-dôn với nhiệt độ nóng quanh năm và lượng mưa lớn, thuận lợi cho phát triển nông nghiệp và rừng...</i>",
      y:[ {t:"Đồng bằng A-ma-dôn chủ yếu thuộc đới khí hậu nhiệt đới gió mùa.", a:false},
          {t:"Hoang mạc A-ta-ca-ma là khu vực có khí hậu khô hạn nhất Mỹ La-tinh.", a:true},
          {t:"Rừng A-ma-dôn là rừng mưa nhiệt đới lớn nhất thế giới vì có đất đai rộng, lượng mưa và độ ẩm lớn.", a:true},
          {t:"Lãnh thổ Mỹ La-tinh rộng lớn và trải dài trên nhiều vĩ độ nên thiên nhiên có sự phân hoá Bắc – Nam.", a:true} ],
      gt:"a) A-ma-dôn thuộc đới khí hậu xích đạo (theo chính đoạn thông tin), không phải nhiệt đới gió mùa." },
    { id:"P2-2", cd:"Mỹ La-tinh", q:"Cho thông tin: <i>Vị trí địa lý của Mỹ La-tinh trải dài từ Mê-hi-cô (Bắc Mỹ) tới Trung và Nam Mỹ. Khu vực này bao gồm 20 nước cộng hòa với tổng dân số khoảng 600 triệu người. Người dân chủ yếu nói các ngôn ngữ Roman (gốc La-tinh) – đặc biệt là tiếng Tây Ban Nha và tiếng Bồ Đào Nha, và ở mức độ nào đó là tiếng Pháp.</i>",
      y:[ {t:"Nằm hoàn toàn ở bán cầu Tây, tách biệt với các châu lục khác.", a:true},
          {t:"Vị trí thuận lợi phát triển các ngành kinh tế biển.", a:true},
          {t:"Vị trí biệt lập nên không thiệt hại lớn do thiên tai, bão lũ gây ra.", a:false},
          {t:"Mỹ La-tinh có nền văn hóa đa dạng, đặc sắc, thuận lợi thu hút khách du lịch quốc tế.", a:true} ],
      gt:"c) Mỹ La-tinh chịu nhiều thiên tai (động đất, núi lửa, bão…), vị trí không làm giảm thiên tai." },
    { id:"P2-3", cd:"Mỹ La-tinh", q:"Cho thông tin sau: <i>Trong quá trình đô thị hoá mạnh mẽ, các nước Mỹ La-tinh đã tạo ra xu hướng tập trung dân số tại các đô thị khiến nhu cầu về nhà ở tăng lên nhanh chóng… Dân số nghèo tại đô thị gia tăng đã tạo ra sự leo thang về giá cả nhà ở và đất đai… vấn đề thiếu thốn nhà ở trở thành “trọng bệnh” của đô thị.</i><br>Hệ quả của quá trình đô thị hoá ở Mỹ La-tinh là:",
      y:[ {t:"Ổn định việc làm, không gian cư trú rộng, thu nhập cao.", a:false},
          {t:"Thất nghiệp đông, thu nhập thấp, giá nhà ở tại các đô thị leo thang.", a:true},
          {t:"Lao động chủ yếu là làm thuê, mức sống thấp, điều kiện sống thấp.", a:true},
          {t:"Tỉ lệ thiếu việc làm cao, dân trí thấp, thu nhập khá tốt.", a:false} ] },
    { id:"P2-4", cd:"Kĩ năng", q:`Cho bảng số liệu: GDP CỦA THẾ GIỚI VÀ MỘT SỐ QUỐC GIA NĂM 2022 (tỉ USD)
      <table><tr><th>Quốc gia</th><th>Thế giới</th><th>Nhật Bản</th><th>Đức</th><th>Anh</th></tr>
      <tr><td>GDP</td><td>84 993,8</td><td>5 040,1</td><td>3 846,4</td><td>2 756,9</td></tr></table>`,
      y:[ {t:"Biểu đồ cột là dạng biểu đồ thích hợp nhất để thể hiện cơ cấu GDP của một số quốc gia trên thế giới năm 2022.", a:false},
          {t:"GDP của Đức năm 2022 chiếm 15% GDP của thế giới.", a:false},
          {t:"GDP của Anh năm 2022 chiếm 3,24% GDP của thế giới.", a:true},
          {t:"Biểu đồ tròn là dạng biểu đồ thích hợp nhất để thể hiện cơ cấu GDP của một số quốc gia trên thế giới năm 2022.", a:true} ],
      gt:"b) 3 846,4 ÷ 84 993,8 × 100 ≈ 4,5%.  c) 2 756,9 ÷ 84 993,8 × 100 ≈ 3,24%.  Cơ cấu 1 năm → biểu đồ tròn." },
    { id:"P2-5", cd:"EU", q:"Đọc thông tin sau: <i>“...Đồng Ơ-rô được chính thức đưa vào lưu hành năm 1999, đây là kết quả của sự nhất thể hoá EU. Việc đưa vào sử dụng đồng Ơ-rô có ý nghĩa quan trọng trong việc nâng cao sức cạnh tranh của thị trường châu Âu, xoá bỏ những rủi ro khi chuyển đổi tiền tệ, tạo thuận lợi cho việc sản xuất, kinh doanh...”</i>",
      y:[ {t:"Đồng Ơ-rô là một trong những đồng tiền có ảnh hưởng quan trọng đối với thế giới.", a:true},
          {t:"Đồng Ơ-rô giúp nâng cao sức cạnh tranh của thị trường châu Âu.", a:true},
          {t:"Tất cả các thành viên của EU đều sử dụng đồng tiền chung Ơ-rô.", a:false},
          {t:"Sự ra đời của đồng Ơ-rô thúc đẩy sự phát triển kinh tế giữa các quốc gia đồng thời tăng sự đoàn kết, hoà bình trong khu vực châu Âu.", a:false} ],
      gt:"c) Một số thành viên EU vẫn dùng đồng tiền riêng, chưa dùng Ơ-rô." },
    { id:"P2-6", cd:"EU", q:"Cho đoạn thông tin sau: <i>“...EU là một tổ chức kinh tế khu vực có vị trí quan trọng trên thế giới. Mục tiêu của EU là thúc đẩy tự do lưu thông, tăng cường liên kết giữa các quốc gia thành viên về mọi mặt. Việc thúc đẩy thị trường chung châu Âu không chỉ mang lại lợi ích cho các doanh nghiệp mà còn góp phần vào sự phát triển bền vững và cân bằng của khu vực...”</i>",
      y:[ {t:"Mục đích của việc thiết lập thị trường chung là tăng cường liên kết giữa các quốc gia thành viên về mọi mặt.", a:true},
          {t:"EU là trung tâm kinh tế – chính trị đứng thứ 1 thế giới.", a:false},
          {t:"Mặt hàng nhập khẩu của EU chủ yếu là hàng tiêu dùng, máy móc thiết bị, khoáng sản.", a:false},
          {t:"EU đã thiết lập một thị trường chung với 4 mặt tự do lưu thông: hàng hoá, con người, dịch vụ và tiền vốn.", a:true} ] },
    { id:"P2-7", cd:"EU", q:"Đọc đoạn thông tin sau: <i>“...Dòng người nhập cư vào châu Âu không chỉ là cơ hội kinh tế mà còn là thách thức về văn hoá… Châu Âu vẫn phải đối mặt với những khó khăn đáng kể trong việc hoà nhập người nhập cư. Cơ cấu xã hội của các nước châu Âu liên tục bị thách thức bởi sự hình thành các cộng đồng riêng biệt bị tách rời hoàn toàn khỏi đời sống của người dân bản địa.”</i>",
      y:[ {t:"Châu Âu có nhiều chính sách khuyến khích dân nhập cư tự do.", a:false},
          {t:"Châu Âu đang đối mặt với già hoá dân số và thiếu lao động.", a:true},
          {t:"Dân nhập cư vào châu Âu góp phần đa dạng hoá nền văn hoá châu Âu.", a:true},
          {t:"Sự phân biệt đối xử, kì thị dân tộc vẫn tiếp tục là rào cản lớn đối với người nhập cư đến châu Âu.", a:true} ] },
    { id:"P2-8", cd:"Đông Nam Á", q:"Cho thông tin sau: <i>Hiện nay, số dân ở Đông Nam Á vẫn tiếp tục tăng nhanh. Đến năm 2021, dân số Đông Nam Á đạt 620 triệu người, tỉ lệ gia tăng dân số là 1,5%. Có nhiều nhân tố tác động đến sự gia tăng dân số ở Đông Nam Á, trong đó có sự khác biệt về trình độ phát triển kinh tế – xã hội giữa các quốc gia.</i>",
      y:[ {t:"Các nước Đông Nam Á hiện nay có tỉ lệ gia tăng dân số cao nhất thế giới.", a:false},
          {t:"Những nước đang phát triển có tỉ lệ sinh cao hơn các nước phát triển.", a:true},
          {t:"Gia tăng cơ học là nguyên nhân chính làm dân số Đông Nam Á tăng nhanh.", a:false},
          {t:"Điều kiện tự nhiên, môi trường sống, phong tục tập quán, y tế, giáo dục đều có tác động đến sự gia tăng dân số mỗi quốc gia.", a:true} ],
      gt:"c) Dân số Đông Nam Á tăng chủ yếu do gia tăng tự nhiên." },
    { id:"P2-9", cd:"Đông Nam Á", img:"img/p2-cau9.png", q:"Cho biểu đồ: <b>SỐ DÂN VÀ TỈ LỆ GIA TĂNG DÂN SỐ KHU VỰC ĐÔNG NAM Á, GIAI ĐOẠN 1970 – 2020</b> <i>(Nguồn: WB, 2022)</i>",
      y:[ {t:"Tỉ lệ gia tăng dân số có xu hướng giảm và quy mô dân số có xu hướng giảm.", a:false},
          {t:"Quy mô dân số lớn, Đông Nam Á có nguồn lao động dồi dào, thị trường tiêu thụ hàng hoá rộng lớn.", a:true},
          {t:"Đông Nam Á có cơ cấu dân số trẻ, đang có xu hướng ngày càng già.", a:true},
          {t:"Đông Nam Á có mật độ dân số cao và phân bố hợp lí, thuận lợi cho việc sử dụng lao động và khai thác các nguồn tài nguyên.", a:false} ],
      gt:"a) Số dân tăng liên tục từ 281,4 lên 668,4 triệu người, chỉ tỉ lệ gia tăng giảm.  d) Dân cư phân bố không đều." },
    { id:"P2-10", cd:"Đông Nam Á", img:"img/p2-cau10.png", q:"Cho biểu đồ: <b>DIỆN TÍCH VÀ MẬT ĐỘ DÂN SỐ CỦA MỘT SỐ QUỐC GIA KHU VỰC ĐÔNG NAM Á NĂM 2020</b>",
      y:[ {t:"Ma-lai-xi-a có diện tích lớn nhất trong các quốc gia kể trên.", a:false},
          {t:"Thái Lan có mật độ dân số cao nhất trong các quốc gia kể trên.", a:true},
          {t:"Ma-lai-xi-a có diện tích chỉ bằng 1/3 diện tích Mi-an-ma.", a:false},
          {t:"Thái Lan có mật độ dân số gấp 2 lần mật độ dân số Cam-pu-chia.", a:false} ],
      gt:"a) Mi-an-ma lớn nhất (653 nghìn km²).  c) 329 ÷ 653 ≈ 1/2.  d) 137 ÷ 95 ≈ 1,4 lần." },
    { id:"P2-11", cd:"Kĩ năng", q:`Cho bảng số liệu: TRỊ GIÁ XUẤT KHẨU, NHẬP KHẨU CỦA MI-AN-MA GIAI ĐOẠN 2015 – 2020 (triệu USD)
      <table><tr><th>Năm</th><th>2015</th><th>2018</th><th>2019</th><th>2020</th></tr>
      <tr><td>Xuất khẩu</td><td>11 432,0</td><td>16 704,0</td><td>18 110,0</td><td>16 806,0</td></tr>
      <tr><td>Nhập khẩu</td><td>16 844,0</td><td>19 355,0</td><td>18 607,0</td><td>17 947,0</td></tr></table>`,
      y:[ {t:"Trị giá xuất khẩu và nhập khẩu tăng liên tục trong giai đoạn 2015 – 2020.", a:false},
          {t:"Trị giá xuất khẩu luôn lớn hơn trị giá nhập khẩu.", a:false},
          {t:"Trị giá xuất khẩu tăng nhanh hơn trị giá nhập khẩu.", a:true},
          {t:"Hoạt động thương mại Mi-an-ma ngày càng phát triển, cán cân thương mại dần tiến tới cân bằng.", a:true} ],
      gt:"a) Năm 2020 xuất khẩu giảm.  c) Xuất khẩu tăng 147%, nhập khẩu tăng 106,5% (so với 2015).  d) Nhập siêu giảm từ 5 412 xuống 1 141 triệu USD." },
    { id:"P2-12", cd:"Kĩ năng", q:`Cho bảng số liệu: TRỊ GIÁ XUẤT KHẨU, NHẬP KHẨU HÀNG HOÁ VÀ DỊCH VỤ CỦA MỘT SỐ QUỐC GIA NĂM 2020 (tỉ USD)
      <table><tr><th>Quốc gia</th><th>Thái Lan</th><th>Ma-lai-xi-a</th><th>Phi-líp-pin</th><th>Mi-an-ma</th></tr>
      <tr><td>Xuất khẩu</td><td>258,2</td><td>207,0</td><td>91,1</td><td>22,6</td></tr>
      <tr><td>Nhập khẩu</td><td>233,4</td><td>185,3</td><td>119,2</td><td>20,9</td></tr></table>`,
      y:[ {t:"Ma-lai-xi-a có tổng trị giá xuất nhập khẩu lớn nhất trong các quốc gia kể trên.", a:false},
          {t:"Thái Lan, Phi-líp-pin và Mi-an-ma là nước nhập siêu.", a:false},
          {t:"Thái Lan, Ma-lai-xi-a và Mi-an-ma là nước xuất siêu.", a:true},
          {t:"Thái Lan có tổng trị giá xuất nhập khẩu lớn nhất trong các quốc gia kể trên.", a:true} ],
      gt:"Tổng XNK: Thái Lan 491,6; Ma-lai-xi-a 392,3; Phi-líp-pin 210,3; Mi-an-ma 43,5 tỉ USD. Chỉ Phi-líp-pin nhập siêu." },
    { id:"P2-13", cd:"Đông Nam Á", q:"Đọc thông tin sau: <i>“Dịch vụ có vai trò quan trọng trong việc thúc đẩy nhanh các hoạt động kinh tế, nâng cao chất lượng cuộc sống của người dân và bảo vệ môi trường. Ngành này phát triển với tốc độ khá nhanh, tỉ trọng đóng góp ngày càng cao trong cơ cấu GDP của khu vực (năm 2020 là 49,7%). Cơ cấu ngành dịch vụ ngày càng đa dạng...”</i>",
      y:[ {t:"Cơ sở hạ tầng dịch vụ các nước Đông Nam Á phát triển top đầu thế giới.", a:false},
          {t:"Dịch vụ đóng vai trò then chốt đối với sự phát triển kinh tế của tất cả các quốc gia trong khu vực Đông Nam Á.", a:false},
          {t:"Đông Nam Á là một trong những điểm đến phổ biến của khách du lịch quốc tế.", a:true},
          {t:"Một số thành phố là trung tâm dịch vụ hàng đầu của khu vực và thế giới như: Xin-ga-po, Cu-a-la Lăm-pơ, Băng Cốc...", a:true} ] },
    { id:"P2-14", cd:"Kĩ năng", q:`Cho bảng số liệu: SỐ LƯỢT KHÁCH DU LỊCH QUỐC TẾ ĐẾN VÀ DOANH THU DU LỊCH KHU VỰC ĐÔNG NAM Á, GIAI ĐOẠN 2005 – 2019
      <table><tr><th>Năm</th><th>2005</th><th>2010</th><th>2015</th><th>2019</th></tr>
      <tr><td>Số lượt khách (triệu lượt)</td><td>49,3</td><td>70,4</td><td>104,2</td><td>138,5</td></tr>
      <tr><td>Doanh thu (tỉ USD)</td><td>33,8</td><td>68,5</td><td>108,5</td><td>147,6</td></tr></table>`,
      y:[ {t:"Số lượng khách du lịch quốc tế đến khu vực Đông Nam Á ngày càng tăng.", a:true},
          {t:"Doanh thu du lịch giai đoạn 2015 – 2019 tăng 38,5 tỉ USD.", a:false},
          {t:"Ngành du lịch đã và đang được đầu tư hiện đại hơn, đáp ứng tốt nhu cầu nghỉ dưỡng của khách, đặc biệt là khách nước ngoài.", a:true},
          {t:"Biểu đồ cột là biểu đồ thích hợp nhất thể hiện số lượt khách du lịch quốc tế đến và doanh thu du lịch khu vực Đông Nam Á giai đoạn 2005 – 2019.", a:false} ],
      gt:"b) 147,6 − 108,5 = 39,1 tỉ USD.  d) Hai đại lượng khác đơn vị → biểu đồ kết hợp (cột – đường)." }
  ],

  /* ---------------- PHẦN III: trả lời ngắn, 0,25 điểm/câu ---------------- */
  p3: [
    { id:"P3-1", cd:"Mỹ La-tinh", q:"Năm 2020, tổng số dân của Bra-xin là 211,8 triệu người, số dân nông thôn là 26,1 triệu người. Tính tỉ lệ dân thành thị của Bra-xin năm 2020 <i>(làm tròn đến hàng đơn vị của %)</i>.", a:"88", dv:"%",
      gt:"(211,8 − 26,1) ÷ 211,8 × 100 ≈ 87,7 → 88%." },
    { id:"P3-2", cd:"Mỹ La-tinh", q:"Tổng GDP của Bra-xin năm 2021 là 1 609 tỉ USD, tỉ trọng khu vực công nghiệp, xây dựng chiếm 18,9%. Giá trị khu vực công nghiệp, xây dựng của Bra-xin năm 2021 là bao nhiêu tỉ USD <i>(làm tròn đến hàng đơn vị)</i>?", a:"304", dv:"tỉ USD",
      gt:"1 609 × 18,9 ÷ 100 ≈ 304,1 → 304 tỉ USD." },
    { id:"P3-3", cd:"Mỹ La-tinh", q:"Diện tích khu vực Mỹ La-tinh khoảng 20 triệu km², diện tích rừng năm 2020 là 9,32 triệu km². Tỉ lệ che phủ rừng của khu vực là bao nhiêu % <i>(lấy đến 1 chữ số thập phân)</i>?", a:"46,6", dv:"%",
      gt:"9,32 ÷ 20 × 100 = 46,6%." },
    { id:"P3-4", cd:"Mỹ La-tinh", q:"Diện tích Mỹ La-tinh là 20 111,5 nghìn km², dân số là 659 300 nghìn người (năm 2022). Mật độ dân số của Mỹ La-tinh năm 2022 là bao nhiêu người/km² <i>(lấy đến 1 chữ số thập phân)</i>?", a:"32,8", dv:"người/km²",
      gt:"659 300 ÷ 20 111,5 ≈ 32,78 → 32,8 người/km²." },
    { id:"P3-5", cd:"Mỹ La-tinh", q:"Năm 2019, Mỹ La-tinh đón 202 triệu lượt khách du lịch quốc tế, doanh thu từ khách quốc tế đạt 75 600 triệu USD. Tính chi tiêu bình quân của mỗi lượt khách quốc tế <i>(làm tròn đến hàng đơn vị của USD/lượt)</i>.", a:"374", dv:"USD/lượt",
      gt:"75 600 ÷ 202 ≈ 374,3 → 374 USD/lượt khách." },
    { id:"P3-6", cd:"Mỹ La-tinh", q:"Năm 2020, dân số của Bra-xin là 213,2 triệu người, số dân thành thị là 185,7 triệu người. Tỉ lệ dân nông thôn của Bra-xin là bao nhiêu % <i>(làm tròn đến hàng đơn vị)</i>?", a:"13", dv:"%",
      gt:"(213,2 − 185,7) ÷ 213,2 × 100 ≈ 12,9 → 13%." },
    { id:"P3-7", cd:"Mỹ La-tinh", q:"Năm 2020, dân số Mỹ La-tinh là 652,3 triệu người, trong đó dân số trong độ tuổi lao động là 438,3 triệu người. Tính tỉ lệ dân số trong độ tuổi lao động <i>(làm tròn đến hàng đơn vị của %)</i>.", a:"67", dv:"%",
      gt:"438,3 ÷ 652,3 × 100 ≈ 67,2 → 67%." },
    { id:"P3-8", cd:"Mỹ La-tinh", q:"Năm 2020, GDP của Mỹ La-tinh đạt 4 743,2 tỉ USD, dân số là 652,3 triệu người. Tính GDP bình quân đầu người <i>(làm tròn đến hàng đơn vị của USD)</i>.", a:"7272", dv:"USD/người",
      gt:"4 743,2 tỉ ÷ 652,3 triệu = 4 743 200 ÷ 652,3 ≈ 7 271,5 → 7 272 USD/người. (Chú ý đổi đơn vị: tỉ ÷ triệu = nghìn.)" },
    { id:"P3-9", cd:"Kĩ năng", q:`Cho bảng số liệu dân số thế giới năm 2020:
      <table><tr><th>Tổng</th><th>0 – 14 tuổi</th><th>15 – 64 tuổi</th><th>Từ 65 tuổi</th></tr>
      <tr><td>7,795 tỉ người</td><td>25,4%</td><td>65,3%</td><td>9,3%</td></tr></table>
      Tính số dân thế giới nhóm 15 – 64 tuổi năm 2020 <i>(làm tròn đến chữ số thập phân thứ hai của tỉ người)</i>.`, a:"5,09", dv:"tỉ người",
      gt:"7,795 × 65,3 ÷ 100 ≈ 5,09 tỉ người." },
    { id:"P3-10", cd:"Kĩ năng", q:"Năm 2021, tổng GDP của Ca-na-đa là 1 990,8 tỉ USD, dân số 37 triệu người. Tính GDP/người của Ca-na-đa năm 2021 <i>(làm tròn đến hàng đơn vị của nghìn USD)</i>.", a:"54", dv:"nghìn USD",
      gt:"1 990,8 tỉ ÷ 37 triệu ≈ 53 805 USD ≈ 54 nghìn USD/người." },
    { id:"P3-11", cd:"Kĩ năng", q:"Năm 2021, thế giới có khoảng 2,3 tỉ người bị đói, thiếu dinh dưỡng, chiếm 29,3% dân số thế giới. Dân số thế giới năm 2021 là bao nhiêu tỉ người <i>(làm tròn đến chữ số thập phân thứ hai)</i>?", a:"7,85", dv:"tỉ người",
      gt:"Tính giá trị tuyệt đối từ tỉ trọng: 2,3 ÷ 29,3 × 100 ≈ 7,85 tỉ người." },
    { id:"P3-12", cd:"EU", q:`Cho bảng số liệu: GIÁ TRỊ XUẤT, NHẬP KHẨU HÀNG HOÁ VÀ DỊCH VỤ CỦA EU, GIAI ĐOẠN 2010 – 2021 (tỉ USD)
      <table><tr><th>Năm</th><th>2010</th><th>2015</th><th>2021</th></tr>
      <tr><td>Xuất khẩu</td><td>5 865,0</td><td>6 382,0</td><td>8 670,6</td></tr>
      <tr><td>Nhập khẩu</td><td>5 633,0</td><td>5 633,0</td><td>8 016,6</td></tr></table>
      Tính cán cân xuất nhập khẩu của EU năm 2021 <i>(làm tròn đến hàng đơn vị của tỉ USD)</i>.`, a:"654", dv:"tỉ USD",
      gt:"8 670,6 − 8 016,6 = 654 tỉ USD (xuất siêu)." },
    { id:"P3-13", cd:"Đông Nam Á", q:`Cho bảng số liệu: SỐ LƯỢT KHÁCH DU LỊCH QUỐC TẾ ĐẾN VÀ DOANH THU DU LỊCH ĐÔNG NAM Á NĂM 2005 VÀ 2019
      <table><tr><th>Năm</th><th>2005</th><th>2019</th></tr>
      <tr><td>Số lượt khách (triệu)</td><td>49,3</td><td>138,5</td></tr>
      <tr><td>Doanh thu (tỉ USD)</td><td>33,8</td><td>147,6</td></tr></table>
      Doanh thu du lịch năm 2019 tăng thêm bao nhiêu tỉ USD so với năm 2005 <i>(làm tròn đến hàng đơn vị)</i>?`, a:"114", dv:"tỉ USD",
      gt:"147,6 − 33,8 = 113,8 → 114 tỉ USD." },
    { id:"P3-14", cd:"Đông Nam Á", q:`Cho bảng số liệu: CƠ CẤU DÂN SỐ THEO NHÓM TUỔI CỦA ĐÔNG NAM Á, NĂM 2000 VÀ 2020 (%)
      <table><tr><th>Năm</th><th>0 – 14 tuổi</th><th>15 – 64 tuổi</th><th>Từ 65 tuổi</th></tr>
      <tr><td>2000</td><td>31,8</td><td>63,3</td><td>4,9</td></tr>
      <tr><td>2020</td><td>25,2</td><td>67,7</td><td>7,1</td></tr></table>
      Tỉ trọng nhóm 15 – 64 tuổi năm 2020 tăng thêm bao nhiêu % so với năm 2000 <i>(lấy đến 1 chữ số thập phân)</i>?`, a:"4,4", dv:"%",
      gt:"67,7 − 63,3 = 4,4%." },
    { id:"P3-15", cd:"Đông Nam Á", img:"img/p3-cau15.png", q:"Cho biểu đồ: <b>TRỊ GIÁ XUẤT, NHẬP KHẨU HÀNG HOÁ VÀ DỊCH VỤ CỦA CÁC QUỐC GIA ĐÔNG NAM Á, GIAI ĐOẠN 2005 – 2020</b>. Tính cán cân thương mại của khu vực Đông Nam Á năm 2020 <i>(làm tròn đến hàng đơn vị của tỉ USD)</i>.", a:"150", dv:"tỉ USD",
      gt:"1 676,3 − 1 526,6 = 149,7 → 150 tỉ USD." },
    { id:"P3-16", cd:"Đông Nam Á", q:`Cho bảng số liệu: DIỆN TÍCH VÀ DÂN SỐ CỦA MỘT SỐ QUỐC GIA, NĂM 2021
      <table><tr><th>Quốc gia</th><th>In-đô-nê-xi-a</th><th>Cam-pu-chia</th><th>Ma-lai-xi-a</th><th>Phi-líp-pin</th></tr>
      <tr><td>Diện tích (nghìn km²)</td><td>1 913,6</td><td>181,0</td><td>330,3</td><td>300,0</td></tr>
      <tr><td>Dân số (triệu người)</td><td>268,4</td><td>16,5</td><td>32,8</td><td>108,1</td></tr></table>
      Tính mật độ dân số của In-đô-nê-xi-a năm 2021 <i>(làm tròn đến hàng đơn vị của người/km²)</i>.`, a:"140", dv:"người/km²",
      gt:"268,4 triệu ÷ 1 913,6 nghìn = 268 400 ÷ 1 913,6 ≈ 140 người/km²." }
  ]
};
