// 12 inch 1 feet

function inchToFeet(inch){
    const feet = inch / 12;
    return feet;
}

// 75 inch
// function inchToFeet2(inch){
//     const inch_out = inch % 12;
//     const feet = (inch - inch_out) / 12;
//     console.log(`Your Height is ${feet} Feet and ${inch_out} Inch`);
// }

function inchToFeet2(inch){
    const feetFraction = inch / 12;
    const feetNumber = parseInt(feetFraction);
    const inchRemaining = inch % 12;
    const result = feetNumber + ' ft ' + inchRemaining + ' inch'
    return result;
}

// const output = inchToFeet(75);
// console.log('Hello all');
// console.log(output);

console.log(inchToFeet2(75));

function mileToKilometer(mile){
    const kilo = mile * 1.60934 + ' Kilometer';
    return kilo;
}
console.log(mileToKilometer(1));

function kiloMeterToMile(kilo){
    const mile = kilo * 0.621369647819236 + ' Mile';
    return mile
}
console.log(kiloMeterToMile(1.60934))