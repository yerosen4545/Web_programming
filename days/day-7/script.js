for(let i = 1; i <=10; i+=2){
    console.log(i)
}


console.log("")
console.log("")

for(let i= 0; i<=10; i++){
    if(i%2 != 0){
        console.log(i);
    }
}

console.log("")
console.log("")

i=38
if(i%3 == 0 && i%5 == 0){
    console.log(i + ": fizzbizz");
}else if(i%3 == 0){
    console.log(i + ": fizz");
} else if(i%5 == 0){
    console.log(i + ": bizz");
} else{
    console.log("not divisible")
}
