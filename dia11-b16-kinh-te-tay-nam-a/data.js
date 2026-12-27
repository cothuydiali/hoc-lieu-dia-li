/* =========================================================
   TRẮC NGHIỆM BÀI 16. KINH TẾ KHU VỰC TÂY NAM Á – ĐỊA LÍ 11 (Kết nối tri thức)
   Số liệu và đáp án đối chiếu SGK tr. 74–78 (riêng P3-10: bảng 17, tr. 79).
   ---------------------------------------------------------
   Cách sửa đáp án:
   - Phần I:   a = số thứ tự phương án đúng (0 = A, 1 = B, 2 = C, 3 = D)
   - Phần II:  mỗi ý có a: true (Đúng) hoặc false (Sai)
   - Phần III: a = đáp số (viết dấu phẩy hay dấu chấm đều được)
   ========================================================= */

const BAI = {
  id: "dia11-b16-kinh-te-tay-nam-a",
  tieuDe: "Trắc nghiệm Bài 16. Kinh tế khu vực Tây Nam Á",
  moTa: "40 câu theo cấu trúc đề mới: nhiều lựa chọn · đúng/sai · trả lời ngắn",
  // Đề luyện lấy ngẫu nhiên, đúng cấu trúc đề kiểm tra
  deLuyen: { p1: 12, p2: 2, p3: 4 },

  onNhanh: [
    { cd: "Tình hình kinh tế", video: "", y: [
      "Quy mô GDP tăng liên tục giai đoạn 2000 – 2019; năm 2020 là 3 184,2 tỉ USD, chiếm 3,8% GDP toàn cầu. Chênh lệch giữa các nước rất lớn.",
      "Tăng trưởng nhiều biến động, thiếu ổn định do bất ổn xã hội, giá dầu thế giới, dịch bệnh.",
      "Cơ cấu: nông nghiệp khoảng 10% (giảm); công nghiệp và dịch vụ hơn 80% (tăng)."
    ]},
    { cd: "Nông nghiệp", video: "video/v3-nong-nghiep-i-xra-en.mp4", y: [
      "Khó khăn: khí hậu khô hạn, diện tích đất canh tác ít.",
      "Trồng lúa gạo, lúa mì, bông, thuốc lá, cà phê, ô-liu, cây ăn quả; chăn thả là hình thức chăn nuôi phổ biến.",
      "Nông nghiệp công nghệ cao: I-xra-en, Các Tiểu vương quốc A-rập Thống nhất, Thổ Nhĩ Kỳ."
    ]},
    { cd: "Công nghiệp", video: "video/v2-dau-khi-tay-nam-a.mp4", y: [
      "Khai thác, chế biến dầu khí là ngành then chốt.",
      "Dệt, may khá mạnh nhờ nguồn bông; công nghiệp thực phẩm, hàng tiêu dùng chưa thực sự phát triển.",
      "Đang đầu tư mạnh năng lượng tái tạo, nhất là năng lượng mặt trời."
    ]},
    { cd: "Dịch vụ", video: "video/v4-du-lich-uae.mp4", y: [
      "Hàng hải là thế mạnh; đường hàng không là loại hình giao thông chính trong khu vực.",
      "Xuất khẩu nổi bật nhất: sản phẩm từ dầu mỏ và khí tự nhiên. Đối tác chủ yếu: các nước châu Á, EU, Hoa Kỳ.",
      "Du lịch năm 2019 đón 146 triệu lượt khách, đứng đầu là Thổ Nhĩ Kỳ (45 triệu)."
    ]},
    { cd: "Kĩ năng", video: "", y: [
      "Tỉ trọng (%) = bộ phận ÷ tổng × 100.",
      "Số lần tăng = năm sau ÷ năm trước. Tăng (giảm) bao nhiêu % = (năm sau − năm trước) ÷ năm trước × 100.",
      "Chênh lệch giữa hai tốc độ tăng trưởng tính bằng điểm phần trăm (%)."
    ]}
  ],

  /* ---------------- PHẦN I: 0,25 điểm/câu ---------------- */
  p1: [
    { id:"P1-1", cd:"Tình hình kinh tế", q:"Trong giai đoạn 2000 – 2019, quy mô GDP của khu vực Tây Nam Á",
      o:["giảm liên tục.","tăng liên tục.","không thay đổi.","tăng rồi giảm."], a:1,
      gt:"GDP tăng từ 1 083,1 tỉ USD (2000) lên 3 602,4 tỉ USD (2019), đến năm 2020 mới giảm." },
    { id:"P1-2", cd:"Tình hình kinh tế", q:"Năm 2020, GDP của khu vực Tây Nam Á chiếm khoảng bao nhiêu phần trăm GDP toàn cầu?",
      o:["10,0%.","6,3%.","5,0%.","3,8%."], a:3,
      gt:"3 184,2 tỉ USD, bằng 3,8% GDP toàn cầu." },
    { id:"P1-3", cd:"Tình hình kinh tế", q:"Trong các quốc gia sau, quốc gia nào có quy mô GDP lớn nhất năm 2020?",
      o:["Thổ Nhĩ Kỳ.","I-xra-en.","I-ran.","Ca-ta."], a:0,
      gt:"Bảng 16.2: Thổ Nhĩ Kỳ 720,0 tỉ USD; I-xra-en 407,1; I-ran 239,7; Ca-ta 144,4." },
    { id:"P1-4", cd:"Tình hình kinh tế", q:"Đặc điểm nổi bật về tăng trưởng kinh tế của khu vực Tây Nam Á là",
      o:["luôn cao hơn mức trung bình thế giới.","tăng nhanh và rất ổn định qua các năm.","có nhiều biến động và thiếu ổn định.","luôn đạt giá trị âm trong nhiều năm."], a:2,
      gt:"Bảng 16.3: 6,0% (2010); 1,1% (2015); 1,8% (2019); −6,3% (2020)." },
    { id:"P1-5", cd:"Tình hình kinh tế", q:"Cơ cấu kinh tế khu vực Tây Nam Á đang chuyển dịch theo hướng",
      o:["giảm tỉ trọng nông nghiệp, tăng tỉ trọng công nghiệp và dịch vụ.","tăng tỉ trọng nông nghiệp, giảm tỉ trọng công nghiệp và dịch vụ.","giảm tỉ trọng dịch vụ, tăng tỉ trọng nông nghiệp và công nghiệp.","giảm tỉ trọng công nghiệp, tăng tỉ trọng nông nghiệp và dịch vụ."], a:0,
      gt:"Nông nghiệp khoảng 10%, có xu hướng giảm; công nghiệp và dịch vụ hơn 80%, có xu hướng tăng." },
    { id:"P1-6", cd:"Tình hình kinh tế", q:"Tăng trưởng kinh tế của khu vực Tây Nam Á có nhiều biến động chủ yếu do",
      o:["động đất, núi lửa và lũ lụt lớn xảy ra liên tiếp.","thiếu vốn, thiếu lao động và ít khoáng sản.","dân số già, thị trường trong nước thu hẹp.","bất ổn xã hội, giá dầu thế giới và dịch bệnh."], a:3,
      gt:"SGK tr. 75: do sự bất ổn xã hội, giá dầu trên thế giới không ổn định, dịch bệnh…" },
    { id:"P1-7", cd:"Tình hình kinh tế", q:"Nguyên nhân nào sau đây <b>không</b> phải là nguyên nhân chủ yếu dẫn đến chênh lệch trình độ phát triển kinh tế giữa các nước Tây Nam Á?",
      o:["Tài nguyên dầu mỏ phân bố không đều.","Chính sách phát triển khác nhau.","Tất cả các nước đều có khí hậu khô hạn.","Mức đầu tư khoa học – công nghệ khác nhau."], a:2,
      gt:"Khí hậu khô hạn là đặc điểm khá chung của khu vực nên không giải thích được sự chênh lệch giữa các nước." },
    { id:"P1-8", cd:"Tình hình kinh tế", q:"Ca-ta, Các Tiểu vương quốc A-rập Thống nhất đang giảm dần sự lệ thuộc vào dầu khí bằng cách",
      o:["mở rộng diện tích trồng lúa nước.","đẩy mạnh phát triển kinh tế tri thức.","ngừng toàn bộ hoạt động xuất khẩu dầu.","chuyển hẳn sang chăn nuôi du mục."], a:1,
      gt:"SGK tr. 75: giảm dần sự lệ thuộc vào dầu khí thông qua đẩy mạnh phát triển nền kinh tế tri thức." },

    { id:"P1-9", cd:"Nông nghiệp", q:"Khó khăn lớn nhất đối với sản xuất nông nghiệp của khu vực Tây Nam Á là",
      o:["khí hậu khô hạn, ít đất canh tác.","mùa đông lạnh giá, nhiều băng tuyết.","mưa lớn quanh năm, đất bị ngập úng.","thiếu thị trường tiêu thụ nông sản."], a:0,
      gt:"Khí hậu khô hạn và diện tích đất canh tác ít làm nông nghiệp tương đối khó khăn." },
    { id:"P1-10", cd:"Nông nghiệp", q:"Hình thức chăn nuôi phổ biến ở khu vực Tây Nam Á là",
      o:["chuồng trại.","công nghiệp.","chăn thả.","bán công nghiệp."], a:2,
      gt:"SGK tr. 76: chăn thả vẫn là hình thức chăn nuôi phổ biến trong khu vực." },
    { id:"P1-11", cd:"Nông nghiệp", q:"Các vật nuôi chủ yếu ở khu vực Tây Nam Á là",
      o:["trâu, lợn, gia cầm.","bò, dê, cừu.","lợn, ngựa, tuần lộc.","trâu, bò, lợn."], a:1 },
    { id:"P1-12", cd:"Nông nghiệp", q:"Nhóm nước nào sau đây đẩy mạnh phát triển nông nghiệp công nghệ cao?",
      o:["Y-ê-men, Xi-ri, I-rắc.","Áp-ga-ni-xtan, Y-ê-men, Li-băng.","Xi-ri, Ô-man, Gru-di-a.","I-xra-en, Các Tiểu vương quốc A-rập Thống nhất, Thổ Nhĩ Kỳ."], a:3,
      gt:"SGK tr. 75 nêu ba nước này có nền nông nghiệp tiên tiến." },
    { id:"P1-13", cd:"Nông nghiệp", q:"Nhóm cây nào sau đây gồm các cây công nghiệp chính của khu vực Tây Nam Á?",
      o:["Cao su, hồ tiêu, điều.","Chè, cao su, dừa.","Bông, thuốc lá, cà phê, ô-liu.","Lúa gạo, lúa mì, ngô, khoai."], a:2 },
    { id:"P1-14", cd:"Nông nghiệp", q:"Dựa vào hình 16.2, vùng ít hoặc không sản xuất nông nghiệp của Tây Nam Á tập trung chủ yếu ở",
      img:"img/h16-2-nong-nghiep.jpg",
      o:["ven Biển Đen.","bán đảo A-ráp.","phía tây Thổ Nhĩ Kỳ.","đồng bằng Lưỡng Hà."], a:1,
      gt:"Màu tím nhạt (vùng ít hoặc không sản xuất nông nghiệp) phủ phần lớn bán đảo A-ráp, nơi khí hậu khô hạn và nhiều hoang mạc." },

    { id:"P1-15", cd:"Công nghiệp", q:"Ngành công nghiệp then chốt của nhiều quốc gia ở khu vực Tây Nam Á là",
      o:["chế biến lương thực, thực phẩm.","sản xuất hàng tiêu dùng.","luyện kim đen và cơ khí.","khai thác, chế biến dầu khí."], a:3 },
    { id:"P1-16", cd:"Công nghiệp", q:"Công nghiệp dệt, may của khu vực Tây Nam Á phát triển khá mạnh do có nguồn nguyên liệu",
      o:["bông.","tơ tằm.","lanh.","đay."], a:0,
      gt:"Nguồn bông từ Thổ Nhĩ Kỳ, Xi-ri, I-ran, I-rắc." },
    { id:"P1-17", cd:"Công nghiệp", q:"Tây Nam Á phải nhập khẩu nhiều thực phẩm và hàng tiêu dùng chủ yếu vì",
      o:["người dân chỉ dùng hàng nước ngoài.","các nước cấm sản xuất trong khu vực.","các ngành này chưa thực sự phát triển.","giá thành sản xuất trong nước quá thấp."], a:2 },
    { id:"P1-18", cd:"Công nghiệp", q:"Loại năng lượng tái tạo được nhiều nước Tây Nam Á đầu tư phát triển mạnh nhất là",
      o:["thuỷ điện.","năng lượng mặt trời.","năng lượng thuỷ triều.","địa nhiệt."], a:1,
      gt:"Khí hậu khô, nhiều nắng là điều kiện thuận lợi. Tiêu biểu: Các Tiểu vương quốc A-rập Thống nhất, A-rập Xê-út." },
    { id:"P1-19", cd:"Công nghiệp", q:"Dựa vào hình 16.3, trung tâm công nghiệp nào sau đây nằm ven vịnh Péc-xích?",
      img:"img/h16-3-cong-nghiep.jpg",
      o:["Đô-ha.","An-ca-ra.","I-xtan-bun.","A-đen."], a:0,
      gt:"Đô-ha (Ca-ta) nằm ven vịnh Péc-xích. An-ca-ra ở nội địa Thổ Nhĩ Kỳ; I-xtan-bun ở tây bắc; A-đen ở phía nam Y-ê-men." },
    { id:"P1-20", cd:"Công nghiệp", q:"Ý nghĩa chủ yếu của việc phát triển năng lượng tái tạo đối với các nước giàu dầu mỏ ở Tây Nam Á là",
      o:["thay thế hoàn toàn ngành dầu khí ngay lập tức.","tạo thêm nguồn nước ngọt cho nông nghiệp.","tăng sản lượng dầu mỏ khai thác hằng năm.","đa dạng hoá kinh tế, giảm lệ thuộc vào dầu khí."], a:3 },

    { id:"P1-21", cd:"Dịch vụ", q:"Loại hình giao thông chính trong nội bộ khu vực Tây Nam Á là",
      o:["đường sông.","đường sắt.","đường hàng không.","đường ống."], a:2,
      gt:"SGK tr. 78: đường hàng không là loại hình giao thông chính trong khu vực; hàng hải là một thế mạnh nhờ các cảng lớn." },
    { id:"P1-22", cd:"Dịch vụ", q:"Mặt hàng xuất khẩu nổi bật nhất của khu vực Tây Nam Á là",
      o:["nông sản nhiệt đới.","sản phẩm từ dầu mỏ và khí tự nhiên.","máy móc và thiết bị điện tử.","hàng dệt, may và giày dép."], a:1 },
    { id:"P1-23", cd:"Dịch vụ", q:"Các đối tác thương mại chủ yếu của khu vực Tây Nam Á là",
      o:["các nước châu Á, EU, Hoa Kỳ.","các nước châu Phi, Ô-xtrây-li-a, Bra-xin.","các nước Mỹ La-tinh, Liên bang Nga, Ca-na-đa.","các nước châu Phi, Mỹ La-tinh, Nam Á."], a:0 },
    { id:"P1-24", cd:"Dịch vụ", q:"Du lịch Tây Nam Á thu hút được số lượng lớn du khách chủ yếu nhờ",
      o:["khí hậu mát mẻ, mưa nhiều quanh năm.","giá dầu thấp và chi phí sinh hoạt rẻ.","toàn bộ khu vực luôn ổn định về chính trị.","đầu tư hạ tầng và chính sách khuyến khích du lịch."], a:3 }
  ],

  /* ---------------- PHẦN II: tối đa 1 điểm/câu ---------------- */
  p2: [
    { id:"P2-1", cd:"Tình hình kinh tế", q:`Cho bảng số liệu: TỐC ĐỘ TĂNG TRƯỞNG GDP CỦA KHU VỰC TÂY NAM Á VÀ THẾ GIỚI GIAI ĐOẠN 2010 – 2020 (%)
      <table><tr><th>Năm</th><th>2010</th><th>2015</th><th>2019</th><th>2020</th></tr>
      <tr><td>Tây Nam Á</td><td>6,0</td><td>1,1</td><td>1,8</td><td>−6,3</td></tr>
      <tr><td>Thế giới</td><td>4,5</td><td>3,0</td><td>2,6</td><td>−3,3</td></tr></table>`,
      y:[ { t:"Tăng trưởng GDP của Tây Nam Á có nhiều biến động, thiếu ổn định.", a:true },
          { t:"Từ năm 2015 đến năm 2019, tốc độ tăng trưởng của Tây Nam Á luôn cao hơn thế giới.", a:false },
          { t:"Năm 2010, tốc độ tăng trưởng của Tây Nam Á cao hơn thế giới 1,5 điểm phần trăm.", a:true },
          { t:"Năm 2020, dịch bệnh và giá dầu biến động góp phần làm GDP của khu vực giảm sâu hơn thế giới.", a:true } ],
      gt:"b) Sai: năm 2015 (1,1 < 3,0) và 2019 (1,8 < 2,6) đều thấp hơn thế giới. c) 6,0 − 4,5 = 1,5." },
    { id:"P2-2", cd:"Tình hình kinh tế", q:`Cho bảng số liệu: QUY MÔ GDP THEO GIÁ HIỆN HÀNH CỦA KHU VỰC TÂY NAM Á VÀ THẾ GIỚI GIAI ĐOẠN 2000 – 2020 (tỉ USD)
      <table><tr><th>Năm</th><th>2000</th><th>2010</th><th>2019</th><th>2020 (*)</th></tr>
      <tr><td>Tây Nam Á</td><td>1 083,1</td><td>3 260,9</td><td>3 602,4</td><td>3 184,2</td></tr>
      <tr><td>Thế giới</td><td>33 830,9</td><td>66 596,0</td><td>87 652,9</td><td>84 906,8</td></tr></table>
      <i>(*) Số liệu năm 2020 không bao gồm Xi-ri.</i>`,
      y:[ { t:"Quy mô GDP của Tây Nam Á tăng liên tục trong cả giai đoạn 2000 – 2020.", a:false },
          { t:"Năm 2020, Tây Nam Á chiếm khoảng 3,8% GDP toàn thế giới.", a:true },
          { t:"Giai đoạn 2010 – 2019, GDP của Tây Nam Á tăng nhanh hơn GDP của thế giới.", a:false },
          { t:"Biểu đồ cột là dạng thích hợp để thể hiện quy mô GDP của Tây Nam Á qua các năm trong bảng.", a:true } ],
      gt:"a) Sai: năm 2020 giảm so với 2019. c) Sai: Tây Nam Á tăng khoảng 1,1 lần, thế giới tăng khoảng 1,3 lần." },
    { id:"P2-3", cd:"Nông nghiệp", q:`Đọc thông tin sau: “Sản xuất nông nghiệp của khu vực Tây Nam Á tương đối khó khăn do khí hậu khô hạn, diện tích đất canh tác ít. Các quốc gia có nền nông nghiệp tiên tiến, đẩy mạnh phát triển nông nghiệp công nghệ cao như I-xra-en, Các Tiểu vương quốc A-rập Thống nhất, Thổ Nhĩ Kỳ.” <i>(SGK Địa lí 11, tr. 75)</i>`,
      y:[ { t:"Điều kiện tự nhiên của Tây Nam Á nhìn chung không thuận lợi cho nông nghiệp.", a:true },
          { t:"Vùng trồng trọt phân bố đồng đều trên khắp bán đảo A-ráp.", a:false },
          { t:"Tưới nước tự động là một giải pháp giúp I-xra-en thích ứng với tình trạng thiếu nước.", a:true },
          { t:"Chăn nuôi trong khu vực chủ yếu theo hình thức công nghiệp, quy mô lớn.", a:false } ],
      gt:"b) Sai: phần lớn bán đảo A-ráp ít hoặc không sản xuất nông nghiệp (hình 16.2). d) Sai: chăn thả là hình thức phổ biến." },
    { id:"P2-4", cd:"Công nghiệp", q:`Đọc thông tin sau: “Công nghiệp khai thác, chế biến dầu khí là ngành then chốt và đóng góp lớn vào quy mô GDP của nhiều quốc gia Tây Nam Á… Hiện nay, nhiều nước khu vực Tây Nam Á đang đầu tư và phát triển mạnh năng lượng tái tạo (nhất là năng lượng mặt trời).” <i>(SGK Địa lí 11, tr. 77)</i>`,
      y:[ { t:"Dệt, may phát triển khá mạnh chủ yếu nhờ nguồn len nhập khẩu từ châu Âu.", a:false },
          { t:"Dầu khí là động lực quan trọng thúc đẩy kinh tế của nhiều nước trong khu vực.", a:true },
          { t:"Công nghiệp thực phẩm đã phát triển mạnh, đáp ứng đủ nhu cầu nên không cần nhập khẩu.", a:false },
          { t:"Phát triển điện mặt trời phù hợp với điều kiện khí hậu khô, nhiều nắng của khu vực.", a:true } ],
      gt:"a) Sai: nhờ nguồn bông từ Thổ Nhĩ Kỳ, Xi-ri, I-ran, I-rắc. c) Sai: ngành này chưa thực sự phát triển nên phải nhập khẩu nhiều." },
    { id:"P2-5", cd:"Dịch vụ", q:`Đọc thông tin sau: “Ngành du lịch Tây Nam Á thu hút được số lượng lớn du khách do đầu tư phát triển cơ sở hạ tầng và có những chính sách khuyến khích phát triển du lịch. Tổng lượng khách du lịch đến Tây Nam Á năm 2019 là 146 triệu, đứng đầu là Thổ Nhĩ Kỳ (45 triệu).” <i>(SGK Địa lí 11, tr. 78)</i>`,
      y:[ { t:"Năm 2019, Thổ Nhĩ Kỳ đón khoảng 31% tổng lượng khách du lịch đến Tây Nam Á.", a:true },
          { t:"Quần đảo Cây Cọ ở Đu-bai là ví dụ về đầu tư hạ tầng để phát triển du lịch.", a:true },
          { t:"Du lịch của khu vực phát triển chủ yếu nhờ khí hậu ôn hoà, mưa nhiều.", a:false },
          { t:"Phát triển du lịch giúp một số nước giảm bớt sự lệ thuộc vào dầu khí.", a:true } ],
      gt:"a) 45 ÷ 146 × 100 ≈ 30,8%. c) Sai: khu vực có khí hậu khô hạn; du lịch phát triển nhờ hạ tầng và chính sách." },
    { id:"P2-6", cd:"Tình hình kinh tế", q:`Cho bảng số liệu: QUY MÔ GDP THEO GIÁ HIỆN HÀNH CỦA MỘT SỐ QUỐC GIA TÂY NAM Á (tỉ USD)
      <table><tr><th>Quốc gia</th><th>Thổ Nhĩ Kỳ</th><th>A-rập Xê-út</th><th>Ca-ta</th><th>Y-ê-men</th></tr>
      <tr><td>Năm 2000</td><td>274,3</td><td>189,5</td><td>17,7</td><td>9,6</td></tr>
      <tr><td>Năm 2020</td><td>720,0</td><td>703,4</td><td>144,4</td><td>18,8</td></tr></table>`,
      y:[ { t:"Trong bốn nước, Thổ Nhĩ Kỳ có GDP tăng nhanh nhất.", a:false },
          { t:"GDP của cả bốn nước năm 2020 đều cao hơn năm 2000.", a:true },
          { t:"So với năm 2000, khoảng cách về số lần giữa Thổ Nhĩ Kỳ và Y-ê-men đã thu hẹp.", a:false },
          { t:"Sự khác nhau về tài nguyên dầu mỏ và chính sách phát triển góp phần tạo nên chênh lệch GDP giữa các nước.", a:true } ],
      gt:"a) Sai: Ca-ta tăng nhanh nhất (khoảng 8,2 lần), Thổ Nhĩ Kỳ khoảng 2,6 lần. c) Sai: từ khoảng 28,6 lần (2000) tăng lên 38,3 lần (2020)." }
  ],

  /* ---------------- PHẦN III: 0,25 điểm/câu ---------------- */
  p3: [
    { id:"P3-1", cd:"Kĩ năng", q:"Năm 2020, GDP của Tây Nam Á là 3 184,2 tỉ USD, GDP của thế giới là 84 906,8 tỉ USD. Tính tỉ trọng GDP của Tây Nam Á trong GDP thế giới <i>(làm tròn đến một chữ số thập phân của %)</i>.", a:"3,8", dv:"%",
      gt:"3 184,2 ÷ 84 906,8 × 100 ≈ 3,8%." },
    { id:"P3-2", cd:"Kĩ năng", q:"GDP của Tây Nam Á năm 2000 là 1 083,1 tỉ USD, năm 2019 là 3 602,4 tỉ USD. GDP năm 2019 gấp bao nhiêu lần năm 2000 <i>(làm tròn đến một chữ số thập phân)</i>?", a:"3,3", dv:"lần",
      gt:"3 602,4 ÷ 1 083,1 ≈ 3,3 lần." },
    { id:"P3-3", cd:"Kĩ năng", q:"GDP của Tây Nam Á năm 2019 là 3 602,4 tỉ USD, năm 2020 là 3 184,2 tỉ USD. So với năm 2019, GDP năm 2020 giảm bao nhiêu % <i>(làm tròn đến một chữ số thập phân)</i>?", a:"11,6", dv:"%",
      gt:"(3 602,4 − 3 184,2) ÷ 3 602,4 × 100 ≈ 11,6%. Số liệu theo giá hiện hành nên khác tốc độ tăng trưởng −6,3% ở bảng 16.3." },
    { id:"P3-4", cd:"Kĩ năng", q:"Năm 2020, GDP của Thổ Nhĩ Kỳ là 720,0 tỉ USD, của Y-ê-men là 18,8 tỉ USD. GDP của Thổ Nhĩ Kỳ gấp bao nhiêu lần Y-ê-men <i>(làm tròn đến hàng đơn vị)</i>?", a:"38", dv:"lần",
      gt:"720,0 ÷ 18,8 ≈ 38 lần." },
    { id:"P3-5", cd:"Kĩ năng", q:"GDP của Ca-ta năm 2000 là 17,7 tỉ USD, năm 2020 là 144,4 tỉ USD. GDP năm 2020 gấp bao nhiêu lần năm 2000 <i>(làm tròn đến một chữ số thập phân)</i>?", a:"8,2", dv:"lần",
      gt:"144,4 ÷ 17,7 ≈ 8,2 lần." },
    { id:"P3-6", cd:"Kĩ năng", q:"GDP của A-rập Xê-út năm 2000 là 189,5 tỉ USD, năm 2020 là 703,4 tỉ USD. GDP của nước này tăng thêm bao nhiêu tỉ USD <i>(làm tròn đến hàng đơn vị)</i>?", a:"514", dv:"tỉ USD",
      gt:"703,4 − 189,5 = 513,9 → 514 tỉ USD." },
    { id:"P3-7", cd:"Kĩ năng", q:"Năm 2020, tốc độ tăng trưởng GDP của Tây Nam Á là −6,3%, của thế giới là −3,3%. Tây Nam Á thấp hơn thế giới bao nhiêu điểm phần trăm?", a:"3", dv:"điểm %",
      gt:"−3,3 − (−6,3) = 3,0 điểm phần trăm." },
    { id:"P3-8", cd:"Kĩ năng", q:"Năm 2019, Tây Nam Á đón 146 triệu lượt khách du lịch, trong đó Thổ Nhĩ Kỳ đón 45 triệu lượt. Tính tỉ trọng của Thổ Nhĩ Kỳ <i>(làm tròn đến hàng đơn vị của %)</i>.", a:"31", dv:"%",
      gt:"45 ÷ 146 × 100 ≈ 30,8 → 31%." },
    { id:"P3-9", cd:"Kĩ năng", q:"Năm 2020, GDP của Thổ Nhĩ Kỳ là 720,0 tỉ USD, của A-rập Xê-út là 703,4 tỉ USD, của toàn khu vực Tây Nam Á là 3 184,2 tỉ USD. Hai nước này chiếm bao nhiêu % GDP của khu vực <i>(làm tròn đến một chữ số thập phân)</i>?", a:"44,7", dv:"%",
      gt:"(720,0 + 703,4) ÷ 3 184,2 × 100 ≈ 44,7%." },
    { id:"P3-10", cd:"Kĩ năng", q:"Năm 2020, sản lượng dầu mỏ khai thác của Tây Nam Á là 1 297,3 triệu tấn, sản lượng dầu mỏ xuất khẩu là 874,9 triệu tấn. Sản lượng xuất khẩu bằng bao nhiêu % sản lượng khai thác <i>(làm tròn đến hàng đơn vị)</i>?", a:"67", dv:"%",
      gt:"874,9 ÷ 1 297,3 × 100 ≈ 67%. Phần lớn dầu thô khai thác được dành cho xuất khẩu." }
  ]
};
