const res=document.getElementById("res");

function run(){
 let v=+views.value,h=+hour.value;
 if(!v||h===undefined){res.innerText="Enter values";return;}
 res.innerText=h>=18&&h<=22?"High engagement time":"Moderate/low engagement";
}

