
function generatePrimes(count) {
    let limit;

    // Estimate an upper limit for the sieve.
    if (count < 6) {
        limit = 15;
    } else {
        limit = Math.ceil(
            count * (Math.log(count) + Math.log(Math.log(count)))
        ) + 3;
    }

    // Increase the limit if necessary.
    while (true) {
        const isPrime = new Uint8Array(limit + 1);
        isPrime.fill(1);

        isPrime[0] = 0;
        isPrime[1] = 0;

        // Sieve of Eratosthenes.
        for (let p = 2; p * p <= limit; p++) {
            if (isPrime[p]) {
                for (let multiple = p * p;
                     multiple <= limit;
                     multiple += p) {
                    isPrime[multiple] = 0;
                }
            }
        }

        // Collect the prime numbers.
        const primes = [];

        for (let number = 2; number <= limit; number++) {
            if (isPrime[number]) {
                primes.push(number);
            }

            if (primes.length === count) {
                return primes;
            }
        }

        // Try again with a larger limit.
        limit *= 2;
    }
}


function generateMultiplicationTable(primes) {
    const table = [];

    // Create the header row.
    table.push(["", ...primes]);

    // Create the multiplication rows.
    for (const rowPrime of primes) {
        const row = [rowPrime];

        for (const columnPrime of primes) {
            row.push(rowPrime * columnPrime);
        }

        table.push(row);
    }

    return table;
}


function displayTable(table) {
    // Find the widest value in the table.
    const width = Math.max(
        ...table.flat().map(value => String(value).length)
    );

    // Format and display each row.
    for (const row of table) {
        const formattedRow = row.map(value =>
            String(value).padStart(width)
        );

        console.log(`| ${formattedRow.join(" | ")} |`);
    }
}


const readline = require("node:readline/promises");
const { stdin, stdout } = require("node:process");

async function main() {
    const rl = readline.createInterface({
        input: stdin,
        output: stdout
    });

    try {
        const answer = await rl.question(
            "Enter the number of prime numbers: "
        );

        const count = Number(answer.trim());

        if (!Number.isSafeInteger(count) || count < 1) {
            console.log("Please enter a whole number greater than or equal to 1.");
            return;
        }

        const primes = generatePrimes(count);

        const table = generateMultiplicationTable(primes);

        console.log("\nPrime Numbers:", primes.join(", "));
        console.log("\nPrime Multiplication Table:\n");

        displayTable(table);

    } finally {
        rl.close();
    }
}

if (require.main === module) {
    main();
}

module.exports = {
    generatePrimes,
    generateMultiplicationTable
};
