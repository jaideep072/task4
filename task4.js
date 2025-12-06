function reverseNumber(num){
    let input1 = parseInt( document.getElementById("num1").value);
    let resultNe = document.getElementById("result");
    if(isNaN(input1)){
     resultNe.innerText =`Enter a valid Number`;
    }
   
    let result = 0;
    while(input1 > 0){
        let digit = input1 % 10;
        result = result * 10 + digit;
        input1 = Math.floor(input1/10);
    }
   resultNe.innerText = `The reverse Number is: ${result}`;

     
}