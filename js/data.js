/* Dữ liệu 26 bản vẽ Quy hoạch tổng thể TP.HCM 2025–2050, tầm nhìn 100 năm.
   Nội dung đọc trực tiếp từ bản vẽ trong thư mục "Bản đồ". Chưa đối chiếu từng chữ với văn bản QĐ 7308.
   Sửa/ thêm bản đồ: chỉnh mảng MAPS bên dưới, ảnh đặt ở img/NN.webp (lớn) và img/NNt.webp (thu nhỏ). */

const GROUPS = [
  { id: "tong-quan", name: "Tổng quan và hiện trạng", note: "Vị trí, hiện trạng, đánh giá đất" },
  { id: "khong-gian", name: "Không gian và đô thị", note: "Hệ thống đô thị, sử dụng đất" },
  { id: "giao-thong", name: "Giao thông", note: "Đường bộ, sắt, thủy, hàng không" },
  { id: "ha-tang", name: "Hạ tầng kỹ thuật", note: "Nước, điện, số, thoát nước, chất thải" },
  { id: "thiet-ke", name: "Thiết kế đô thị và cảnh quan", note: "Phân vùng, xanh, trục, di sản, phối cảnh" },
  { id: "kinh-te-xa-hoi", name: "Kinh tế và xã hội", note: "GRDP, ngành ưu tiên, y tế, giáo dục" }
];

const MAPS = [
  {
    id: "01", group: "tong-quan", title: "Sơ đồ vị trí và liên hệ vùng",
    short: "Vị trí TP.HCM trong kết nối toàn cầu, vùng Nam Bộ và cả nước.",
    summary: "Bản vẽ gộp ba khung nhìn: vị trí trong kết nối toàn cầu (tuyến hàng hải, giá trị xuất khẩu), mối liên hệ vùng với Đông Nam Bộ, Tây Nguyên, Duyên hải và Đồng bằng sông Cửu Long, và ranh giới, phạm vi lập quy hoạch trên nền toàn quốc.",
    facts: [
      "Ba khung: kết nối toàn cầu, liên hệ vùng, ranh giới và phạm vi lập quy hoạch",
      "Phạm vi gồm TP.HCM cũ, Bình Dương, Bà Rịa – Vũng Tàu và đặc khu Côn Đảo",
      "Liên hệ với các cửa khẩu và hướng đi Đồng Nai, Tây Ninh, Lâm Đồng, Đồng Tháp"
    ],
    tags: ["vùng", "vị trí", "toàn cầu"]
  },
  {
    id: "02", group: "tong-quan", title: "Hiện trạng phát triển không gian toàn thành phố",
    short: "Hiện trạng sử dụng đất, đô thị, độ cao, cảnh quan và giao thông.",
    summary: "Bản đồ chính thể hiện hiện trạng sử dụng đất theo ba khu: đất dân dụng, đất ngoài dân dụng, đất nông nghiệp và chức năng khác. Kèm bốn sơ đồ nhỏ: phát triển đô thị, giao thông, độ cao và cảnh quan.",
    facts: [
      "Đô thị phân loại: đặc biệt, loại II, loại III",
      "Cảnh quan chia nông nghiệp, ven sông, rừng ngập mặn, rừng đặc dụng",
      "Phần phía Nam (rừng ngập mặn Cần Giờ) và phía Đông (Bà Rịa – Vũng Tàu) còn nhiều đất rừng"
    ],
    tags: ["hiện trạng", "sử dụng đất", "đô thị"]
  },
  {
    id: "03", group: "tong-quan", title: "Hiện trạng hệ thống giao thông toàn thành phố",
    short: "Cao tốc, quốc lộ, đường tỉnh, đường sắt, cảng và sân bay hiện hữu.",
    summary: "Hiện trạng mạng giao thông gồm cao tốc (CT01…), quốc lộ, đường tỉnh, đường chính đô thị, đường sắt quốc gia, cảng tổng hợp, cảng hàng hóa, cảng hàng không và sân bay. Kèm ảnh các trục Võ Văn Kiệt, Nguyễn Văn Linh, Phạm Văn Đồng, Trần Hưng Đạo, sân bay Tân Sơn Nhất, Xa lộ Hà Nội và cao tốc Long Thành.",
    facts: [
      "Có sân bay Tân Sơn Nhất; sân bay Long Thành ghi ở phía Đông",
      "Cảng tập trung ở sông Sài Gòn, khu Cái Mép – Thị Vải và Vũng Tàu",
      "Đường sắt quốc gia đi qua phía Đông Bắc khu trung tâm"
    ],
    tags: ["giao thông", "hiện trạng", "cảng", "sân bay"]
  },
  {
    id: "04", group: "tong-quan", title: "Đánh giá tổng hợp đất xây dựng đô thị và nông thôn",
    short: "Đất đã xây dựng, thuận lợi, ít thuận lợi và cấm hoặc hạn chế xây dựng.",
    summary: "Đánh giá khả năng xây dựng của đất: đã xây dựng, thuận lợi, ít thuận lợi (do sụt lún, ngập, nước ngầm, độ dốc), không thuận lợi do ngập và khu cấm hoặc hạn chế xây dựng (quốc phòng, an ninh, rừng phòng hộ, đặc dụng, sản xuất).",
    facts: [
      "Phía Tây Nam và Cần Giờ là vùng đất ít thuận lợi, nhiều sông rạch",
      "Phía Bắc (Bình Dương cũ) phần lớn là đất thuận lợi cho xây dựng",
      "Dữ liệu sụt lún lấy từ dự án quan trắc lún mặt đất thành phố, 06/2019 đến 05/2020"
    ],
    tags: ["đất", "ngập", "sụt lún"]
  },
  {
    id: "05", group: "khong-gian", title: "Định hướng hệ thống đô thị và nông thôn",
    short: "Phân loại đô thị đến 2030 và sau 2030, bảng 168 phường, xã, đặc khu.",
    summary: "Hai bản đồ cạnh nhau: đến năm 2030 và sau năm 2030. Chú thích có đô thị loại 2 (chỉ tiêu tính theo loại 1, đặc biệt), loại 2 và loại 3. Bảng bên phải liệt kê ký hiệu và tên 168 đơn vị hành chính cấp xã.",
    facts: [
      "Trung tâm lịch sử là khu đô thị loại 2 nhưng chỉ tiêu tính theo loại 1, đặc biệt",
      "Một số đô thị loại 3 nâng lên loại 2 sau 2030, ví dụ Bàu Bàng, Hóc Môn, Bình Chánh",
      "Có Thủ Dầu Một, Thủ Đức, Vũng Tàu, Cần Giờ, Côn Đảo trong hệ thống đô thị"
    ],
    tags: ["đô thị", "phường xã", "168"]
  },
  {
    id: "06", group: "khong-gian", title: "Định hướng phát triển không gian toàn thành phố",
    short: "Mô hình 5 cực động lực, 5 hệ liên kết, 5 trung tâm vệ tinh, 10 vùng quản trị.",
    summary: "Đây là bản vẽ trung tâm của quy hoạch. Mô hình tổng thể là Polycentric Hyper City: 5 cực động lực, 5 hệ liên kết chiến lược, 5 trung tâm vệ tinh và 10 vùng quản trị phát triển. Bản đồ chính tô chức năng từng khu theo ba cột hiện trạng, quy hoạch đợt đầu, quy hoạch dài hạn.",
    facts: [
      "5 cực động lực, 5 hệ liên kết chiến lược, 5 trung tâm vệ tinh, 10 vùng quản trị",
      "Có sơ đồ tổ chức trục không gian chính và phân vùng kiến trúc cảnh quan",
      "Vành đai bao quanh thành phố nối ra các hướng Đồng Nai, Tây Ninh, Lâm Đồng, Đồng Tháp"
    ],
    tags: ["cấu trúc không gian", "cực động lực", "5-5-5-10"]
  },
  {
    id: "15", group: "khong-gian", title: "Định hướng sử dụng đất toàn thành phố",
    short: "Chức năng đất theo ba giai đoạn: hiện trạng, quy hoạch đợt đầu, dài hạn.",
    summary: "Bản đồ sử dụng đất trên toàn phạm vi quy hoạch. Chú giải có ba cột (hiện trạng, quy hoạch đợt đầu, quy hoạch dài hạn) cho hơn hai chục loại: trung tâm thành phố, phân vùng, khu vực, đô thị, nông thôn, công viên, du lịch, công nghiệp và logistics, công nghệ cao, thể thao, y tế, cảng, di tích, cây xanh, lâm nghiệp, quốc phòng, mặt nước.",
    facts: [
      "Chú giải ba cột: hiện trạng, quy hoạch đợt đầu, quy hoạch dài hạn",
      "Khu công nghiệp, cụm công nghiệp, kho tàng, logistics, bến bãi là một loại riêng",
      "Có khu phức hợp sân golf – dịch vụ và khu đa chức năng không có ở"
    ],
    tags: ["sử dụng đất", "chú giải"]
  },
  {
    id: "16", group: "khong-gian", title: "Định hướng sử dụng đất khu vực đô thị",
    short: "Sử dụng đất tại các khu vực đô thị, cùng chú giải với bản 15.",
    summary: "Cắt riêng các khu vực đô thị từ bản đồ sử dụng đất toàn thành phố: khu lõi trung tâm, các đô thị Bàu Bàng, Phú Giáo, Dầu Tiếng, dải đô thị phía Nam, đô thị Cần Giờ và Côn Đảo.",
    facts: [
      "Cùng bộ chú giải với bản 15",
      "Khu vực đô thị tập trung ở lõi TP.HCM cũ, Bình Dương và dải Bà Rịa – Vũng Tàu",
      "Các cụm đô thị vệ tinh Bàu Bàng, Phú Giáo, Dầu Tiếng hiện thành mảng riêng"
    ],
    tags: ["sử dụng đất", "đô thị"]
  },
  {
    id: "07", group: "giao-thong", title: "Định hướng phát triển giao thông đường bộ",
    short: "Cao tốc, vành đai, quốc lộ, đường tỉnh, nút giao và bến xe.",
    summary: "Phân biệt đường hiện trạng cải tạo và đường quy hoạch xây mới cho cao tốc, vành đai, quốc lộ, đường tỉnh và đường cấp đô thị, kèm nút giao khác mức và bến xe. Các hình minh họa giải thích không gian ngầm cho hạ tầng và dịch vụ, mô hình đa tầng, đồng bộ hạ tầng kỹ thuật, TOD và liên kết giao thông công cộng.",
    facts: [
      "Các vành đai lớn bao quanh khu trung tâm, ngoài cùng là vành đai 5 (VD5)",
      "Có các cao tốc CT01, CT02, CT27, CT30, CT31, CT33, CT41 trên bản vẽ",
      "Minh họa TOD, không gian ngầm, hạ tầng số và trung tâm điều hành đô thị"
    ],
    tags: ["đường bộ", "vành đai", "cao tốc", "TOD"]
  },
  {
    id: "08", group: "giao-thong", title: "Định hướng giao thông đường thủy, đường sắt, hàng không",
    short: "18 tuyến metro, 14 tuyến LRT, BRT, đường thủy nội địa, cảng, sân bay.",
    summary: "Mạng đường sắt quốc gia và đô thị (metro số 1 đến 18, LRT số 1 đến 14, BRT tiềm năng), depot, nhà ga, đường thủy nội địa cấp 1 đến 6, cảng tổng hợp, cảng hành khách, cảng hàng hóa và cảng hàng không. Khung nhỏ phân kỳ đầu tư các tuyến MRT và LRT theo giai đoạn.",
    facts: [
      "MRT chia 4 giai đoạn: 2026–2030, 2030–2035, 2035–2045, sau 2045",
      "LRT chia 3 giai đoạn: 2030–2035, 2035–2045, sau 2045",
      "Hệ đường thủy nội địa phân 6 cấp"
    ],
    tags: ["metro", "LRT", "BRT", "đường thủy", "sân bay"]
  },
  {
    id: "09", group: "ha-tang", title: "Định hướng hệ thống cấp nước",
    short: "Nhà máy nước, trạm bơm, đường ống và công suất 2030, 2050.",
    summary: "Mạng nhà máy nước, trạm bơm nước thô, trạm bơm tăng áp, trạm bơm giếng và đài nước, đường ống nước thô và nước sạch. Mỗi nhà máy lớn có hộp ghi công suất hiện trạng, 2030, 2050 và nguồn nước.",
    facts: [
      "NMN Tân Hiệp (khu liên hợp): 300.000 m³/ngđ hiện trạng, 500.000 năm 2030, 1.000.000 năm 2050, nguồn sông Đồng Nai",
      "NMN Dĩ An 1, 2: 350.000, 550.000, 650.000 m³/ngđ, nguồn sông Đồng Nai",
      "NMN Bàu Bàng: 160.000, 350.000, 500.000 m³/ngđ",
      "Côn Đảo có nhà máy nước riêng, dùng nước ngầm và hồ"
    ],
    tags: ["cấp nước", "nhà máy nước"],
    verify: true
  },
  {
    id: "10", group: "ha-tang", title: "Định hướng hệ thống cung cấp năng lượng và chiếu sáng",
    short: "Trạm biến áp 500 kV, 220 kV, tuyến điện, nhà máy điện, điện gió ngoài khơi.",
    summary: "Trạm biến áp 500 kV và 220 kV, tuyến điện 500 kV và 220 kV, nhà máy thủy điện, điện gió, điện mặt trời, nhiệt điện, kèm điện gió ngoài khơi vùng biển Cần Giờ, Nam Bộ và Vũng Tàu. Bản vẽ ghi rõ vị trí, công suất chỉ là định hướng, sẽ nghiên cứu cụ thể ở các bước quy hoạch tiếp theo.",
    facts: [
      "Có trung tâm điện khí LNG Sơn Mỹ 2, 3×750 MW",
      "Nhiều dự án điện gió ngoài khơi: Cần Giờ, Nam Bộ, Long Hải, Rê Vũng Tàu",
      "Vị trí và công suất chỉ là định hướng"
    ],
    tags: ["điện", "LNG", "điện gió", "500kV"]
  },
  {
    id: "11", group: "ha-tang", title: "Định hướng hạ tầng khoa học công nghệ, đổi mới sáng tạo và chuyển đổi số",
    short: "Cáp quang, trung tâm dữ liệu, trung tâm viễn thông, công viên phần mềm.",
    summary: "Mạng cáp quang quốc tế, quốc gia, liên tỉnh, nội hạt, cáp dọc đường dây 500 kV, đài cáp ven biển, trạm vệ tinh, trung tâm viễn thông, trung tâm dữ liệu, khu công viên phần mềm và công nghệ số tập trung, trung tâm giao thông thông minh, trung tâm bưu chính.",
    facts: [
      "Các nhóm công trình đều chia hiện trạng cải tạo, quy hoạch ngắn hạn, quy hoạch dài hạn",
      "Cáp quang quốc tế đổ về khu vực Vũng Tàu",
      "Minh họa trung tâm bưu chính, cáp quang, giao thông thông minh, trung tâm dữ liệu"
    ],
    tags: ["hạ tầng số", "cáp quang", "trung tâm dữ liệu"]
  },
  {
    id: "12", group: "ha-tang", title: "Định hướng cao độ nền và thoát nước mưa",
    short: "Lưu vực thoát nước chính, đê, cống hộp, trạm bơm tiêu và cao độ nền.",
    summary: "Chia các lưu vực thoát nước chính, mỗi lưu vực có diện tích, cao độ nền và hướng thoát nước. Kèm đê, đường phân lưu vực, cống hộp, mương, miệng xả, trạm bơm tiêu và kênh tiêu chính.",
    facts: [
      "Lưu vực sông Thị Tính: 80.525 ha",
      "Lưu vực sông Ray: 82.667 ha",
      "Lưu vực TT Sài Gòn: 74.543 ha, cao độ nền 2,0–2,8 m, thoát ra sông Sài Gòn",
      "Lưu vực Cần Giờ: 69.566 ha, cao độ nền 2,0–2,5 m, thoát ra sông Đồng Nai"
    ],
    tags: ["thoát nước", "ngập", "cao độ nền"],
    verify: true
  },
  {
    id: "13", group: "ha-tang", title: "Định hướng thoát nước và xử lý nước thải",
    short: "Trạm xử lý nước thải, cống tự chảy, cống áp lực, trạm bơm.",
    summary: "Mạng cống thoát nước thải tự chảy, áp lực, cống chung và cống bao, đường phân lưu vực, trạm bơm và trạm xử lý nước thải (XLNT) với công suất từng trạm. Các nhà máy hướng tới trung hòa carbon trong vận hành và cân bằng năng lượng.",
    facts: [
      "XLNT Nhiêu Lộc – Thị Nghè: 530.000 m³/ngđ",
      "XLNT Tân Hóa – Lò Gốm: 470.000; Bình Hưng: 469.000; Bình Hưng Hòa: 360.000",
      "XLNT Nam Sài Gòn: 350.000; Tây Bắc thành phố: 250.000",
      "Côn Đảo có 3 trạm XLNT"
    ],
    tags: ["nước thải", "xử lý nước thải"],
    verify: true
  },
  {
    id: "14", group: "ha-tang", title: "Định hướng quản lý chất thải rắn và nghĩa trang",
    short: "Trạm trung chuyển, khu xử lý chất thải rắn, các nghĩa trang.",
    summary: "Ba loại công trình: trạm trung chuyển chất thải rắn, khu xử lý chất thải rắn và nghĩa trang. Có các khu liên hợp xử lý cấp vùng như An Long, Nam Bình Dương, phường Bình Cơ, Tây Bắc, Tóc Tiên, Đa Phước và khu công nghệ môi trường xanh Long An (cấp vùng).",
    facts: [
      "Khu liên hợp xử lý chất thải rắn An Long là công trình cấp vùng",
      "Khu công nghệ môi trường xanh Long An nằm ngoài ranh thành phố, cấp vùng",
      "Nhiều nghĩa trang hiện hữu được ghi tên theo từng khu vực"
    ],
    tags: ["chất thải rắn", "nghĩa trang"]
  },
  {
    id: "17", group: "thiet-ke", title: "Thiết kế đô thị: phân vùng kiến trúc cảnh quan",
    short: "10 vùng kiến trúc cảnh quan, mô hình siêu đô thị hình số 8, quy tắc 15 và 30 phút.",
    summary: "Phân thành 10 vùng: lõi đô thị – tài chính – quản trị – di sản; đổi mới sáng tạo phía Đông; Tây – Tây Nam; đô thị công nghiệp – dịch vụ Bình Dương; Bắc – Tây Bắc – Đông Nam sinh thái và dự trữ phát triển; phía Nam, Nhà Bè – Hiệp Phước; sinh thái biển Cần Giờ; cảng biển – logistics – công nghiệp – năng lượng; du lịch biển; đặc khu Côn Đảo.",
    facts: [
      "Mô hình siêu đô thị kỷ nguyên mới, hình số 8, tâm lõi là TP.HCM cũ",
      "Nguyên tắc đô thị: tiếp cận dịch vụ quan trọng trong 15 phút đi bộ",
      "Nguyên tắc thành phố đa tâm: kết nối các cực, các trung tâm trong 30 phút",
      "Tiến hóa cấu trúc: đơn tâm (trước 1990), đa cực (1990–2025), Polycentric Hyper City (2025–2045+)"
    ],
    tags: ["10 vùng", "kiến trúc cảnh quan", "15 phút"]
  },
  {
    id: "18", group: "thiet-ke", title: "Không gian cây xanh mặt nước, biển, núi, rừng, sông hồ",
    short: "Hành lang xanh sông Sài Gòn, Đồng Nai, rừng ngập mặn, du lịch sông và biển.",
    summary: "Xác định không gian xanh của đô thị gồm hành lang xanh, vành đai xanh, nêm xanh, công viên và rừng. Bản đồ bên phải vẽ hành lang xanh dọc sông Sài Gòn và sông Đồng Nai kèm các cảng Cát Lái, Gò Gia, Cái Mép. Phía dưới là định hướng du lịch dọc sông và du lịch biển.",
    facts: [
      "Rừng Mã Đà kết nối Nam Cát Tiên; Khu dự trữ sinh quyển rừng ngập mặn Cần Giờ",
      "Khu bảo tồn thiên nhiên Bình Châu – Phước Bửu; Vườn quốc gia Côn Đảo",
      "Mặt cắt ven sông minh họa 90–120 m, 50–100 m và 30–50 m",
      "Du lịch biển 5 điểm: Cần Giờ, Vũng Tàu, Long Hải, Hồ Tràm – Bình Châu, Côn Đảo"
    ],
    tags: ["cây xanh", "mặt nước", "sông", "biển"]
  },
  {
    id: "19", group: "thiet-ke", title: "Các trục không gian chính và hệ liên kết chiến lược",
    short: "Trục Bắc – Nam, Đông – Tây, vành đai; 5 cực, 5 hệ liên kết, 5 trung tâm vệ tinh.",
    summary: "Sơ đồ các trục không gian chính (Bắc – Nam, Đông – Tây, vành đai, đường sắt trọng điểm, hành lang sinh thái sông Sài Gòn – Đồng Nai), và nêu rõ năm hệ liên kết chiến lược, năm cực động lực, năm trung tâm vệ tinh.",
    facts: [
      "5 hệ liên kết: công nghiệp – logistics đa phương thức; hạ tầng đô thị đa tầng; Bắc – Nam; Đông – Tây; xanh và xanh dương",
      "5 cực: lõi trung tâm quốc tế; đổi mới sáng tạo phía Đông; đô thị y tế giáo dục phía Tây; công nghiệp – logistics phía Bắc; cảng biển – thương mại tự do – năng lượng phía Nam",
      "5 vệ tinh: Côn Đảo; Long Hải – Hồ Tràm; Hóc Môn – Củ Chi; Bàu Bàng; Bắc Tân Uyên",
      "Cửa khẩu Mộc Bài là cửa ngõ Bắc – Nam phía Tây"
    ],
    tags: ["5-5-5", "trục", "liên kết"]
  },
  {
    id: "20", group: "thiet-ke", title: "Cửa ngõ, điểm nhấn thành phố; tầm thấp, tầm cao",
    short: "Trung tâm và điểm nhấn, cửa ngõ, 5 dự án lớn, vùng cấm bay.",
    summary: "Sơ đồ các trung tâm cấp vùng, quốc gia, tỉnh và điểm nhấn đô thị; các khu vực cửa ngõ vào thành phố; bản đồ vùng cấm bay và hạn chế bay quanh Tân Sơn Nhất, Long Thành; định hướng vùng kinh tế tầm thấp (A đến E). Góc dưới phải nêu 5 dự án lớn.",
    facts: [
      "Dự án lớn 1: trục đường sắt vùng Bình Dương – TP.HCM – Bà Rịa – Vũng Tàu",
      "Dự án lớn 2: hành lang chiến lược sông Sài Gòn và sông Đồng Nai",
      "Dự án lớn 3: phát triển tích hợp Vịnh Gành Rái",
      "Dự án lớn 4: TOD công nghiệp thông minh Bàu Bàng",
      "Dự án lớn 5: đô thị phía Tây"
    ],
    tags: ["cửa ngõ", "dự án lớn", "tầm thấp", "cấm bay"]
  },
  {
    id: "21", group: "thiet-ke", title: "Bảo tồn cảnh quan thiên nhiên và di sản văn hóa",
    short: "4 không gian di sản, các khu bảo tồn, mô hình phân vùng bảo vệ.",
    summary: "Bản đồ khu vực bảo tồn cảnh quan thiên nhiên và di sản, kèm phương pháp quản lý. Bốn không gian di sản: đô thị Sài Gòn – Chợ Lớn; sáng tạo Đất Thủ (Thủ Dầu Một, Dĩ An, Bến Cát); cửa biển (Cần Giờ, Vũng Tàu, Hồ Tràm); lịch sử đảo Côn Đảo.",
    facts: [
      "Khu cảnh quan sinh thái quan trọng Phú Giáo",
      "Khu bảo tồn thiên nhiên Bình Châu – Phước Bửu",
      "Vườn quốc gia Côn Đảo và di tích nhà tù Côn Đảo",
      "Khu dự trữ sinh quyển rừng ngập mặn Cần Giờ"
    ],
    tags: ["di sản", "bảo tồn", "Côn Đảo", "Cần Giờ"]
  },
  {
    id: "22", group: "thiet-ke", title: "Phối cảnh tổng thể và các góc nhìn kiến trúc",
    short: "Tám góc phối cảnh: Thủ Đức, Mỹ Khánh, Bình Chánh, Long Điền, Gành Rái, Phú Mỹ, Bàu Bàng, Bình Dương.",
    summary: "Sơ đồ bán kính 10, 20, 40, 65 km quanh ba trung tâm (TP.HCM, Bà Rịa – Vũng Tàu, Bến Cát – Bàu Bàng) và tám phối cảnh minh họa không gian kiến trúc.",
    facts: [
      "Thủ Đức: đô thị tri thức mở, trung tâm đổi mới sáng tạo",
      "Đảo Mỹ Khánh: TOD ven sông, mở mặt tiền đô thị ra sông",
      "Bình Chánh: đô thị y tế, giáo dục xanh phía Tây",
      "Long Điền: trung tâm hành chính; Phú Mỹ: đô thị kết hợp việc làm quanh ga",
      "Vịnh Gành Rái: cửa ngõ hướng biển; Bàu Bàng: đô thị công nghiệp thông minh"
    ],
    tags: ["phối cảnh", "minh họa"]
  },
  {
    id: "23", group: "kinh-te-xa-hoi", title: "Định hướng phát triển kinh tế – xã hội",
    short: "Tầm nhìn 100 năm, chỉ tiêu 2030 và 2050, GRDP và dân số theo mốc.",
    summary: "Tầm nhìn: đô thị toàn cầu, thông minh, hiện đại, phát triển toàn diện, sánh ngang các đô thị hàng đầu thế giới. Lộ trình ba giai đoạn (đến 2030, đến 2045, 2075 và xa hơn), bảng chỉ tiêu chủ yếu, biểu đồ GRDP và dân số, cùng chỉ tiêu xã hội, hạ tầng, môi trường.",
    facts: [
      "GRDP: 200–225 tỷ USD năm 2030; 2.000–2.500 tỷ USD năm 2050",
      "Dân số quy hoạch (gồm quy đổi): khoảng 18 triệu (2030); khoảng 27 triệu (2050)",
      "GRDP bình quân đầu người: ≥14.500 USD (2030); ≥90.000 USD (2050)",
      "Tăng trưởng GRDP ≥10,5%/năm (2026–2030); ≥6%/năm (2046–2050)",
      "Kinh tế số 30–40% GRDP (2030); khoảng 60% từ 2035 (mốc 2050)",
      "Net zero 2045; xử lý nước thải ≥80% năm 2050; nhà ở xã hội 200.000 căn đến 2030",
      "Đường sắt đô thị khoảng 256 km (2030), khoảng 961 km (2050, 18 tuyến)"
    ],
    tags: ["GRDP", "dân số", "chỉ tiêu"],
    chart: {
      years: ["2030", "2035", "2040", "2045", "2050"],
      grdp: [[200, 225], [400, 450], [850, 900], [1300, 1700], [2000, 2500]],
      pop: [[15.1, 3.0], [17.0, 3.4], [18.8, 4.2], [20.4, 4.6], [21.6, 5.4]]
    }
  },
  {
    id: "24", group: "kinh-te-xa-hoi", title: "Tăng trưởng GRDP và phát triển ngành, lĩnh vực ưu tiên",
    short: "Ma trận ngành ưu tiên, 4 trụ cột, 10 nhóm ngành.",
    summary: "Ma trận xếp ngành theo độ hấp dẫn thị trường và năng lực cạnh tranh. Bốn trụ cột gồm 10 nhóm ngành ưu tiên, kèm đóng góp của mỗi trụ cột vào tăng trưởng GRDP giai đoạn 2025–2030.",
    facts: [
      "Trụ cột I, động lực đổi mới sáng tạo cốt lõi: dịch vụ số và AI; trung tâm tài chính và kinh doanh khu vực; sản xuất tiên tiến",
      "Trụ cột II, công nghệ đột phá mới: công nghệ mới; điện toán và trung tâm dữ liệu",
      "Trụ cột III, nền tảng hạ tầng chiến lược: năng lượng; trung tâm logistics tiên tiến; xây dựng",
      "Trụ cột IV, chất lượng sống và dịch vụ hiện đại: du lịch và giải trí cao cấp; dịch vụ đô thị",
      "Tăng trưởng GRDP 5,5% (2022–25) lên 10,5–11,5% (2025–30)"
    ],
    tags: ["ngành ưu tiên", "4 trụ cột", "GRDP"],
    pillars: [
      { n: "I", name: "Động lực đổi mới sáng tạo cốt lõi", add: "+2,2–2,5", items: ["Dịch vụ số và AI", "Trung tâm tài chính và kinh doanh khu vực", "Sản xuất tiên tiến"] },
      { n: "II", name: "Công nghệ đột phá mới", add: "+0,7–0,9", items: ["Công nghệ mới", "Điện toán và trung tâm dữ liệu"] },
      { n: "III", name: "Nền tảng hạ tầng chiến lược", add: "+1,3–1,6", items: ["Năng lượng", "Trung tâm logistics tiên tiến", "Xây dựng"] },
      { n: "IV", name: "Nâng cao chất lượng sống và dịch vụ hiện đại", add: "+0,8–1,0", items: ["Du lịch và giải trí cao cấp", "Dịch vụ đô thị"] }
    ]
  },
  {
    id: "25", group: "kinh-te-xa-hoi", title: "Kinh tế tầm thấp",
    short: "Drone, eVTOL dưới 1.000 m, ứng dụng ngắn hạn và dài hạn.",
    summary: "Hệ sinh thái các ngành công nghiệp và công nghệ hoạt động trong không phận dưới 1.000 m, có thể lên đến 3.000 m. Hai phân khúc lớn nhất là drone và eVTOL. Bản vẽ nêu hạ tầng nền tảng, các lĩnh vực ứng dụng và không gian triển khai theo cự ly, cao độ.",
    facts: [
      "Ưu tiên ngắn hạn: an ninh và dịch vụ đô thị, nông nghiệp, logistics, giải trí và du lịch",
      "Ưu tiên dài hạn: y tế và cứu hộ khẩn cấp, vận chuyển hành khách",
      "Số liệu tham khảo quốc tế: nông nghiệp tăng năng suất 10–20% (Ấn Độ); logistics giảm 50–70% thời gian giao hàng (Thâm Quyến)",
      "Tầng độ cao 150 m, 300 m, 1.000 m; cự ly 10, 30, 80, 300 km"
    ],
    tags: ["tầm thấp", "drone", "eVTOL"]
  },
  {
    id: "26", group: "kinh-te-xa-hoi", title: "Phát triển xã hội: y tế và giáo dục",
    short: "Chỉ tiêu y tế, giáo dục, 6 khu đô thị đại học, 4 cụm giáo dục nghề nghiệp.",
    summary: "Nửa trái là y tế và chăm sóc sức khỏe (mục tiêu trung tâm chăm sóc sức khỏe khu vực ASEAN, hệ thống đa tầng, đa cực, đa trung tâm). Nửa phải là giáo dục và đào tạo: mục tiêu hạ tầng, ngành đào tạo ưu tiên, đại học vào nhóm hàng đầu, không gian đa cực.",
    facts: [
      "Tuổi thọ trung bình 77 → 80 (2030 → 2045); số năm sống khỏe 68 → 71",
      "Bác sĩ trên 10.000 dân: 21 (2030) → 35 (2050); giường bệnh 40 → 50",
      "100% dân số khám sức khỏe định kỳ; bảo hiểm y tế ≥95% năm 2026, toàn dân từ 2030",
      "Sinh viên đại học 1 → 2 triệu (2030 → 2050); nhóm ngành STEM 45% → 70%",
      "Lao động qua đào tạo có bằng cấp 89% → trên 98%",
      "Đại học nhóm hàng đầu: ĐHQG-HCM top 100 thế giới (2045); ĐH Kinh tế TP.HCM nhóm 100 châu Á (2035)",
      "6 khu đô thị đại học và 4 cụm giáo dục nghề nghiệp"
    ],
    tags: ["y tế", "giáo dục", "đại học"],
    bars: [
      { label: "Bác sĩ / 10.000 dân", a: 21, b: 35 },
      { label: "Giường bệnh / 10.000 dân", a: 40, b: 50 }
    ]
  }
];

/* Thứ tự hiển thị theo số bản vẽ gốc */
MAPS.sort((a, b) => a.id.localeCompare(b.id));
