Prime Numbers Multiplication Table

- Introduction

This project uses JavaScript and Node.js to generate a multiplication table from prime numbers. The user enters a number, and the application finds that many prime numbers and displays the results in the terminal.

- Technologies Used

1. Node.js
2. JavaScript
3. HTML
4. CSS
5. Git and GitHub
6. Node.js built-in HTTP module
7. Node.js built-in testing module

- How the Prime Number Generator Runs

The algorithm works by:

1. Creating a list of numbers up to an estimated upper limit.
2. Initially marking all numbers as potential primes.
3. Starting from the first prime number (2), marking its multiples as non-prime.
4. Repeating this process for subsequent prime numbers until the square root of the upper limit is reached.
5. Collecting the remaining numbers marked as prime.
6. Increasing the upper limit and repeating the process if more prime numbers are required.

- How the application runs on browser

1. Open the project folder in Visual Studio Code.
2. Open the integrated terminal in Visual Studio Code.
3. Navigate to the project directory if you aren't already there.
4. Start the web server by entering the following command in the terminal: npm run web
5. Open the browser and visit: http://localhost:3000
6. Enter a whole number between 1 and 100.
7. Click the Generate Table button to display the prime numbers and multiplication table.

- How the test was run

The test was run by the command npm test as this command executes the package.json file in the application and checks accuracy of the multiplication table. 

- What I'm Pleased With

Within the Prime Number Multiplication table I am pleased with that I used Sieve of Erathosthenes to find prime numbers more efficiently, instead of checking each number one by one I was particulary happy using Sieve of Eratosthenes because it's an ancient algorithm for finding all prime numbers to a given limit. 

I am also pleased with that I developed a command-line application as well as a web-based version to. 

Another part I am pleased with is adding automated tests to check that the prime numbers and multiplacation tables are correct and this helps make sure that the application works as it should work. 

- What I would Have Done if I Had More Time

What I would do differently if I had more time is that I would explore further performance improvements when gathering larger quantities of prime numbers. 
Within the webpage I would have improve the input and output interface with additional user-friendly features and I would add further functionality to allow users to customise how the multiplication table is displayed. 
Another thing I would do different is add the ability to download generated multiplication tables as CSV files so users can export their multiplication table. 
