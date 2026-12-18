
const { test } = require("node:test");
const assert = require("node:assert/strict");

const {
    generatePrimes,
    generateMultiplicationTable
} = require("./index");

test("generates the first three prime numbers", () => {
    assert.deepEqual(generatePrimes(3), [2, 3, 5]);
});

test("generates the first ten prime numbers", () => {
    assert.deepEqual(
        generatePrimes(10),
        [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
    );
});

test("generates the correct multiplication table", () => {
    const primes = generatePrimes(3);
    const table = generateMultiplicationTable(primes);

    assert.deepEqual(table, [
        ["", 2, 3, 5],
        [2, 4, 6, 10],
        [3, 6, 9, 15],
        [5, 10, 15, 25]
    ]);
});

test("generates 100 prime numbers efficiently", () => {
    const start = performance.now();

    const primes = generatePrimes(100);

    const duration = performance.now() - start;

    assert.equal(primes.length, 100);
    assert.equal(primes[99], 541);

    console.log(`Generated 100 primes in ${duration.toFixed(2)} ms`);
});
