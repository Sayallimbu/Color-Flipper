const body = document.querySelector("body");
function grenenscolor(){
    body.style.backgroundColor = "green"
}
function redscolor(){
    body.style.backgroundColor = "red"
}

function yellowscolor(){
    body.style.backgroundColor = "yellow"
}

function randomcolor(){
   const red = Math.round(Math.random()* 255 )
     const green = Math.round(Math.random()* 255 )
       const yellow = Math.round(Math.random()* 255 )
       const color = `rgb(${red}, ${yellow},${green})`
     body.style.backgroundColor = color;
   
}
  


const color = `rgba(${red}, ${yellow}, ${green})`