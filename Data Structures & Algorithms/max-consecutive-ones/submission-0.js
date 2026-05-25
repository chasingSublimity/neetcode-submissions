class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums) {
        let maxCount = 0;
        let currentCount = 0
        for (const n of nums) {
            if (n === 1) {
                currentCount++;
                if (currentCount > maxCount) {
                    maxCount = currentCount
                }
            } else {
                currentCount = 0;
            }
        }
        return maxCount;
    }
}
