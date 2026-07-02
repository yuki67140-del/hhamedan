
        // بخش باز کردن منو  در صورت کلیک بر روی OPEN 
        const menubtn=document.getElementById("menu-btn");
        const nav__links=document.getElementById("nav__links");
        menubtn.addEventListener("click", ()=>{
            nav__links.classList.toggle("open");
        })


        const cards = document.querySelectorAll(".place-card");
const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
},{
    threshold:0.2
});
cards.forEach(card=>observer.observe(card));

window.addEventListener("scroll", () => {
    if(window.scrollY > 100){
        document.body.classList.add("scrolled");
    }else{
        document.body.classList.remove("scrolled");
    }
});

// لودینگ
window.addEventListener("load", ()=>{
    setTimeout(()=>{
        document.getElementById("splash").style.display="none";
    }, 2000);
});


    // توضیحات بیشتر جاذبه های گردشگری
const placesInfo = {

    "غار علیصدر":{
        image:"./images/alisadr.jpg",
        text:"غار علیصدر یکی از بزرگ‌ترین غارهای آبی جهان است. این غار در شهرستان کبودرآهنگ قرار دارد و با قایق‌سواری، قندیل‌های آهکی و آب زلال خود، یکی از مهم‌ترین جاذبه‌های گردشگری ایران محسوب می‌شود."
    },

    "گنبد علویان":{
        image:"./images/alavian.PNG",
        text:"گنبد علویان از شاهکارهای معماری دوره سلجوقی است که به دلیل گچ‌بری‌های بسیار زیبا و معماری منحصربه‌فرد خود شهرت دارد."
    },

    "آرامگاه بوعلی سینا":{
        image:"./images/boali.PNG",
        text:"آرامگاه بوعلی سینا محل دفن دانشمند بزرگ ایرانی است و یکی از نمادهای شهر همدان به شمار می‌رود. در کنار آرامگاه، موزه‌ای از آثار تاریخی نیز قرار دارد."
    },

    "کتیبه‌های گنجنامه":{
        image:"./images/katibe.jpg",
        text:"کتیبه‌های گنجنامه متعلق به دوران داریوش و خشایارشاه هخامنشی هستند و در کنار آبشار زیبای گنجنامه قرار گرفته‌اند."
    },

    "تپه هگمتانه":{
        image:"./images/tape.jpg",
        text:"هگمتانه یکی از قدیمی‌ترین شهرهای ایران و پایتخت مادها بوده است و امروزه از مهم‌ترین محوطه‌های باستان‌شناسی کشور به شمار می‌رود."
    },
    "امامزاده عبدالله": {
    image: "./images/emamzade",
    text: "امامزاده عبدالله یکی از مهم‌ترین اماکن مذهبی استان همدان است که در دامنه کوه الوند قرار دارد. این زیارتگاه علاوه بر ارزش مذهبی، به دلیل طبیعت سرسبز و فضای آرام اطراف خود، هر ساله میزبان زائران و گردشگران بسیاری از سراسر کشور است."
},
"آرامگاه باباطاهر": {
    image: "./images/babataher.PNG",
    text: "آرامگاه باباطاهر، شاعر و عارف نامدار ایرانی، یکی از مشهورترین جاذبه‌های فرهنگی همدان است. بنای امروزی با معماری الهام‌گرفته از هنر ایرانی ساخته شده و در کنار آن سنگ‌نوشته‌ها، اشعار باباطاهر و فضای سرسبز، محیطی آرام و دلنشین برای بازدیدکنندگان فراهم کرده است."
},

"آرامگاه میررضی آرتیمانی": {
    image: "./images/mirreza.PNG",
    text: "آرامگاه میررضی آرتیمانی در شهرستان تویسرکان قرار دارد و محل دفن شاعر و عارف برجسته دوره صفوی است. این بنا با معماری ساده و فضای آرام اطراف خود، یکی از جاذبه‌های فرهنگی و معنوی استان همدان به شمار می‌رود."
},

"سراب گاماسیاب": {
    image: "./images/gamasyab.jpg",
    text: "سراب گاماسیاب در شهرستان نهاوند، یکی از پرآب‌ترین چشمه‌های ایران و سرچشمه رودخانه گاماسیاب است. طبیعت سرسبز، آب زلال و هوای مطبوع این منطقه، آن را به مقصدی محبوب برای طبیعت‌گردان تبدیل کرده است."
},

"سراب فارسبان": {
    image: "./images/farsban.PNG",
    text: "سراب فارسبان یکی از زیباترین جاذبه‌های طبیعی شهرستان نهاوند است. این منطقه با چشمه‌های زلال، فضای سرسبز، درختان بلند و آب‌وهوای دلپذیر، مکانی مناسب برای استراحت، گردش و پیک‌نیک خانوادگی محسوب می‌شود."
},

"بام ملایر": {
    image: "./images/bammalayer.PNG",
    text: "بام ملایر یکی از محبوب‌ترین مناطق تفریحی شهر ملایر است که چشم‌اندازی زیبا از شهر و طبیعت اطراف را در اختیار بازدیدکنندگان قرار می‌دهد. امکانات رفاهی، فضای سبز و نورپردازی شبانه، این مکان را به یکی از بهترین تفرجگاه‌های استان همدان تبدیل کرده است."
}

};

const modal=document.getElementById("modal");
const modalTitle=document.getElementById("modal-title");
const modalText=document.getElementById("modal-text");
const modalImg=document.getElementById("modal-img");

document.querySelectorAll(".place-card").forEach(card=>{

    const btn=card.querySelector(".btn");

    btn.addEventListener("click",(e)=>{

        e.stopPropagation();

        const title=card.querySelector("h3").innerText;
        modalTitle.innerText=title;
        modalText.innerText=placesInfo[title].text;
        modalImg.src=placesInfo[title].image;
        modal.classList.add("active");
    });
});

document.querySelector(".close").onclick=()=>{
    modal.classList.remove("active");
}

modal.onclick=(e)=>{
    if(e.target==modal){
        modal.classList.remove("active");
    }
}

//  دکمه همدان همسفر
const chatBtn=document.getElementById("chatBtn");
const chatBox=document.getElementById("chatBox");
chatBtn.onclick=()=>{
    if(chatBox.style.display=="block"){
        chatBox.style.display="none";
    }else{
        chatBox.style.display="block";
    }
}
function showAnswer(type){
const body=document.getElementById("chatBody");
let answer="";

if(type=="history"){
answer="🏛 پیشنهاد من:<br><br>آرامگاه بوعلی<br>هگمتانه<br>گنجنامه";
    }

if(type=="nature"){
answer="🌳 پیشنهاد من:<br><br>غار علیصدر<br>سراب گاماسیاب<br>سراب فارسبان";
}

if(type=="food"){
answer="🍽 غذاهای محلی:<br><br>آش سماق<br>آبگوشت بزباش<br>کباب سرداشی";
}

if(type=="photo"){
answer="📸 بهترین مکان‌ها:<br><br>گنجنامه<br>باباطاهر<br>سراب گاماسیاب ";
}

body.innerHTML+=`
<div class="bot">
${answer}
</div>
`;
body.scrollTop=body.scrollHeight;
}

// برنامه ریز
const openBtn = document.getElementById("openPlannerBtn");
const planner = document.getElementById("planner");
const closeBtn = document.getElementById("closePlanner");

const makePlan = document.getElementById("makePlan");
const result = document.getElementById("result");

openBtn.onclick = () => {
    planner.style.display = "flex";
};

closeBtn.onclick = () => {
    planner.style.display = "none";
};

makePlan.onclick = () => {
    const time = document.getElementById("time").value;
    const type = document.getElementById("type").value;
    let plan = "";

    // ۲ ساعت
    if(time === "2h" && type === "history"){
        plan = `
         برنامه ۲ ساعته تاریخی:<br><br>
        🏛 آرامگاه بوعلی<br>
        `;
    }

    if(time === "2h" && type === "nature"){
        plan = `
        🗓 برنامه ۲ ساعته طبیعی:<br><br>
        🌳 گنجنامه<br>
        `;
    }

        if(time === "2h" && type === "photo"){
        plan = `
        📸 گنجنامه<br>
        `;
    }

                if(time === "2h" && type === "family"){
        plan = `
        🗓 برنامه خانوادگی:<br><br>
        گنجنامه<br>
        پارک‌ها و فضای شهری
        `;
    }

    // نصف روز
    if(time === "half" && type === "history"){
        plan = `
         برنامه نصف روز:<br><br>
        🏛 هگمتانه<br>
        🏛 باباطاهر<br>
        🍽 ناهار سنتی
        `;
    }

    if(time === "half" && type === "nature"){
        plan = `
         برنامه نصف روز طبیعت:<br><br>
        🌊 سراب گاماسیاب<br>
        🌿 استراحت در طبیعت
        `;
    }

    
     if(time === "half" && type === "family"){
        plan = `
        بام ملایر<br>
        گنجنامه<br>
        `;
    }

        if(time === "half" && type === "photo"){
        plan = `
         بهترین لوکیشن عکاسی:<br><br>
        📸 گنجنامه<br>
        📸 باباطاهر
        `;
    }

    // یک روز 
    if(time === "full" && type === "history"){
        plan = `
         برنامه یک روز تاریخی:<br><br>
        🏛 ظهر: هگمتانه<br>
        🏛 عصر: گنبد علویان<br>
        🌙 شب: باباطاهر
        `;
    }

    if(time === "full" && type === "nature"){
        plan = `
         برنامه یک روز طبیعت:<br><br>
        🌅 صبح: غار علیصدر<br>
        🌳 ظهر: گنجنامه<br>
        `;
    }

   if(time === "full" && type=== "family"){
        plan = `
         برنامه خانوادگی:<br><br>
        بام ملایر<br>
        گنجنامه<br>
        پارک‌ها و فضای شهری
        `;
    }

    if(time === "full" && type=== "photo"){
        plan = `
         بهترین لوکیشن عکاسی:<br><br>
        📸 گنجنامه<br>
        سراب گاماسیاب<br>
        📸 باباطاهر
        `;
    }
    result.innerHTML = plan;
};

// نقشه

const map = L.map('map').setView([34.798, 48.514], 12);

// نقشه اصلی
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
}).addTo(map);


const places = [

   {
        name: "غار علیصدر",
        coords: [34.8065, 48.5246],
        desc: "بزرگ‌ترین غار آبی جهان"
    },
    {
        name: "گنجنامه",
        coords: [34.7820, 48.4793],
        desc: "کتیبه‌های تاریخی هخامنشی"
    },
    {
        name: "هگمتانه",
        coords: [34.7987, 48.5169],
        desc: "شهر باستانی هگمتانه"
    },
    {
        name: "بام ملایر",
        coords: [34.2960, 48.8230],
        desc: "چشم‌انداز زیبای شهر"
    },
    {
        name: "آرامگاه بوعلی سینا",
        coords: [34.7981, 48.5146],
        desc: "نماد علمی و تاریخی همدان"
    },
    {
        name: "باباطاهر",
        coords: [34.7989, 48.5132],
        desc: "آرامگاه شاعر معروف ایرانی"
    },


    {
        name: "گنبد علویان",
        coords: [34.8016, 48.5162],
        desc: "اثر تاریخی دوره سلجوقیان"
    },
    {
        name: "امامزاده عبدالله",
        coords: [34.7785, 48.4890],
        desc: "زیارتگاه مذهبی در دامنه الوند"
    },
    {
        name: "سراب گاماسیاب",
        coords: [34.1890, 48.3770],
        desc: "یکی از پرآب‌ترین چشمه‌های ایران (نهاوند)"
    },
    {
        name: "سراب فارسبان",
        coords: [34.1830, 48.3900],
        desc: "منطقه طبیعی و آرامش‌بخش (نهاوند)"
    },
    {
        name: "آرامگاه میررضی آرتیمانی",
        coords: [34.5480, 48.4450],
        desc: "شاعر و عارف دوره صفوی (تویسرکان)"
    }
];


places.forEach(place => {
    L.marker(place.coords)
        .addTo(map)
        .bindPopup(`
            <b>${place.name}</b><br>
            ${place.desc}
        `);
});

// نظردهی
     let comments = JSON.parse(localStorage.getItem("comments")) || [];

showComments();

function addComment(){

    let name = document.getElementById("name").value;
    let comment = document.getElementById("comment").value;

    if(name.trim()=="" || comment.trim()==""){
        alert("لطفاً همه فیلدها را پر کنید.");
        return;
    }

    comments.push({
        name:name,
        comment:comment
    });

    localStorage.setItem("comments",JSON.stringify(comments));

    document.getElementById("name").value="";
    document.getElementById("comment").value="";

    showComments();
}

function showComments(){

    let box=document.getElementById("comments");
    box.innerHTML="";

    comments.forEach((item,index)=>{

        box.innerHTML+=`
        <div class="comment">
            <h4>${item.name}</h4>
            <p>${item.comment}</p>

            <button onclick="deleteComment(${index})">
                حذف
            </button>
        </div>
        `;
    });
}
function deleteComment(index){

    comments.splice(index,1);
    localStorage.setItem("comments",JSON.stringify(comments));
    showComments();
}
console.log(JSON.parse(localStorage.getItem("comments")));

//  داشبورد تعداد جاذبه و نظرات 
function updateDashboard(){
    // تعداد جاذبه‌ها
    const totalPlaces = document.querySelectorAll(".place-card").length;
    document.getElementById("totalPlaces").innerText = totalPlaces;

    // تعداد نظرات
    let comments = JSON.parse(localStorage.getItem("comments")) || [];
    document.getElementById("totalComments").innerText = comments.length;

    
}

updateDashboard();

