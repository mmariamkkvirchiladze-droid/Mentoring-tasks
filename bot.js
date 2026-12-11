console.log("Hi there!");
console.log("I am excited to talk to you.");
let bot;
let botLocation = "the universe";
bot = "teacherBot";
console.log("Allow me to introduce myself.");
let botIntroduction = "My name is " + bot + ".";
console.log(botIntroduction);
let botLocationSentence = "I live in " + botLocation + ".";
console.log(botLocationSentence);
bot = "professorBot";
let nicknameIntroduction = "My nickname is " + bot + ".";
//this line will print "My nickname is professorBot." because the value of bot has been changed to "professorBot" before this line is executed.
console.log(nicknameIntroduction);
bot = "awesomeTeacherBot";
let newNicknameGreeting = "I love my nickname but I wish people would call me "+ bot + ".";
//this line will print "I love my nickname but I wish people would call me awesomeTeacherBot." because the value of bot has been changed to "awesomeTeacherBot" before this line is executed.
console.log(newNicknameGreeting);
let favoriteSubject = "Computer Science";
let favoriteSubjectSentence = "My favorite subject is " + favoriteSubject + ".";
console.log(favoriteSubjectSentence);
console.log("Well, it was nice to talk to you. Have a nice day!")