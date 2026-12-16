const revenueData = [64, 70, 68, 78, 84, 90];
const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

const productData = [
  { name: "Search", delta: "+0.4%", direction: "up", color: "#58a6ff" },
  { name: "YouTube", delta: "+2.1%", direction: "up", color: "#4ade80" },
  { name: "Cloud", delta: "+3.4%", direction: "up", color: "#fbbf24" },
  { name: "Android", delta: "-0.3%", direction: "down", color: "#f472b6" }
];

const signals = [
  { signal: "Cloud pricing cut", area: "Pricing", impact: "High", date: "Jun 12" },
  { signal: "Search AI overviews rollout", area: "Product", impact: "High", date: "Jun 04" },
  { signal: "YouTube ad format tests", area: "Ads", impact: "Medium", date: "May 28" },
  { signal: "Hiring: enterprise sales", area: "Go-to-market", impact: "Medium", date: "May 19" },
  { signal: "Android default app changes", area: "Platform", impact: "Low", date: "May 07" }
];

const revenueContainer = document.getElementById("revenueBars");
const productList = document.getElementById("productList");
const signalsBody = document.getElementById("signalsBody");

revenueData.forEach((value, index) => {
  const barGroup = document.createElement("div");
  barGroup.className = "bar-group";

  const bar = document.createElement("div");
  bar.className = "bar";
  bar.style.height = `${value}%`;

  const label = document.createElement("span");
  label.className = "bar-label";
  label.textContent = labels[index];

  barGroup.appendChild(bar);
  barGroup.appendChild(label);
  revenueContainer.appendChild(barGroup);
});

productData.forEach((item) => {
  const li = document.createElement("li");

  const company = document.createElement("div");
  company.className = "company";

  const dot = document.createElement("span");
  dot.className = "dot";
  dot.style.setProperty("--dot-color", item.color);

  const companyName = document.createElement("span");
  companyName.className = "company-name";
  companyName.textContent = item.name;

  company.appendChild(dot);
  company.appendChild(companyName);

  const delta = document.createElement("span");
  delta.className = `delta ${item.direction === "up" ? "up" : "down"}`;
  delta.textContent = item.delta;

  li.appendChild(company);
  li.appendChild(delta);
  productList.appendChild(li);
});

signals.forEach((item) => {
  const row = document.createElement("tr");

  const signal = document.createElement("td");
  signal.textContent = item.signal;

  const area = document.createElement("td");
  area.textContent = item.area;

  const impact = document.createElement("td");
  impact.textContent = item.impact;

  const date = document.createElement("td");
  date.textContent = item.date;

  row.appendChild(signal);
  row.appendChild(area);
  row.appendChild(impact);
  row.appendChild(date);
  signalsBody.appendChild(row);
});
