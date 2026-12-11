//this is the program about corner cafe opening
const cafeName = "Cornen Cafe";
let customer = "nino";
let drink = "latte";
let cupCount = 1;
let totalPrice = 6;
let isPayed = false;


// console.log("Customer: " + customer);
// console.log("Order: " + cupCount + " X " + drink);
// console.log("Total: " + totalPrice + " GEL");
// console.log("Is Payed: " + isPayed);
// console.log(typeof customer, typeof cupCount, typeof isPayed);

// console.log(`
//     Customer: ${customer}
//     order: ${cupCount} X ${drink}
//     total: ${totalPrice} GEL
//     is payed: ${isPayed}
// `);


//I added this line because of 6'th task 
//const orderLine = `Order: ${cupCount} x ${drink}`;


//customer changes his mind and orders 1 more cups of latte
cupCount = 2;
totalPrice = totalPrice + 6;
isPayed = true;

// console.log(`
//     after changes
//     order: ${cupCount} X ${drink}
//     total: ${totalPrice} GEL
//     is payed: ${isPayed}
// `);
console.log(`
    =.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=
            Welcome to the ${cafeName}!
    =.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=

        === your order details ===

            customer: ${customer}
            order: ${cupCount} X ${drink}
            total: ${totalPrice} GEL
            is payed: ${isPayed}
            
    =.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=
        Thank you for your order, ${customer}!
    =.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=.=
    `);
    //this line will print ,,Order: 1 x latte,, because it is declared before the changes of cupCount and drink.
//console.log(orderLine)

//customer's phone number's type is string because we don't 
// need to do any calculations with it, we just need to store it 
// and use it for communication with the customer. and numberoftables is 
// number type because we will use it for calculations and comparisons. 
// let customerPhone = "5555555555";
// let numberOfTables = 10;

//p.s I comletes all the tasks one by one but commented extra lines
//and leave only customer's order details in the end. for visualisation I hope it is ok.