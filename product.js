// ================== CÂU 1 ==================
// Constructor function Product
function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}

// ================== CÂU 2 ==================
// Khởi tạo mảng products
const products = [
  new Product(1, "iPhone 15", 35000000, 10, "Electronics", true),
  new Product(2, "Laptop Dell", 28000000, 5, "Electronics", true),
  new Product(3, "Tai nghe Sony", 5000000, 0, "Accessories", true),
  new Product(4, "Chuột Logitech", 1200000, 20, "Accessories", true),
  new Product(5, "Bàn phím cơ", 2500000, 15, "Accessories", false),
  new Product(6, "Samsung TV", 42000000, 3, "Electronics", true)
];

// ================== CÂU 3 ==================
// Tạo mảng mới chỉ chứa name và price
const nameAndPrice = products.map(p => ({
  name: p.name,
  price: p.price
}));
console.log("Câu 3:", nameAndPrice);

// ================== CÂU 4 ==================
// Lọc sản phẩm còn hàng trong kho
const inStockProducts = products.filter(p => p.quantity > 0);
console.log("Câu 4:", inStockProducts);

// ================== CÂU 5 ==================
// Kiểm tra có ít nhất 1 sản phẩm giá trên 30.000.000
const hasExpensiveProduct = products.some(p => p.price > 30000000);
console.log("Câu 5:", hasExpensiveProduct);

// ================== CÂU 6 ==================
// Kiểm tra tất cả sản phẩm Accessories có đang bán hay không
const allAccessoriesAvailable = products
  .filter(p => p.category === "Accessories")
  .every(p => p.isAvailable === true);
console.log("Câu 6:", allAccessoriesAvailable);

// ================== CÂU 7 ==================
// Tính tổng giá trị kho hàng
const totalInventoryValue = products.reduce(
  (total, p) => total + p.price * p.quantity,
  0
);
console.log("Câu 7:", totalInventoryValue);

// ================== CÂU 8 ==================
// Dùng for...of duyệt mảng và in ra
console.log("Câu 8:");
for (const p of products) {
  console.log(
    `${p.name} - ${p.category} - ${p.isAvailable ? "Đang bán" : "Ngừng bán"}`
  );
}

// ================== CÂU 9 ==================
// Dùng for...in in tên thuộc tính và giá trị
console.log("Câu 9:");
for (const key in products[0]) {
  console.log(key + ": " + products[0][key]);
}

// ================== CÂU 10 ==================
// Danh sách tên sản phẩm đang bán và còn hàng
const sellingAndInStock = products
  .filter(p => p.isAvailable === true && p.quantity > 0)
  .map(p => p.name);
console.log("Câu 10:", sellingAndInStock);
// ================== HIỂN THỊ RA HTML ==================
const productListDiv = document.getElementById("product-list");

let html = "<ul>";

for (const p of products) {
  html += `
    <li>
      <b>${p.name}</b> |
      ${p.category} |
      Giá: ${p.price.toLocaleString()} VND |
      SL: ${p.quantity} |
      ${p.isAvailable ? "Đang bán" : "Ngừng bán"}
    </li>
  `;
}

html += "</ul>";

productListDiv.innerHTML = html;
