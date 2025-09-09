const loan = document.getElementById("loan");
const rate = document.getElementById("rate");
const duration = document.getElementById("duration");
const calcBtn = document.getElementById("calcBtn");
const emiEl = document.getElementById("emi");
const interestEl = document.getElementById("interest");
const totalEl = document.getElementById("total");
const ctx = document.getElementById("emiChart").getContext("2d");

let chart;

calcBtn.addEventListener("click", () => {
  const P = +loan.value;
  const R = +rate.value / 12 / 100;
  const N = +duration.value;

  if(!P || !R || !N) return alert("Enter all fields");

  const emi = P*R*Math.pow(1+R,N)/(Math.pow(1+R,N)-1);
  const total = emi*N;
  const totalInterest = total-P;

  emiEl.textContent = "₹"+emi.toFixed(2);
  interestEl.textContent = "₹"+totalInterest.toFixed(2);
  totalEl.textContent = "₹"+total.toFixed(2);

  if(chart) chart.destroy();
  chart = new Chart(ctx,{
    type:'doughnut',
    data:{
      labels:['Principal','Interest'],
      datasets:[{ data:[P,totalInterest], backgroundColor:['#3498db','#e74c3c'] }]
    },
    options:{ responsive:true, plugins:{ legend:{position:'bottom'} } }
  });
});
