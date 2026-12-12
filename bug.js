const discount = 5;
let price = 25;
price = price - discount;  // second error: TypeError — assignment to constant variable
console.log(`Final price: ${price} GEL`); // third error: missing backtick
console.log(`Discount: ${discount} GEL`); // fourth error: missing backtick
let seat = 7;
seat = 8; // first error: SyntaxError — redeclaration
console.log(seat); // fifth error: ReferenceError — Seat is not defined