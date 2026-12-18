import { createScanner } from "typescript/unstable/ast";

let a1:number=300;
switch(a1)
{
    case 100:
        console.log("a1 is 100");
        break;
    case 200:
        console.log("a1 is 200");
        break;
    default:
        console.log("a1 is neither 100 nor 200");
}