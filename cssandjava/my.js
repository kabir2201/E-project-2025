  //  slides
let slides = document.querySelectorAll('.slides');
let index = 0;

setInterval(() => {
  slides[index].classList.remove('active');
  index = (index + 1) % slides.length;
  slides[index].classList.add('active');
}, 4000);


//  sortbar
const select = document.getElementById("sortSelect");
const grid = document.getElementById("productGrid");

select.addEventListener("change", () => {
  const links = Array.from(grid.children);

  let sorted = links.sort((a, b) => {
    const cardA = a.querySelector(".product-card");
    const cardB = b.querySelector(".product-card");

    if (select.value === "low-high") {
      return cardA.dataset.price - cardB.dataset.price;
    }

    if (select.value === "high-low") {
      return cardB.dataset.price - cardA.dataset.price;
    }

    if (select.value === "popular") {
      return cardB.dataset.popular - cardA.dataset.popular;
    }

    if (select.value === "latest") {
      return new Date(cardB.dataset.date) - new Date(cardA.dataset.date);
    }
  });

  grid.innerHTML = "";
  sorted.forEach(link => grid.appendChild(link));
});


// SEARCH BAR 

function openSearch() {
  document.getElementById("navbar").style.display = "none";
  document.getElementById("searchBar").style.display = "flex";
  document.getElementById("searchInput").focus();
}

function closeSearch() {
  document.getElementById("searchBar").style.display = "none";
  document.getElementById("navbar").style.display = "flex";

  //  menu 
  document.getElementById("navMenu").classList.remove("active");
  clearSearch();
}

function toggleMenu() {
  document.getElementById("navMenu").classList.toggle("active");
}

// PRODUCT SEARCH

const searchInput = document.getElementById("searchInput");
const productLinks = document.querySelectorAll(".product-link");

searchInput.addEventListener("keyup", function () {
  const value = searchInput.value.toLowerCase().trim();

  productLinks.forEach(link => {
    const card = link.querySelector(".product-card");

    const title = card.querySelector("h2")?.innerText.toLowerCase() || "";
    const model = card.querySelector(".model")?.innerText.toLowerCase() || "";
    const desc  = card.querySelector(".desc")?.innerText.toLowerCase() || "";

    if (
      title.includes(value) ||
      model.includes(value) ||
      desc.includes(value)
    ) {
      link.style.display = "block";
    } else {
      link.style.display = "none";
    }
  });
});

// CLEAR SEARCH 

function clearSearch() {
  searchInput.value = "";
  productLinks.forEach(link => {
    link.style.display = "block";
  });
}







const comproducts = [
  {
    name:"WD Blue PC Mobile Hard Drive - 500GB",
    price:"$149.99",
    brand:"oceanGate",
    capacity:"500GB",
    img:"harddrive11.webp",
    desc:"Reliable 500GB hard drive built for everyday laptop and mobile computing."
  },
  {
    name:"My Passport Ultra, 20th Anniversary Hard drive Edition",
    price:"$104.99",
    brand:"Seagate",
    capacity:"2 TB",
    img:"harddrive1.webp",
    desc:"Portable 2TB hard drive designed for secure backups and daily storage."
  },
  {
    name:"My Passport, Works with USB-C™ - 2TB (Silicon Grey)",
    price:"$99.99",
    brand:"oceanGate",
    capacity:"2TB",
    img:"harddrive2.webp",
    desc:"Slim 2TB portable drive perfect for travel, creativity, and backups."
  },
  {
    name:"My Passport - 1TB (Sky)",
    price:"$84.99",
    brand:"Seagate",
    capacity:"1TB",
    img:"harddrive3.webp",
    desc:"Trusted 1TB portable storage offering durability and smooth performance."
  },
  {
    name:"G-DRIVE ArmorATD - 1TB",
    price:"$109.99",
    brand:"SeaGate",
    capacity:"1TB",
    img:"harddrive4.webp",
    desc:"Rugged 1TB portable drive built to protect data in harsh conditions."
  },
  {
    name:"My Book - 4TB",
    price:"$129.99",
    brand:"oceanGate",
    capacity:"4TB",
    img:"harddrive5.webp",
    desc:"Dependable 4TB desktop storage for organizing and protecting files."
  },
  {
    name:"WD Gold Enterprise Class SATA HDD - 2TB",
    price:"$229.99",
    brand:"oceanGate",
    capacity:"2TB",
    img:"datacenter1.webp",
    desc:"Enterprise-grade 2TB HDD delivering fast 7200 RPM performance."
  },
  {
    name:"Ultrastar DC HC310 - 30TB",
    price:"$879.99",
    brand:"SeaGate",
    capacity:"30TB",
    img:"datacenter2.webp",
    desc:"High-capacity 30TB enterprise HDD built for data centers."
  },
  {
    name:"Ultrastar DC HC590 Data Center Hard Drive - 24TB",
    price:"$574.99",
    brand:"oceanGate",
    capacity:"24TB",
    img:"datacenter3.webp",
    desc:"24TB data center HDD offering high performance and reliability."
  },
  {
    name:"Ultrastar DC HC550 - 14TB",
    price:"$389.99",
    brand:"SeaGate",
    capacity:"14TB",
    img:"datacenter4.webp",
    desc:"Reliable 14TB HDD designed for continuous enterprise workloads."
  },
  {
    name:"Ultrastar DC HC550 - 16TB",
    price:"$499.99",
    brand:"oceanGate",
    capacity:"16TB",
    img:"datacenter5.webp",
    desc:"16TB enterprise HDD delivering speed and long-term durability."
  },
  {
    name:"Ultrastar DC HC310 - 4TB",
    price:"$129.99",
    brand:"SeaGate",
    capacity:"4TB",
    img:"datacenter6.webp",
    desc:"Durable 4TB enterprise HDD for demanding data environments."
  },
  {
    name:"WD Red Pro NAS Hard Drive",
    price:"$149.99",
    brand:"SeaGate",
    capacity:"2TB",
    img:"nas6.webp",
    desc:"High-performance NAS drive built for 24/7 RAID systems."
  },
  {
    name:"My Cloud Pro Series PR4100 - 64TB",
    price:"$250",
    brand:"oceanGate",
    capacity:"Up to 64TB (4 x 16TB Drives)",
    img:"nas1.webp",
    desc:"Professional 4-bay NAS with fast performance and data protection."
  },
  {
    name:"My Cloud Home - 2TB",
    price:"$350",
    brand:"SeaGate",
    capacity:"0TB (Empty, User-Install Drives)",
    img:"nas2.webp",
    desc:"Personal cloud storage for easy access, backup, and sharing."
  },
  {
    name:"My Cloud Expert Series EX2 Ultra - 0TB",
    price:"$100",
    brand:"SeaGate",
    capacity:"0TB (Empty, User-Install Drives)",
    img:"nas3.webp",
    desc:"Compact dual-bay NAS for centralized storage and backups."
  },
  {
    name:"WD Red Plus Internal HDD 3.5 - 8TB",
    price:"$214.99",
    brand:"oceanGate",
    capacity:"8TB",
    img:"nas4.webp",
    desc:"Reliable 8TB NAS drive optimized for RAID environments."
  },
  {
    name:"Clearance- WD Red Pro NAS Hard Drive - 20TB",
    price:"$1000",
    brand:"oceanGate",
    capacity:"20TB",
    img:"nas5.webp",
    desc:"High-capacity 20TB NAS drive built for heavy workloads."
  },
  {
    name:"WD Purple Pro Smart Video Hard Drive - 8TB",
    price:"$229.99",
    brand:"oceanGate",
    capacity:"8TB",
    img:"Surveillance1.webp",
    desc:"8TB surveillance HDD designed for smooth 24/7 recording."
  },
  {
    name:"WD Purple Pro Smart Video Hard Drive - 10TB",
    price:"$269.99",
    brand:"oceanGate",
    capacity:"10TB",
    img:"Surveillance2.webp",
    desc:"10TB surveillance hard drive for continuous video capture."
  },
  {
    name:"WD Purple Pro Smart Video Hard Drive - 12TB",
    price:"$299.99",
    brand:"oceanGate",
    capacity:"12TB",
    img:"Surveillance3.webp",
    desc:"12TB enterprise surveillance HDD supporting AI analytics."
  },
  {
    name:"WD Purple Pro Smart Video Hard Drive - 18TB",
    price:"$329.99",
    brand:"oceanGate",
    capacity:"18TB",
    img:"Surveillance5.webp",
    desc:"18TB surveillance drive supporting large camera systems."
  },
  {
    name:"WD Purple Pro Smart Video Hard Drive - 24TB",
    price:"$499.99",
    brand:"oceanGate",
    capacity:"24TB",
    img:"Surveillance6.webp",
    desc:"24TB AI-ready surveillance HDD for advanced analytics."
  },
  {
    name:"WD_BLACK 3.5-Inch Gaming Hard Drive - 500GB",
    price:"$99",
    brand:"SeaGate",
    capacity:"500GB",
    img:"game1.webp",
    desc:"High-performance gaming hard drive for smooth gameplay."
  },
  {
    name:"WD_BLACK P10 Game Drive - 2TB (Black)",
    price:"$69.99",
    brand:"SeaGate",
    capacity:"2TB",
    img:"game2.webp",
    desc:"Portable 2TB gaming drive for console and PC."
  },
  {
    name:"WD_BLACK D10 Game Drive - 8TB",
    price:"$209.99",
    brand:"SeaGate",
    capacity:"8TB",
    img:"game3.webp",
    desc:"8TB gaming drive for storing large game libraries."
  },
  {
    name:"WD_BLACK™ Call of Duty® Special Game Drive - 2TB",
    price:"$79.99",
    brand:"SeaGate",
    capacity:"2TB",
    img:"game4.webp",
    desc:"Limited-edition 2TB gaming drive for COD fans."
  },
  {
    name:"WD_BLACK D10 Game Drive for Xbox - 16TB",
    price:"$319.99",
    brand:"SeaGate",
    capacity:"16TB",
    img:"game5.webp",
    desc:"Massive 16TB Xbox game drive supporting up to 300 games."
  },
  {
    name:"WD_BLACK D10 Game Drive for Xbox - 12TB",
    price:"$99.99",
    brand:"SeaGate",
    capacity:"12TB",
    img:"game6.webp",
    desc:"12TB Xbox game drive with fast and reliable storage."
  },
  {
    name:"My Book Duo - 16TB",
    price:"$509.99",
    brand:"oceanGate",
    capacity:"16TB",
    img:"raid1.webp",
    desc:"Powerful 16TB desktop RAID storage for data protection."
  },
  {
    name:"G-RAID SHUTTLE 4 - 24TB",
    price:"$2,669.99",
    brand:"oceanGate",
    capacity:"24TB",
    img:"raid2.webp",
    desc:"High-performance RAID storage for creative professionals."
  },
  {
    name:"G-RAID SHUTTLE 8 - 48TB",
    price:"$4,334.99",
    brand:"oceanGate",
    capacity:"48TB",
    img:"raid3.webp",
    desc:"Ultra-high capacity RAID solution with speed and reliability."
  },
  {
    name:"QNAP TS-264 2-Bay High-Performance Desktop NAS",
    price:"$439.00",
    brand:"oceanGate",
    capacity:"-",
    img:"raid4.webp",
    desc:"High-performance 2-bay NAS for home and office use."
  },
  {
    name:"G-RAID PROJECT 2 - 16TB (Space Gray)",
    price:"$934.99",
    brand:"oceanGate",
    capacity:"16TB",
    img:"raid5.webp",
    desc:"Stylish 16TB RAID drive built for creative workflows."
  },
  {
    name:"My Cloud Pro Series PR4100 - 0tb",
    price:"$1000.99",
    brand:"oceanGate",
    capacity:"Diskless (Up to 64TB Supported)",
    img:"raid6.webp",
    desc:"Professional diskless NAS supporting expandable storage."
  }
];

const p1 = document.getElementById("p1");
const p2 = document.getElementById("p2");

comproducts.forEach((p,i)=>{
  p1.innerHTML += `<option value="${i}">${p.name}</option>`;
  p2.innerHTML += `<option value="${i}">${p.name}</option>`;
});

function render(index, side){
  document.getElementById("img"+side).src = comproducts[index].img;
  document.getElementById("price"+side).innerText = comproducts[index].price;
  document.getElementById("desc"+side).innerText = comproducts[index].desc;
  document.getElementById("brand"+side).innerText = comproducts[index].brand;
  document.getElementById("cap"+side).innerText = comproducts[index].capacity;
}

p1.onchange = () => render(p1.value,1);
p2.onchange = () => render(p2.value,2);

render(0,1);
render(1,2);




    function filterGallery(category,btn){
let items=document.querySelectorAll('.gallery-item');
let buttons=document.querySelectorAll('.filter-btn');

buttons.forEach(btn =>btn.classList.remove ('active'));
btn.classList.add('active')

items.forEach(item=>{
    if(category=== 'all' ||item.classList.contains( category)
 ){
        item.style. display="block"
    }else{
        item.style. display="none"
    }
})
    }
filterGallery('all',document.querySelector('.filter-btn'));


