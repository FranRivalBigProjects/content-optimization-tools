const res=document.getElementById("res");

function run(){
 let l=+likes.value,v=+views.value;
 if(!l||!v){res.innerText="Enter values";return;}
 res.innerText=`Engagement: ${(l/v*100).toFixed(2)}%`;
}

