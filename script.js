const cursor = document.querySelector(".star-cursor");

document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});

document.querySelectorAll("a, button").forEach(item => {

    item.addEventListener("mouseenter", () => {
        cursor.style.color = "#D96B90";   // Pink on hover
        cursor.style.transform = "translate(-50%, -50%) scale(1.5)";
    });

    item.addEventListener("mouseleave", () => {
        cursor.style.color = "#1F3A5F";   // Navy Blue
        cursor.style.transform = "translate(-50%, -50%) scale(1)";
    });

});
const hidden=document.querySelectorAll("section");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

hidden.forEach(el=>{

el.classList.add("hidden");

observer.observe(el);

});
const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(sec=>{

const top=sec.offsetTop-200;

if(pageYOffset>=top){

current=sec.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});
window.addEventListener("scroll",()=>{

const winScroll=document.documentElement.scrollTop;

const height=document.documentElement.scrollHeight-document.documentElement.clientHeight;

document.getElementById("progress").style.width=(winScroll/height)*100+"%";

});
const folders = document.querySelectorAll(".folder");

folders.forEach(folder => {

    const image = folder.querySelector(".folder-img");
    const closeBtn = folder.querySelector(".close-btn");

    // Open folder
    image.addEventListener("click", () => {

        // Close all other folders
        folders.forEach(item => {
            if(item !== folder){
                item.classList.remove("open");
            }
        });

        // Toggle current folder
        folder.classList.toggle("open");

    });

    // Close button
    closeBtn.addEventListener("click", (e) => {

        e.stopPropagation();

        folder.classList.remove("open");

    });

});

// Close folder when clicking outside
document.addEventListener("click", (e) => {

    if(!e.target.closest(".folder")){

        folders.forEach(folder => {
            folder.classList.remove("open");
        });

    }

});
window.addEventListener("load",()=>{

document.body.classList.add("loaded");

});
