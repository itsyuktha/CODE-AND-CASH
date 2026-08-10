let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
const nameInput = document.getElementById("expenseName");
const amountInput = document.getElementById("expenseAmount");
const categoryInput = document.getElementById("expenseCategory");
const dateInput = document.getElementById("expenseDate");
const expenseList = document.getElementById("expenseList");
const totalDisplay = document.getElementById("total");


function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function addExpense() {
   const name = nameInput.value.trim();
const amount = Number(amountInput.value);
const category = categoryInput.value;
const date = dateInput.value;

    if (name === "" || amount <= 0) {
        alert("Please enter a valid expense.");
        return;
    }

        const expense = {
    id: Date.now(),
    name: name,
    amount: amount,
    category: category,
    date: date
};

    expenses.push(expense);

    saveExpenses();
    displayExpenses();

    nameInput.value = "";
    amountInput.value = "";
}

function deleteExpense(id) {
    expenses = expenses.filter(function(expense) {
        return expense.id !== id;
    });

    saveExpenses();
    displayExpenses();
}

function displayExpenses() {
    expenseList.innerHTML = "";

    let total = 0;

    expenses.forEach(function(expense) {
        total += expense.amount;

        const expenseItem = document.createElement("li");

const name = document.createElement("span");
name.textContent = expense.name;

const category = document.createElement("span");
category.textContent = expense.category || "No category";

const date = document.createElement("span");
date.textContent = expense.date || "No date";

const amount = document.createElement("strong");
amount.textContent = `₹${expense.amount.toFixed(2)}`;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "🗑️";

        deleteButton.onclick = function() {
            deleteExpense(expense.id);
        };
expenseItem.appendChild(name);
expenseItem.appendChild(category);
expenseItem.appendChild(date);
expenseItem.appendChild(amount);
expenseItem.appendChild(deleteButton);
        expenseList.appendChild(expenseItem);
    });

    totalDisplay.textContent = `₹${total.toFixed(2)}`;
}

displayExpenses();

    
