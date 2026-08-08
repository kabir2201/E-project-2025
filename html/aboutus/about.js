// search
function openSearch(){
  document.getElementById("navbar").style.display="none";
  document.getElementById("searchBar").style.display="flex";
  document.getElementById("searchInput").focus();
}

function closeSearch(){
  document.getElementById("searchBar").style.display="none";
  document.getElementById("navbar").style.display="flex";

  //  mobile menu
  document.getElementById("navMenu").classList.remove("active");
  clearSearch();
}

function clearSearch(){
  document.getElementById("searchInput").value="";
}

function toggleMenu(){
  document.getElementById("navMenu").classList.toggle("active");
}


function counter(id,max,speed){
  let c=0;
  let i=setInterval(()=>{
    c++;
    document.getElementById(id).innerText=c+"+";
    if(c==max) clearInterval(i);
  },speed);
}
counter("users",1200,2);
counter("customers",800,3);
counter("enterprise",150,10);
counter("deployments",2000,1);

window.addEventListener("scroll",()=>{
  document.querySelectorAll(".reveal").forEach(el=>{
    if(el.getBoundingClientRect().top < window.innerHeight-100){
      el.classList.add("active");
    }
  });
});
