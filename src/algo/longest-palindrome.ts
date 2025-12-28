const longestPalindrome = (str: string) => {
    let start = 0;
    let maxLength = 1;
    function expand(left: number, right: number) {
        while (left >= 0 && right < str.length && str[left] === str[right]) {
            if (right - left + 1 > maxLength) {
                start = left;
                maxLength = right - left + 1;
            }
            left--;
            right++;
        }
    }
    for (let i = 0; i < str.length; i++) {
        expand(i, i);
        expand(i, i + 1);
    }
    return str.slice(start, start + maxLength);
};

console.log(longestPalindrome("babad"));
console.log(longestPalindrome("cbbd"));
console.log(longestPalindrome("ajkabbajlkbob"));
