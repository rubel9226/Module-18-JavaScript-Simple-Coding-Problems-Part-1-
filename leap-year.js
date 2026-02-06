/**
 * year will be a leap year if ther year is divisible by 4
 * simple logic
 */

function isLeapYear(year){
    if(year % 4 === 0){
        return true;
    }
    return false;
}

console.log('This year is LEAPYEAR: ' + isLeapYear(2028));

/**
 * 1. Those year that is not divisible by 100 and if the year is divisible by 4: then it will be a leap year
 * 
 */

function isLeapYear2(year){
    if(year % 100 === 0 && year % 400 === 0){
        return true;
    }
    else if(year % 100 != 0 && year % 4 === 0){
        return true;
    }
    return false;
}

console.log('1952 year is Leapyear: ' + isLeapYear2(1952));
console.log('2400 year is Leapyear: ' + isLeapYear2(2400));
console.log('1900 year is Leapyear: ' + isLeapYear2(1900));
console.log('2052 year is Leapyear: ' + isLeapYear2(2052));
console.log('2052 year is Leapyear: ' + isLeapYear2(2052));
console.log('2000 year is Leapyear: ' + isLeapYear2(2000));