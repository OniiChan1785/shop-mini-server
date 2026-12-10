// Buổi 5: dữ liệu tạm trong bộ nhớ. Tắt server là mất thay đổi.
// Buổi 6 sẽ thay bằng MySQL.
export const products = [
  { id: 1, name: "Đắc Nhân Tâm", author: "Dale Carnegie", price: 86000, category: "Kỹ năng sống", stock: 25 },
  { id: 2, name: "Nhà Giả Kim", author: "Paulo Coelho", price: 79000, category: "Văn học", stock: 18 },
  { id: 3, name: "Tôi Thấy Hoa Vàng Trên Cỏ Xanh", author: "Nguyễn Nhật Ánh", price: 125000, category: "Văn học", stock: 0 },
  { id: 4, name: "Clean Code", author: "Robert C. Martin", price: 395000, category: "Công nghệ", stock: 7 },
  { id: 5, name: "Dế Mèn Phiêu Lưu Ký", author: "Tô Hoài", price: 65000, category: "Thiếu nhi", stock: 30 },
  { id: 6, name: "Tư Duy Nhanh Và Chậm", author: "Daniel Kahneman", price: 239000, category: "Kỹ năng sống", stock: 3 },
];

let nextId = products.length + 1;
export const generateId = () => nextId++;
