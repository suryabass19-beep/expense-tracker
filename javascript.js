function addExpense(){

  let amount = document.getElementById("amount").value;
  let category = document.getElementById("category").value;
  let date = document.getElementById("date").value;

  if(amount === "" || category === "" || date === ""){
    alert("Please fill all fields");
    return;
  }

  let expenses = JSON.parse(sessionStorage.getItem("expenses")) || [];

  expenses.push({
    amount: Number(amount),
    category: category,
    date: date
  });

  sessionStorage.setItem("expenses", JSON.stringify(expenses));

  alert("Expense Added!");

  document.getElementById("amount").value="";
  document.getElementById("date").value="";
}

function loadSummary(){

  let totalDiv = document.getElementById("total");
  let listDiv = document.getElementById("expenses");

  if(!totalDiv || !listDiv) return;

  let expenses = JSON.parse(sessionStorage.getItem("expenses")) || [];

  let total = 0;
  listDiv.innerHTML = "";

  expenses.forEach(e => {
    total += e.amount;

    listDiv.innerHTML += `
      <div class="exp">
        ${e.category} : Rs ${e.amount}
        <div class="date">${e.date}</div>
      </div>
    `;
  });

  totalDiv.innerHTML = "Total Spent : Rs " + total;

  if(expenses.length === 0){
    listDiv.innerHTML = "No expenses added yet";
  }
}