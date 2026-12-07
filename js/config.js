/* =====================================================================
   CẤU HÌNH THIỆP CƯỚI
   ---------------------------------------------------------------------
   👉 Phần lớn nội dung (tên, ngày giờ, địa điểm, số tài khoản...) nằm ở
      file này. Sửa xong chỉ cần lưu lại và tải lại trang (F5).
   👉 Ảnh thì đặt vào thư mục /images theo đúng tên ghi trong index.html
      (xem danh sách đầy đủ ở images/README.md).
   ===================================================================== */

window.WEDDING = {
  /* ---------- CHÚ RỂ ---------- */
  groom: {
    short: 'Văn Long',                       // Tên gọi ngắn — hiện ở bìa, tiêu đề lớn
    full: 'Lê Văn Long',                    // Họ tên đầy đủ
    role: 'Chú rể',                  // Trưởng nam / Thứ nam / Út nam...
    father: 'Lê Văn Quân',                  // Tên bố (đã có sẵn chữ "Ông" phía trước)
    mother: 'Nguyễn Thị Lương',             // Tên mẹ (đã có sẵn chữ "Bà" phía trước)
    address: 'Xã Đại Đồng, tỉnh Hưng Yên',
    bio: 'Lớn lên trong vòng tay của bố mẹ, giờ anh muốn trao lại sự yêu thương ấy cho mái nhà của riêng mình.',
  },

  /* ---------- CÔ DÂU ---------- */
  bride: {
    short: 'Hải Yến',
    full: 'Vũ Thị Hải Yến',
    role: 'Cô dâu',
    father: 'Vũ Văn Chiến',
    mother: 'Nguyễn Thị Xuyên',
    address: 'Xã Tiên Tiến, tỉnh Hưng Yên',
    bio: 'Rời vòng tay bố mẹ, cô mang theo tất cả sự dịu dàng được dạy dỗ để vun đắp một gia đình mới.',
  },

  monogram: ['L', 'Y'],                  // 2 chữ cái viết tắt hiện ở logo/màn mở thiệp
  city: 'Hưng Yên',
  // Địa điểm hiện ngay dưới dòng "Hôn lễ được cử hành vào lúc ..." (phần lời mời)
  venue: {
    room: '',                                 // để '' nếu không cần
    place: 'Tại tư gia nhà gái',
    address: 'Xóm Tây, thôn Phạm Xá, xã Tiên Tiến, tỉnh Hưng Yên',
  },
  hashtag: '#LongYenWedding',

  /* ---------- ẢNH BÌA (SLIDE CHẠY VÔ TẬN) ----------
     📷 Điền bao nhiêu ảnh tùy ý, theo đúng thứ tự muốn hiển thị.
     Mỗi ảnh có thể viết 1 trong 2 kiểu:
       'images/abc.jpg'                                 → dùng 1 ảnh cho cả máy tính lẫn điện thoại
       { src: 'images/ngang.jpg', mobile: 'images/doc.jpg' }  → ảnh riêng cho điện thoại (ảnh DỌC)
     focus: 'x% y%' = vị trí TÂM của người/cặp đôi trong ảnh (tính từ góc trên-trái):
       x: 0% = mép trái, 100% = mép phải · y: 0% = mép trên, 100% = mép dưới.
       Thiệp tự đặt điểm này vào GIỮA khung (cả điện thoại lẫn máy tính).
       focusPc (không bắt buộc): điểm tâm riêng cho máy tính, nếu muốn khác điện thoại.
     ⚠️ Tên file phân biệt HOA/thường khi đưa lên mạng (.JPG khác .jpg). */
  heroSlides: [
    { src: 'images/slide/slide1.jpg', focus: '50% 42%' }, // cặp đôi, nền trắng hoa
    { src: 'images/slide/slide2.jpg', focus: '53% 48%' }, // cặp đôi trước cửa kính
    { src: 'images/slide/slide3.jpg', focus: '48% 36%' }, // cặp đôi nâng ly, rèm đỏ
    { src: 'images/slide/slide4.jpg', focus: '45% 58%' }, // chú rể đứng, cô dâu ngồi ghế
    { src: 'images/slide/slide5.jpg', focus: '45% 38%' }, // cặp đôi ôm nhau, nền trắng
    { src: 'images/slide/slide6.jpg', focus: '48% 50%' }, // cặp đôi quay lưng (ảnh ngang)
    { src: 'images/slide/slide7.jpg', focus: '46% 40%' }, // cô dâu ngồi một mình (ảnh ngang)
    { src: 'images/slide/slide8.jpg', focus: '45% 40%' }, // cặp đôi bên bàn tiệc (ảnh ngang)
  ],
  heroMode: 'marquee',    // 'slide'   = từng ảnh toàn màn hình trượt ngang, lặp vô tận
                          // 'marquee' = dải nhiều ảnh trôi ngang liên tục không dừng
  heroInterval: 3,        // (slide)   số giây mỗi ảnh đứng yên trước khi chuyển
  heroSpeed: 6,           // (marquee) số giây để mỗi ảnh trôi qua — số càng lớn càng chậm (vd 6 = nhanh, 12 = rất chậm)

  /* ---------- CHUYỆN TÌNH YÊU ----------
     Mỗi khối là 1 chương. Sửa chữ thoải mái, thêm/bớt khối tùy ý. */
  story: [
    {
      img: 'images/our-love-story/lan-dau-gap.jpg',
      label: 'Duyên phận',
      title: 'Một ánh nhìn',
      text: 'Giữa bao nhiêu người lướt qua trong đời, có một ánh mắt khiến lòng mình chững lại. Chẳng ai ngờ, khoảnh khắc ấy lại là lời chào của cả một tương lai.',
    },
    {
      img: 'images/our-love-story/hen-ho-2.jpg',
      label: 'Thấu hiểu',
      title: 'Học cách thương nhau',
      text: 'Có những ngày vui, cũng có lúc giận hờn vu vơ. Nhưng chính những lần nhường nhịn ấy đã dạy hai đứa biết lắng nghe và nắm tay nhau chặt hơn.',
    },
    {
      img: 'images/our-love-story/di-muon-noi.jpg',
      label: 'Đồng hành',
      title: 'Bình yên là có nhau',
      text: 'Mỗi miền đất cùng đặt chân đến, mỗi bình minh cùng ngắm nhìn đều thành kỷ niệm. Đi càng xa, hai đứa càng hiểu nơi bình yên nhất là bên cạnh nhau.',
    },
    {
      img: 'images/our-love-story/cau-hon.jpg',
      label: 'Trọn đời',
      title: 'Nắm tay trọn kiếp',
      text: 'Hôm nay, chúng mình xin phép hai bên gia đình để chính thức trở thành người một nhà. Từ đây, mọi buồn vui đều có nhau, mọi con đường đều đi cùng nhau.',
    },
  ],

  /* ---------- ALBUM ẢNH ----------
     Thêm/bớt dòng tùy ý. Bấm vào ảnh trên thiệp để xem phóng to. */
  album: [
    'images/album/album1.jpg', 'images/album/album2.jpg', 'images/album/album3.jpg',
    'images/album/album4.jpg', 'images/album/album5.jpg', 'images/album/album6.jpg',
    'images/album/album7.jpg', 'images/album/album8.jpg', 'images/album/album9.jpg',
    'images/album/album10.jpg', 'images/album/album11.jpg', 'images/album/album12.jpg',
  ],

  /* ---------- NGÀY CƯỚI ----------
     Giờ chính lễ / tiệc — dùng cho đồng hồ đếm ngược, lịch, tiêu đề.
     Định dạng: 'YYYY-MM-DDTHH:mm:00+07:00' (giữ nguyên +07:00 = giờ Việt Nam) */
  date: '2026-12-20T11:00:00+07:00',            // Hôn lễ 11:00 Chủ nhật ngày 20/12/2026
  lunar: 'Tức ngày 12 tháng 11 năm Bính Ngọ',   // 20/12/2026 = 12/11 âm lịch Bính Ngọ
  rsvpDeadline: '10.12.2026',                   // Hạn khách xác nhận tham dự

  /* ---------- CÁC SỰ KIỆN ----------
     icon: 'rings' | 'home' | 'glass'
     hours: thời lượng (giờ) — dùng khi khách bấm "Lưu lịch"
     showMap: true  → địa điểm này sẽ hiện trên bản đồ lớn bên dưới
     mapUrl (không bắt buộc): dán link Google Maps chính xác của địa điểm
       (Google Maps → Chia sẻ → Sao chép đường liên kết)
     mapCoords: 'vĩ độ,kinh độ' → ghim đúng vị trí trên bản đồ lớn (lấy từ link Google Maps, sau dấu @)
     directions: false → ẩn nút "Chỉ đường" của sự kiện đó
     main: true → sự kiện chính, hiện thành thẻ lớn ở cuối dòng thời gian
       (các sự kiện khác là mốc nhỏ). room: số phòng, hiện trên thẻ chính */
  events: [
    {
      icon: 'glass',
      title: 'Tiệc Cưới',
      host: 'Trân trọng kính mời',
      date: '2026-12-19T16:30:00+07:00',          // 16:30 thứ 7 ngày 19/12/2026
      lunar: 'Tức ngày 11 tháng 11 năm Bính Ngọ',   // 19/12/2026 = 11/11 âm lịch Bính Ngọ
      main: true,                 // thẻ lớn, đứng đầu danh sách
      place: 'Tư gia nhà gái',
      address: 'Xóm Tây, thôn Phạm Xá, xã Tiên Tiến, tỉnh Hưng Yên',
      hours: 3,
      mapUrl: 'https://www.google.com/maps/place/Minh+Chi%E1%BA%BFn+-+C%E1%BB%ADa+h%C3%A0ng+th%E1%BB%A9c+%C4%83n+ch%C4%83n+nu%C3%B4i/@20.6819603,106.1160704,13z/data=!4m22!1m15!4m14!1m6!1m2!1s0x3135ebf3f78844ad:0x1d6fadcd8abda658!2zTWluaCBDaGnhur9uIC0gQ-G7rWEgaMOgbmcgdGjhu6ljIMSDbiBjaMSDbiBudcO0aSwgUGjhuqFtIFjDoSwgVGnDqm4gVGnhur9uLCBIxrBuZyBZw6puLCBWaeG7h3QgTmFt!2m2!1d106.1922884!2d20.6819603!1m6!1m2!1s0x3135ebf3f78844ad:0x1d6fadcd8abda658!2zTWluaCBDaGnhur9uIC0gQ-G7rWEgaMOgbmcgdGjhu6ljIMSDbiBjaMSDbiBudcO0aSwgUGjhuqFtIFjDoSwgVGnDqm4gVGnhur9uLCBIxrBuZyBZw6puLCBWaeG7h3QgTmFt!2m2!1d106.1922884!2d20.6819603!3m5!1s0x3135ebf3f78844ad:0x1d6fadcd8abda658!8m2!3d20.6819603!4d106.1922881!16s%2Fg%2F11hz6gp91x?entry=ttu&g_ep=EgoyMDI2MTIwMS4wIKXMDSoASAFQAw%3D%3D',
      mapCoords: '20.6819603,106.1922881',   // ghim đúng vị trí trên bản đồ lớn
    },
    {
      icon: 'rings',
      title: 'Lễ Vu Quy',
      host: 'Tại nhà gái',
      date: '2026-12-20T11:00:00+07:00',
      lunar: 'Tức ngày 12 tháng 11 năm Bính Ngọ',   // 20/12/2026 = 12/11 âm lịch Bính Ngọ
      place: 'Tư gia nhà gái',
      address: 'Xóm Tây, thôn Phạm Xá, xã Tiên Tiến, tỉnh Hưng Yên',
      directions: false,
      hours: 1.5,
    },
    {
      icon: 'home',
      title: 'Lễ Thành Hôn',
      host: 'Tại nhà trai',
      date: '2026-12-20T13:00:00+07:00',
      lunar: 'Tức ngày 12 tháng 11 năm Bính Ngọ',   // 20/12/2026 = 12/11 âm lịch Bính Ngọ
      place: 'Tư gia nhà trai',
      address: 'Xóm Trên, thôn Đại Từ, xã Đại Đồng, tỉnh Hưng Yên',
      directions: false,
      hours: 1.5,
      mapUrl: 'https://maps.app.goo.gl/EqRqfgSACVykYANe8',
    },
  ],

  /* ---------- DRESS CODE ----------
     Các màu gợi ý trang phục cho khách. Để [] nếu không muốn hiển thị. */
  dressCode: [],  // đang tắt. Bật lại: ['#F3EDE4', '#E4D3BE', '#C9AE8F', '#8E9B88']

  /* ---------- MỪNG CƯỚI ---------- */
  bank: {
    groom: { bank: 'ACB', number: '2810567', owner: 'LE VAN LONG', qr: '' },
    bride: { bank: 'BIDV', number: '2153197784', owner: 'VU THI HAI YEN', qr: 'images/qr-bank/qr-co-dau.jpg' },
  },
  gift: 'bride',                         // Hộp mừng cưới hiện tài khoản của ai: 'bride' hoặc 'groom'
  guestSide: 'Nhà gái',                  // Chọn sẵn "Bạn là khách của" trong form xác nhận (link tiệc cưới)
  guestLineWe: 'chúng mình',             // Cách xưng ở câu "Cùng hai gia đình, ... trân trọng báo tin" và "...niềm vui và vinh hạnh của ..."
  // Câu "Sự hiện diện của [khách] là niềm vui và vinh hạnh của ..." tự đổi cách xưng theo TỪ ĐẦU TIÊN của tên khách (?to=...)
  // (bỏ qua "gia đình", "vợ chồng", "nhà" ở đầu). Tên không bắt đầu bằng các từ dưới đây → dùng guestLineWe.
  guestPronouns: [
    { words: ['anh', 'chị'],                                               we: 'chúng em' },
    { words: ['cô', 'dì', 'chú', 'bác', 'ông', 'bà', 'cậu', 'mợ', 'thím'], we: 'chúng cháu' },
    { words: ['em'],                                                       we: 'anh & chị' },
    { words: ['bạn'],                                                      we: 'chúng mình' },
  ],
  rsvpEvent: 'tiệc cưới',               // Phần xác nhận: "Xác nhận tham dự ..." và "Bạn sẽ đến dự ... chứ?"

  /* ---------- NHẠC NỀN ----------
     🎵 Đặt file nhạc vào music/song.mp3 (nên < 5MB). Để '' nếu không dùng nhạc. */
  music: 'music/i_do.mp3',
  musicVolume: 0.3,                      // Âm lượng nhạc nền: 0 = tắt, 1 = to nhất (đang để 30%)
  musicFadeIn: 5,                        // Số giây nhạc to dần từ im lặng tới mức trên

  /* ---------- LƯU XÁC NHẬN THAM DỰ & LỜI CHÚC ----------
     Dán link Web App của Google Apps Script vào đây để lưu về Google Sheets
     (hướng dẫn trong README.md, code mẫu ở google-apps-script.js).
     Để trống → lời chúc chỉ lưu tạm trên trình duyệt của khách. */
  rsvpEndpoint: 'https://script.google.com/macros/s/AKfycbxAclqGiYf32uU70-HIvZh_yer4kMQdIdHQNdA5fwdp_K_PAxQ1sAgNRsovoQoUdgcC/exec', // Sheet TIỆC CƯỚI (20.12)

  petals: true,                          // Hiệu ứng cánh hoa rơi nhẹ

  /* =====================================================================
     HAI LINK THIỆP
       • .../wedding_invitation/tiec-cuoi/  → dùng thông tin phía trên (20.12, tư gia nhà trai, Đại Đồng, Hưng Yên)
       • .../wedding_invitation/thanh-hon/  → dùng thông tin phía trên, GHI ĐÈ bởi mục 'thanh-hon' dưới đây
     Mục nào không ghi trong 'thanh-hon' thì dùng chung (ảnh, tên, album...).
     Ảnh + tiêu đề xem trước khi gửi Zalo/Facebook sửa trong thanh-hon/index.html và tiec-cuoi/index.html
     ===================================================================== */
  sides: {
    'thanh-hon': {
      // Ngày giờ, địa điểm, sự kiện: dùng chung thông tin phía trên
      gift: 'groom',                                  // Hộp mừng cưới hiện QR chú rể
      guestSide: 'Nhà trai',                          // Chọn sẵn "Bạn là khách của" trong form
      guestLineWe: 'chúng tôi',                       // Link thành hôn xưng "chúng tôi" (gửi cả người lớn tuổi)
      rsvpEvent: 'lễ thành hôn',                      // "Xác nhận tham dự lễ thành hôn"
      rsvpEndpoint: 'https://script.google.com/macros/s/AKfycbxAclqGiYf32uU70-HIvZh_yer4kMQdIdHQNdA5fwdp_K_PAxQ1sAgNRsovoQoUdgcC/exec',
    },
  },
};
