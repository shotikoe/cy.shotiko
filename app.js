// N1
// function compare(m,n)
// {
//     if(m>n)
//     {
//         return m*m;
//     }
//     else if(m<n)
//     {
//         return n*n;
//     }
//     else 
//         return 0;
// }
// console.log(compare(5,9));

// N2
// function sum(m,n)
// {
//     let start = Math.min(m,n);
//     let end = Math.max(m,n);
//     let total = 0;
//     for(let i = start; i<end; i++)
//     {
//         total +=i;
//     }
//     return total;
// }
// console.log(sum(5,9));
// console.log(sum(10,2));

// N3
// function hello()
// {
//     console.log("Hello World");
// }
// hello();

// N4
// function name(firstName,lastName)
// {
//     return console.log(firstName + "ს გვარია " + lastName)
    
// }
// console.log(name("შოთიკო","ელბაქიძე"));

// N5
// function oddsSum(n)
// {
//     let sum=0;
//     for(let i=1; i<=n; i++)
//     {
//         if(i % 2 == 1) //if(i % 2 !==0)
//         {
//             sum +=i;
//         }
//     }
//     return sum;
// }
// console.log(oddsSum(7));

// N6
let car = 
{
    make : "Toyota",
    model : "Camry",
    age : 5,
    owners : [
 { "სახელი": "გიორგი", "გვარი": "გიორგაძე", "ასაკი": 21 },
 { "სახელი": "ანა", "გვარი": "ანიძე", "ასაკი": 34 },
 { "სახელი": "ია", "გვარი": "იაძე", "ასაკი": 18 },
 { "სახელი": "დოდო", "გვარი": "დოდეშვილი", "ასაკი": 57 }
],
getOwnerCount()
{
    return this.owners.length;

}
}
console.log(car.getOwnerCount());
// N7
function addOwner(firstName,lastName,age)
{
    car.owners.push(
    {
        "სახელი": firstName,
        "გვარი": lastName,
        "ასაკი": age
    }
);
console.log(car.owners);
}
addOwner("შოთიკო", "ელბაქიძე", 23)
// N8
for (let owner of car.owners)
{
    console.log(owner.სახელი,owner.ასაკი);
}