const longestSubstring = (str: string) => {
    const set = new Set();
    let longest = 0;
    let left = 0;
    for (let right = 0; right < str.length; right++) {
        const currentChar = str[right];
        if (set.has(currentChar)) {
            while (set.has(currentChar)) {
                set.delete(str[left]);
                left++;
            }
        }
        set.add(currentChar);
        longest = Math.max(longest, right + 1 - left);
    }
    return longest;
};

console.log(longestSubstring("abcabcbb")); // 3
console.log(longestSubstring("bbbbb")); // 1
console.log(longestSubstring("pwwkew")); // 3
console.log(longestSubstring("abcdefg")); // 7
console.log(longestSubstring("aab")); // 2
console.log(longestSubstring("dvdf")); // 3
