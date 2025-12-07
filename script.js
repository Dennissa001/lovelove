/* Lluvia de corazones */
function createHeart() {
const heart = document.createElement('div');
heart.classList.add('heart');
heart.innerText = '❤';
heart.style.left = Math.random() * 100 + 'vw';
heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
document.body.appendChild(heart);
setTimeout(() => heart.remove(), 5000);
}
setInterval(createHeart, 200);


/* Slider */
let index = 0;
const images = [
'img/foto1.jpg',
'img/foto2.jpg',
'img/foto3.jpg'
];
function nextImg() {
index = (index + 1) % images.length;
document.getElementById('slide').src = images[index];
}
function prevImg() {
index = (index - 1 + images.length) % images.length;
document.getElementById('slide').src = images[index];
}


/* Telaraña-corazón */
const heartWeb = [
[75,10],[100,20],[130,50],[110,90],[75,140],[40,90],[20,50],[50,20]
];
heartWeb.forEach((p,i)=>{
const d=document.createElement('div');
d.classList.add('dot');
d.style.left=p[0]+'px';
d.style.top=p[1]+'px';
d.style.animationDelay = (i*0.2)+'s';
document.getElementById('web-heart').appendChild(d);
});