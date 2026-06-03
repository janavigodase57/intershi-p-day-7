let age=10;
if(age>=18){
    console.log("You are eligible to vote");
}   
else{
    console.log("You are not eligible to vote");
}       

let loggedIn=true;
if(loggedIn){
    console.log("Welcome back!");
}
else{
    console.log("Please log in to continue.");
}


let score=85;
if(score>=90){
    console.log("Grade: A");
}
else if(score>=80){
    console.log("Grade: B");
}
else if(score>=70){
    console.log("Grade: C");
}   
else {
    console.log("Grade: F");
}


let day="Monday";
switch(day){
    case "Monday":
        console.log("Start of the week");
        break;  
    case "Friday":
        console.log("End of the week");
        break;      
    default:
        console.log("Midweek");
}


let num =16;
let status=num>=18 ? "allowed to drive" : "not allowed to drive";
console.log(status);

for(let i=1; i<=5; i++){
    console.log("i=", i);
}   

//for(let i=1; i<=5; i++){
  //  if(i%2===0){
    //    console.log("Even number:", i);
    //}       
    //else{
      //  console.log("Odd number:", i);
    //}               
//}



//let i=0;
//while(i<5){

    //console.log("i=", i);
   // i++;
//}               


//let j=0;
//do{
    //console.log("j=", j);
   // j++;
//}   while(j<5);    


//for(let i=0; i<10; i++){
    //if(i===5){
        //break;
   // }   
    //console.log("i=", i);
//}


//(let i=0; i<10; i++){
    //if(i===5){
        //continue;
   // }           
    //console.log("i=", i);
//}


for (let i=1; i<5; i++){
    if(i===3){
        break;
    }       
    console.log(i);

}


