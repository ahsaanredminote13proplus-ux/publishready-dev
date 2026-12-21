document.querySelectorAll(".faq-q").forEach(function(btn){
  btn.addEventListener("click",function(){
    var item=btn.parentElement;
    var wasOpen=item.classList.contains("open");
    document.querySelectorAll(".faq-item").forEach(function(i){i.classList.remove("open");i.querySelector(".faq-q").setAttribute("aria-expanded","false");});
    if(!wasOpen){item.classList.add("open");btn.setAttribute("aria-expanded","true");}
  });
});
document.getElementById("year").textContent=new Date().getFullYear();
