let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

let total = expenses.reduce(function(sum, expense) {
    return sum + expense.amount;
}, 0);

const nameInput = document.getElementById("expenseName");
const amountInput = document.getElementById("expenseAmount");
const expenseList = document.getElementById("expenseList");
const totalDisplay = document.getElementById("total");

function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function addExpense() {
    const name = nameInput.value.trim();
    const amount = Number(amountInput.value);

    if (name === "" || amount <= 0) {
        alert("Please enter a valid expense.");
        return;
    }

    const expense = {
        id: Date.now(),
        name: name,
        amount: amount
    };

    expenses.push(expense);
    total += amount;

    saveExpenses();
    displayExpenses();

    nameInput.value = "";
    amountInput.value = "";
}

function deleteExpense(id) {
    const expense = expenses.find(function(item) {
        return item.id === id;
    });

    if (!expense) {
        return;
    }

    total -= expense.amount;

    expenses = expenses.filter(function(item) {
        return item.id !== id;
    });

    saveExpenses();
    displayExpenses();
}

function displayExpenses() {
    expenseList.innerHTML = "";

    expenses.forEach(function(expense) {
        const expenseItem = document.createElement("li");

        const name = document.createElement("span");
        name.textContent = expense.name;

        const amount = document.createElement("strong");
        amount.textContent = `₹${expense.amount.toFixed(2)}`;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "🗑️";
        deleteButton.onclick = function() {
            deleteExpense(expense.id);
        };

        expenseItem.appendChild(name);
        expenseItem.appendChild(amount);
        expenseItem.appendChild(deleteButton);

        expenseList.appendChild(expenseItem);
    });

    totalDisplay.textContent = `₹${total.toFixed(2)}`;
}

displayExpenses();
