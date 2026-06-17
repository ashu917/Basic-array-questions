let input = ['ashu', 'ram', 'naman', 'shyam', 'madam'];

function palindrome(arr) {
    let result = {};

    for (let i = 0; i < arr.length; i++) {
        let word = arr[i];
        let reverse = '';

        for (let j = word.length - 1; j >= 0; j--) {
            reverse += word[j];
        }

        result[word] = reverse === word;
    }

    return result;
}

console.log(palindrome(input));