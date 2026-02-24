function calculateAge() {
    const dateInput = document.getElementById('dob').value;
    const resultDiv = document.getElementById('result');

    if (!dateInput) {
        resultDiv.innerHTML = "Please select a date first!";
        resultDiv.style.color = "red";
        return;
    }

    const dob = new Date(dateInput);
    const today = new Date();

    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();

    // Adjustment logic for months and days
    if (days < 0) {
        months--;
        // Get last day of the previous month
        const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += lastMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    resultDiv.style.color = "#333";
    resultDiv.innerHTML = `You are ${years} years, ${months} months, and ${days} days old.`;
}
