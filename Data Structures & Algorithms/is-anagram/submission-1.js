class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) {
            return false;
        }
        const charMap1 = this.buildCharMap(s)
        const charMap2 = this.buildCharMap(t)


        for(const key in charMap1) {
            if (charMap1[key] !== charMap2[key]) {
                return false
            }
        }

        return true;
    }

    buildCharMap(string) {
        const map = {};

        for (const char of string) {
            if (map[char]) {
                map[char] += 1
            } else {
                map[char] = 1
            }
        }

        return map;
    }
}
