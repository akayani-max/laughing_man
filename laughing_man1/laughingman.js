const SQUARE_COUNT = 3;
const TIMER_SPEED = 100;
const SPEED = 2;
const firstSquare = document.querySelector("#square")

function getColor(){
    return "rgb("+ Math.floor(Math.random()*256) + "," +
    Math.floor(Math.random()*256) + "," +
    Math.floor(Math.random()*256) + ")";
}

firstSquare.addEventListener("mouseover",()=>{
    firstSquare.style.backgroundColor = getColor();
})
firstSquare.style.left = "225px";
firstSquare.style.top = "175px";

firstSquare.addEventListener("click",()=>{
    alert("OMG YOU CLICKED ME");
});


let box = document.querySelector("#box");
for(let i = 0;i<SQUARE_COUNT;i++){
    let square = document.createElement("img")
    square.src="laughing_man (4).jpg"
    square.alt="Catch the laughing man";
    square.className = "square";
    square.style.left = "225px";
    square.style.top = "175px";
    
    square.addEventListener("mouseover",()=>{
    square.src = "orochimaru_50x50.jpg";
});
square.addEventListener("mouseout", ()=>{
    square.src = "laughing_man (4).jpg"
});
    box.appendChild(square);
}

Array.from(box.children).forEach(
    (element) =>{
        let dx = SPEED *(Math.random()*2-1);
        let dy = SPEED *(Math.random()*2-1);
        let x = parseInt(element.style.left);
        let y = parseInt(element.style.top);
        setInterval(() =>{
            if(x<=0 || x >=450){
                dx *=-1;
                x = Math.max(0,Math.min(x, 450))
                element.style.borderColor = getColor();
                element.style.backgroundColor = getColor();
            }
            if(y<=0 || y>=350){
                dy *=-1;
                y = Math.max(0, Math.min(y, 350))
                element.style.borderColor = getColor();
                element.style.backgroundColor = getColor();

            }
            x = x+dx;
            y = y+dy;
            element.style.left = x+"px";
            element.style.top = y+"px";
        },TIMER_SPEED);
    }
);