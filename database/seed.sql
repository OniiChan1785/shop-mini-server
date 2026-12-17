-- BookMini – dữ liệu mẫu: 4 danh mục, 25 cuốn sách
USE shopmini;

INSERT INTO categories (name) VALUES
  ('Kỹ năng sống'), ('Văn học'), ('Công nghệ'), ('Thiếu nhi');

INSERT INTO products (name, author, price, old_price, image_url, description, stock, category_id) VALUES
  ('Đắc Nhân Tâm', 'Dale Carnegie', 86000, 108000, '/images/books/dac-nhan-tam.jpg', 'Cuốn sách kinh điển về nghệ thuật giao tiếp và thu phục lòng người, giúp bạn xây dựng các mối quan hệ tốt đẹp trong công việc lẫn cuộc sống.', 25, 1),
  ('Nhà Giả Kim', 'Paulo Coelho', 79000, NULL, '/images/books/nha-gia-kim.jpg', 'Hành trình của chàng chăn cừu Santiago đi tìm kho báu, một câu chuyện ngụ ngôn về việc lắng nghe trái tim và theo đuổi ước mơ.', 18, 2),
  ('Tôi Thấy Hoa Vàng Trên Cỏ Xanh', 'Nguyễn Nhật Ánh', 125000, NULL, '/images/books/hoa-vang-co-xanh.jpg', 'Câu chuyện tuổi thơ trong trẻo ở một làng quê nghèo miền Trung, về tình anh em, tình bạn và những rung động đầu đời.', 0, 2),
  ('Clean Code', 'Robert C. Martin', 395000, 450000, '/images/books/clean-code.jpg', 'Hướng dẫn viết mã sạch, dễ đọc và dễ bảo trì qua các nguyên tắc đặt tên, tách hàm, xử lý lỗi và kiểm thử.', 7, 3),
  ('Dế Mèn Phiêu Lưu Ký', 'Tô Hoài', 65000, NULL, '/images/books/de-men.jpg', 'Những cuộc phiêu lưu của chú Dế Mèn qua thế giới loài vật, tác phẩm thiếu nhi kinh điển của văn học Việt Nam.', 30, 4),
  ('Tư Duy Nhanh Và Chậm', 'Daniel Kahneman', 239000, 299000, '/images/books/tu-duy-nhanh-cham.jpg', 'Khám phá hai hệ thống tư duy của con người: nhanh theo trực giác và chậm theo lý trí, cùng những sai lầm khi ra quyết định.', 3, 1),
  ('Mắt Biếc', 'Nguyễn Nhật Ánh', 110000, NULL, '/images/books/mat-biec.jpg', 'Mối tình đơn phương của Ngạn dành cho Hà Lan, cô bạn có đôi mắt biếc, gắn với làng Đo Đo yên bình.', 12, 2),
  ('Cho Tôi Xin Một Vé Đi Tuổi Thơ', 'Nguyễn Nhật Ánh', 95000, NULL, '/images/books/cho-toi-xin-mot-ve-di-tuoi-tho.jpg', 'Tấm vé đưa người đọc trở về tuổi thơ với những trò nghịch ngợm, hồn nhiên và những suy nghĩ ngây ngô mà sâu sắc.', 4, 2),
  ('Thói Quen Nguyên Tử (Atomic Habits)', 'James Clear', 189000, 239000, '/images/books/atomic-habits.jpg', 'Phương pháp xây dựng thói quen tốt và bỏ thói quen xấu bằng những thay đổi nhỏ mỗi ngày, tích lũy thành kết quả lớn.', 20, 1),
  ('The Pragmatic Programmer', 'David Thomas, Andrew Hunt', 420000, NULL, '/images/books/pragmatic-programmer.jpg', 'Những lời khuyên thực tế giúp lập trình viên làm việc hiệu quả, từ quản lý mã nguồn, gỡ lỗi đến tư duy nghề nghiệp.', 2, 3),
  ('Hoàng Tử Bé', 'Antoine de Saint-Exupéry', 72000, NULL, '/images/books/hoang-tu-be.jpg', 'Câu chuyện về cậu hoàng tử nhỏ đến từ tiểu tinh cầu B612, gửi gắm những bài học giản dị về tình yêu và tình bạn.', 15, 4),
  ('Code Dạo Ký Sự', 'Phạm Huy Hoàng', 135000, NULL, '/images/books/code-dao.jpg', 'Những câu chuyện và kinh nghiệm thực tế về nghề lập trình, viết dí dỏm và dễ đọc cho sinh viên công nghệ thông tin.', 10, 3),
  ('Kính Vạn Hoa', 'Nguyễn Nhật Ánh', 98000, NULL, '/images/books/kinh-van-hoa.jpg', 'Bộ truyện thiếu nhi về nhóm bạn Quý ròm, Tiểu Long và nhỏ Hạnh.', 30, 4),
  ('Nghĩ Giàu Làm Giàu', 'Napoleon Hill', 98000, 128000, '/images/books/nghi-giau-lam-giau.jpg', 'Mười ba nguyên tắc biến khát khao thành hành động, đúc kết từ cuộc đời của những người thành công, giúp bạn đặt mục tiêu rõ ràng và kiên trì theo đuổi.', 18, 1),
  ('Sapiens: Lược Sử Loài Người', 'Yuval Noah Harari', 259000, 299000, '/images/books/sapiens.jpg', 'Hành trình từ thời săn bắt hái lượm tới cách mạng khoa học, lý giải vì sao loài người trở thành chủ nhân của Trái Đất.', 9, 1),
  ('Đời Ngắn Đừng Ngủ Dài', 'Robin Sharma', 76000, NULL, '/images/books/doi-ngan-dung-ngu-dai.jpg', 'Những bài học ngắn gọn về cách sống tích cực, dám thay đổi và tận dụng từng ngày để trở thành phiên bản tốt nhất của chính mình.', 26, 1),
  ('Số Đỏ', 'Vũ Trọng Phụng', 68000, NULL, '/images/books/so-do.jpg', 'Tiểu thuyết trào phúng nổi tiếng kể về Xuân Tóc Đỏ, bức tranh châm biếm sắc sảo xã hội thành thị Việt Nam đầu thế kỷ XX.', 14, 2),
  ('Cây Cam Ngọt Của Tôi', 'José Mauro de Vasconcelos', 108000, 135000, '/images/books/cay-cam-ngot-cua-toi.jpg', 'Câu chuyện cảm động về cậu bé Zezé nghèo khó, tinh nghịch và tình bạn đặc biệt với cây cam ngọt sau nhà.', 11, 2),
  ('Ngồi Khóc Trên Cây', 'Nguyễn Nhật Ánh', 115000, NULL, '/images/books/ngoi-khoc-tren-cay.jpg', 'Kỳ nghỉ hè ở quê của Đông và mối tình trong sáng với cô bé Rùa, xen lẫn những bí mật gia đình đầy day dứt.', 5, 2),
  ('Clean Architecture', 'Robert C. Martin', 380000, NULL, '/images/books/clean-architecture.jpg', 'Các nguyên tắc thiết kế kiến trúc phần mềm: tách lớp, quản lý phụ thuộc và giữ cho hệ thống dễ thay đổi theo thời gian.', 6, 3),
  ('Refactoring', 'Martin Fowler', 450000, 520000, '/images/books/refactoring.jpg', 'Danh mục các kỹ thuật tái cấu trúc mã nguồn từng bước nhỏ, an toàn, giúp mã dễ đọc hơn mà không đổi hành vi.', 4, 3),
  ('Grokking Algorithms', 'Aditya Bhargava', 265000, NULL, '/images/books/grokking-algorithms.jpg', 'Giải thích thuật toán tìm kiếm, sắp xếp, đồ thị và quy hoạch động bằng hình minh họa dễ hiểu cho người mới học.', 13, 3),
  ('Totto-chan Bên Cửa Sổ', 'Tetsuko Kuroyanagi', 89000, 110000, '/images/books/totto-chan.jpg', 'Tuổi thơ của cô bé Totto-chan ở ngôi trường toa tàu Tomoe, nơi thầy hiệu trưởng tôn trọng cá tính của từng học trò.', 21, 4),
  ('Chuyện Con Mèo Dạy Hải Âu Bay', 'Luis Sepúlveda', 55000, NULL, '/images/books/meo-day-hai-au-bay.jpg', 'Chú mèo mập Zorba giữ lời hứa nuôi nấng và dạy một chú hải âu con cất cánh, câu chuyện về lòng tốt và sự khác biệt.', 19, 4),
  ('Đất Rừng Phương Nam', 'Đoàn Giỏi', 92000, NULL, '/images/books/dat-rung-phuong-nam.jpg', 'Cuộc phiêu lưu của bé An giữa thiên nhiên sông nước miền Tây Nam Bộ, với những con người hào sảng, giàu tình nghĩa.', 16, 4);
