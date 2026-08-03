class Solution {
    isAnagram(s, t) {

        if (s.length !== t.length) {
            return false;
        }

        let str1 = s.split("").sort().join("");
        let str2 = t.split("").sort().join("");

        // Step 3: Compare
        return str1 === str2;
    }
}

