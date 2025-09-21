//js file \\ 

//access 
//div access
const inputName = document.querySelector(".input-app-name");
const inputPass = document.querySelector(".password-div");

//main access 
const appName = document.querySelector("#name");
const apppass = document.querySelector("#pass");

//save btn
const saveapp = document.querySelector("#save-btn");

const popup = () =>{
    alert("❌ Submit Your Password & App Name! \n ⚠️ Please check your input!");
}

//add sumbit notification \\
const notification = ()=>{
    alert("Successfully Submitted ✅")
};




//empty pop up
saveapp.addEventListener("click", () => {
    if(appName.value.trim() === "" || apppass.value.trim() === ""){
        popup();
    } else {
        notification();
        afterSave();
    }
});

//Main Logic \\
let count = 1;
const afterSave = () =>{
    const newTrEl = document.createElement("tr");
    const newTdEl1 = document.createElement("td");
    const newTdEl2 = document.createElement("td");
    const newTdEl3 = document.createElement("td");

    newTrEl.appendChild(newTdEl1);
    newTrEl.appendChild(newTdEl2);
    newTrEl.appendChild(newTdEl3);

    newTdEl1.innerText = count++; 
    newTdEl2.innerText = appName.value ;
    newTdEl3.innerText = apppass.value ;

document.querySelector("table tbody").appendChild(newTrEl);
};
// dlt & Edit logic Soon 


