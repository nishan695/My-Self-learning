let marks =[87,93,64,99,86];

let toppers = marks.filter((val)=>
{
    return val>90
})
console.log(toppers);

let n = prompt("enter a num :");

let arr = [0];
for(let i=1; i<n; i++)
{
    arr [i-1]=i;
}
console.log(arr)

let sum = arr.reduce((res,curr)=>{
    return res+curr;
})
console.log(sum)

let mul = arr.reduce((res,curr)=>{
    return res*curr;
})
console.log(mul)