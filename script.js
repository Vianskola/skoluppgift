// Grundläggande interaktivitet för galleri, meny och formulär
document.addEventListener('DOMContentLoaded',()=>{
// År i footer
document.getElementById('year').textContent = new Date().getFullYear();


// Mobilmeny
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');
navToggle.addEventListener('click',()=> mainNav.classList.toggle('show'));


// Galleri - filter
const filter = document.getElementById('filter');
const galleryGrid = document.getElementById('galleryGrid');
filter.addEventListener('change',()=>{
const val = filter.value;
document.querySelectorAll('#galleryGrid .thumb').forEach(fig=>{
fig.style.display = (val==='all' || fig.dataset.cat===val) ? '' : 'none';
});
});


// Lightbox
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lightboxImg');
const lbCaption = document.getElementById('lightboxCaption');
const closeBtn = document.querySelector('.lightbox-close');


galleryGrid.addEventListener('click',(e)=>{
const fig = e.target.closest('.thumb');
if(!fig) return;
const img = fig.querySelector('img');
lbImg.src = img.src;
lbImg.alt = img.alt;
lbCaption.textContent = fig.querySelector('figcaption').textContent;
lightbox.classList.remove('hidden');
// för tillgänglighet
closeBtn.focus();
});
closeBtn.addEventListener('click',()=>{
lightbox.classList.add('hidden');
});
lightbox.addEventListener('click',(e)=>{ if(e.target===lightbox) lightbox.classList.add('hidden'); });


// Formulär (simulerad POST)
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');
form.addEventListener('submit',(e)=>{
e.preventDefault();
const data = new FormData(form);
// Enkel validering
if(!data.get('name')||!data.get('email')||!data.get('message')){
formMsg.textContent =