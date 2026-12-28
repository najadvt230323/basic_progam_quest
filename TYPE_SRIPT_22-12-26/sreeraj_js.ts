let username = 'sreeraj';
username = 'abhay';
console.log(username);


// let username : string = 'sreeraj';
// username = 'abhay';


//infertypes //implicit types
// let username = 'sreeraj'; // type of username is string
// username = 0 // error because type of username is string

//Defining types explicitly
//let username : string; // type of username is string
//username = 'sreeraj'; // no error because type of username is string
//username = 0; // error because type of username is string

let age : number = 25; // type of age is number
let isadmin : boolean = true; // type of isadmin is boolean
let student : [] = [];
let employees : string[] = ['adhil','darsana']
let skills1 : Array<string> = ["javascript","typescript","angular"]; // type of skills1 is string array
let phone_number : number[] = [95687665,36557789];
let details : (string | number | boolean)[] = [25,'sreeraj',true];
let company : {c_name : string, owner :string, ph : number} = {c_name : 'quest', ph : 6588855, owner : 'vishak'};

// let skills : string[] = ["javascript","typescript","angular"]; // type of skills is string array
// let skills2 : (string | number)[] = ["javascript","typescript","angular",100]; // type of skills2 is array of string or number
// let skills3 : string[] = []; // type of skills3 is array of string or number
// let skills4 : Array<string> = []; // type of skills4 is array of string or number
// let skills5 : (string | number)[] = []; // type of skills5 is array of string or number

// -----------------------------------------------------------------------------------------------
let userDetails : {name : string; age : number; salary : number; getname : () => void} = {
    name : "sreeraj",
    age : 25,
    salary : 50000,
    getname : function() {
        console.log(this.name);
    }
}

console.log(userDetails)
console.log(userDetails.name)
console.log(userDetails.getname())
// -------------------------------------

// let adminDetails : {name : string; age : number; salary : number; getname : () => void} = {
//     name : "admin",
//     age : 30,
//     salary : 100000,
//     getname : function() {
//         console.log(this.name);
//     }
// }


// array
// let skills : string[] = ["javascript","typescript","angular"]; // type of skills is string array
// let skills2 : (string | number)[] = ["javascript","typescript","angular",100]; // type of skills2 is array of string or number
// let skills3 : string[] = []; // type of skills3 is array of string or number
// let skills4 : Array<string> = []; // type of skills4 is array of string or number
// let skills5 : (string | number)[] = []; // type of skills5 is array of string or number
// let nums: readonly number[] = [1, 2, 3];

// nums.push(4); ❌ Error

// ommon Array Methods
// let nums: number[] = [1, 2, 3];

// nums.push(4);        // add element
// nums.pop();          // remove last
// nums.map(n => n*2);  // transform
// nums.filter(n => n>1);

// interface

interface Details{
    name : string;
    age : number;
    salary : number;
    getname : () => void;
}

// let UserDetails : Details = {
//     name : "sreeraj",
//     age : 25,
//     salary : 50000,
//     getname : function() {
//         console.log(this.name);
//     }
// }

// let AdminDetails : Details = {
//     name : "admin",
//     age : 30,
//     salary : 100000,
//     getname : function() {
//         console.log(this.name);
//     }
// }

// let userdetails : Details = {
//     name : "sreeraj",
//     age : 25,
//     salary : 50000,
//     getname : function() {
//         console.log(this.name);
//     }
// }

// let admindetails : Details = {
//     name : "admin",
//     age : 30,
//     salary : 100000,
//     getname : function() {
//         console.log(this.name);
//     }
// // }
// interface Details{
//     name : string;
//     age : number;
//     salary : number;
//     getname : () => void;
// }

// // Extending Interfaces
// // One interface can inherit another

// interface Person {
//   name: string;
// }

// interface Employee extends Person {
//   salary: number;
// }


//type 
// type details = {
//     name : string;
//     age : number;
//     salary : number;
//     getname : () => void;
// }


// let userdetails : details = {
//     name : "sreeraj",
//     age : 25,
//     salary : 50000,
//     getname : function() {
//         console.log(this.name);
//     }
// }

//union


// type details = {
//     name? : string ;
//     age?: number | string;
//     salary : number | string;
//     getname : () => void;
// }


// interface Details1{
//     name : string ;
//     age : number | string;
//     salary : number | string;
//     getname : () => void;
// }

// let userdetails : details = {
//     age : 25,
//     salary : 50000,
//     getname : function() {
//         console.log(this.name);
//     }
// }

// let skils : string[] = ["javascript","typescript","angular"];

// let skils1 : Array<string> = ["javascript","typescript","angular"];

// let skils2 : (string | number)[] = ["javascript","typescript","angular",100];


// // optional property
// type details1 = {
//     name : string ;
//     age? : number; // optional property
//     salary? : number; // optional property
// }

// let userdetails1 : details1 = {
//     name : "sreeraj",
// }


// readonly property
// type details2 = {
//     readonly name : string ; // readonly property
//     age : number;
//     salary : number;
// }

// let userdetails2 : details2 = {
//     name : "sreeraj",
//     age : 25,
//     salary : 50000,
// }

// userdetails2.name = "abhay"; // error because name is readonly property



//union types

// type Role = "admin" | "user" | "guest";

// let userRole: Role;

// userRole = "admin";  // ✅
// userRole = "manager"; //  Error

// // Union with Different Types
// type ID = number | string;

// let userId: ID;

// userId = 101;     // ✅
// userId = "A101";  // ✅



//enums


// Numeric Enums (Default)
// enum Direction {
//   Up,
//   Down,
//   Left,
//   Right
// }

// Values:

// Up = 0
// Down = 1
// Left = 2
// Right = 3
// Custom Numeric Values






// enum StatusCode {
//   OK = 200,
//   NotFound = 404,
//   ServerError = 500
// }

// let response = 200;
// if(response == StatusCode.OK){
//     console.log("Success")
// }


// enum Traffic{
//     stop = "Red",
//     get_ready ="orange",
//     go = "Green"
// }

// let light = "Green";
// if(light == Traffic.go){
//     console.log("You can go now...")
// }










// // String Enums
// enum Role {
//   Admin = "ADMIN",
//   User = "USER",
//   Guest = "GUEST",
  
// }

// console.log(StatusCode.OK)


// Accessing Enum Values
// let role: Role = Role.Admin;

// console.log(role); // "ADMIN"
// Enums in Functions
// enum Status {
//   Success,
//   Error
// }

// function handle(status: Status) {
//   if (status === Status.Success) {
//     return "Done";
//   }
// }

// // function 


// type Details = {
//     name : string ;
//     age : number | string;
//     salary : number | string;
// }

// let userdetails : Details = {
//     name : "sreeraj",
//     age : 25,
//     salary : 50000,

// }


// function getdetails(details : Details) : string | number  {
//     console.log(details.name);
//     console.log(details.age);
//     console.log(details.salary);
//     return details.name;
// }
// getdetails(userdetails);
// const result = getdetails(userdetails);
// result.toUpperCase(); 




// named types 

// type Status = "success" | "error" | "pending";

// let CurrentStatus : Status = "success"; // type of CurrentStatus is Status

// CurrentStatus = "error"; // no error because type of CurrentStatus is Status
// CurrentStatus = "pending"; // no error because type of CurrentStatus is Status
// // CurrentStatus = "completed"; // error because type of CurrentStatus is Status


// // from api 
// const response = "success"; // type of response is Status
// if (response === "success") {
//     console.log("Operation successful");
// }








// special types

//any type
// let data : any = 25; // type of data is any
// data = "sreeraj"; // no error because type of data is any
// data = true; // no error because type of data is any

// let salary : any = 250000
// salary = "2500000"
// salary = 5.25
// salary = {}

//unknown type
// let data : unknown = 25; // type of data is unknown
// data = "sreeraj"; // no error because type of data is unknown
// data = true; // no error because type of data is unknown

// let salary : unknown = 250000
// salary = "250000" 


// difference between any and unknown

// let data1 : any = 250000 
// let data2 : unknown = "250000"
// let result1 : number = data1; // no error because type of data1 is any
// let result2 : number = data2; // error because type of data2 is unknown

// let result3 : string = data1.toUpperCase(); // no error because type of data1 is any
// let result4 : string = data2.toUpperCase(); // error because type of data2 is unknown

// let result5 : string = data1.toUpperCase(); // no error because type of data1 is any

// if (typeof data2 === "string") {
//     let result6 : string = data2.toUpperCase(); // no error because type of data2 is string
//     console.log(result6)
// }


// null and undefined

// let data1 : null = null; // type of data1 is null
// let data2 : undefined = undefined; // type of data2 is undefined
// let data3 : undefined ;
// let data5;
// console.log(typeof(data5))
// console.log(data1 == data5)
// console.log(data1 === data5)


// let data6 : string | null = null; // type of data3 is string or null
// let data4 : string | undefined = undefined; // type of data4 is string or undefined

// //difference between null and undefined
// let data7 : string | null = data6; // error because type of data3 is string or null
// let data8 : string | undefined = data3; // error because type of data4 is string or undefined

// //array
// let details : (string | number)[] = ['adhil', 25, 'calicut']

// //tuple 
// let student : [string, number, boolean, string] = ['darsana', 25, true, 'adhil']



//functions


// // function overloading

// function add(a : number, b : number) : number;
// function add(a : string, b : string) : string; // function implementation
// function add(a: any, b: any): any {
//     return a + b;
// }



// function add(a: number, b: number): number {
//     return a + b;
// }

// function add(a: string, b: string, c : string): string {
//     return a + b;
// }


// function add(a: number, b: number): number;
// function add(a: string, b: string): string;

// function add(a: any, b: any): any {
//     return a + b;
// }





// ✅ JavaScript
// function add(a, b) {
//   return a + b;
// }
// // // ✅ TypeScript
// function add(a: number, b: number) : void{
//   console.log(a + b)
// }


// // Type Safety
// // JavaScript
// add(5, "10"); //  "510"
// // TypeScript
// add(5, "10"); //  Error

// // TS prevents incorrect usage


// Parameter Types
// TypeScript Example
// function greet(name: string) {
//   return "Hello " + name;
// }

// 👉 Ensures correct input

// Optional Parameters
// function greet(name: string, age?: number) : any {
//     let a = age;
//     console.log(age)
//     return age;
// }

// greet('adhil')

// 👉 age is optional

// Default Parameters
// JavaScript
// function greet(name = "Guest") {
//   return name;
// }
// TypeScript
// function greet(name: string = "Guest") {
//   return name;
// }
// console.log(greet("darsana"))



// Function Return Types
// function multiply(a: number, b: number): number {
//   return a * b;
// }

// 👉 Explicit return type improves clarity

// Arrow Functions
// JavaScript
// const add = (a, b) => a + b;
// TypeScript
// const add = (a: number, b: number): number => a + b;
// Function Type Definition
// type Add = (a: number, b: number) => number;

// const sum: Add = (x, y) => x + y;




// let Uname = "sreeraj";
// Uname = "abhay";
// console.log(Uname);
// Uname = 25

// let Uname : string = 'sreee'



//casting
// let x: unknown = 4;
// console.log((x as string).length); // prints undefined since numbers don't have a length

// console.log((4 as string).length); // Error: Conversion of type 'number' to type 'string' may be a mistake because neither type sufficiently overlaps with the other. If this was intentional, convert the expression to 'unknown' first.


// let y: unknown = "sree";
// console.log((<string>y).length); //This type of casting will not work with TSX, such as when working on React files.


//force casting
//Force casting is when you override TypeScript’s type system aggressively, telling it:“Treat this value as this type — no matter what.”

// 1. Double Casting (Most Common)
// let value = 123;

// // Force cast number → string
// let str = value as unknown as string;
// console.log(typeof(str))
// let z = 'hello';
// console.log(((z as unknown) as number).length); // x is not actually a number so this will return undefined



// oops

// basic class in JS



// class Person {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }

//     greet() {
//         console.log("Hello " + this.name);
//     }
// }
// let p = new Person(123, "twenty"); // ❌ logically wrong, but allowed



// class Person {
//     name: string;
//     age: number;

//     constructor(name: string, age: number) {
//         this.name = name;
//         this.age = age;
//     }

//     greet(): void {
//         console.log("Hello " + this.name);
//     }
// }



// class Security extends Person{};

// let s = new Security("sree",25)

// s.greet()






// // let p = new Person(123, "twenty"); // ❌ Type error



// class Person {
//     constructor(public name: string, public age: number) {}

//     greet(): void {
//         console.log("Hello " + this.name);
//     }
// }