const filter = document.querySelector(".filter");
const filterList = document.querySelector("ul");

filter.addEventListener("click", toggle);

function toggle() {
  filterList.classList.toggle("filter-open");
}



console.log('hello')