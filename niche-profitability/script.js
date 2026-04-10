const res=document.getElementById("res");

function run(){
 let r=+rpm.value,v=+views.value;
 if(!r||!v){res.innerText="Enter values";return;}
 res.innerText=`Estimated revenue: $${(v/1000*r).toFixed(2)}`;
}

