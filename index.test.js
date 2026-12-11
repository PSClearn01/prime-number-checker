const assert = require("assert");
const { isPrime } = require("./index.js");

// Test prime numbers
assert.strictEqual(isPrime(2), true);
assert.strictEqual(isPrime(3), true);
assert.strictEqual(isPrime(5), true);
assert.strictEqual(isPrime(7), true);
assert.strictEqual(isPrime(11), true);

// Test non-prime numbers
assert.strictEqual(isPrime(0), false);
assert.strictEqual(isPrime(1), false);
assert.strictEqual(isPrime(4), false);
assert.strictEqual(isPrime(6), false);
assert.strictEqual(isPrime(9), false);