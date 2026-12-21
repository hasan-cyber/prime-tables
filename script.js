
const numberInput = document.getElementById("numberInput");
const generateButton = document.getElementById("Button");
const errorMessage = document.getElementById("errorMessage");

const results = document.getElementById("results");
const primeNumbers = document.getElementById("primeNumbers");
const multiplicationTable = document.getElementById("multiplicationTable");

generateButton.addEventListener("click", generateTable);

async function generateTable() {
    const count = Number(numberInput.value);

    errorMessage.textContent = "";
    results.hidden = true;

    if (!numberInput.value ||
        !Number.isSafeInteger(count) ||
        count < 1 || count > 100) {

        errorMessage.textContent =
            "Please enter a whole number between 1 and 100.";

        return;
    }

    generateButton.disabled = true;
    generateButton.textContent = "Generating...";

    try {
        const response = await fetch("/api/table", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ count })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }

        // This display the prime numbers.
        primeNumbers.textContent = data.primes.join(", ");

        // This Clears the previous table.
        multiplicationTable.replaceChildren();

        // This Generates the table header and rows.
        data.table.forEach((row, rowIndex) => {
            const tableRow = document.createElement("tr");

            row.forEach((value, columnIndex) => {
                const cell = document.createElement(
                    rowIndex === 0 || columnIndex === 0
                        ? "th"
                        : "td"
                );

                cell.textContent = value === "" ? "" : value;
                tableRow.appendChild(cell);
            });

            multiplicationTable.appendChild(tableRow);
        });

        results.hidden = false;

    } catch (error) {
        errorMessage.textContent =
            error.message || "Something went wrong. Please try again.";

    } finally {
        generateButton.disabled = false;
        generateButton.textContent = "Generate Table";
    }
}
