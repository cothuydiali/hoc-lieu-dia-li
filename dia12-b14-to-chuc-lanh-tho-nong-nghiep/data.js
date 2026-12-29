/* =========================================================
   TRẮC NGHIỆM BÀI 14. TỔ CHỨC LÃNH THỔ NÔNG NGHIỆP – ĐỊA LÍ 12 (Kết nối tri thức)
   Nội dung, số liệu (bảng 14: 2011, 2024) theo bài giảng pptx của cô.
   ---------------------------------------------------------
   Cách sửa đáp án:
   - Phần I:   a = số thứ tự phương án đúng (0 = A, 1 = B, 2 = C, 3 = D)
   - Phần II:  mỗi ý có a: true (Đúng) hoặc false (Sai)
   - Phần III: a = đáp số (viết dấu phẩy hay dấu chấm đều được)
   ========================================================= */

const BANG_14 = `<table><tr><th>Loại hình</th><th>Số lượng 2011</th><th>Tỉ trọng 2011 (%)</th><th>Số lượng 2024</th><th>Tỉ trọng 2024 (%)</th></tr>
      <tr><td>Tổng số</td><td>20 078</td><td>100,0</td><td>26 111</td><td>100,0</td></tr>
      <tr><td>Trồng trọt</td><td>8 635</td><td>43,0</td><td>8 035</td><td>30,8</td></tr>
      <tr><td>Chăn nuôi</td><td>6 267</td><td>31,2</td><td>14 256</td><td>54,6</td></tr>
      <tr><td>Nuôi trồng thuỷ sản</td><td>4 440</td><td>22,1</td><td>2 979</td><td>11,4</td></tr>
      <tr><td>Khác</td><td>736</td><td>3,7</td><td>841</td><td>3,2</td></tr></table>`;

const BAI = {
  id: "dia12-b14-to-chuc-lanh-tho-nong-nghiep",
  tieuDe: "Trắc nghiệm Bài 14. Tổ chức lãnh thổ nông nghiệp",
  moTa: "40 câu theo cấu trúc đề mới: nhiều lựa chọn · đúng/sai · trả lời ngắn",
  // Đề luyện lấy ngẫu nhiên, đúng cấu trúc đề kiểm tra
  deLuyen: { p1: 12, p2: 2, p3: 4 },

  onNhanh: [
    { cd: "Trang trại", video: "video/v1-trang-trai-co-robot.mp4", y: [
      "Thuộc quyền sở hữu (trừ đất đai) hoặc quyền sử dụng của một người chủ độc lập; quy mô đủ lớn; tự chủ sản xuất hàng hoá theo nhu cầu thị trường.",
      "Số lượng tăng từ 20 078 (2011) lên 26 111 (2024). Trang trại chăn nuôi tăng mạnh, chiếm tỉ trọng lớn nhất (54,6% năm 2024).",
      "Có ở khắp cả nước, nhiều nhất ở Đồng bằng sông Hồng và Đồng bằng sông Cửu Long.",
      "Xu hướng: cây, con đặc thù giá trị cao; hữu cơ, công nghệ cao, chuyển đổi số; liên kết theo chuỗi giá trị."
    ]},
    { cd: "Khu nông nghiệp công nghệ cao", video: "video/v2-khu-nong-nghiep-cong-nghe-cao.mp4", y: [
      "Có ranh giới xác định, được quy hoạch và thành lập theo quy định của Nhà nước.",
      "Kết hợp nghiên cứu, thử nghiệm, trình diễn, đào tạo, ươm tạo doanh nghiệp với sản xuất.",
      "Phân bố ở nơi thuận lợi về cơ sở hạ tầng và khoa học – công nghệ.",
      "Xu hướng: quy hoạch, mở rộng; nông nghiệp số; sản xuất tuần hoàn; liên kết sản xuất – chế biến – tiêu thụ."
    ]},
    { cd: "Vùng chuyên canh", video: "video/v3-hat-ca-phe.mp4", y: [
      "Vùng sản xuất tập trung về địa lí, phát triển một hoặc một số cây trồng, vật nuôi, thuỷ sản phù hợp với điều kiện sinh thái.",
      "Cây công nghiệp: Nam Trung Bộ (gồm Tây Nguyên), Đông Nam Bộ, Trung du và miền núi Bắc Bộ. Cây lương thực, thực phẩm: hai đồng bằng lớn.",
      "Cây ăn quả: Đồng bằng sông Cửu Long, Trung du và miền núi Bắc Bộ. Nuôi trồng thuỷ sản: mạnh ở Đồng bằng sông Cửu Long.",
      "Xu hướng: gắn với công nghiệp chế biến, sản xuất hữu cơ, thích ứng với biến đổi khí hậu."
    ]},
    { cd: "Kĩ năng", video: "", y: [
      "Tỉ trọng (%) = bộ phận ÷ tổng × 100.",
      "Tăng (giảm) bao nhiêu % = (năm sau − năm trước) ÷ năm trước × 100. Chênh lệch hai tỉ trọng tính bằng điểm phần trăm.",
      "Quy mô và cơ cấu của 2 – 3 năm: vẽ biểu đồ tròn, bán kính khác nhau theo quy mô."
    ]}
  ],

  /* ---------------- PHẦN I: 0,25 điểm/câu ---------------- */
  p1: [
    { id:"P1-1", cd:"Trang trại", q:"Tư liệu sản xuất của trang trại thuộc quyền sở hữu (trừ đất đai) hoặc quyền sử dụng của",
      o:["Nhà nước.","một người chủ độc lập.","toàn thể người dân trong xã.","một viện nghiên cứu."], a:1,
      gt:"Đây là dấu hiệu quan trọng để nhận ra trang trại." },
    { id:"P1-2", cd:"Trang trại", q:"Mục đích sản xuất chủ yếu của trang trại là",
      o:["tự cung tự cấp cho gia đình.","nghiên cứu giống mới.","đào tạo nhân lực nông nghiệp.","sản xuất hàng hoá theo nhu cầu thị trường."], a:3,
      gt:"Trang trại hoạt động tự chủ để sản xuất ra sản phẩm hàng hoá phù hợp với thị trường." },
    { id:"P1-3", cd:"Trang trại", q:"Đặc điểm nào sau đây <b>không</b> đúng với trang trại?",
      o:["Chỉ sản xuất để phục vụ nhu cầu của gia đình.","Các yếu tố sản xuất tập trung đủ lớn.","Tổ chức, quản lí sản xuất tiến bộ.","Trình độ kĩ thuật cao."], a:0,
      gt:"Trang trại sản xuất hàng hoá, khác với sản xuất tự cung tự cấp." },
    { id:"P1-4", cd:"Trang trại", q:"Năm 2024, loại trang trại chiếm tỉ trọng lớn nhất ở nước ta là",
      o:["trồng trọt.","nuôi trồng thuỷ sản.","chăn nuôi.","loại khác."], a:2,
      gt:"Trang trại chăn nuôi chiếm 54,6% năm 2024." },
    { id:"P1-5", cd:"Trang trại", q:"Năm 2011, loại trang trại có số lượng nhiều nhất ở nước ta là",
      o:["trồng trọt.","chăn nuôi.","nuôi trồng thuỷ sản.","loại khác."], a:0,
      gt:"Năm 2011 có 8 635 trang trại trồng trọt, chiếm 43,0%." },
    { id:"P1-6", cd:"Trang trại", q:"Từ năm 2011 đến năm 2024, tổng số trang trại ở nước ta",
      o:["giảm liên tục.","không thay đổi.","giảm một nửa.","tăng lên."], a:3,
      gt:"Tăng từ 20 078 lên 26 111 trang trại." },
    { id:"P1-7", cd:"Trang trại", q:"Trang trại ở nước ta tập trung nhiều nhất ở",
      o:["Bắc Trung Bộ và Nam Trung Bộ.","Đồng bằng sông Hồng và Đồng bằng sông Cửu Long.","Đông Nam Bộ và Bắc Trung Bộ.","Trung du và miền núi Bắc Bộ và Nam Trung Bộ."], a:1,
      gt:"Trang trại có ở khắp cả nước nhưng nhiều nhất ở hai đồng bằng lớn." },
    { id:"P1-8", cd:"Trang trại", q:"Trang trại tập trung nhiều ở hai đồng bằng lớn chủ yếu do",
      o:["đất nông nghiệp lớn, dân cư đông, thị trường rộng.","có nhiều đất badan và khí hậu cận xích đạo.","mật độ dân số thấp, nhiều đất trống.","có nhiều viện nghiên cứu nông nghiệp."], a:0,
      gt:"Ngoài ra, cơ sở hạ tầng ở hai vùng này tương đối hoàn thiện." },
    { id:"P1-9", cd:"Trang trại", q:"Xu hướng phát triển của trang trại nước ta hiện nay là",
      o:["giảm liên kết với doanh nghiệp.","quay về sản xuất tự cung tự cấp.","hữu cơ, ứng dụng công nghệ cao, chuyển đổi số.","chỉ tập trung vào trồng cây lương thực."], a:2,
      gt:"Trang trại còn tập trung vào cây, con đặc thù và liên kết theo chuỗi giá trị." },
    { id:"P1-10", cd:"Trang trại", q:"Vai trò nào sau đây là của trang trại?",
      o:["Thay thế hoàn toàn kinh tế hộ gia đình.","Ươm tạo doanh nghiệp công nghệ.","Quy hoạch các vùng kinh tế.","Thúc đẩy sản xuất nông nghiệp theo hướng hàng hoá."], a:3,
      gt:"Trang trại còn góp phần khai thác lợi thế của địa phương, nâng cao sức cạnh tranh của nông sản." },
    { id:"P1-11", cd:"Khu công nghệ cao", q:"Khu nông nghiệp công nghệ cao được thành lập",
      o:["theo ý muốn của từng hộ nông dân.","theo quy định của Nhà nước.","tự phát ở mọi vùng trồng cây.","bởi một chủ trang trại."], a:1,
      gt:"Khu có ranh giới xác định, được Nhà nước quy hoạch và thành lập." },
    { id:"P1-12", cd:"Khu công nghệ cao", q:"Điểm khác biệt nổi bật của khu nông nghiệp công nghệ cao so với trang trại là",
      o:["có sản xuất nông sản hàng hoá.","có sử dụng lao động.","có sử dụng đất nông nghiệp.","kết hợp nghiên cứu, trình diễn, đào tạo với sản xuất."], a:3,
      gt:"Trang trại chủ yếu sản xuất hàng hoá, không có các chức năng nghiên cứu, đào tạo, ươm tạo." },
    { id:"P1-13", cd:"Khu công nghệ cao", q:"Khu nông nghiệp công nghệ cao thường phân bố ở nơi có",
      o:["cơ sở hạ tầng và khoa học – công nghệ thuận lợi.","địa hình núi cao hiểm trở.","dân cư thưa thớt, xa đô thị.","khí hậu có mùa đông lạnh."], a:0,
      gt:"Các hoạt động nghiên cứu, thử nghiệm, chuyển giao cần hạ tầng và khoa học – công nghệ tốt." },
    { id:"P1-14", cd:"Khu công nghệ cao", q:"Khu nông nghiệp công nghệ cao có vai trò là",
      o:["nơi dự trữ lương thực quốc gia.","nơi tiêu thụ nông sản lớn nhất.","hạt nhân thúc đẩy đổi mới công nghệ trong nông nghiệp.","nơi phân bố lại dân cư cả nước."], a:2,
      gt:"Khu còn tạo chuỗi cung ứng nông sản chất lượng cao và thúc đẩy nông nghiệp bền vững." },
    { id:"P1-15", cd:"Khu công nghệ cao", q:"Phụ phẩm của khâu sản xuất này trở thành đầu vào của khâu sản xuất khác là biểu hiện của",
      o:["sản xuất quảng canh.","sản xuất tuần hoàn.","du canh du cư.","sản xuất tự cung tự cấp."], a:1,
      gt:"Ví dụ: chất thải chăn nuôi được xử lí thành phân bón cho cây trồng." },
    { id:"P1-16", cd:"Khu công nghệ cao", q:"Hoạt động nào sau đây <b>không</b> phải là chức năng của khu nông nghiệp công nghệ cao?",
      o:["Nghiên cứu, thử nghiệm.","Đào tạo nhân lực.","Khai thác khoáng sản.","Ươm tạo doanh nghiệp."], a:2,
      gt:"Khu nông nghiệp công nghệ cao hoạt động trong lĩnh vực nông nghiệp." },
    { id:"P1-17", cd:"Vùng chuyên canh", q:"Vùng chuyên canh là vùng sản xuất nông nghiệp",
      o:["tập trung về địa lí, phát triển một hoặc một số loại cây, con.","do một người chủ độc lập sở hữu.","chỉ có trong các đô thị lớn.","trồng tất cả các loại cây với quy mô nhỏ."], a:0,
      gt:"Cây trồng, vật nuôi phải phù hợp với điều kiện sinh thái nông nghiệp của địa phương." },
    { id:"P1-18", cd:"Vùng chuyên canh", q:"Các vùng chuyên canh cây lương thực, thực phẩm lớn nhất nước ta là",
      o:["Đông Nam Bộ và Nam Trung Bộ.","Bắc Trung Bộ và Đông Nam Bộ.","Trung du và miền núi Bắc Bộ và Nam Trung Bộ.","Đồng bằng sông Hồng và Đồng bằng sông Cửu Long."], a:3,
      gt:"Hai đồng bằng có đất phù sa, nguồn nước và lao động thuận lợi." },
    { id:"P1-19", cd:"Vùng chuyên canh", q:"Vùng phát triển mạnh nhất về chuyên canh nuôi trồng thuỷ sản là",
      o:["Trung du và miền núi Bắc Bộ.","Đồng bằng sông Hồng.","Đồng bằng sông Cửu Long.","Đông Nam Bộ."], a:2,
      gt:"Đồng bằng sông Cửu Long có nhiều diện tích mặt nước, sông ngòi, kênh rạch chằng chịt." },
    { id:"P1-20", cd:"Vùng chuyên canh", q:"Các vùng chuyên canh cây ăn quả lớn ở nước ta là",
      o:["Đồng bằng sông Hồng và Bắc Trung Bộ.","Đồng bằng sông Cửu Long và Trung du và miền núi Bắc Bộ.","Bắc Trung Bộ và Đông Nam Bộ.","Đồng bằng sông Hồng và Nam Trung Bộ."], a:1,
      gt:"Theo nội dung phân bố vùng chuyên canh trong bài." },
    { id:"P1-21", cd:"Vùng chuyên canh", q:"Điều kiện tự nhiên thuận lợi nhất để Đông Nam Bộ chuyên canh cây công nghiệp là",
      o:["đất phù sa ngọt và mùa đông lạnh.","địa hình núi cao, sông ngắn dốc.","đất badan và khí hậu cận xích đạo.","đất mặn, đất phèn chiếm diện tích lớn."], a:2,
      gt:"Địa hình tương đối bằng phẳng và nguồn nước phong phú cũng là thuận lợi." },
    { id:"P1-22", cd:"Vùng chuyên canh", q:"Việc gắn vùng chuyên canh với công nghiệp chế biến có tác dụng chủ yếu là",
      o:["làm tăng tính mùa vụ trong nông nghiệp.","nâng cao giá trị nông sản, giảm chi phí vận chuyển.","giảm nhu cầu lao động ở nông thôn.","thu hẹp thị trường tiêu thụ."], a:1,
      gt:"Ngoài ra còn tạo việc làm và giảm tính mùa vụ." },
    { id:"P1-23", cd:"Vùng chuyên canh", q:"Mở rộng vùng chuyên canh cây công nghiệp lâu năm có ý nghĩa về môi trường là",
      o:["tăng độ che phủ, giảm xói mòn.","tăng diện tích đất trống.","giảm nguồn nước ngầm.","làm đất nhanh bạc màu."], a:0,
      gt:"Ý nghĩa xã hội là phân bố lại dân cư, lao động, tạo việc làm." },
    { id:"P1-24", cd:"Kĩ năng", q:"Để thể hiện quy mô và cơ cấu trang trại nước ta năm 2011 và năm 2024, biểu đồ thích hợp nhất là",
      o:["đường.","cột đơn.","miền.","tròn."], a:3,
      gt:"Hai năm, có cả quy mô và cơ cấu: vẽ hai biểu đồ tròn bán kính khác nhau." }
  ],

  /* ---------------- PHẦN II: đúng 1 ý 0,1 đ; 2 ý 0,25 đ; 3 ý 0,5 đ; 4 ý 1 đ ---------------- */
  p2: [
    { id:"P2-1", cd:"Trang trại", q:`Cho bảng số liệu: SỐ LƯỢNG VÀ CƠ CẤU TRANG TRẠI PHÂN THEO LĨNH VỰC HOẠT ĐỘNG Ở NƯỚC TA NĂM 2011 VÀ NĂM 2024
      ${BANG_14}<i>(Nguồn: Niên giám thống kê Việt Nam, Cục Thống kê)</i>`,
      y:[ { t:"Tổng số trang trại năm 2024 gấp khoảng 1,3 lần năm 2011.", a:true },
          { t:"Trang trại chăn nuôi chiếm tỉ trọng lớn nhất trong cả hai năm.", a:false },
          { t:"Trang trại nuôi trồng thuỷ sản giảm cả về số lượng và tỉ trọng.", a:true },
          { t:"Biểu đồ tròn thích hợp nhất để thể hiện quy mô và cơ cấu trang trại của hai năm.", a:true } ],
      gt:"a) 26 111 ÷ 20 078 ≈ 1,3. b) Sai: năm 2011 trồng trọt lớn nhất (43,0%)." },
    { id:"P2-2", cd:"Trang trại", q:`Cho bảng số liệu: SỐ LƯỢNG VÀ CƠ CẤU TRANG TRẠI PHÂN THEO LĨNH VỰC HOẠT ĐỘNG Ở NƯỚC TA NĂM 2011 VÀ NĂM 2024
      ${BANG_14}<i>(Nguồn: Niên giám thống kê Việt Nam, Cục Thống kê)</i>`,
      y:[ { t:"Số trang trại chăn nuôi năm 2024 gấp hơn 2 lần năm 2011.", a:true },
          { t:"Trang trại trồng trọt tăng về số lượng nhưng giảm về tỉ trọng.", a:false },
          { t:"Trang trại khác tăng về số lượng nhưng giảm về tỉ trọng.", a:true },
          { t:"Số trang trại nuôi trồng thuỷ sản năm 2024 giảm hơn một nửa so với năm 2011.", a:false } ],
      gt:"a) 14 256 ÷ 6 267 ≈ 2,3. b) Sai: số lượng cũng giảm (8 635 → 8 035). c) 736 → 841; 3,7% → 3,2%. d) Sai: chỉ giảm khoảng 33%." },
    { id:"P2-3", cd:"Trang trại", q:"Đọc thông tin: “Ông M. thuê 5 ha đất, tự bỏ vốn xây chuồng khép kín để nuôi heo. Ông thuê thêm 6 lao động, ghi chép việc cho ăn trên điện thoại và kí hợp đồng bán heo cho một công ty thực phẩm.” <i>(Tình huống giả định)</i>",
      y:[ { t:"Cơ sở của ông M. mang đặc điểm của hình thức trang trại.", a:true },
          { t:"Vì có ứng dụng công nghệ nên đây là một khu nông nghiệp công nghệ cao.", a:false },
          { t:"Việc kí hợp đồng với công ty thể hiện xu hướng liên kết trong sản xuất và tiêu thụ.", a:true },
          { t:"Sản phẩm làm ra chủ yếu để tự tiêu dùng trong gia đình.", a:false } ],
      gt:"b) Sai: khu nông nghiệp công nghệ cao do Nhà nước quy hoạch, thành lập và có chức năng nghiên cứu, trình diễn, đào tạo. d) Sai: sản xuất hàng hoá." },
    { id:"P2-4", cd:"Khu công nghệ cao", q:"Đọc thông tin: “Khu nông nghiệp công nghệ cao có ranh giới địa lí xác định, tập trung ứng dụng công nghệ sinh học, tự động hoá, công nghệ thông tin; kết hợp nghiên cứu, thử nghiệm, trình diễn, đào tạo nhân lực, ươm tạo doanh nghiệp với sản xuất.”",
      y:[ { t:"Khu nông nghiệp công nghệ cao góp phần chuyển giao kĩ thuật mới cho nông dân.", a:true },
          { t:"Khu nông nghiệp công nghệ cao chỉ làm nhiệm vụ sản xuất nông sản.", a:false },
          { t:"Khu này nên đặt ở nơi có hạ tầng và khoa học – công nghệ thuận lợi.", a:true },
          { t:"Phát triển sản xuất tuần hoàn là một xu hướng của khu nông nghiệp công nghệ cao.", a:true } ],
      gt:"b) Sai: khu kết hợp nhiều chức năng ngoài sản xuất." },
    { id:"P2-5", cd:"Vùng chuyên canh", q:"Đọc thông tin: “Ở nước ta đã hình thành các vùng chuyên canh quy mô lớn về cây công nghiệp, cây lương thực – thực phẩm, cây ăn quả và nuôi trồng thuỷ sản. Mỗi vùng dựa trên những thế mạnh khác nhau về đất đai, khí hậu.”",
      y:[ { t:"Đông Nam Bộ là một trong các vùng chuyên canh cây công nghiệp.", a:true },
          { t:"Đồng bằng sông Hồng là vùng chuyên canh cây lương thực, thực phẩm.", a:true },
          { t:"Các vùng chuyên canh ở nước ta đều trồng những loại cây giống nhau.", a:false },
          { t:"Điều kiện sinh thái nông nghiệp là một cơ sở quan trọng để hình thành vùng chuyên canh.", a:true } ],
      gt:"c) Sai: mỗi vùng có cây trồng, vật nuôi phù hợp với điều kiện riêng." },
    { id:"P2-6", cd:"Vùng chuyên canh", q:"Đọc thông tin: “Nhiều vùng chuyên canh ở nước ta đang được phát triển gắn với các nhà máy chế biến, đồng thời điều chỉnh cách sản xuất để thích ứng với biến đổi khí hậu.”",
      y:[ { t:"Gắn với công nghiệp chế biến giúp giảm chi phí, thời gian vận chuyển nguyên liệu.", a:true },
          { t:"Công nghiệp chế biến phát triển làm tăng tính mùa vụ trong nông nghiệp.", a:false },
          { t:"Mô hình lúa – tôm là một cách thích ứng với nước mặn ở Đồng bằng sông Cửu Long.", a:true },
          { t:"Xuất khẩu nông sản thô mang lại giá trị cao hơn nông sản đã chế biến.", a:false } ],
      gt:"b) Sai: giúp giảm tính mùa vụ, tạo thêm việc làm. d) Sai: nông sản chế biến có giá trị cao hơn." }
  ],

  /* ---------------- PHẦN III: 0,25 điểm/câu ---------------- */
  p3: [
    { id:"P3-1", cd:"Kĩ năng", q:"Số trang trại nước ta năm 2011 là 20 078, năm 2024 là 26 111. So với năm 2011, số trang trại năm 2024 tăng bao nhiêu % <i>(làm tròn kết quả đến hàng đơn vị)</i>?", a:"30", dv:"%",
      gt:"(26 111 − 20 078) ÷ 20 078 × 100 ≈ 30%." },
    { id:"P3-2", cd:"Kĩ năng", q:"Số trang trại chăn nuôi năm 2011 là 6 267, năm 2024 là 14 256. Số trang trại chăn nuôi năm 2024 gấp bao nhiêu lần năm 2011 <i>(làm tròn đến một chữ số thập phân)</i>?", a:"2,3", dv:"lần",
      gt:"14 256 ÷ 6 267 ≈ 2,3 lần." },
    { id:"P3-3", cd:"Kĩ năng", q:"Số trang trại chăn nuôi năm 2011 là 6 267, năm 2024 là 14 256. So với năm 2011, số trang trại chăn nuôi năm 2024 tăng bao nhiêu % <i>(làm tròn đến hàng đơn vị)</i>?", a:"127", dv:"%",
      gt:"14 256 ÷ 6 267 × 100 − 100 ≈ 127,48 → 127%. Em không làm tròn hai lần." },
    { id:"P3-4", cd:"Kĩ năng", q:"Tỉ trọng trang trại trồng trọt năm 2011 là 43,0%, năm 2024 là 30,8%. Tỉ trọng này giảm bao nhiêu điểm phần trăm?", a:"12,2", dv:"điểm %",
      gt:"43,0 − 30,8 = 12,2 điểm phần trăm." },
    { id:"P3-5", cd:"Kĩ năng", q:"Số trang trại nuôi trồng thuỷ sản năm 2011 là 4 440, năm 2024 là 2 979. So với năm 2011, số trang trại này năm 2024 giảm bao nhiêu % <i>(làm tròn đến hàng đơn vị)</i>?", a:"33", dv:"%",
      gt:"(4 440 − 2 979) ÷ 4 440 × 100 ≈ 33%." },
    { id:"P3-6", cd:"Kĩ năng", q:"Năm 2024, nước ta có 26 111 trang trại, trong đó có 14 256 trang trại chăn nuôi. Tính tỉ trọng của trang trại chăn nuôi <i>(làm tròn đến một chữ số thập phân của %)</i>.", a:"54,6", dv:"%",
      gt:"14 256 ÷ 26 111 × 100 ≈ 54,6%." },
    { id:"P3-7", cd:"Kĩ năng", q:"Số trang trại chăn nuôi năm 2011 là 6 267, năm 2024 là 14 256. Số trang trại chăn nuôi tăng thêm bao nhiêu trang trại?", a:"7989", dv:"trang trại",
      gt:"14 256 − 6 267 = 7 989 trang trại." },
    { id:"P3-8", cd:"Kĩ năng", q:"Số trang trại nước ta năm 2011 là 20 078, năm 2024 là 26 111. Trung bình mỗi năm trong giai đoạn 2011 – 2024, số trang trại tăng thêm bao nhiêu <i>(làm tròn đến hàng đơn vị)</i>?", a:"464", dv:"trang trại",
      gt:"(26 111 − 20 078) ÷ 13 ≈ 464 trang trại mỗi năm." },
    { id:"P3-9", cd:"Kĩ năng", q:"Số trang trại trồng trọt năm 2011 là 8 635, năm 2024 là 8 035. So với năm 2011, số trang trại trồng trọt năm 2024 giảm bao nhiêu % <i>(làm tròn đến một chữ số thập phân)</i>?", a:"6,9", dv:"%",
      gt:"600 ÷ 8 635 × 100 ≈ 6,9%." },
    { id:"P3-10", cd:"Kĩ năng", q:"Khi vẽ biểu đồ tròn thể hiện quy mô và cơ cấu trang trại, nếu bán kính hình tròn năm 2011 (20 078 trang trại) là 1 đơn vị thì bán kính hình tròn năm 2024 (26 111 trang trại) là bao nhiêu đơn vị <i>(làm tròn đến hai chữ số thập phân)</i>?", a:"1,14", dv:"đơn vị",
      gt:"R = √(26 111 ÷ 20 078) ≈ 1,14." }
  ]
};
