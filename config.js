// ===== Chỉnh mọi thứ ở đây =====
// Ảnh: bỏ file vào thư mục images/ rồi ghi tên file bên dưới.
// Thiếu ảnh nào thì trang tự vẽ ảnh mẫu thay cho ảnh đó.
window.NOEL = {
  password: '2412',
  hint: 'Gợi ý: ngày và tháng của đêm Noel',

  photos: [
    'images/anh1.jpg',
    'images/anh2.jpg',
    'images/anh3.jpg',
    'images/anh4.jpg',
    'images/anh5.jpg',
    'images/anh6.jpg',
    'images/anh7.jpg',
    'images/anh8.jpg',
    'images/anh9.jpg',
    'images/anh10.jpg',
    'images/anh11.jpg',
    'images/anh12.jpg'
  ],
  lockSubtitle: '', // dòng chữ nhỏ trên "Nhập pass nha" (bỏ trống thì ẩn)
  lockCaption: 'Merry Christmas',
  lockImage: 'images/khoa.jpg', // ảnh ở màn nhập pass (bỏ trống thì lấy ảnh lockPhoto trong danh sách)
  lockPhoto: 0, // ảnh hiện ở màn nhập pass (số thứ tự trong danh sách, bắt đầu từ 0)

  intro: true,                  // màn "Chạm để mở quà" trước màn nhập pass (để nhạc vào từ đầu)
  introText: 'Chạm để mở quà',
  music: 'audio/nhac.mp3', // nhạc nền (bỏ trống thì dùng nhạc Jingle Bells tự tạo)
  musicVolume: 0.8,        // âm lượng 0 → 1

  envelopeWord: 'Merry',
  letterTitle: 'Merry Christmas',
  // xuống dòng trong thư: dùng \n
  letterBody: 'Hôm nay 24/12\nlà ngày lễ Giáng Sinh có chút hơi lạnh,\nnhớ mặc áo ấm vào nhé.\nChúc cậu một mùa Giáng Sinh an lành ấm áp, ngập trần yêu thương cùng những điều hạnh phúc nhất, luôn nở nụ cười trên môi, và mong rằng những thứ tốt đẹp nhất trên đời sẽ đến với cậu.',
  signature: 'Tài',
  stampText: 'Lê Anh Tuấn Tài' // chữ trên con tem ở góc lá thư (muốn tự xuống dòng thì dùng \n)
};
