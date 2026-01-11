const countVowels = function(str) {
    const vowelsList = "aeuioAEUIO";
    let vowels = 0;
    for (const char of str) {
        if (vowelsList.includes(char)) {
            vowels += 1;
        }
    }
    console.log("Your cowels count: ", vowels);
}

const secondLargest = (arr) => {
    arr.sort();
    console.log("Array's second largest element is: ", arr[arr.length-2]);
}

const isAnagram = (str1, str2) => {
    //let str1_sorted = str1.split("");
    //str1_sorted.sort();
    //str1_sorted.join("");

    const str1_sorted = str1.split("").sort().join("");
    const str2_sorted = str2.split("").sort().join("");

    if (str1_sorted === str2_sorted) {
        return console.log("Your 2 words are anagrams.");
    }
    else {
        return console.log("Your 2 words are NOT anagrams.");
    }

}

const twoSum = (arr, target) => {
    for (let i = 0; i < arr.length; i++) {
        const subtraction = target - arr[i];
        if (arr.includes(subtraction) && arr.indexOf(subtraction) !== i) {
            return console.log([arr.indexOf(subtraction), i]);
        }
    }
    return console.log("There are no possible which are equal to target number ", target, ".");
}

const twoSum2 = (arr, target) => {
    const map = new Map();
    for (let i = 0; i < arr.length; i++) {
        const complement = target - arr[i];
        if (map.has(complement)) {
            return [map.get(complement), i];
        }
        map.set(arr[i], i);
    }
    return []; // No solution found
}

const isPalindrome = (str) => {
    let str_reverse = str.split("");
    str_reverse.reverse();
    str_reverse = str_reverse.join("");

    if (str_reverse === str) {
        return console.log("Your word is a palindrome.");
    }
    else {
        return console.log("Your word is NOT a palindrome.");
    }
}

countVowels("Hello World");
countVowels("Hello Jackie");
secondLargest([1, 4, 6, 2, 8, 3]);
isAnagram("listen", "silent");
isAnagram("listen", "cheese");
twoSum([2, 7, 11, 15], 9);
twoSum([2, 8, 11, 15], 9);
isPalindrome("racecar");
isPalindrome("hello");

// Roman Numeral Converter
const convertToRoman = (num) => {
    const numbers = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
    const symbols = ["M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"];
    let result = '';
    for (let i = 0; i < numbers.length; i++) {
        while (num >= numbers[i]) {
            result += symbols[i];
            num -= numbers[i];
        }
    }
    return result;
};

// Event listener for the convert button
document.getElementById('convertBtn').addEventListener('click', () => {
    const num = parseInt(document.getElementById('numberInput').value);
    if (isNaN(num) || num < 1 || num > 10000) {
        document.getElementById('result').textContent = 'Please enter a valid number between 1 and 3999';
    } else {
        document.getElementById('result').textContent = convertToRoman(num);
    }
});
