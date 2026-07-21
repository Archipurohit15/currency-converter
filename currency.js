// // const baseUrl="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";
// const baseUrl="https://open.er-api.com/v6/latest/";
// let img=document.querySelector(".dropdown img");
// let text=document.querySelector(".text");
// let btn=document.querySelector("form button");
// let fromCurr=document.querySelector(".from select");
// let toCurr=document.querySelector(".to select");

// dropdown=document.querySelectorAll(".dropdown select");
// for(options of dropdown ){
//     for(codes in countryList){
//         console.log(codes,countryList[codes]);
//         let newOptions=document.createElement("option");
//         newOptions.innerText=codes;
//         newOptions.value=codes;
//         if (options.name === "From" && codes === "USD") {
//             newOptions.selected=true;
//           }
//           if (options.name === "To" && codes === "INR") {
//             newOptions.selected=true;
//           }
//         options.append(newOptions);
//     }
//     options.addEventListener("change",(evt)=>{
//       update(evt.target);
//     })
// }
// const update=(element)=>{
// curCode=element.value;
// currencyCode=countryList[curCode];
// // console.log(currencyCode);
// let newsrc=`https://flagsapi.com/${currencyCode}/flat/64.png`;
// let img= element.parentElement.querySelector("img");
// img.src=newsrc;
// }

// btn.addEventListener("click", async (event)=>{
//   event.preventDefault();
//   let amount=document.querySelector(".enter input");
//   let amtVal=amount.value;
//   console.log(fromCurr.value , toCurr.value);
//   const URL=`${baseUrl}/${fromCurr.value.toLowerCase()}`;
//   let response=await fetch(URL);
//   let data= await response.json();
//   console.log(data);
// })

const baseUrl = "https://api.exchangerate-api.com/v4/latest"; // No API key needed

let img = document.querySelector(".dropdown img");
let text = document.querySelector(".text");
let btn = document.querySelector("form button");
let fromCurr = document.querySelector(".from select");
let toCurr = document.querySelector(".to select");

dropdown = document.querySelectorAll(".dropdown select");

for (let options of dropdown) {
    for (let codes in countryList) {
        let newOptions = document.createElement("option");
        newOptions.innerText = codes;
        newOptions.value = codes;

        if (options.name === "From" && codes === "USD") {
            newOptions.selected = true;
        }
        if (options.name === "To" && codes === "INR") {
            newOptions.selected = true;
        }
        options.append(newOptions);
    }

    options.addEventListener("change", (evt) => {
        update(evt.target);
    });
}

const update = (element) => {
    let curCode = element.value;
    let currencyCode = countryList[curCode];
    let newsrc = `https://flagsapi.com/${currencyCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newsrc;
};

btn.addEventListener("click", async (event) => {
    event.preventDefault();

    let amount = document.querySelector(".enter input").value;
    if (!amount || isNaN(amount) || amount <= 0) {
        text.innerText = "Please enter a valid amount";
        return;
    }

    let fromCurrency = fromCurr.value;
    let toCurrency = toCurr.value;

    const URL = `${baseUrl}/${fromCurrency}`;

    try {
        let response = await fetch(URL);
        let data = await response.json();

        if (data.rates) {
            let exchangeRate = data.rates[toCurrency];
            if (exchangeRate) {
                let convertedAmount = (amount * exchangeRate).toFixed(2);
                text.innerText = `${amount} ${fromCurrency} = ${convertedAmount} ${toCurrency}`;
            } else {
                text.innerText = "Conversion rate not available";
            }
        } else {
            text.innerText = "Error fetching exchange rates";
        }
    } catch (error) {
        console.error("Error fetching exchange rate:", error);
        text.innerText = "Failed to fetch exchange rate";
    }
});
