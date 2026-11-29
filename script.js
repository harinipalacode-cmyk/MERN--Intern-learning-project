/*let l1 =10
var v1 = "Hi"
const c1 = "10"

console.log(l1)
console.log(c1)
console.log(v1)

v1 = 67
console.log(v1)
var v1 = "Hello"
console.log(v1)

l1 = 56
console.log(l1)


let sum = function(a,b) {
    console.log(a+b);
}

sum(10,20)

let add = (a,b)=>{
   return a+b;
}

let l = add(1,2);
console.log(l)

setTimeout(()=>{
    console.log("Delayed info")
},10000);

console.log("58")


const mypromise = new Promise((resolve,reject)=>{
    let orderplaced = true

    if(orderplaced){
        console.log("Order Successfully")
    }
    else{
        console.log("Order rejected")
    }
});
mypromise.then((result)=>{
    console.log(result)
}).
catch((result)=>{
    console.log(result)
}).finally(()=>{
    console.log("No Orders")
});
*/


/*
async function myfunction(){
    return "Hello"
}

myfunction().then((res)=>{
    console.log(res)
}).finally(()=>{
    console.log("No Orders")
})
*/

/*
async function myfunction(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve("Hello")
        },20000)
    })
}
    */
/*
async function display(){
    console.log("Start")
    let res =  await myfunction()
    console.log(res)
    console.log("End")
}

display()*/

alert("Welcome to Music Status Checker!");

const updateBanner = (message, color) => {
    document.getElementById("banner").innerHTML = message;
    document.getElementById("banner").style.backgroundColor = color;
};

const checkMusic = () => {
    return new Promise((resolve, reject) => {

        updateBanner("Checking Music...", "orange");

        setTimeout(() => {

            let status = Math.random() > 0.5;

            if (status) {
                resolve("Music is Playing 🎵");
            }
            else {
                reject("Music is Offline ❌");
            }

        }, 2000);

    });
};

const checkMusicStatus = () => {

    checkMusic()
        .then((message) => {
            updateBanner(message, "green");
        })
        .catch((message) => {
            updateBanner(message, "red");
        });

};