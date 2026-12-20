/* =========================================================
   NGÂN HÀNG CÂU HỎI – ÔN TẬP HỌC KÌ 1 – ĐỊA LÍ 12 (2026-2027)
   Nguồn: "ĐỀ ÔN ĐỊA 12- MỘT SỐ CÂU HỎI ÔN TẬP CUỐI HKI - 2627.docx"
   và file ĐÁP ÁN của cô (20/12/2026). Ma trận: "10.3-Dia 12-HK1-NH26-27.docx"
   (12 câu nhiều lựa chọn + 2 câu Đúng/Sai + 4 câu trả lời ngắn + tự luận).
   ---------------------------------------------------------
   - Mã câu giữ đúng số câu trong file đề cương (Phần I không có câu 11).
   - Phần III: câu 7a, 7b, 7c trong đề cương = P3-7, P3-8, P3-9 ở đây.
   Cách sửa đáp án:
   - Phần I:   a = số thứ tự phương án đúng (0 = A, 1 = B, 2 = C, 3 = D)
   - Phần II:  mỗi ý có a: true (Đúng) hoặc false (Sai)
   - Phần III: a = đáp số (viết dấu phẩy hay dấu chấm đều được)
   ========================================================= */

const BAI = {
  id: "dia12-on-tap-hk1",
  tieuDe: "Ôn tập học kì 1 – Địa lí 12",
  moTa: "Vị trí địa lí, thiên nhiên · Dân cư, lao động, đô thị hoá · Chuyển dịch cơ cấu kinh tế · Nông – lâm – thuỷ sản · Công nghiệp · Kĩ năng số liệu",
  // Cấu trúc "Đề luyện" lấy ngẫu nhiên, đúng ma trận đề cuối kì của trường
  deLuyen: { p1: 12, p2: 2, p3: 4 },

  // Ôn nhanh kiến thức (video: dán link YouTube hoặc tên file .mp4 trong thư mục video/ khi có)
  onNhanh: [
    { cd: "Vị trí địa lí và thiên nhiên nhiệt đới ẩm gió mùa", video: "", y: [
      "Nước ta nằm ở rìa đông bán đảo Đông Dương, gần trung tâm khu vực Đông Nam Á, giáp Biển Đông, trong vùng nội chí tuyến bán cầu Bắc và khu vực gió mùa châu Á.",
      "Nằm giữa chí tuyến Bắc và xích đạo → tổng bức xạ lớn, nền nhiệt độ cao, hai lần Mặt Trời lên thiên đỉnh, gió Mậu dịch (Tín phong) hoạt động quanh năm.",
      "Giáp Biển Đông, thông ra Thái Bình Dương → độ ẩm cao, lượng mưa lớn, cân bằng ẩm luôn dương.",
      "Gió mùa Đông Bắc xuất phát từ áp cao Xi-bia: đầu mùa đông lạnh khô, nửa sau mùa đông lạnh ẩm (mưa phùn) ở miền Bắc. Thời kì chuyển tiếp giữa hai mùa gió là lúc gió Mậu dịch hoạt động mạnh."
    ]},
    { cd: "Sự phân hoá thiên nhiên Bắc – Nam", video: "", y: [
      "Ranh giới hai phần lãnh thổ là dãy Bạch Mã: phần lãnh thổ phía Bắc từ dãy Bạch Mã trở ra, phía Nam từ dãy Bạch Mã trở vào.",
      "Phía Bắc: khí hậu nhiệt đới ẩm gió mùa có mùa đông lạnh; thành phần loài nhiệt đới chiếm ưu thế, ngoài ra có loài cận nhiệt và ôn đới.",
      "Phía Nam: khí hậu cận xích đạo gió mùa, nóng quanh năm, có mùa mưa và mùa khô; thành phần loài xích đạo và nhiệt đới chiếm ưu thế."
    ]},
    { cd: "Dân cư – Lao động – Đô thị hoá", video: "", y: [
      "Dân số đông, nhiều thành phần dân tộc; đang trong thời kì cơ cấu dân số vàng, lao động dồi dào.",
      "Dân cư phân bố chưa hợp lí: tập trung đông ở đồng bằng, ven biển và các thành phố lớn; thưa thớt ở miền núi. Phân bố dân cư gắn liền với trình độ phát triển kinh tế.",
      "Nguồn lao động đông, tăng nhanh, phân bố nhiều ở các trung tâm kinh tế → thuận lợi phát triển sản xuất, mở rộng thị trường; chất lượng lao động đã nâng lên nhưng chưa đồng đều.",
      "Tỉ lệ dân thành thị (%) = số dân thành thị ÷ tổng số dân × 100. Đô thị hoá thúc đẩy chuyển dịch cơ cấu kinh tế, tạo việc làm; nhưng gây ô nhiễm, ùn tắc, áp lực việc làm, nhà ở."
    ]},
    { cd: "Chuyển dịch cơ cấu kinh tế", video: "", y: [
      "Theo ngành: giảm tỉ trọng nông, lâm, thuỷ sản; tăng tỉ trọng công nghiệp, xây dựng và dịch vụ.",
      "Theo thành phần kinh tế: kinh tế Nhà nước, ngoài Nhà nước và có vốn đầu tư nước ngoài; khu vực có vốn đầu tư nước ngoài tăng nhanh.",
      "Trong công nghiệp: tăng tỉ trọng công nghiệp chế biến, chế tạo, tăng sản phẩm chất lượng cao, giảm khai khoáng.",
      "Trong dịch vụ: phát triển đa dạng ngành nghề (tài chính, ngân hàng, du lịch, logistics…)."
    ]},
    { cd: "Nông nghiệp – Lâm nghiệp – Thuỷ sản", video: "", y: [
      "Nông nghiệp phát triển theo hướng bền vững, sản xuất hàng hoá, ứng dụng công nghệ cao. Cây công nghiệp: hình thành vùng chuyên canh quy mô lớn. Chăn nuôi: nâng chất lượng sản phẩm, mở rộng đầu ra.",
      "Rừng suy thoái chủ yếu do khai thác bừa bãi, quá mức → cần trồng rừng, bảo vệ rừng, khai thác hợp lí.",
      "Thuỷ sản: hạn chế lớn là khí hậu thất thường, nhiều thiên tai; xu hướng khai thác hợp lí nguồn lợi, đẩy mạnh nuôi trồng và đánh bắt xa bờ.",
      "Trang trại gắn với sản xuất hàng hoá; trang trại chăn nuôi chiếm tỉ lệ cao nhất; góp phần tận dụng tài nguyên, nâng cao hiệu quả kinh tế, cải thiện hạ tầng nông thôn."
    ]},
    { cd: "Kĩ năng tính toán và biểu đồ", video: "", y: [
      "Mật độ dân số (người/km²) = số dân ÷ diện tích. Nhớ đổi: 1 nghìn ha = 10 km²; triệu người ÷ nghìn km² = người/km² × 1 000 ÷ 1 000.",
      "Năng suất (tạ/ha) = sản lượng ÷ diện tích (nghìn tấn ÷ nghìn ha = tấn/ha → nhân 10 ra tạ/ha). Diện tích = sản lượng ÷ năng suất.",
      "Tốc độ tăng trưởng (%) = giá trị năm sau ÷ giá trị năm gốc × 100. Tỉ trọng (%) = bộ phận ÷ tổng × 100. Gấp bao nhiêu lần = năm sau ÷ năm trước.",
      "Chọn biểu đồ: cơ cấu 1–2 năm → tròn; cơ cấu nhiều năm → miền; tốc độ tăng trưởng → đường; so sánh quy mô → cột; 2 đại lượng khác đơn vị → kết hợp cột – đường."
    ]}
  ],

  /* ---------------- PHẦN I: 0,25 điểm/câu ---------------- */
  p1: [
    { id:"P1-1", cd:"Tự nhiên", q:"Lãnh thổ nước ta",
      o:["chỉ chịu ảnh hưởng của gió mùa.","nằm trong khu vực Đông Nam Á.","tiếp giáp với nhiều đại dương.","có vùng đất rộng hơn vùng biển."], a:1,
      gt:"Việt Nam nằm ở khu vực Đông Nam Á; vùng biển rộng hơn nhiều so với vùng đất và chỉ giáp Biển Đông (Thái Bình Dương)." },
    { id:"P1-2", cd:"Tự nhiên", q:"Vị trí nằm ở rìa đông lục địa Á – Âu thông ra Thái Bình Dương rộng lớn đã làm cho khí hậu nước ta",
      o:["có lượng mưa lớn, cân bằng ẩm luôn dương.","mang tính chất nhiệt đới, nhiều thiên tai.","có nền nhiệt cao, tăng dần từ bắc vào nam.","phân mùa sâu sắc, mang tính thất thường."], a:0,
      gt:"Giáp biển → các khối khí đi qua biển mang ẩm lớn → mưa nhiều, cân bằng ẩm luôn dương." },
    { id:"P1-3", cd:"Tự nhiên", q:"Nước ta nằm giữa chí tuyến Bắc và xích đạo nên có",
      o:["tổng bức xạ lớn, cán cân bức xạ luôn ấm.","khí hậu diễn biến phức tạp, mưa mùa hạ.","nền nhiệt độ cao, gió Mậu dịch hoạt động.","hai lần mặt trời lên thiên đỉnh, độ ẩm cao."], a:2,
      gt:"Vùng nội chí tuyến: nhận nhiều bức xạ → nền nhiệt cao; nằm trong khu vực hoạt động của gió Mậu dịch (Tín phong). Độ ẩm cao là do giáp biển, không phải do vĩ độ." },
    { id:"P1-4", cd:"Tự nhiên", q:"Loại gió hoạt động tạo nên mùa đông lạnh cho miền Bắc nước ta có nguồn gốc phát tích từ",
      o:["biển Đông.","Ấn Độ Dương.","áp cao Xi-bia.","vùng núi cao."], a:2,
      gt:"Gió mùa Đông Bắc xuất phát từ áp cao Xi-bia, mang khối khí lạnh xuống miền Bắc." },
    { id:"P1-5", cd:"Tự nhiên", q:"Thời kì chuyển tiếp hoạt động giữa gió mùa Đông Bắc và Tây Nam là thời kì hoạt động mạnh của",
      o:["gió mùa mùa đông.","gió mùa mùa hạ.","gió Mậu dịch.","gió địa phương."], a:2,
      gt:"Khi gió mùa suy yếu (giao mùa), gió Mậu dịch (Tín phong) bán cầu Bắc chiếm ưu thế." },
    { id:"P1-6", cd:"Tự nhiên", q:"Tính chất của gió mùa Đông Bắc vào đầu mùa đông ở nước ta là",
      o:["lạnh khô.","lạnh ẩm.","khô hanh.","ẩm ướt."], a:0,
      gt:"Đầu mùa đông khối khí lạnh đi qua lục địa → lạnh khô; nửa sau mùa đông đi qua biển → lạnh ẩm, mưa phùn." },
    { id:"P1-7", cd:"Tự nhiên", q:"Phần lãnh thổ phía Bắc của nước ta được giới hạn từ",
      o:["dãy Bạch Mã trở ra.","dãy Hoành Sơn trở vào.","đèo Hải Vân trở ra.","dãy Hoành Sơn trở ra."], a:0,
      gt:"Dãy Bạch Mã là ranh giới giữa phần lãnh thổ phía Bắc và phía Nam." },
    { id:"P1-8", cd:"Tự nhiên", q:"Ở vùng lãnh thổ phía Bắc, thành phần loài sinh vật nào sau đây chiếm ưu thế?",
      o:["Xích đạo.","Nhiệt đới.","Cận nhiệt.","Ôn đới."], a:1,
      gt:"Phía Bắc: loài nhiệt đới chiếm ưu thế, ngoài ra có loài cận nhiệt và ôn đới." },
    { id:"P1-9", cd:"Tự nhiên", q:"Thành phần loài chiếm ưu thế ở phần lãnh thổ phía Nam là",
      o:["xích đạo và nhiệt đới.","nhiệt đới và cận nhiệt đới.","cận nhiệt đới và xích đạo.","cận xích đạo và ôn đới."], a:0,
      gt:"Phía Nam có khí hậu cận xích đạo gió mùa → loài xích đạo và nhiệt đới chiếm ưu thế." },
    { id:"P1-10", cd:"Tự nhiên", q:"Ở vùng lãnh thổ phía Bắc, thành phần loài chiếm ưu thế là",
      o:["xích đạo.","nhiệt đới.","cận nhiệt.","ôn đới."], a:1,
      gt:"Giống câu trước: phía Bắc loài nhiệt đới chiếm ưu thế." },
    { id:"P1-12", cd:"Dân cư – Lao động", q:"Dân cư ở đồng bằng nước ta hiện nay",
      o:["làm việc chủ yếu ở ngành lâm nghiệp.","phân bố đông đúc ở các thành phố lớn.","có chất lượng đồng đều ở nhiều vùng.","tất cả sống trong các khu công nghiệp."], a:1,
      gt:"Đồng bằng tập trung nhiều đô thị lớn (Hà Nội, TP Hồ Chí Minh…) nên dân cư đông đúc ở các thành phố." },
    { id:"P1-13", cd:"Dân cư – Lao động", q:"Phân bố dân cư nước ta hiện nay",
      o:["đồng đều ở các vùng kinh tế phát triển.","gắn liền với trình độ phát triển kinh tế.","rất phù hợp với sự phân bố tài nguyên.","tập trung đông đúc ở những đảo xa bờ."], a:1,
      gt:"Nơi kinh tế phát triển (đồng bằng, đô thị) thu hút dân cư đông; phân bố dân cư chưa hợp lí với tài nguyên." },
    { id:"P1-14", cd:"Dân cư – Lao động", q:"Cơ cấu dân số nước ta hiện nay",
      o:["phân bố đồng đều giữa các vùng.","tăng nhanh, cơ cấu dân số già.","tập trung chủ yếu ở thành thị.","cơ cấu dân số vàng, lao động dồi dào."], a:3,
      gt:"Nước ta đang trong thời kì cơ cấu dân số vàng (người trong độ tuổi lao động chiếm tỉ lệ cao)." },
    { id:"P1-15", cd:"Dân cư – Lao động", q:"Lao động nước ta hiện nay",
      o:["làm nhiều nghề, số lượng nhỏ.","có số lượng đông, tăng nhanh.","có tác phong công nghiệp cao.","tập trung chủ yếu ở thành thị."], a:1,
      gt:"Nguồn lao động đông, mỗi năm tăng thêm khá nhiều; tác phong công nghiệp còn hạn chế, phần lớn ở nông thôn." },
    { id:"P1-16", cd:"Dân cư – Lao động", q:"Nguồn lao động nước ta dồi dào, số lượng lớn có ý nghĩa đối với",
      o:["đa dạng hàng hóa, tăng trưởng dịch vụ.","tăng thu hút đầu tư, nâng cao tay nghề.","phát triển sản xuất, mở rộng thị trường.","sản xuất hàng hóa, phát triển chăn nuôi."], a:2,
      gt:"Lao động đông vừa là lực lượng sản xuất, vừa là thị trường tiêu thụ rộng lớn." },
    { id:"P1-17", cd:"Dân cư – Lao động", q:"Lao động nước ta hiện nay",
      o:["chủ yếu sống tập trung ở vùng đồi núi.","phân bố nhiều ở các trung tâm kinh tế.","chưa làm việc trong ngành công nghệ.","có chất lượng đồng đều giữa các vùng."], a:1,
      gt:"Lao động tập trung ở đồng bằng và các trung tâm kinh tế lớn." },
    { id:"P1-18", cd:"Nông – lâm – thuỷ sản", q:"Chuyển dịch cơ cấu ngành thủy sản nước ta có xu hướng",
      o:["giảm sản phẩm chế biến.","tập trung đánh bắt ven bờ.","không nâng cấp ngư cụ.","khai thác hợp lí nguồn lợi."], a:3,
      gt:"Xu hướng: khai thác hợp lí, bảo vệ nguồn lợi, đẩy mạnh nuôi trồng và đánh bắt xa bờ." },
    { id:"P1-19", cd:"Cơ cấu kinh tế", q:"Chuyển dịch cơ cấu ngành dịch vụ nước ta có xu hướng",
      o:["hình thành khu công nghệ cao.","phát triển đa dạng ngành nghề.","tăng sản phẩm chất lượng thấp.","tập trung du lịch nông nghiệp."], a:1,
      gt:"Dịch vụ phát triển đa dạng: tài chính, ngân hàng, du lịch, viễn thông, logistics…" },
    { id:"P1-20", cd:"Cơ cấu kinh tế", q:"Chuyển dịch cơ cấu ngành công nghiệp nước ta có xu hướng",
      o:["tăng xuất khẩu sản phẩm thô.","giảm sản phẩm chất lượng cao.","ít thu hút đầu tư nước ngoài.","tăng tỉ trọng chế biến, chế tạo."], a:3,
      gt:"Tăng công nghiệp chế biến, chế tạo; giảm khai khoáng." },
    { id:"P1-21", cd:"Nông – lâm – thuỷ sản", q:"Nông nghiệp nước ta hiện nay có xu hướng phát triển",
      o:["với quy mô rất nhỏ.","theo hướng bền vững.","đẩy mạnh quảng canh.","cơ cấu ít đa dạng."], a:1,
      gt:"Nông nghiệp phát triển theo hướng bền vững, hàng hoá, ứng dụng công nghệ cao." },
    { id:"P1-22", cd:"Nông – lâm – thuỷ sản", q:"Biện pháp chủ yếu nâng cao sản lượng cây công nghiệp nước ta là",
      o:["sử dụng kĩ thuật lai tạo giống mới.","sản xuất chuyên canh quy mô lớn.","tìm kiếm nhiều thị trường tiêu thụ.","tăng trưởng công nghiệp chế biến."], a:1,
      gt:"Hình thành vùng chuyên canh quy mô lớn giúp tăng mạnh diện tích và sản lượng." },
    { id:"P1-23", cd:"Nông – lâm – thuỷ sản", q:"Giải pháp chủ yếu nâng cao hiệu quả ngành chăn nuôi ở nước ta là",
      o:["tăng chất lượng sản phẩm, mở rộng đầu ra.","phát triển thị trường, tạo nhiều giống mới.","phát triển chế biến, nâng cấp cơ sở hạ tầng.","tăng cường công nghệ, liên kết các vùng."], a:0,
      gt:"Hiệu quả chăn nuôi phụ thuộc chất lượng sản phẩm và đầu ra ổn định." },
    { id:"P1-24", cd:"Nông – lâm – thuỷ sản", q:"Nguyên nhân chủ yếu làm suy thoái tài nguyên rừng của nước ta hiện nay là",
      o:["sự tàn phá của chiến tranh.","nạn cháy rừng diễn ra rộng.","tình trạng du canh, du cư.","khai thác bừa bãi, quá mức."], a:3,
      gt:"Khai thác bừa bãi, quá mức là nguyên nhân chủ yếu hiện nay." },
    { id:"P1-25", cd:"Nông – lâm – thuỷ sản", q:"Hạn chế trong phát triển ngành thuỷ sản ở nước ta hiện nay là",
      o:["khí hậu diễn biến thất thường, nhiều thiên tai.","thiếu lao động có kinh nghiệm sản xuất.","chưa thâm nhập được vào các thị trường khó tính.","khả năng mở rộng diện tích nuôi trồng hạn chế."], a:0,
      gt:"Bão, áp thấp, biến đổi khí hậu ảnh hưởng lớn đến đánh bắt và nuôi trồng thuỷ sản." }
  ],

  /* ---------------- PHẦN II: Đúng/Sai ---------------- */
  p2: [
    { id:"P2-1", cd:"Cơ cấu kinh tế", q:`Cho bảng số liệu: <b>SỐ DÂN, GDP VÀ THU NHẬP BÌNH QUÂN ĐẦU NGƯỜI CỦA NƯỚC TA GIAI ĐOẠN 2010 – 2021</b>
      <table><tr><th>Tiêu chí</th><th>2010</th><th>2018</th><th>2021</th></tr>
      <tr><td>Số dân (triệu người)</td><td>87,0</td><td>94,7</td><td>98,5</td></tr>
      <tr><td>GDP (nghìn tỉ đồng)</td><td>2 739,8</td><td>70 090,4</td><td>84 874,8</td></tr>
      <tr><td>Thu nhập bình quân đầu người một tháng (nghìn đồng/người)</td><td>1 387</td><td>3 874</td><td>4 673</td></tr></table>
      <i>(Nguồn: Niên giám thống kê Việt Nam năm 2016, năm 2022)</i>`,
      y:[ {t:"Quy mô dân số và GDP của nước ta giai đoạn 2010 – 2021 đều tăng, trong đó GDP có tốc độ tăng nhanh hơn.", a:true},
          {t:"Thu nhập bình quân đầu người một tháng của nước ta giai đoạn 2010 – 2021 tăng liên tục.", a:true},
          {t:"Quy mô dân số của nước ta giai đoạn 2010 – 2021 giảm liên tục.", a:false},
          {t:"Thu nhập bình quân đầu người một tháng của nước ta năm 2021 gấp 3,4 lần so với năm 2010.", a:true} ],
      gt:"a) Dân số tăng 98,5 ÷ 87,0 ≈ 1,13 lần, GDP tăng nhiều lần hơn. c) Dân số tăng liên tục. d) 4 673 ÷ 1 387 ≈ 3,4 lần." },
    { id:"P2-2", cd:"Cơ cấu kinh tế", q:`Cho bảng số liệu: <b>GDP CỦA NƯỚC TA GIAI ĐOẠN 2010 – 2020</b> <i>(Đơn vị: tỉ đồng)</i>
      <table><tr><th>Năm</th><th>2010</th><th>2015</th><th>2018</th><th>2020</th></tr>
      <tr><td>Nông nghiệp, lâm nghiệp, thủy sản</td><td>421 253</td><td>489 989</td><td>535 022</td><td>565 987</td></tr>
      <tr><td>Công nghiệp, xây dựng</td><td>904 775</td><td>1 778 887</td><td>2 561 274</td><td>2 955 806</td></tr>
      <tr><td>Dịch vụ</td><td>1 113 126</td><td>2 190 376</td><td>2 955 777</td><td>3 365 060</td></tr>
      <tr><td>Thuế sản phẩm trừ trợ cấp sản phẩm</td><td>300 689</td><td>470 631</td><td>629 411</td><td>705 470</td></tr></table>
      <i>(Nguồn: Niên giám thống kê Việt Nam 2016, năm 2022)</i>`,
      y:[ {t:"Giá trị sản xuất của các ngành kinh tế ở nước ta có tốc độ tăng không đều nhau.", a:true},
          {t:"Giá trị sản xuất ngành nông nghiệp, lâm nghiệp, thủy sản luôn chiếm tỉ trọng thấp nhất.", a:true},
          {t:"Giá trị sản xuất của ngành dịch vụ có tốc độ tăng trưởng mạnh nhất.", a:false},
          {t:"Giá trị sản xuất của ngành công nghiệp, xây dựng tăng trưởng liên tục qua các năm.", a:true} ],
      gt:"Năm 2020 so với 2010: nông – lâm – thuỷ sản ≈ 134,4%; công nghiệp, xây dựng ≈ 326,7%; dịch vụ ≈ 302,3% → tăng không đều, công nghiệp – xây dựng tăng nhanh nhất (c sai). b) Thấp nhất trong 3 khu vực kinh tế." },
    { id:"P2-3", cd:"Nông – lâm – thuỷ sản", q:`Cho bảng số liệu: <b>DIỆN TÍCH MỘT SỐ CÂY CÔNG NGHIỆP LÂU NĂM Ở NƯỚC TA</b> <i>(Đơn vị: nghìn ha)</i>
      <table><tr><th>Năm</th><th>Tổng diện tích cây CN lâu năm</th><th>Chè</th><th>Cà phê</th><th>Cao su</th><th>Hồ tiêu</th></tr>
      <tr><td>2010</td><td>2 010,5</td><td>129,9</td><td>554,8</td><td>748,7</td><td>51,3</td></tr>
      <tr><td>2020</td><td>2 185,8</td><td>121,3</td><td>695,5</td><td>932,4</td><td>131,8</td></tr></table>
      <i>(Nguồn: Niên giám thống kê Việt Nam 2020, NXB Thống kê, 2020)</i>`,
      y:[ {t:"Năm 2020 diện tích cây cao su lớn nhất.", a:true},
          {t:"Diện tích cây cà phê có tốc độ tăng nhanh hơn hồ tiêu.", a:false},
          {t:"Tỉ lệ diện tích các cây công nghiệp đều tăng.", a:false},
          {t:"Diện tích cây công nghiệp lâu năm tăng là do mang lại giá trị kinh tế cao.", a:true} ],
      gt:"b) Cà phê 695,5 ÷ 554,8 ≈ 125,4%, hồ tiêu 131,8 ÷ 51,3 ≈ 256,9% → hồ tiêu tăng nhanh hơn. c) Diện tích chè giảm (129,9 → 121,3)." },
    { id:"P2-4", cd:"Nông – lâm – thuỷ sản", q:"Cho thông tin sau: <i>Trang trại ở nước ta được bắt đầu phát triển gắn liền với nền kinh tế sản xuất hàng hoá. Đến năm 2021, cả nước có 23 771 trang trại. Cùng với xu hướng chuyển dịch của ngành nông nghiệp, số lượng và cơ cấu trang trại theo lĩnh vực hoạt động cũng có sự thay đổi.</i>",
      y:[ {t:"Hiện nay, ở nước ta có nhiều loại trang trại khác nhau, chiếm tỉ lệ cao nhất là các trang trại chăn nuôi.", a:true},
          {t:"Phát triển các trang trại góp phần tận dụng tài nguyên, bảo vệ môi trường và có hiệu quả kinh tế cao.", a:true},
          {t:"Các trang trại mang lại ý nghĩa lớn cho các vùng nông thôn là giải quyết phần lớn việc làm cho lao động.", a:false},
          {t:"Đẩy mạnh phát triển mô hình trang trại góp phần tăng cường cơ sở hạ tầng và điều kiện sống ở nông thôn.", a:true} ],
      gt:"c) Trang trại có tạo thêm việc làm nhưng không giải quyết phần lớn việc làm cho lao động nông thôn." }
  ],

  /* ---------------- PHẦN III: trả lời ngắn, 0,25 điểm/câu ---------------- */
  p3: [
    { id:"P3-1", cd:"Dân cư – Lao động", q:"Theo Niên giám thống kê năm 2022, tổng số lao động nước ta là 50 604,7 nghìn người, số lao động trong khu vực công nghiệp, xây dựng là 24 442,0 nghìn người. Tỉ trọng lao động của khu vực công nghiệp, xây dựng là bao nhiêu phần trăm so với tổng số lao động <i>(làm tròn kết quả đến số thập phân thứ nhất của %)</i>?", a:"48,3", dv:"%",
      gt:"24 442,0 ÷ 50 604,7 × 100 ≈ 48,3%." },
    { id:"P3-2", cd:"Dân cư – Lao động", q:"Theo Niên giám thống kê năm 2022, quy mô dân số vùng Bắc Trung Bộ và Duyên hải miền Trung là 20 661,7 nghìn người; diện tích là 95 847,9 km². Mật độ dân số của vùng là bao nhiêu người/km² <i>(làm tròn đến hàng đơn vị)</i>?", a:"216", dv:"người/km²",
      gt:"20 661 700 ÷ 95 847,9 ≈ 215,6 → 216 người/km²." },
    { id:"P3-3", cd:"Dân cư – Lao động", q:`Cho bảng số liệu: <b>LỰC LƯỢNG LAO ĐỘNG TỪ 15 TUỔI TRỞ LÊN Ở NƯỚC TA, GIAI ĐOẠN 2000 – 2022</b> <i>(Đơn vị: nghìn người)</i>
      <table><tr><th>Năm</th><th>2000</th><th>2005</th><th>2010</th><th>2015</th><th>2022</th></tr>
      <tr><td>Lực lượng lao động</td><td>38 545</td><td>44 905</td><td>50 474</td><td>54 266</td><td>51 705</td></tr></table>
      <i>(Nguồn: gso.gov.vn)</i><br>Tính tốc độ tăng trưởng số lao động của nước ta năm 2022 so với năm 2010 <i>(coi năm 2010 = 100%, làm tròn kết quả đến hàng đơn vị của %)</i>.`, a:"102", dv:"%",
      gt:"51 705 ÷ 50 474 × 100 ≈ 102,4 → 102%." },
    { id:"P3-4", cd:"Dân cư – Lao động", q:"Năm 2021, diện tích đất tự nhiên của nước ta là 33 134,5 nghìn ha, số dân là 98,5 triệu người. Tính mật độ dân số của nước ta năm 2021 <i>(làm tròn kết quả đến hàng đơn vị của người/km²)</i>.", a:"297", dv:"người/km²",
      gt:"33 134,5 nghìn ha = 331 345 km². 98 500 000 ÷ 331 345 ≈ 297,3 → 297 người/km²." },
    { id:"P3-5", cd:"Nông – lâm – thuỷ sản", q:"Năm 2022, nước ta có tổng diện tích lúa là 7 109,0 nghìn ha, sản lượng lúa đạt 47 085,3 nghìn tấn. Tính năng suất lúa nước ta năm 2022 <i>(làm tròn kết quả đến số thập phân thứ nhất của tạ/ha)</i>.", a:"66,2", dv:"tạ/ha",
      gt:"47 085,3 ÷ 7 109,0 ≈ 6,623 tấn/ha = 66,2 tạ/ha." },
    { id:"P3-6", cd:"Nông – lâm – thuỷ sản", q:`Cho bảng số liệu: <b>SẢN LƯỢNG VÀ NĂNG SUẤT MÍA CỦA NƯỚC TA GIAI ĐOẠN 2018 – 2021</b>
      <table><tr><th>Năm</th><th>2018</th><th>2019</th><th>2020</th><th>2021</th></tr>
      <tr><td>Sản lượng (nghìn tấn)</td><td>17 945,5</td><td>15 685,6</td><td>11 534,6</td><td>10 740,9</td></tr>
      <tr><td>Năng suất (tạ/ha)</td><td>666,4</td><td>659,3</td><td>622,0</td><td>647,4</td></tr></table>
      <i>(Nguồn: Niên giám thống kê Việt Nam 2021, NXB Thống kê, 2022)</i><br>Lấy năm 2018 = 100%, tốc độ tăng trưởng diện tích mía năm 2021 cao hơn tốc độ tăng trưởng sản lượng mía bao nhiêu % <i>(làm tròn kết quả đến chữ số thập phân thứ nhất của %)</i>?`, a:"1,7", dv:"%",
      gt:"Diện tích = sản lượng ÷ năng suất: 2018 ≈ 269,3 nghìn ha; 2021 ≈ 165,9 nghìn ha → tốc độ tăng trưởng diện tích ≈ 61,6%. Sản lượng: 10 740,9 ÷ 17 945,5 × 100 ≈ 59,9%. Chênh lệch: 61,6 − 59,9 = 1,7%." },
    { id:"P3-7", cd:"Công nghiệp", q:`Cho bảng số liệu: <b>SẢN LƯỢNG CÔNG NGHIỆP NĂNG LƯỢNG NƯỚC TA GIAI ĐOẠN 2010 – 2022</b>
      <table><tr><th>Năm</th><th>2010</th><th>2015</th><th>2018</th><th>2022</th></tr>
      <tr><td>Dầu khí (triệu tấn)</td><td>15,0</td><td>18,7</td><td>14,0</td><td>10,8</td></tr>
      <tr><td>Than (triệu tấn)</td><td>44,8</td><td>41,6</td><td>42,3</td><td>49,8</td></tr>
      <tr><td>Điện (tỉ kWh)</td><td>91,7</td><td>157,9</td><td>209,2</td><td>258,7</td></tr></table>
      Năm 2022, sản lượng điện tăng gấp mấy lần so với năm 2010 <i>(làm tròn kết quả đến số thập phân thứ hai)</i>?`, a:"2,82", dv:"lần",
      gt:"258,7 ÷ 91,7 ≈ 2,82 lần." },
    { id:"P3-8", cd:"Công nghiệp", q:`Cho bảng số liệu: <b>SẢN LƯỢNG CÔNG NGHIỆP NĂNG LƯỢNG NƯỚC TA GIAI ĐOẠN 2010 – 2022</b>
      <table><tr><th>Năm</th><th>2010</th><th>2015</th><th>2018</th><th>2022</th></tr>
      <tr><td>Dầu khí (triệu tấn)</td><td>15,0</td><td>18,7</td><td>14,0</td><td>10,8</td></tr>
      <tr><td>Than (triệu tấn)</td><td>44,8</td><td>41,6</td><td>42,3</td><td>49,8</td></tr>
      <tr><td>Điện (tỉ kWh)</td><td>91,7</td><td>157,9</td><td>209,2</td><td>258,7</td></tr></table>
      Năm 2022, sản lượng dầu khí giảm bao nhiêu triệu tấn so với năm 2010 <i>(làm tròn kết quả đến số thập phân thứ nhất)</i>?`, a:"4,2", dv:"triệu tấn",
      gt:"15,0 − 10,8 = 4,2 triệu tấn." },
    { id:"P3-9", cd:"Công nghiệp", q:`Cho bảng số liệu: <b>SẢN LƯỢNG CÔNG NGHIỆP NĂNG LƯỢNG NƯỚC TA GIAI ĐOẠN 2010 – 2022</b>
      <table><tr><th>Năm</th><th>2010</th><th>2015</th><th>2018</th><th>2022</th></tr>
      <tr><td>Dầu khí (triệu tấn)</td><td>15,0</td><td>18,7</td><td>14,0</td><td>10,8</td></tr>
      <tr><td>Than (triệu tấn)</td><td>44,8</td><td>41,6</td><td>42,3</td><td>49,8</td></tr>
      <tr><td>Điện (tỉ kWh)</td><td>91,7</td><td>157,9</td><td>209,2</td><td>258,7</td></tr></table>
      Tính tốc độ tăng trưởng sản lượng than nước ta năm 2022 so với năm 2010 <i>(lấy năm 2010 = 100%, làm tròn kết quả đến hàng đơn vị của %)</i>.`, a:"111", dv:"%",
      gt:"49,8 ÷ 44,8 × 100 ≈ 111,2 → 111%." }
  ]
};
