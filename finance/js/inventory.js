const form = document.getElementById("productForm");
const tableBody = document.querySelector("#inventoryTable tbody");
const searchBox = document.getElementById("searchBox");
const categoryFilter = document.getElementById("categoryFilter");
const toast = document.getElementById("toast");

let inventory = JSON.parse(localStorage.getItem("inventory")) || [];
let chart;

// Toast function
function showToast(msg) {
  toast.textContent = msg;
  toast.style.display = "block";
  setTimeout(() => (toast.style.display = "none"), 3000);
}

// Add product
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("productName").value.trim();
  const quantity = parseInt(document.getElementById("productQty").value);
  const price = parseFloat(document.getElementById("productPrice").value);
  const category = document.getElementById("productCategory").value.trim();

  if (!name || !category || isNaN(quantity) || isNaN(price)) {
    showToast("⚠️ Please fill all fields correctly");
    return;
  }

  const product = { id: Date.now(), name, quantity, price, category };
  inventory.push(product);
  saveData();
  renderTable(inventory);
  updateChart();
  form.reset();
  showToast("✅ Product added successfully!");
});

// Save to localStorage
function saveData() {
  localStorage.setItem("inventory", JSON.stringify(inventory));
}

// Render table
function renderTable(data) {
  tableBody.innerHTML = "";
  data.forEach((item) => {
    const row = document.createElement("tr");
    if (item.quantity < 5) row.classList.add("low-stock");

    row.innerHTML = `
      <td>${item.name}</td>
      <td>${item.quantity}</td>
      <td>₹${item.price.toFixed(2)}</td>
      <td>${item.category}</td>
      <td>₹${(item.quantity * item.price).toFixed(2)}</td>
      <td>
        <button class="action-btn edit" onclick="editProduct(${item.id})">✏️</button>
        <button class="action-btn delete" onclick="deleteProduct(${item.id})">🗑️</button>
      </td>
    `;
    tableBody.appendChild(row);
  });

  updateCategoryFilter();
}

// Edit product
function editProduct(id) {
  const item = inventory.find((p) => p.id === id);
  if (!item) return;
  document.getElementById("productName").value = item.name;
  document.getElementById("productQty").value = item.quantity;
  document.getElementById("productPrice").value = item.price;
  document.getElementById("productCategory").value = item.category;

  deleteProduct(id);
}

// Delete product
function deleteProduct(id) {
  inventory = inventory.filter((p) => p.id !== id);
  saveData();
  renderTable(inventory);
  updateChart();
  showToast("🗑️ Product deleted");
}

// Search & filter
searchBox.addEventListener("input", filterData);
categoryFilter.addEventListener("change", filterData);

function filterData() {
  let filtered = inventory.filter((p) =>
    p.name.toLowerCase().includes(searchBox.value.toLowerCase())
  );

  if (categoryFilter.value !== "all") {
    filtered = filtered.filter((p) => p.category === categoryFilter.value);
  }

  renderTable(filtered);
  updateChart(filtered);
}

// Update category filter options
function updateCategoryFilter() {
  const categories = [...new Set(inventory.map((p) => p.category))];
  categoryFilter.innerHTML = `<option value="all">All Categories</option>`;
  categories.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    categoryFilter.appendChild(opt);
  });
}

// Chart
function updateChart(data = inventory) {
  const ctx = document.getElementById("inventoryChart").getContext("2d");
  if (chart) chart.destroy();

  const categories = [...new Set(data.map((p) => p.category))];
  const values = categories.map((c) =>
    data.filter((p) => p.category === c).reduce((a, b) => a + b.quantity, 0)
  );

  chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: categories,
      datasets: [
        {
          label: "Stock Quantity",
          data: values,
          backgroundColor: ["#1abc9c", "#3498db", "#f39c12", "#e74c3c"],
        },
      ],
    },
  });
}

// Initial load
renderTable(inventory);
updateChart();
