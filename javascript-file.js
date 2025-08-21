const container = document.querySelector("#container");



const createGrid = (row, col) => {

    for(i=0; i< (row*col); i++){
      let squares = document.createElement("div");
      squares.classList.add("squares");
      container.appendChild(squares);
    }
};

createGrid(16, 16);