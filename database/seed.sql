-- BookMini – dữ liệu mẫu: 4 danh mục, 12 cuốn sách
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
  ('Code Dạo Ký Sự', 'Phạm Huy Hoàng', 135000, NULL, 'https://placehold.co/300x450?text=Code+Dao+Ky+Su', 'Những câu chuyện và kinh nghiệm thực tế về nghề lập trình, viết dí dỏm và dễ đọc cho sinh viên công nghệ thông tin.', 10, 3);
