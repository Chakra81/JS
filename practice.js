// let n=10;
// sum=n*(n+1)/2;
// console.log(sum)

const { captureOwnerStack } = require("react");

// let n=5;
// if(n%2==0){
//     text="is even number";
// }
// else{
//     text="Odd number";
// }
// console.log(text);

// let n=13;
// float=0;
// for(let i=2; i<n; i++){
//     if(n%i==0){
//          float=1;
//           break;
//     }
// }
// if(float==0){
//     text="is a prime number";
// }
// else{
//     text="is a not prime number";
// }
// console.log(text);



// let arr=[23,34,54,25];
// let largest=arr[0];
// for(let i=1; i<=arr.length; i++){
//     if(largest<arr[i]){
//     largest=arr[i];
//     }
// }
// console.log(largest);

// let str="chakraveni";
// reverse="";
// for(let i=str.length-1 ; i>=0; i--){
//     reverse=reverse+str[i];
// }
// console.log(reverse);

// let num=12;
// for(let i=1; i<=num; i++){
//     if(num%i==0){
//         console.log(i)
//     }
// }


// let arr=[12,43,98,37,58,94];
// large=arr[0];
// for(let i=1; i<=arr.length; i++){
//     if( arr[i]>large){
//         large=arr[i];
//     }
// }
// console.log(large)

// function largest_number(arr){
//     let large=arr[0];
//     for(let i in arr){
//         if(arr[i]>large){
//             large=arr[i];
//         }
//     }
//         return large;
// }

// let numbers=[12,53,86,32,65];
// console.log(largest_number(numbers));

// function countVowels(str) {
//     let vowels = "aeiouAEIOU";
//     let count = 0;

//     for (let char of str) {
//         if (vowels.includes(char)) {
//             count++;
//         }
//     }
//     return count;
// }

// Example
// let text="Chakraveni";
// console.log(countVowels(text));
// console.log("A");
// console.log("B");
// console.log("C");

// function removeDuplicates(arr) {
//     return [...new Set(arr)];
// }

// // Example
// console.log(removeDuplicates([1, 2, 3, 2, 4, 1, 5]));

// function removeDuplicates(arr) {
//     let result = [];

//     for (let item of arr) {
//         if (!result.includes(item)) {
//             result.push(item);
//         }
//     }
//     return result;
// }
// console.log(removeDuplicates([1, 2, 3, 2, 4, 1, 5]));


// function getData() {
//     return new Promise(resolve => {
//         setTimeout(() => resolve("Data received"), 2000);
//     });
// }

// async function showData() {
//     let result = await getData();
//     console.log(result);
// }

// showData();

// async function showData() {
//     let data = await Promise.resolve("Hello");
//     console.log(data);
// }

// showData();

// let promise = new Promise((resolve, reject) => {
//     let success = true;
//     if (success) resolve("Success!");
//     else reject("Error!");
// });

// promise
//     .then(result => console.log(result))
//     .catch(error => console.log(error));

//     let promise = new Promise((resolve, reject) => {
//     resolve("Done");
// });

// promise.then(result => console.log(result));

// let n=5;
// result=1;
// for(let i=1; i<=5; i++){
//     result=result*i;
// }
// console.log(result);


    



