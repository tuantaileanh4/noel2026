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

  music: 'audio/nhac.mp3', // nhạc nền (bỏ trống thì dùng nhạc Jingle Bells tự tạo)
  musicVolume: 0.8,        // âm lượng 0 → 1

  envelopeWord: 'Merry',
  letterTitle: 'Tuất Hà Vy',
  letterBody: 'T kh biết viết thư ơ rg cho hay nựa',
  signature: 'Không cho coi nữa',
  stampText: 'Lê Anh Tuấn Tài' // chữ trên con tem ở góc lá thư (muốn tự xuống dòng thì dùng \n)
};
