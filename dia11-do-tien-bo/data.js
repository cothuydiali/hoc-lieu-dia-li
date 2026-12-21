/* =========================================================
   ĐO TIẾN BỘ TRƯỚC – SAU · ĐỊA LÍ 11 · HỌC KÌ 1 (2026-2027)
   Hai đề SONG SONG, cùng ma trận "10.2-Dia 11-HK1-NH26-27.docx"
   (phần trắc nghiệm: 12 câu nhiều lựa chọn + 2 câu Đúng/Sai + 4 câu trả lời ngắn).
   Câu cùng số thứ tự ở hai đề đo cùng một yêu cầu cần đạt, cùng mức độ,
   nhưng khác nội dung/số liệu. Không lấy lại câu nào của đề cương ôn tập.
   ---------------------------------------------------------
   Link cho học sinh:
     Đo trước (đầu đợt ôn):  dia11-do-tien-bo/?de=truoc
     Đo sau   (cuối đợt ôn): dia11-do-tien-bo/?de=sau
   Kết quả về trang KetQua: cột Bài = dia11-do-tien-bo, cột Đề = do-truoc / do-sau.
   Trang so sánh: thong-ke/tien-bo.html?bai=dia11-do-tien-bo
   Mã câu: T = đề trước, S = đề sau; T1-5 và S1-5 cùng vị trí ma trận (Phần I câu 5).
   Số liệu trong bảng và Phần III là số liệu làm tròn (FAO, WB, UNWTO, Tổng cục Thống kê),
   đáp án tính đúng theo số cho trong đề.
   Cách sửa đáp án:
   - Phần I:   a = số thứ tự phương án đúng (0 = A, 1 = B, 2 = C, 3 = D)
   - Phần II:  mỗi ý có a: true (Đúng) hoặc false (Sai)
   - Phần III: a = đáp số
   ========================================================= */

const BAI = {
  id: "dia11-do-tien-bo",
  tieuDe: "Kiểm tra đánh giá – Địa lí 11",

  maTran: {
    "1-1": "Mỹ La-tinh · Đặc điểm tự nhiên (Biết)",
    "1-2": "Mỹ La-tinh · Dân cư – xã hội (Biết)",
    "1-3": "EU · Thể chế, vai trò các cơ quan (Biết)",
    "1-4": "EU · Thị trường chung, tự do lưu thông (Biết)",
    "1-5": "Đông Nam Á · Vị trí, phạm vi lãnh thổ (Biết)",
    "1-6": "Đông Nam Á · Điều kiện tự nhiên – khí hậu (Biết)",
    "1-7": "Đông Nam Á · Dân cư – xã hội (Biết)",
    "1-8": "Đông Nam Á · Nông nghiệp (Biết)",
    "1-9": "Đông Nam Á · Công nghiệp, dịch vụ (Biết)",
    "1-10": "Tây Nam Á · Vị trí địa lí (Biết)",
    "1-11": "Tây Nam Á · Tự nhiên, tài nguyên (Biết)",
    "1-12": "Tây Nam Á · Dân cư, xã hội (Biết)",
    "2-1a": "Đông Nam Á kinh tế · Bảng số liệu: đọc xu hướng",
    "2-1b": "Đông Nam Á kinh tế · Bảng số liệu: so sánh giá trị",
    "2-1c": "Đông Nam Á kinh tế · So sánh tốc độ tăng",
    "2-1d": "Đông Nam Á kinh tế · Giải thích điều kiện phát triển",
    "2-2a": "ASEAN · Mục tiêu / cơ chế hợp tác",
    "2-2b": "ASEAN · Bản chất hợp tác (nhận diện nhận định sai)",
    "2-2c": "ASEAN · Thành tựu / cơ hội của Việt Nam",
    "2-2d": "ASEAN · Thách thức",
    "3-1": "Kĩ năng · Tính mật độ dân số (Hiểu)",
    "3-2": "Kĩ năng · Tính cán cân xuất nhập khẩu (Hiểu)",
    "3-3": "Kĩ năng · Tính tốc độ tăng trưởng (Vận dụng)",
    "3-4": "Kĩ năng · Tính giá trị tuyệt đối từ tỉ trọng (Vận dụng)"
  },

  deCoDinh: {
    /* =============================== ĐỀ ĐO TRƯỚC =============================== */
    truoc: {
      ten: "Bài kiểm tra đầu vào – Địa lí 11 (Học kì 1)",
      moTa: "18 câu · khoảng 20–25 phút · làm trước khi ôn tập để cô biết em đang ở đâu.",
      ghiChu: "Bài gồm 12 câu nhiều lựa chọn, 2 câu Đúng/Sai, 4 câu trả lời ngắn. Em làm hết sức mình, không cần lo về điểm – bài này giúp cô biết phần nào cần ôn kĩ.",
      anDapAn: true,
      p1: [
        { id:"T1-1", cd:"Mỹ La-tinh", q:"Dãy núi trẻ, cao, chạy dọc phía tây khu vực Mỹ La-tinh là",
          o:["dãy Rốc-ki.","dãy An-đét.","dãy An-pơ.","dãy U-ran."], a:1,
          gt:"Dãy An-đét chạy dọc bờ tây Nam Mỹ; Rốc-ki ở Bắc Mỹ, An-pơ ở châu Âu, U-ran ở Liên bang Nga." },
        { id:"T1-2", cd:"Mỹ La-tinh", q:"Đặc điểm đô thị hoá ở khu vực Mỹ La-tinh là",
          o:["tỉ lệ dân thành thị thấp, đô thị hoá diễn ra chậm.","tỉ lệ dân thành thị cao, nhiều nơi đô thị hoá tự phát.","đô thị hoá gắn chặt với quá trình công nghiệp hoá.","phần lớn dân cư vẫn sống ở nông thôn."], a:1,
          gt:"Mỹ La-tinh có tỉ lệ dân thành thị cao (khoảng 80%), đô thị hoá tự phát, không tương xứng với công nghiệp hoá." },
        { id:"T1-3", cd:"EU", q:"Cơ quan của EU có nhiệm vụ đề xuất luật và thực thi các quyết định của EU là",
          o:["Nghị viện châu Âu.","Toà án Công lí châu Âu.","Uỷ ban châu Âu.","Ngân hàng Trung ương châu Âu."], a:2,
          gt:"Uỷ ban châu Âu là cơ quan hành pháp: đề xuất luật, thực thi quyết định, quản lí ngân sách." },
        { id:"T1-4", cd:"EU", q:"Thị trường chung châu Âu bảo đảm tự do lưu thông",
          o:["hàng hoá, dịch vụ, con người và tiền vốn.","hàng hoá, quân đội, con người và tiền vốn.","dịch vụ, vũ khí, con người và tiền vốn.","hàng hoá, dịch vụ, chính phủ và tiền vốn."], a:0,
          gt:"Bốn mặt tự do lưu thông: hàng hoá, dịch vụ, con người, tiền vốn." },
        { id:"T1-5", cd:"Đông Nam Á – Tự nhiên, dân cư", q:"Khu vực Đông Nam Á gồm hai bộ phận là",
          o:["Đông Nam Á lục địa và Đông Nam Á hải đảo.","Đông Nam Á phía bắc và Đông Nam Á phía nam.","Đông Nam Á đồng bằng và Đông Nam Á miền núi.","Đông Nam Á nhiệt đới và Đông Nam Á ôn đới."], a:0,
          gt:"Đông Nam Á gồm Đông Nam Á lục địa (bán đảo Trung Ấn) và Đông Nam Á hải đảo (Mã Lai)." },
        { id:"T1-6", cd:"Đông Nam Á – Tự nhiên, dân cư", q:"Khí hậu chủ yếu của Đông Nam Á lục địa là",
          o:["xích đạo.","ôn đới lục địa.","cận nhiệt địa trung hải.","nhiệt đới gió mùa."], a:3,
          gt:"Đông Nam Á lục địa có khí hậu nhiệt đới gió mùa; một phần phía bắc Mi-an-ma, Việt Nam có mùa đông lạnh." },
        { id:"T1-7", cd:"Đông Nam Á – Tự nhiên, dân cư", q:"Dân cư Đông Nam Á tập trung đông đúc ở",
          o:["các vùng núi cao và cao nguyên.","sâu trong nội địa các đảo lớn.","các đồng bằng châu thổ và vùng ven biển.","các vùng rừng rậm xích đạo."], a:2,
          gt:"Dân cư tập trung ở đồng bằng châu thổ, ven biển – nơi đất màu mỡ, giao thông thuận lợi." },
        { id:"T1-8", cd:"Đông Nam Á – Kinh tế", q:"Các cây công nghiệp chủ yếu của khu vực Đông Nam Á là",
          o:["cao su, cà phê, hồ tiêu, dầu cọ.","củ cải đường, lanh, hướng dương.","bông, chè, lúa mì, khoai tây.","ô liu, nho, cam, chanh."], a:0,
          gt:"Khí hậu nhiệt đới thuận lợi cho cao su, cà phê, hồ tiêu, dầu cọ, dừa…" },
        { id:"T1-9", cd:"Đông Nam Á – Kinh tế", q:"Ngành công nghiệp nào sau đây đang phát triển mạnh ở nhiều nước Đông Nam Á, gắn với vốn đầu tư nước ngoài?",
          o:["Hàng không vũ trụ.","Công nghiệp hạt nhân.","Chế tạo máy bay chiến đấu.","Điện tử – tin học, lắp ráp ô tô."], a:3,
          gt:"Điện tử – tin học, lắp ráp ô tô, xe máy phát triển mạnh nhờ liên doanh, đầu tư nước ngoài." },
        { id:"T1-10", cd:"Tây Nam Á", q:"Khu vực Tây Nam Á có vị trí tiếp giáp giữa ba châu lục là",
          o:["châu Á, châu Âu và châu Phi.","châu Á, châu Mỹ và châu Phi.","châu Âu, châu Phi và châu Đại Dương.","châu Á, châu Âu và châu Mỹ."], a:0,
          gt:"Tây Nam Á nằm ở ngã ba giữa ba châu lục Á – Âu – Phi." },
        { id:"T1-11", cd:"Tây Nam Á", q:"Loại khoáng sản có trữ lượng lớn và quan trọng nhất ở Tây Nam Á là",
          o:["than đá và quặng sắt.","vàng và kim cương.","dầu mỏ và khí tự nhiên.","bô-xít và thiếc."], a:2,
          gt:"Tây Nam Á tập trung khoảng một nửa trữ lượng dầu mỏ thế giới, nhiều khí tự nhiên (quanh vịnh Péc-xích)." },
        { id:"T1-12", cd:"Tây Nam Á", q:"Tôn giáo có số tín đồ đông nhất ở khu vực Tây Nam Á là",
          o:["Phật giáo.","Ấn Độ giáo.","Thiên Chúa giáo.","Hồi giáo."], a:3,
          gt:"Phần lớn dân cư Tây Nam Á theo Hồi giáo; khu vực là nơi ra đời của Do Thái giáo, Thiên Chúa giáo, Hồi giáo." }
      ],
      p2: [
        { id:"T2-1", cd:"Đông Nam Á – Kinh tế", q:`Cho bảng số liệu: <b>SẢN LƯỢNG LÚA CỦA MỘT SỐ NƯỚC ĐÔNG NAM Á</b> <i>(Đơn vị: triệu tấn)</i>
          <table><tr><th>Quốc gia</th><th>2010</th><th>2021</th></tr>
          <tr><td>In-đô-nê-xi-a</td><td>66,5</td><td>54,4</td></tr>
          <tr><td>Việt Nam</td><td>40,0</td><td>43,9</td></tr>
          <tr><td>Thái Lan</td><td>35,6</td><td>33,6</td></tr>
          <tr><td>Phi-líp-pin</td><td>15,8</td><td>20,0</td></tr></table>`,
          y:[ {t:"Sản lượng lúa của cả bốn nước đều tăng giai đoạn 2010 – 2021.", a:false},
              {t:"Năm 2021, In-đô-nê-xi-a có sản lượng lúa lớn nhất trong bốn nước.", a:true},
              {t:"Sản lượng lúa của Việt Nam tăng nhanh hơn Phi-líp-pin.", a:false},
              {t:"Lúa gạo là cây lương thực quan trọng ở Đông Nam Á nhờ khí hậu nóng ẩm, đất phù sa màu mỡ và nguồn lao động dồi dào.", a:true} ],
          gt:"a) In-đô-nê-xi-a và Thái Lan giảm. c) Việt Nam 43,9 ÷ 40,0 ≈ 110%; Phi-líp-pin 20,0 ÷ 15,8 ≈ 127% → Phi-líp-pin tăng nhanh hơn." },
        { id:"T2-2", cd:"ASEAN", q:"Cho thông tin: <i>Hiệp hội các quốc gia Đông Nam Á (ASEAN) được thành lập năm 1967, hiện có 11 thành viên. Năm 2015, Cộng đồng ASEAN được thành lập, gồm ba trụ cột: Cộng đồng Chính trị – An ninh, Cộng đồng Kinh tế và Cộng đồng Văn hoá – Xã hội.</i>",
          y:[ {t:"ASEAN hướng tới thúc đẩy tăng trưởng kinh tế, tiến bộ xã hội và phát triển văn hoá của các nước thành viên.", a:true},
              {t:"ASEAN hoạt động như một liên minh quân sự, các nước thành viên chịu sự điều hành của một chính phủ chung.", a:false},
              {t:"Việc thành lập Cộng đồng Kinh tế ASEAN là một thành tựu nổi bật trong hợp tác kinh tế của khu vực.", a:true},
              {t:"Khi tham gia ASEAN, Việt Nam chỉ có cơ hội mà không phải đối mặt với thách thức nào về cạnh tranh.", a:false} ],
          gt:"b) ASEAN hợp tác trên nguyên tắc tôn trọng độc lập, chủ quyền, đồng thuận, không can thiệp nội bộ – không phải liên minh quân sự. d) Việt Nam còn chịu cạnh tranh gay gắt về hàng hoá, thu hút đầu tư, chênh lệch trình độ phát triển." }
      ],
      p3: [
        { id:"T3-1", cd:"Kĩ năng", q:"Năm 2021, In-đô-nê-xi-a có diện tích 1 910,9 nghìn km², số dân 273,8 triệu người. Tính mật độ dân số của In-đô-nê-xi-a năm 2021 <i>(làm tròn kết quả đến hàng đơn vị của người/km²)</i>.", a:"143", dv:"người/km²",
          gt:"273 800 000 ÷ 1 910 900 ≈ 143,3 → 143 người/km²." },
        { id:"T3-2", cd:"Kĩ năng", q:"Năm 2020, Thái Lan có trị giá xuất khẩu hàng hoá và dịch vụ là 258,1 tỉ USD, nhập khẩu là 233,7 tỉ USD. Tính cán cân xuất nhập khẩu của Thái Lan năm 2020 <i>(làm tròn kết quả đến số thập phân thứ nhất của tỉ USD)</i>.", a:"24,4", dv:"tỉ USD",
          gt:"Cán cân = xuất khẩu − nhập khẩu = 258,1 − 233,7 = 24,4 tỉ USD (xuất siêu)." },
        { id:"T3-3", cd:"Kĩ năng", q:"GDP của Việt Nam năm 2010 là 147,2 tỉ USD, năm 2021 là 366,1 tỉ USD. Lấy năm 2010 = 100%, tính tốc độ tăng trưởng GDP của Việt Nam năm 2021 <i>(làm tròn kết quả đến hàng đơn vị của %)</i>.", a:"249", dv:"%",
          gt:"366,1 ÷ 147,2 × 100 ≈ 248,7 → 249%." },
        { id:"T3-4", cd:"Kĩ năng", q:"Năm 2021, GDP của Thái Lan là 505,9 tỉ USD, trong đó khu vực dịch vụ chiếm 58,3%. Tính giá trị khu vực dịch vụ của Thái Lan năm 2021 <i>(làm tròn kết quả đến hàng đơn vị của tỉ USD)</i>.", a:"295", dv:"tỉ USD",
          gt:"505,9 × 58,3 ÷ 100 ≈ 294,9 → 295 tỉ USD." }
      ]
    },

    /* =============================== ĐỀ ĐO SAU =============================== */
    sau: {
      ten: "Bài kiểm tra sau ôn tập – Địa lí 11 (Học kì 1)",
      moTa: "18 câu · khoảng 20–25 phút · làm sau khi ôn tập để em và cô thấy mình đã tiến bộ thế nào.",
      ghiChu: "Bài gồm 12 câu nhiều lựa chọn, 2 câu Đúng/Sai, 4 câu trả lời ngắn – cùng cấu trúc với bài kiểm tra đầu vào.",
      anDapAn: true,
      p1: [
        { id:"S1-1", cd:"Mỹ La-tinh", q:"Sông có lưu vực rộng lớn nhất thế giới, nằm ở khu vực Mỹ La-tinh là",
          o:["sông Pa-ra-na.","sông Ô-ri-nô-cô.","sông A-ma-dôn.","sông Mi-xi-xi-pi."], a:2,
          gt:"Sông A-ma-dôn có lưu vực lớn nhất thế giới; Mi-xi-xi-pi thuộc Bắc Mỹ." },
        { id:"S1-2", cd:"Mỹ La-tinh", q:"Thành phần dân cư chiếm tỉ lệ lớn ở khu vực Mỹ La-tinh hiện nay là",
          o:["người lai.","người Anh-điêng bản địa.","người gốc Phi.","người gốc châu Á."], a:0,
          gt:"Thành phần chủng tộc đa dạng, người lai chiếm tỉ lệ lớn." },
        { id:"S1-3", cd:"EU", q:"Cơ quan của EU bảo đảm luật pháp EU được giải thích và áp dụng thống nhất ở các nước thành viên là",
          o:["Uỷ ban châu Âu.","Hội đồng châu Âu.","Nghị viện châu Âu.","Toà án Công lí châu Âu."], a:3,
          gt:"Toà án Công lí châu Âu bảo đảm luật EU được giải thích, áp dụng như nhau ở các nước thành viên." },
        { id:"S1-4", cd:"EU", q:"Việc bãi bỏ kiểm soát biên giới nội bộ giữa các nước thành viên EU (khu vực Sen-gen) là biểu hiện của tự do",
          o:["lưu thông tiền vốn.","lưu thông hàng hoá.","di chuyển của con người.","lưu thông dịch vụ."], a:2,
          gt:"Bỏ kiểm soát biên giới nội bộ giúp công dân tự do đi lại, cư trú, làm việc – tự do di chuyển của con người." },
        { id:"S1-5", cd:"Đông Nam Á – Tự nhiên, dân cư", q:"Quốc gia nào sau đây thuộc Đông Nam Á hải đảo?",
          o:["Mi-an-ma.","Lào.","Cam-pu-chia.","Phi-líp-pin."], a:3,
          gt:"Phi-líp-pin là quần đảo, thuộc Đông Nam Á hải đảo; ba nước còn lại thuộc Đông Nam Á lục địa." },
        { id:"S1-6", cd:"Đông Nam Á – Tự nhiên, dân cư", q:"Khí hậu chủ yếu của Đông Nam Á hải đảo là",
          o:["xích đạo và nhiệt đới gió mùa.","ôn đới hải dương.","cận nhiệt đới khô hạn.","ôn đới lục địa."], a:0,
          gt:"Đông Nam Á hải đảo chủ yếu có khí hậu xích đạo và nhiệt đới gió mùa, nóng ẩm, mưa nhiều." },
        { id:"S1-7", cd:"Đông Nam Á – Tự nhiên, dân cư", q:"Tôn giáo có số tín đồ đông nhất ở In-đô-nê-xi-a và Ma-lai-xi-a là",
          o:["Phật giáo.","Thiên Chúa giáo.","Hồi giáo.","Ấn Độ giáo."], a:2,
          gt:"In-đô-nê-xi-a, Ma-lai-xi-a, Bru-nây có đa số dân theo Hồi giáo." },
        { id:"S1-8", cd:"Đông Nam Á – Kinh tế", q:"Cây lương thực truyền thống được trồng chủ yếu ở các đồng bằng châu thổ Đông Nam Á là",
          o:["lúa mì.","lúa gạo.","ngô.","khoai tây."], a:1,
          gt:"Lúa gạo là cây lương thực truyền thống, trồng chủ yếu ở đồng bằng châu thổ." },
        { id:"S1-9", cd:"Đông Nam Á – Kinh tế", q:"Quốc gia nào sau đây là trung tâm tài chính, thương mại và dịch vụ hàng đầu của khu vực Đông Nam Á?",
          o:["Lào.","Xin-ga-po.","Cam-pu-chia.","Đông Ti-mo."], a:1,
          gt:"Xin-ga-po là trung tâm tài chính, cảng biển, thương mại lớn của khu vực và thế giới." },
        { id:"S1-10", cd:"Tây Nam Á", q:"Eo biển Hoóc-mút nối vịnh Péc-xích với",
          o:["Biển Đỏ.","Địa Trung Hải.","vịnh Ô-man.","Biển Đen."], a:2,
          gt:"Eo biển Hoóc-mút nối vịnh Péc-xích với vịnh Ô-man (biển A-rập) – tuyến vận chuyển dầu mỏ quan trọng." },
        { id:"S1-11", cd:"Tây Nam Á", q:"Phần lớn lãnh thổ Tây Nam Á có khí hậu",
          o:["nóng ẩm, mưa nhiều quanh năm.","khô hạn, có nhiều hoang mạc và bán hoang mạc.","ôn đới hải dương, mát mẻ.","nhiệt đới gió mùa, mưa theo mùa."], a:1,
          gt:"Khí hậu khô, nóng; hoang mạc, bán hoang mạc chiếm diện tích lớn (bán đảo A-rap)." },
        { id:"S1-12", cd:"Tây Nam Á", q:"Dân cư Tây Nam Á tập trung chủ yếu ở",
          o:["vùng ven biển, thung lũng sông và nơi có nguồn nước.","các hoang mạc nội địa.","các vùng núi cao.","các đảo xa bờ."], a:0,
          gt:"Dân cư phân bố không đều, tập trung ven biển, thung lũng sông (Lưỡng Hà), ốc đảo – nơi có nguồn nước." }
      ],
      p2: [
        { id:"S2-1", cd:"Đông Nam Á – Kinh tế", q:`Cho bảng số liệu: <b>SỐ LƯỢT KHÁCH DU LỊCH QUỐC TẾ ĐẾN MỘT SỐ NƯỚC ĐÔNG NAM Á</b> <i>(Đơn vị: triệu lượt)</i>
          <table><tr><th>Quốc gia</th><th>2010</th><th>2019</th></tr>
          <tr><td>Thái Lan</td><td>15,9</td><td>39,9</td></tr>
          <tr><td>Ma-lai-xi-a</td><td>24,6</td><td>26,1</td></tr>
          <tr><td>Việt Nam</td><td>5,0</td><td>18,0</td></tr>
          <tr><td>In-đô-nê-xi-a</td><td>7,0</td><td>16,1</td></tr></table>`,
          y:[ {t:"Ma-lai-xi-a luôn đón nhiều khách du lịch quốc tế nhất trong bốn nước.", a:false},
              {t:"Năm 2019, Thái Lan đón nhiều khách du lịch quốc tế nhất trong bốn nước.", a:true},
              {t:"Số lượt khách quốc tế đến Ma-lai-xi-a tăng nhanh hơn Việt Nam.", a:false},
              {t:"Du lịch Đông Nam Á phát triển nhờ tài nguyên du lịch tự nhiên và văn hoá đa dạng, cùng chính sách thu hút khách quốc tế.", a:true} ],
          gt:"a) Năm 2019 Thái Lan nhiều nhất. c) Ma-lai-xi-a 26,1 ÷ 24,6 ≈ 106%; Việt Nam 18,0 ÷ 5,0 = 360% → Việt Nam tăng nhanh hơn." },
        { id:"S2-2", cd:"ASEAN", q:"Cho thông tin: <i>Việt Nam gia nhập ASEAN năm 1995. Các nước ASEAN hợp tác trên cơ sở tôn trọng độc lập, chủ quyền, toàn vẹn lãnh thổ, không can thiệp vào công việc nội bộ của nhau và ra quyết định theo nguyên tắc đồng thuận.</i>",
          y:[ {t:"Cơ chế hợp tác của ASEAN dựa trên nguyên tắc đồng thuận và không can thiệp vào công việc nội bộ của nhau.", a:true},
              {t:"Mục tiêu hàng đầu của ASEAN là xây dựng một khối quân sự chung để đối đầu với các khu vực khác.", a:false},
              {t:"Tham gia ASEAN giúp Việt Nam mở rộng thị trường, thu hút đầu tư và nâng cao vị thế trong khu vực.", a:true},
              {t:"Sự chênh lệch trình độ phát triển giữa các nước thành viên ASEAN hiện nay đã được xoá bỏ hoàn toàn.", a:false} ],
          gt:"b) ASEAN hướng tới hoà bình, ổn định, hợp tác phát triển – không phải khối quân sự. d) Chênh lệch trình độ phát triển vẫn là một thách thức lớn của ASEAN." }
      ],
      p3: [
        { id:"S3-1", cd:"Kĩ năng", q:"Năm 2021, Phi-líp-pin có diện tích 300,0 nghìn km², số dân 111,0 triệu người. Tính mật độ dân số của Phi-líp-pin năm 2021 <i>(làm tròn kết quả đến hàng đơn vị của người/km²)</i>.", a:"370", dv:"người/km²",
          gt:"111 000 000 ÷ 300 000 = 370 người/km²." },
        { id:"S3-2", cd:"Kĩ năng", q:"Năm 2021, Ma-lai-xi-a có trị giá xuất khẩu hàng hoá là 299,2 tỉ USD, nhập khẩu là 238,4 tỉ USD. Tính cán cân xuất nhập khẩu hàng hoá của Ma-lai-xi-a năm 2021 <i>(làm tròn kết quả đến số thập phân thứ nhất của tỉ USD)</i>.", a:"60,8", dv:"tỉ USD",
          gt:"Cán cân = 299,2 − 238,4 = 60,8 tỉ USD (xuất siêu)." },
        { id:"S3-3", cd:"Kĩ năng", q:"GDP của In-đô-nê-xi-a năm 2010 là 755,1 tỉ USD, năm 2021 là 1 186,5 tỉ USD. Lấy năm 2010 = 100%, tính tốc độ tăng trưởng GDP của In-đô-nê-xi-a năm 2021 <i>(làm tròn kết quả đến hàng đơn vị của %)</i>.", a:"157", dv:"%",
          gt:"1 186,5 ÷ 755,1 × 100 ≈ 157,1 → 157%." },
        { id:"S3-4", cd:"Kĩ năng", q:"Năm 2021, GDP của Ma-lai-xi-a là 372,7 tỉ USD, trong đó khu vực công nghiệp và xây dựng chiếm 36,9%. Tính giá trị khu vực công nghiệp và xây dựng của Ma-lai-xi-a năm 2021 <i>(làm tròn kết quả đến hàng đơn vị của tỉ USD)</i>.", a:"138", dv:"tỉ USD",
          gt:"372,7 × 36,9 ÷ 100 ≈ 137,5 → 138 tỉ USD." }
      ]
    }
  }
};
