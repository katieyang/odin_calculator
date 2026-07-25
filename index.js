tracker = {a:null, b:null, op:null, display:null}

function add(a,b){
  return a + b;
}

function subtract(a,b){
  return a - b;
}

function multiply(a,b){
  return a * b;
}

// might need to add rounding
function divide (a,b){
  return a / b;
}

function exp (a,b){
  return a ** b;
}

// // need to display on screen
function operate(operator,a,b){
  a=Number(a)
  b=Number(b)
  if (operator == "+"){
    result = add(a,b);
  }
  else if (operator == "-"){
    result = subtract(a,b);
  }
  else if (operator == "×"){
    result = multiply(a,b);
  }
  else if (operator == "÷"){
    if(b == 0){
      return "SYNTAX ERROR"
    }
    result = divide(a,b);
  }
  else if (operator == "EXP"){
    result = exp (a,b);
  }
  return result
}

function math(input,tracker){
  a = tracker["a"]
  b = tracker["b"]
  op = tracker["op"]
  display = tracker["display"]
//   if input is a number
  if(!["+","-","×","÷","EXP","=","AC"].includes(input)){
    // if a is empty, fill it
    if(a==null){
      a=input;
      display=input;
    }
    // otherwise if no operator and no b, add to a
    else if (op == null && b == null){
      a=a+input;
      display=a;
    }
    else if ((op != null) && b == null){
      //except if op is =
      if (op=="="){
        a=input;
        op=null;
        display=input;        
      } else {
        b=input;
        display=input;        
      }
    }
    else {
      b=b+input;
      display=b;
    }
  } 
  // if an operator is pressed and there is a, fill operator unless it's equal
  else {
    if (input == "AC"){
      return {a:null,b:null,op:null,display:null}      
    }
    if (a == null){
      return {a:a,b:b,op:op,display:display}
    }
    // if input operator is not equal, fill it
    else if (input != "=") {
      // unless everything is full in which case evaluate it
      if (a != null && b !=null && op != null){
        a = String(operate(op,a,b))
        b = null
        op = input
        display = a        
      }
      op = input;
    } 
//     if input operator is equal
    else {
      if (b == null){
        a=null
        b=null
        op=null
        display="SYNTAX ERROR"
      }
      else {
        a = String(operate(op,a,b))
        b = null
        op = input
        display = a
        if (a == "SYNTAX ERROR") {
          a = null
          op = null
        }
      }
    }
  }
//    if display is too big try to round, if you can't round then clear
  if(display.length>14) {
    if (Math.round(parseFloat(display)).toString().length < 14){
      digitsAfterDecimal = 14 - Math.round(parseFloat(display)).toString().length;
      display = parseFloat(display).toFixed(digitsAfterDecimal);
    } else {
      a=null
      b=null
      op=null
      display="TOO MANY DIGITS"      
    }
  }
  return {a:a,b:b,op:op,display:display}
}

// // Create the functions that update one of your number variables when the calculator’s digit buttons are clicked. Your calculator’s display should also update to reflect the value of that number variable.
buttons = document.querySelectorAll('button');

buttons.forEach((btn) => btn.addEventListener("click",() => {
  // this means if there's already a decimal and you press another decimal it won't do anything
  if(tracker["display"] != null){
      if((tracker["display"].split('.').length-1 == 1) && (btn.innerHTML == ".")){
        return;
      }
  }

  tracker = math(btn.innerHTML,tracker)
  screen = document.querySelector('#screen');
  screen.innerHTML = tracker["display"];
  console.log(tracker)
}));