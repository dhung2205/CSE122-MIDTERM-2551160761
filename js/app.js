// Bài thi CSE122: viết JavaScript tại đây.

// Danh sách sản phẩm
const products = [
    {
        id: 1,
        name: "Laptop Pro 14",
        price: 16990000,
        image: "item-01.jpg"
    },
    {
        id: 2,
        name: "Smartphone Pro",
        price: 21990000,
        image: "item-02.jpg"
    },
    {
        id: 3,
        name: "Tai nghe Wireless",
        price: 2990000,
        image: "item-03.jpg"
    }
];

// Giỏ hàng
let cart = [];

// Định dạng tiền Việt Nam
function formatPrice(price) {
    return price.toLocaleString("vi-VN") + " đ";
}

// Thêm sản phẩm vào giỏ
function addToCart(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    renderCart();
}

// Tăng giảm số lượng
function changeQuantity(id, amount) {
    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    renderCart();
}

// Xóa một sản phẩm
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    renderCart();
}

// Xóa toàn bộ giỏ hàng
function clearCart() {
    cart = [];
    renderCart();
}

// Tính tổng tiền
function calculateTotal() {
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
    });

    document.getElementById("totalPrice").innerText =
        formatPrice(total);
}

// Hiển thị giỏ hàng
function renderCart() {
    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    cart.forEach(item => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>
                <img src="${item.image}"
                     width="35" height="35"
                     style="object-fit:contain">
                ${item.name}
            </td>

            <td>${formatPrice(item.price)}</td>

            <td>
                <button onclick="changeQuantity(${item.id}, -1)">−</button>
                ${item.quantity}
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
            </td>

            <td>${formatPrice(item.price * item.quantity)}</td>

            <td>
                <button onclick="removeItem(${item.id})">
                    Xóa
                </button>
            </td>
        `;

        cartItems.appendChild(row);
    });

    // Cập nhật số lượng trên header
    const count = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    document.getElementById("cart-count").innerText = count;

    // Cập nhật tổng tiền
    calculateTotal();
}

// Sự kiện thêm vào giỏ
document.querySelectorAll(".add-cart-btn").forEach(button => {
    button.addEventListener("click", function() {
        const id = Number(this.dataset.id);
        addToCart(id);
    });
});

// Sự kiện xóa toàn bộ giỏ
document.getElementById("clearCart").addEventListener(
    "click", clearCart
);

// Xử lý đặt hàng
document.getElementById("checkoutForm").addEventListener(
    "submit", function(event) {
        event.preventDefault();

        if (cart.length === 0) {
            alert("Giỏ hàng đang trống!");
            return;
        }

        alert("Đặt hàng thành công!");

        cart = [];
        renderCart();
        this.reset();
    }
);

// Khởi tạo giỏ hàng
renderCart();
