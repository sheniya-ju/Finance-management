// Elements
const desc = document.getElementById("desc");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const savingsEl = document.getElementById("savings");

// Transactions array
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Render Transactions
function render() {
  list.innerHTML = "";
  let income = 0, expense = 0;

  transactions.forEach((t, i) => {
    const li = document.createElement("li");
    li.innerHTML = `${t.desc}: ₹${t.amount} (${t.type}) 
      <button onclick="deleteTx(${i})"><i class="fa fa-trash"></i></button>`;
    list.appendChild(li);

    if (t.type === "income") income += t.amount;
    else expense += t.amount;
  });

  incomeEl.textContent = income;
  expenseEl.textContent = expense;
  savingsEl.textContent = income - expense;

  updateChart(income, expense);
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Add Transaction
addBtn.addEventListener("click", () => {
  if (!desc.value || !amount.value) return alert("Please enter description and amount");
  transactions.push({ desc: desc.value, amount: +amount.value, type: type.value });
  desc.value = amount.value = "";
  render();
});

// Delete Transaction
function deleteTx(index){
  transactions.splice(index,1);
  render();
}

// Chart
let chart;
function updateChart(income, expense){
  const ctx = document.getElementById("financeChart").getContext("2d");
  if(chart) chart.destroy();
  chart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Income", "Expenses"],
      datasets: [{ data: [income, expense], backgroundColor: ["#1abc9c","#e74c3c"] }]
    },
    options: { responsive:true, plugins:{ legend:{position:"bottom"} }, animation:{ duration:1000, easing:'easeOutBounce' } }
  });
}

// Initial render
render();
