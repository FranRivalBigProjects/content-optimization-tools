const res=document.getElementById("res");

function run(){
 let s=+subs.value,c=+ctr.value;
 if(!s||!c){res.innerText="Enter values";return;}
 res.innerText=`Predicted views: ${Math.floor(s*(c/100))}`;
}

