let marks =[ 85,44,55,68,79];
let sum = 0 ;
for(let value of marks)
{
    sum+=value;
}
let avg = sum / marks.length
console.log(`avg marks of the class =${avg}`);