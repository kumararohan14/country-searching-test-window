let count =0;
// function findVowels(text){
//     let vowels = "aeiouAEIOU"

//     for (let char of text){
//         if(vowels.includes(char)){
//             count++;
//         }
//     }
// }

// let text = "Classic Burger (Large)";

// function check(){
    
//     console.log(text.includes("Bur"));
    
// }
// check();
// let nameList=["saman","kamal","nimal","sunil","amal","bandara"];
// let nuberList = [5,3,8,9,1,2,4];
// let numberList3 =[50,89,93,45]
// let nameList2=[
//     {
//         name:"sunil",
//         id:1
//     },
//     {
//         name:"Kamal",
//         id:1
//     }
// ];

//let data = nameList.push("rohan");

//nameList.shift();
// console.log(nameList.sort());


// console.log(nameList.slice(2,4));

// console.log(nameList.splice(2,6,"s","w","k"));

// let newarray= nuberList.map(number=>number*2);
// console.log(newarray);

//let eveAr=nuberList.filter(number=>number%2==0);
//console.log(eveAr);

//console.log(nuberList.find(num=>num==6));

//console.log(nameList2.find(obj=>obj.name=="sunil"))//return this object in array
// console.log(nuberList.findIndex(data=>data==4));
// console.log()

// console.log(nuberList.concat(numberList3));


// console.log(typeof numberList3.join("-"));




function searchData(){
    let search = document.getElementById("sName").value;
    fetch(`https://restcountries.com/v3.1/name/${search}`)
.then(res=>res.json())
.then(data=>{
    let common= data[0].name.common;
    let official = data[0].name.official;
    let sin = data[0].name.nativeName.sin.official;
    let capital = data[0].capital[0];
    let flags = data[0].flags.png;
    console.log(flags);
    document.getElementById("div1").innerHTML=`
                                                <p>${common}</p>
                                                <p>${official}</p>
                                                <p>${sin}</p>
                                                <p>${capital}</p>
                                                <img src="${flags}" alt="">`

});
 }




