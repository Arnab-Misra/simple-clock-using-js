let hrs = document.getElementById('hours');
let min = document.getElementById('mins');
let sec = document.getElementById('secs');


let currentTime = new Date();


setInterval(()=>{
    
    let currentTime = new Date();
    hrs.innerHTML = currentTime.getHours();
    min.innerHTML = currentTime.getMinutes();
    sec.innerHTML= currentTime.getSeconds();
    


},1000);


