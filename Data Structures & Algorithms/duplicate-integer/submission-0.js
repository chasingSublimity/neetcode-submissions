class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const numberSeen = {};
        for (const n of nums) {
            if (numberSeen[n]) {
                return true
            } else {
                numberSeen[n] = true
            }
        }
        return false
    }
}
