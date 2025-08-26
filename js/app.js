
let addB = document.getElementById("addB");
let removeB = document.getElementById("removeB");
let listB = document.getElementById("listB");

 addB.addEventListener("click", () => {
      let li = document.createElement("li");
      li.textContent = "New Item";
      listB.appendChild(li);
    });

    removeB.addEventListener("click", () => {
      if (listB.lastChild) {
        listB.removeChild(listB.lastChild);
      }
    });