const videos = [
  {t:"El Clasico — Real Madrid vs Barcelona",d:"12:45",img:"assents/img/featured-image-el-clasico.jpg"},
  {t:"Yangi Phonk Music",d:"4:10",img:"assents/img/hq720.jpg"},
  {t:"Texnologiya yangiliklari",d:"6:30",img:"assents/img/1739614825_0x0.webp"},
  {t:"Konsta O'zbekistonlik",d:"5:00",img:"assents/img/maxresdefault.jpg"},
  {t:"Messi vs Ronaldo",d:"3:40",img:"assents/img/split-image-of-lionel-messi-and-cristiano-ronaldo-725979.jpg"}
];

const shorts = [
  {t:"Real Madrid ",img:"assents/img/hero-image.webp"},
  {t:"Hazil va kulgu ",img:"assents/img/d93ba9be85808f971c724e4e1dfd9d66.jpg"},
  {t:"Tabiat sayohati ",img:"https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400"},
  {t:"Messi vs Ronaldo ",img:"https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400"},
  {t:"iPhone yangiliklari ",img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"}
];

window.onload = () => {
  showItems(videos, "videos-container", true);
  showItems(shorts, "shorts-container", false);
};

function showItems(list, containerId, isVideo) {
  const container = document.getElementById(containerId);
  if (!container) return; // ID topilmasa chiqmasin


  for (let item of list) {
    let card = document.createElement("div");
    card.className = isVideo ? "video-card" : "short-card";

    // Rasm qismi
    let thumb = document.createElement("div");
    thumb.className = "thumbnail";

    let img = document.createElement("img");
    img.src = item.img;
    img.alt = item.t;
    thumb.appendChild(img);

    // Faqat videolarga davomiylik
    if (isVideo) {
      let dur = document.createElement("div");
      dur.className = "duration";
      dur.textContent = item.d;
      thumb.appendChild(dur);
    }

    // Nom (h3)
    let title = document.createElement("h3");
    title.textContent = item.t;

    // Hammasini birlashtirish
    card.appendChild(thumb);
    card.appendChild(title);
    container.appendChild(card);
  }
}
