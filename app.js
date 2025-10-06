let btn = document.querySelector("button");
let url = "https://dog.ceo/api/breeds/image/random" ;
btn.addEventListener("click" , async() =>{
  let fact = await getFacts();
  // console.log(fact);
  let img = document.querySelector("img");
  img.setAttribute("src" , fact);
})


// let url = "https://catfact.ninja/fact";


async function getFacts() {
  try {
    let res = await axios.get(url);
    return res.data.message;
  } catch (error) {
    console.log("error as = ", error);
    return "NO IMG FOUND"
  }
  
}
 
// getFacts();
// async function getFacts(params) {
//   try{
//     let res = await fetch(url);
//     let data = await res.json();
//     console.log(data.fact);


//     let res1 = await fetch(url);
//     let data1 = await res1.json();
//     console.log(data1.fact);
//   }catch{
//     console.log("error")
//   }
//   console.log("bye bye")
// }
// console.log("necver")
// getFacts();