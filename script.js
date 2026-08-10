let total = 0;

function addExpense() {
    const nameInput = document.getElementById("expenseName");
    const amountInput = document.getElementById("expenseAmount");
    const expenseList = document.getElementById("expenseList");
    const totalDisplay = document.getElementById("total");

    const name = nameInput.value.trim();
    const amount = Number(amountInput.value);

    if (name === "" || amount <= 0) {
        alert("Please enter a valid expense.");
        return;
    }

    total += amount;

    const expenseItem = document.createElement("li");

    expenseItem.innerHTML = `
        <span>${name}</span>
        <strong>₹${amount.toFixed(2)}</strong>
    `;

    expenseList.appendChild(expenseItem);

    totalDisplay.textContent = `₹${total.toFixed(2)}`;

    nameInput.value = "";
    amountInput.value = "";
}
