const loadingScreen = document.getElementById("loadingScreen");
const bookCover = document.getElementById("bookCover");
const startBtn = document.getElementById("startBtn");
const mainPlaylist = document.getElementById("mainPlaylist");
const playlistHome = document.getElementById("playlistHome");
const bookContainer = document.getElementById("bookContainer");
const book = document.getElementById("book");
const bgMusic = document.getElementById("bgMusic");
const flowerContainer = document.getElementById("flowerContainer");
const leftText = document.getElementById("leftText");
const rightText = document.getElementById("rightText");
const leftImage = document.getElementById("leftImage");
const rightImage = document.getElementById("rightImage");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const pageIndicator = document.getElementById("pageIndicator");

let currentSpread = 0;
let currentSong = 0;
let typingInterval = null;



/* ================= LOADING ================= */

window.onload = () => {
setTimeout(() => {
loadingScreen.style.display = "none";
bookCover.style.display = "block";
}, 1500);
};



/* ================= COVER ================= */

bookCover.onclick = () => {
bookCover.style.display = "none";
startBtn.style.display = "block";
mainPlaylist.style.display = "block";
};



/* ================= START ================= */

startBtn.onclick = () => {
startBtn.style.display = "none";
bookContainer.style.display = "block";
mainPlaylist.style.display = "none";
showSpread();
};



/* ================= PLAYLIST ================= */

const songs = [
{ name: "everything u are", file: "lagu3.mp3" },
{ name: "Be alright", file: "lagu4.m4a" },
{ name: "night changes", file: "lagu1.m4a" }
];

songs.forEach((song, index) => {
let div = document.createElement("div");
div.className = "song";
div.innerText = "🎵 " + song.name;

div.onclick = () => {
currentSong = index;
playSong();
startFlowers();
};

playlistHome.appendChild(div);
});

function playSong() {
bgMusic.src = songs[currentSong].file;
bgMusic.play();
}

bgMusic.onended = () => {
currentSong = (currentSong + 1) % songs.length;
playSong();
};



/* ================= FLOWERS ================= */

function startFlowers() {
setInterval(() => {
const flower = document.createElement("div");
flower.className = "flower";
flower.innerHTML = "🌸";
flower.style.left = Math.random() * 100 + "%";
flower.style.animationDuration = 5 + Math.random() * 5 + "s";
flowerContainer.appendChild(flower);
setTimeout(() => flower.remove(), 10000);
}, 300);
}



/* ================= PAGES ================= */

const pages = [

/* ===== SLIDE 1 ===== */
{ text:`Hai kamu yang baca ini...

Gimana kabarnya akhir-akhir ini?
Baik kan harinya?
kalau kurang baik, usaha lagi ya. Gpp kok engga semuanya harus baik sesuai apa yang kita mau. 
tapi kalau harinya baik it's good for you dan aku juga seneng dengernya. 
Hayo hayo gimana puasanya? aman kan nih? wkwk, AWAS MOKELL.`, img:"gambar2.jpg" },

{ text:`Aku nggak tau apa yang lagi kamu alami sekarang...

Tapi aku harap kamu selalu happy,
dan tetap semangat jalanin hari-hari kamu. Walaupun masih belum kayak apa yang kamu mau.` , img:"gambar2.1.jpg" },

/* ===== SLIDE 2 ===== */
{ text:`
    kalau kamu nanya kenapa aku bikin ginian, aku juga enggak tau kenapa.
Aneh ya? I know aku aneh hahaha ૮₍˃̵֊ ˂̵ ₎ა.

Aku engga tau lagi mau ngetik apa sebenernya, binggung tapi mau nulis aja.
aku suka bikin kek gini tapi enggak tau mau ngirim ke siapa.
Sorry ya kalau aku nganggu waktu kamu buat baca tulisan yang enggak penting ini, asek bercanda bercanda.

ih kok kek alay kali ya nulis nya, maap ya kalau enggak jelas, karena yang nulisnya aja enggak jelas. 
Wkwkwk kalau mau stop bacanya gpp kok.` , img:null },

{ text:`
    uppss tapi boong, jangan lah gitu ya ma aku.` , img:"gambar3.jpg" },

/* ===== SLIDE 3 ===== */
{ text:`
    HAYOLOOOOO MASIH DI NEXT KAN... PENASARAN BGTTTTT YA?`, img:"gambar4.jpg" },

{ text:`
    Udahlah bercandanya, sekarang serius nih aku ya.` , img:null },

/* ===== SLIDE 4 ===== */
{ text:`
    Capek ya jadi manusia, aku mau nya jadi mermaid sih, jan sama awas lo. Eh tapi kan engga bisa ya, udah jadi manusia juga ini wkwkwk.
nah mangka dari itukan capek itu wajar, semua yang kita lakuin pasti ngerasa capek, berat banget kalau yang bukan kita mau.

Tapi secapek-capeknya kamu jangan nyerah dong, kejar lagi apa yang kamu mau. Enggak ada yang sia-sia kok di dunia ini. 
Mungkin kita merasa sia-sia, tapi nyatanya di dalam sana ada yang berharga,ada pelajaran yang bisa kita ambil tanpa kita sadari.`, img:null },

{ text:`` , img:"gambar.jpg" },

/* ===== SLIDE 5 ===== */
{ text:`
    Kalau kamu merasa hilang arah, engga jelas tujuannya sekarang ke mana, berhenti dulu ya jangan di lanjut. 
    Tapi jangan berhenti lama-lama juga, kalau lama-lama nanti banyak hal yang harusnya udah kamu coba malah kelewatan.
    
    Jangan nyalahin diri sendiri atas apa yang terjadi di dalam hidup kamu ya. 
    Kamu berharga buat diri kamu sendiri, kalau kamu aja enggak bisa menghargai diri kamu,
    gimana caranya orang lain mau menghargai kamu? harus lebih sayang ke diri sendiri, okyy? janji engga nih? harus janji dulu ya MAKSA POKOKNYA.`, img:null },

{ text:`
    Kalau kamu merasa sendirian..
    Ingat ya, ada yang selalu doain kamu diam-diam, jelas kamu tau itu (ortu kamu). Selalu ada yang liat kamu dari belakang, kamu engga sendiri.
    Mungkin sekarang engga ada yang kamu liat,tapi percaya deh, banyak yang peduli sama kamu. Jangan karena satu orang hidup kamu berantakan.
    Masih ada cahaya terang di depan yang selalu menunggu kamu sampai di bawahnya.` , img:"gambar5.jpg" },

/* ===== SLIDE 6 ===== */
{ text:`
    Pernah denger kalimat "semua manusia itu sama aja?"aku juga suka bilang gitu sih ke orang-orang, tapi emang iya loh.
    bukan soal sifatnya, tapi siklusnya. 

    people come and go itu nyata. Semua orang yang kita sayangi, yang udah lama sama kita, orang tua, temen, semuanya ada masanya. Jangan terlalu mengharap sama manusia, karena manusia juga punya batesnya.
    Pada akhirnya kita bakal sadar, kita tau, yang bener-bener tetap stay itu cuman diri kita sendiri.

    Tapi bukan berarti kamu nya mendem apa yang kamu rasain sendirian, big no ya. Engga kayak gitu. Tetap harus cerita sama orang yang kamu percaya.

    `, img:null },

{ text:`
    Semangat ya...(っᵔ◡ᵔ)っ
     semua orang punya porsinya masing-masing. ada tipekal manusia yang merasa kurang,ada yang merasa lebih dari cukup.
    Dan aku harap kamu tipe yang bisa merasa cukup dengan apa yang kamu punya dan bangga sama diri kamu sendiri, tanpa harus terlihat seperti orang lain.` , img:"gambar6.jpg" },

/* ===== SLIDE 7 ===== */
{ text:`
    Eaaa, gimana-gimana.
    
    sejujurnya aku merasa alay sama ketikan sendiri kalau di bagiin kek gini, aku nunjukin ini enggak ada maksud apa-apa. Aku cuman mau berbagi aja wkwkwk.
    Jangan ilfil sama ketikan aku ya, asek. `, img:null},

{ text:`
    Udah ah, capek mikir kalimatnya. 
    Makasih udah baca.` , img:"gambar7.jpg" }

];



/* ================= TYPE WRITER ================= */

function typeText(text, element, callback) {

clearInterval(typingInterval);
element.textContent = "";

let i = 0;

typingInterval = setInterval(() => {
if (i < text.length) {
element.textContent += text[i];
i++;
} else {
clearInterval(typingInterval);
if (callback) callback();
}
}, 25);

}



/* ================= SHOW SPREAD ================= */

function showSpread() {

clearInterval(typingInterval);

/* kosongkan dulu dua sisi */
leftText.textContent = "";
rightText.textContent = "";
leftImage.style.display = "none";
rightImage.style.display = "none";

let left = pages[currentSpread * 2];
let right = pages[currentSpread * 2 + 1];

/* kiri dulu */
updatePage(left, leftText, leftImage, () => {

/* baru kanan setelah kiri selesai */
updatePage(right, rightText, rightImage);

});

pageIndicator.textContent =
(currentSpread + 1) + "/" + Math.ceil(pages.length / 2);

prevBtn.disabled = currentSpread === 0;
nextBtn.disabled = currentSpread >= Math.ceil(pages.length / 2) - 1;

}



/* ================= UPDATE PAGE ================= */

function updatePage(data, textEl, imgEl, callback) {

if (!data) {
if(callback) callback();
return;
}

if (data.img) {
imgEl.src = data.img;
imgEl.style.display = "block";
}

typeText(data.text, textEl, callback);

}



/* ================= NEXT ================= */

nextBtn.onclick = () => {

if (currentSpread < Math.ceil(pages.length / 2) - 1) {

clearInterval(typingInterval);

book.classList.add("flip-next");

setTimeout(() => {
book.classList.remove("flip-next");
currentSpread++;
showSpread();
}, 600);

}

};



/* ================= PREV ================= */

prevBtn.onclick = () => {

if (currentSpread > 0) {

clearInterval(typingInterval);

book.classList.add("flip-prev");

setTimeout(() => {
book.classList.remove("flip-prev");
currentSpread--;
showSpread();
}, 600);

}

};