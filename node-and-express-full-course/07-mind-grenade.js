// When some methods/function is called in a module and that module is imported, the code runs i.e the function is called automatically.


const num1 = 2;
const num2 = 1;

function addTwo(n1, n2){
    console.log(n1+n2);
}

addTwo(num1,num2);