//program about cinema
const cinemaName = "Kino 10X";
const movieName = "Space Crystal";
const hall = 3;
const startTime = "19:30";
// it will print: 
// Cinema: Kino 10X
// Movie: Space Crystal
// Hall: 3
// Start Time: 19:30
console.log("Cinema: " + cinemaName);
console.log("Movie: " + movieName);
console.log("Hall: " + hall);
console.log("Start Time: " + startTime);    

const guestName = "Mariami";
let row = 5;
let seat = 12;
let price = 15.00;
let isVip = false;

// it will print
// ===== Kino 10X =====
// Movie: Space Crystal
// Hall: 3 | Time: 19:30
// Guest: Mariami
// Row: 5 | Seat: 12
// Price: $15
// VIP: false

console.log(`
    ===== Kino 10X =====
    Movie: ${movieName}
    Hall: ${hall} | Time: ${startTime}
    Guest: ${guestName}
    Row: ${row} | Seat: ${seat}
    Price: $${price}
    VIP: ${isVip}
    `)

// movie name is "string", hall is "number", startTime is "string", isVip is "boolean"
// console.log(typeof movieName, typeof hall, typeof startTime, typeof isVip); 

//it will change the seat number of Me and my friend
let friendsSeat = 13;
const temp = seat;
seat = friendsSeat;
friendsSeat = temp;
// console.log("My seat: " + seat);
// console.log("Friends' seat: " + friendsSeat);

//we can chang the price and the vip status because they are declared with "let"
let vipPrice = price + 10;
isVip = true;
// console.log("New Price: $" + price);
// console.log("New VIP Status: " + isVip);
console.log(`after upgrade`);

console.log(`
    ===== Kino 10X =====
    Movie: ${movieName}
    Hall: ${hall} | Time: ${startTime}
    Guest: ${guestName}
    Row: ${row} | Seat: ${seat}
    Price: $${vipPrice}
    VIP: ${isVip}`)

    let groupSize = 3;
    let groupTotal = 1 * vipPrice + 2 * price;
    
    console.log(`Total for ${groupSize} tickets: $${groupTotal}`);
