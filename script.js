"use strict";

function makeUser(name, score){

   return { userName: name, userScore: score };
   
}


const user1 = makeUser("Lewis", 15);

const user2 = makeUser("Bob", 22);

console.log(user1)
console.log(user2)

const user6 = { 
    userName: "George",
    userScore: 22,
    talk: function (){
        console.log("Hi my name is " + this.userName")
    }
 };

 const user7 = { 
    userName: "George",
    userScore: 22,
    talk: function (){
        console.log("Hi my name is " + this.userName");
    };