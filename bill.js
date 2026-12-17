// split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;
const bill = Number(billText);
const leftover = bill % friends;


// Calculate each friend's share 
const share = (bill - leftover) / friends;

// check if friends number is even or old
const isEven = friends % 2 === 0;

// check payment conditions 
const canPay = wallet >= share && bill > 0;

// strict comparison 
console.log(friends === 4);

//Convert "ten" to Number 
console.log(Number("ten")); 
// NaN beause "ten" is not a numeric string 

// display results
console.log("Bill:", bill);
console.log("Leftover:", leftover);
console.log("Each friend pays:", share);
console.log("Is friends number even?:", isEven);
console.log("can pay?", canPay);


