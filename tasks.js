// factorial 
// let n = 5;
// let fact = 1;
// for (let i = 1; i <= n; i++) {
//     fact *= i;
// }
// console.log("Factorial is:", fact);

//reverse of a string
// let str = "Hello";
// let reversed = "";
// for (let i = str.length - 1; i >= 0; i--) {
//     reversed += str[i];
// }
// console.log(reversed);

//fibonacci series
// let n = 10;   // number of terms
// let a = 0, b = 1;
// console.log(a);
// console.log(b);
// for (let i = 2; i < n; i++) {
//     let c = a + b;
//     console.log(c);
//     a = b;
//     b = c;
// }

//palindrome
// let num=12321;
// let isPalindrome = true;

// for (let i = 0; i < num.length / 2; i++) {
//   if (num[i] !== num[num.length - 1 - i]) {
//     isPalindrome = false;
//     break;
//   }
// }

// if (isPalindrome) {
//   console.log("Palindrome");
// } else {
//   console.log("Not a Palindrome");
// }


//factors
// let num = 12;

// console.log("Factors of", num, ":");

// for (let i = 1; i <= num; i++) {
//     if (num % i === 0) {
//         console.log(i);
//     }
// }

//Ascending Order
// let arr = [5, 2, 9, 1, 3];

// arr.sort((a, b) => a - b);
// console.log(arr);

// Descending Order
// let arr = [5, 2, 9, 1, 3];

// arr.sort((a, b) => b - a);
// console.log(arr);
  

//armstrong number
// let num = 153;
// let temp = num;
// let sum = 0;
// let digits = num.toString().length;


// while (temp > 0) {
//   let digit = temp % 10;
//   sum += digit ** digits;
//   temp = Math.floor(temp / 10);
// }

// if (sum === num ) {
//   console.log("Armstrong Number");
// } else {
//   console.log("Not an Armstrong Number");
// }




//anagram
// let str1 = "listen";
// let str2 = "silent";

// // Step 1: Check length
// if (str1.length !== str2.length) {
//   console.log("Not an Anagram");
// } else {
//   let isAnagram = true;

//   // Step 2: Loop through first string
//   for (let i = 0; i < str1.length; i++) {
//     let count1 = 0;
//     let count2 = 0;

//     // Step 3: Count frequency of each character
//     for (let j = 0; j < str1.length; j++) {
//       if (str1[i] === str1[j]) count1++;
//       if (str1[i] === str2[j]) count2++;
//     }

//     // Step 4: Compare counts
//     if (count1 !== count2) {
//       isAnagram = false;
//       break;
//     }
//   }

//   if (isAnagram) {
//     console.log("Anagram");
//   } else {
//     console.log("Not an Anagram");
//   }
// }




// console.log("hello")
// console.log("poiuytrew")

// console.log("poiuytrew")

// setTimeout(() => {
//     console.log("fvdssfvbfd")
// }, 2000);

// console.log("ewrtyhtgrfe")


// let student = {
//   name: "Chakra",
//   course: "JavaScript",
//   duration: "3 months"
// };

// let { name, ...otherDetails } = student;

// console.log(name);
// console.log(otherDetails);

// let num = 12;

// for (let i = 1; i <= num; i++) {
//   if (num % i === 0) {
//     console.log(i);
//   }
// }

// let num=12781;
// let isPalindrome=true;
// for(let i=0; i<num.length/2; i++){
//   if(num[i] !==num[num.length-1-i]){
//     isPalindrome =false;
//     break;
//   }
// }
// if(isPalindrome){
//   console.log("palindrome");
// }
// else{
//   console.log("Not palindrome")
// // }

// let num=34567;
// let str=num.toString();
// let isPalindrome = true;

// for (let i = 0; i < str.length / 2; i++) {
//   if (str[i] !== str[str.length - 1 - i]) {
//     isPalindrome = false;
//     break;
//   }
// }

// if (isPalindrome) {
//   console.log("Palindrome");
// } else {
//   console.log("Not a Palindrome");
// }


// let arr = [10, 20, 30, 40, 50];
// let key = 30;

// let index = arr.indexOf(key);

// if (index !== -1) {
//     console.log("Found at index", index);
// } else {
//     console.log("Not Found");
// }


// let num=12;
// let sum=num*(num+1)/2;
// console.log(sum)

//   let n=12;
//   sum=0;
//   for(let i=1;i<=12; i++){
//     sum+=i;
//   }
//   console.log(sum);

//   let number=10;
// if(number%2==0){
//     console.log("is even");
// }
// else{
//     console.log("not even")
// }

// let no=4;
// for(let i=1; i<=no ; i++){
// if(no%i==0){
//   console.log(i);
// }
// }

// let n=5;
// result=1;
// for(let i=1; i<=5; i++){
//   result*=i;
// }
// console.log(result);


// let arr = ["lilly","sravani","sravs","chakra"];

// let largest = arr[0];


// for (let i = 1; i < arr.length; i++) {

//     if (arr[i].length > largest.length) {
//         largest = arr[i];
//     }
// }

// console.log(largest);                                                                                                                                                                                                                                                                                                                                                                                               


// let a=10,b=20;
// a=a+b;
// b=a-b;
// a=a-b;
// console.log(a);
// console.log(b);

// let arr = [1, 2, 3, 2, 4, 1, 5];
// let unique = [...new Set(arr)];

// console.log(unique);


// for (let i = 1; i <= 5; i++) {
//   console.log("* * *");
// }

// let a = 10, b = 5;
// let op = "+";

// switch (op) {
//   case "+": console.log(a + b); break;
//   case "-": console.log(a - b); break;
//   case "*": console.log(a * b); break;
//   case "/": console.log(a / b); break;
// }


// let arr=[10,20,30,40,50];
// let key=30;
// let index=arr.indexOf(key);
// if(index!==-1){
//     console.log(index);
// }

// let a=10,b=5;
// let op="+";
// switch(op){
//     case "+":console.log(a+b);break;
// }

// let n=5;
// for(let i=1 ; i<=n ; i++){
//   let row="";

// for(let j=1; j<=i; j++){
//   row += "*";
// }
// console.log(row);
// }



// let a=10,b=20;
// a=a+b;
// b=a-b;
// a=a-b;
// console.log(a,b);

arr=[1,5,3,"k","a","k","i",10,"n",true,15,"a",9,"d",false,"a",6,true]
for(let i=0; i<=arr.length ; i++){
  if(typeof arr[number]===arr[i]){
    console.log("Is numbers");
  }
  else if ( typeof arr[char]===arr[i]){
      console.log("characters");
  }
  else if(typeof arr[boolean]===arr[i]){
    console.log("boolean");
  }
}