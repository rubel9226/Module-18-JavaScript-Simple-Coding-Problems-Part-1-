/**
 * array has some duplicate elements 
 * []
 */

const biryaniKhor = ['abul', 'babul', 'cabul', 'abul', 'babul', 'dabul', 'kabul', 'cabul'];
const numbers = [1, 5, 61, 5, 87, 7, 5, 81, 61];


function noDuplicate(array){
    const unique = [];
    for(const item of array){
        if(unique.includes(item) === false){
            unique.push(item);
        }
    }
    unique.sort(function(a,b){return a-b});
    return unique;
}

console.log(noDuplicate(biryaniKhor));
console.log(noDuplicate(numbers));