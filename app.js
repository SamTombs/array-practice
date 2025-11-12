

// Exercise 10: Find all prime numbers
// Loop through the nums array, check whether each number is prime, and push the primes into primes.

const nums = [2, 3, 4, 5, 9, 11, 12, 17, 20];

let primes = [] 

for (let i = 0; i <nums.length; i++) {
    if (nums[i] % 1 && nums[i] > 1)
        primes.push(nums[i])
}

console.log('Exercise 2 Results', primes)


// Exercise 11: Group numbers by parity
// Given an array nums, create an object { evens: [], odds: [] } and place numbers into the correct group while iterating.

// Exercise 12: Find consecutive increases
// Loop through an array nums and count how many times an element is greater than the previous one.