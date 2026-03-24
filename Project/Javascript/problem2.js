function findTwoSum(nums, target) {
    // Map to store numbers we've seen and their specific indices
    const numIndices = {}; 

    for (let i = 0; i < nums.length; i++) {
        const currentNum = nums[i];
        const complement = target - currentNum;

        // Check if the complement exists in our map
        if (numIndices.hasOwnProperty(complement)) {
            // Return the index of the complement and the current index
            return [numIndices[complement], i];
        }

        // Otherwise, add the current number and its index to the map
        numIndices[currentNum] = i;
    }

    // Return empty array if no solution is found (though instructions assume exactly one solution)
    return [];
}

// Test Cases
console.log("Testing [2, 7, 11, 15] target 9:", findTwoSum([2, 7, 11, 15], 9));    // Expected: [0, 1]
console.log("Testing [3, 2, 4] target 6:", findTwoSum([3, 2, 4], 6));              // Expected: [1, 2]
console.log("Testing [3, 3] target 6:", findTwoSum([3, 3], 6));                    // Expected: [0, 1]