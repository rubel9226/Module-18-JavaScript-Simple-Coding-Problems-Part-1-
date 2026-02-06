/**
 * function takes and array as parameter
 * give me the average of the odd numbers in the array
 */

function oddAverage(numbers){
    let avarage = 0;
    let avarage_num = 0;
    for(const num of numbers){
        if(num % 2 === 1){
            console.log(num);
            avarage += num;
            avarage_num += 1;
        }
    }
    let output = avarage / avarage_num;
    return output;

}
const numbers =[ 42, 13, 58, 65, 81, 96, 7, 105];
console.log('Average of the odd numbers in the array ' + oddAverage(numbers));