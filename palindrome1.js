let input = ['ashu', 'ram', 'naman', 'shyam', 'madam'];

let result = input.filter(word =>
    word === word.split('').reverse().join('')
);

console.log(result);