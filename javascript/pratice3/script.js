let gamenum = 25;
let usernum = prompt("guess the game number: ");

while(usernum != gamenum)
{

    usernum= prompt("you entred wrong number: ");
}

console.log("congratulations, you have entered the right number");