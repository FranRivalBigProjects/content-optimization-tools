const res=document.getElementById("res");

function run(){
 let i=+impressions.value,c=+clicks.value;
 if(!i||!c){res.innerText="Enter values";return;}
 res.innerText=`CTR: ${(c/i*100).toFixed(2)}%`;
}

