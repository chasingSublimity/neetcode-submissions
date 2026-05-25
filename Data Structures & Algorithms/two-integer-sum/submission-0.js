class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const complements = {}
        const indexes = []
        for (const [idx, n] of nums.entries()) {
            console.log({idx, n})
            console.log({complements})
            const desiredAddend = target - n;
            if (complements[n] != null) {
                const desiredAddendIndex = complements[n];
                indexes.push(idx, desiredAddendIndex);
                break;
            } else {
                const key = target - n;
                complements[key] = idx;
            }
        }
        return indexes;
    }
}
