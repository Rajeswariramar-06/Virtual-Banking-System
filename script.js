let balance = 5000;
let transactionHistory = [];
let savedPin = "";


// START BANK
function startBank() {

    let name = document.getElementById("name").value;
    let accountNumber = document.getElementById("accountNumber").value;
    let pin = document.getElementById("pin").value;

    let error = document.getElementById("loginError");


    // VALIDATION
    if(name === "" || accountNumber === "" || pin === "") {
        error.innerText = "Please fill all details";
        return;
    }


    // PIN VALIDATION
    if(!/^\d{4}$/.test(pin)) {
        error.innerText = "PIN must contain only 4 numbers";
        return;
    }

    savedPin = pin;


    // PAGE CHANGE
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("bankPage").classList.remove("hidden");


    document.getElementById("welcomeText").innerText =
        "Welcome " + name;

    updateBalance();
}


// UPDATE BALANCE
function updateBalance() {

    document.getElementById("balance").innerText = balance;

    document.getElementById("balanceDisplay").innerText = balance;
}


// SHOW SECTION
function showSection(sectionId) {

    let sections = document.querySelectorAll(".section");

    sections.forEach(section => {
        section.classList.add("hidden");
    });

    document.getElementById(sectionId).classList.remove("hidden");
}


// DEPOSIT MONEY
function depositMoney() {

    let amount = Number(document.getElementById("depositAmount").value);

    if(amount <= 0) {
        alert("Enter valid amount");
        return;
    }

    balance += amount;

    updateBalance();

    transactionHistory.push("Deposited ₹" + amount);

    updateHistory();

    alert("Amount Deposited Successfully");

    document.getElementById("depositAmount").value = "";
}


// WITHDRAW MONEY
function withdrawMoney() {

    let amount = Number(document.getElementById("withdrawAmount").value);

    let enteredPin = document.getElementById("withdrawPin").value;


    if(enteredPin !== savedPin) {
        alert("Incorrect PIN");
        return;
    }


    if(amount <= 0) {
        alert("Enter valid amount");
        return;
    }


    if(amount > balance) {
        alert("Insufficient Balance");
        return;
    }


    balance -= amount;

    updateBalance();

    transactionHistory.push("Withdrawn ₹" + amount);

    updateHistory();

    alert("Amount Withdrawn Successfully");

    document.getElementById("withdrawAmount").value = "";

    document.getElementById("withdrawPin").value = "";
}


// UPDATE HISTORY
function updateHistory() {

    let historyList = document.getElementById("historyList");

    historyList.innerHTML = "";


    for(let i = transactionHistory.length - 1; i >= 0; i--) {

        let li = document.createElement("li");

        li.innerText = transactionHistory[i];

        historyList.appendChild(li);
    }
}