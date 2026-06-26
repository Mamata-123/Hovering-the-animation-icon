const items = document.querySelectorAll(".navigation li");
const indicator = document.querySelector(".indicator");

items.forEach(item=>{
  item.addEventListener("click",()=>{
    items.forEach(i=>i.classList.remove("active"));
    item.classList.add("active");

    document.body.style.background = item.style.getPropertyValue("--clr");
    indicator.style.background = item.style.getPropertyValue("--clr");
  });
});
