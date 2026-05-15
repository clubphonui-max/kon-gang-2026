console.log("Website Kon Gang hoạt động");
<script>

// CLOCK

function updateClock(){

    const now = new Date();

    const time = now.toLocaleTimeString("vi-VN");

    document.getElementById("tvClock").innerHTML = time;
}

setInterval(updateClock,1000);

updateClock();

// COUNTDOWN

const target = new Date("2026-12-20T07:00:00").getTime();

setInterval(()=>{

    const now = new Date().getTime();

    const distance = target - now;

    const d = Math.floor(distance/(1000*60*60*24));

    const h = Math.floor((distance%(1000*60*60*24))/(1000*60*60));

    const m = Math.floor((distance%(1000*60*60))/(1000*60));

    document.getElementById("countdown").innerHTML =
    `⏳ ${d} ngày ${h} giờ ${m} phút`;

},1000);

// DARK MODE

function toggleDarkMode(){

    document.body.classList.toggle("dark-mode");

    localStorage.setItem(
        "darkMode",
        document.body.classList.contains("dark-mode")
    );
}

if(localStorage.getItem("darkMode")==="true"){
    document.body.classList.add("dark-mode");
}

// POPUP

window.onload = ()=>{

    const popup = document.getElementById("popup");

    popup.style.display="block";

    setTimeout(()=>{
        popup.style.display="none";
    },5000);

}

// VISITOR COUNTER

let views = localStorage.getItem("views");

views = views ? parseInt(views)+1 : 1;

localStorage.setItem("views",views);

document.getElementById("visitorCount").innerHTML = views;

// ADMIN LOGIN

function adminLogin(){

    const pass = prompt("Nhập mật khẩu admin");

    if(pass==="123456"){
        alert("Đăng nhập thành công");
    }else{
        alert("Sai mật khẩu");
    }
}

// GOOGLE SHEET API

async function loadMedalTable(){

    const API =
    "https://script.google.com/macros/s/AKfycby8SIRrO3Pe00pYitKVnY3CyRzHhwDmluByUxbb9Adrca68mpYUiBGUvWMTkznOiYtLYw/exec";

    try{

        const res = await fetch(API);

        const data = await res.json();

        let html = "";

        data.forEach(row=>{

            html += `
            <tr>
                <td>${row.name}</td>
                <td>${row.gold}</td>
                <td>${row.silver}</td>
                <td>${row.bronze}</td>
                <td>${row.total}</td>
            </tr>
            `;
        });

        document.getElementById("medalBody").innerHTML = html;

    }catch(e){

        console.log("Chưa kết nối Google Sheet");

    }

}

// loadMedalTable();
function toggleDarkMode(){

    document.body.classList.toggle("dark-mode");

}
if("serviceWorker" in navigator){

navigator.serviceWorker
.register("sw.js");

}
</script>