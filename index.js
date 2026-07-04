let num = Number(prompt("Enter Your Number"));
if(num > 100){
    alert("Invalid number")
}
else if(num >= 90){
    alert("A+")
}
else if(num >= 80){
alert("Congrats You Got A Grade Your Percentage is " + num + "%")
}
else if(num >= 70){
    alert("Good You Got B Grade Your Percentage is " + num + "%")
}
else if(num >= 60){
    alert("You Got C Grade Your Percentage is " + num + "%")
}
else if(num >= 50){
    alert("You Got E Grade Your Percentage is " + num + "%")
}
else{
    alert("Unfortunality You Are Failed")
}