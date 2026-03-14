let hours = document.getElementById("hours");
let minutes = document.getElementById("minutes");
let sec = document.getElementById("sec");
let day=document.getElementById("day");
let days=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]
let months=["january","Febraury","March","April","May","June","July","August","September","October","November","December"]
let date1=document.getElementById("dat")
let month=document.getElementById("Month")
let year=document.getElementById("year")
let ampm=document.getElementById("ampm")
let sound=document.querySelector("audio")

setInterval(() => {
    let date = new Date();

    let h = date.getHours();
    h = h > 12 ? h - 12 : h;
    hours.innerHTML = h.toString().padStart(2, "0");
    minutes.innerHTML = date.getMinutes().toString().padStart(2, "0");
    sec.innerHTML = date.getSeconds().toString().padStart(2, "0");
    day.innerHTML=days[date.getDay()]
    date1.innerHTML=date.getDate()
    month.innerHTML=months[date.getMonth()]
    year.innerHTML=date.getFullYear()
    ampm.innerHTML=(date.getHours() > 11) ? "PM" : "AM"
    sound.play()

},1000);