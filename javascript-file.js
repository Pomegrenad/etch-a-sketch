const container = document.querySelector("#container");
const btn = document.querySelector("#btn");

btn.onclick = () => {
    let size = prompt("Input a grid size")

};


const createGrid = (a) => {
    for(i=0; i< a; i++){
      let  column = document.createElement("div");
      column.classList.add("column");

      for(j=0; j< a; j++){
        let row = document.createElement("div");
        row.classList.add("row")
      column.appendChild(row);
      row.addEventListener('mouseenter',()=>{
     row.style.background = "blue";

});
      };
      container.appendChild(column);
    };
};


createGrid(16);


