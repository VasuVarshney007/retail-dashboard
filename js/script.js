// Demo data for products
const products = [
    { name: "Shoes", price: "$50", stock: 100 },
    { name: "T-shirt", price: "$20", stock: 200 },
    { name: "Laptop", price: "$1000", stock: 50 },
];

const orders = [
    { id: 1, customer: "John Doe", status: "Delivered" },
    { id: 2, customer: "Jane Smith", status: "Pending" },
    { id: 3, customer: "Alice Brown", status: "Shipped" },
];

// Fill products table
const productList = document.getElementById("product-list");
if(productList) {
    products.forEach(p => {
        let row = document.createElement("tr");
        row.innerHTML = `<td>${p.name}</td><td>${p.price}</td><td>${p.stock}</td>`;
        productList.appendChild(row);
    });
}

// Fill orders table
const orderList = document.getElementById("order-list");
if(orderList) {
    orders.forEach(o => {
        let row = document.createElement("tr");
        row.innerHTML = `<td>${o.id}</td><td>${o.customer}</td><td>${o.status}</td>`;
        orderList.appendChild(row);
    });
}
