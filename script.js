const word = 'good'
const example = word.split('')
console.log(example);


const two = ['g', 'o', 'o', 'd']
const revers = two.reverse()
console.log(revers);


const three = ['d', 'o', 'o', 'g']
const third = three.join('')
console.log(third);
 




function pal() {
    const palindrome = document.getElementById('palindrome').value

    const reversed = palindrome.split('').reverse().join('')

    if (palindrome == reversed) {
        console.log('answer');
        show.innerHTML = `${palindrome} is a palindrome`
    } else {
        show.innerHTML = `${palindrome} is not a palindrome`
    }
}