const burger1 = document.getElementById('burger1');
const nav1 = document.getElementById('nav1');
burger1.addEventListener('click', function() {
    burger1.classList.toggle('active');
    nav1.classList.toggle('active');
});document.addEventListener("DOMContentLoaded",function(){let e=document.querySelector(".fq2");if(!e)return;let t=e.querySelectorAll('[data-toggle="collapse"]');t.forEach(function(e){e.addEventListener("click",function(i){i.preventDefault();let l=e.getAttribute("href").substring(1),n=document.getElementById(l);n&&(t.forEach(function(t){if(t!==e){t.classList.remove("active");let i=t.getAttribute("href").substring(1),l=document.getElementById(i);l&&l.classList.remove("active")}}),e.classList.toggle("active"),n.classList.toggle("active"))})})});