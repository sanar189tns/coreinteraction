var container = document.querySelector("#container");

var appearButton = document.querySelector("#appear-button");
var colorButton = document.querySelector("#color-button");
var roundButton = document.querySelector("#round-button");
var starsButton = document.querySelector("#stars-button");
var messageButton = document.querySelector("#message-button");
var resetButton = document.querySelector("#reset-button");

appearButton.style.background = "red";
colorButton.style.background = "orange";
roundButton.style.background = "yellow";
starsButton.style.background = "green";
messageButton.style.background = "blue";
resetButton.style.background = "purple"; 

appearButton.addEventListener("click", function() {
    for (var counter = 0; counter < 50; counter++) {
			var div = document.createElement("div");
			var size = Math.floor(Math.random() * 8) + 2;
			div.style.position = "absolute";
			div.style.left = Math.random() * 90 + "vw";
			div.style.top = Math.random() * 90 + "vh";
			div.style.width = size + "px";
			div.style.height = size + "px";
			div.style.borderRadius = "50%";
			div.style.backgroundColor = "white";
			container.appendChild(div);
		}
    let droplet = new Audio('droplet.m4a');
    droplet.play();
});

colorButton.addEventListener("click", function() {
    container.style.backgroundColor = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;
    let colorChange = new Audio('color-change.m4a');
    colorChange.play();
});

roundButton.addEventListener("click", function() {
    container.style.borderRadius = "50%";
    let round = new Audio('round.m4a');
    round.play();
});

messageButton.addEventListener("click", function() {
    message.style.opacity = "100%";
    message.style.top = '48%';
    message.style.left = '48%';
    message.style.transform = 'translate(-50%, -50%)';
    let typeSound = new Audio('type.m4a');
    typeSound.play();

});

starsButton.addEventListener("click", function() {
    var stars = document.createElement("h2");
    stars.textContent = "✦";
    container.appendChild(stars);
    stars.style.position = "absolute";
    stars.style.left = Math.random() * 90 + "vw";
    stars.style.top = Math.random() * 90 + "vh";
    stars.style.fontSize = Math.floor(Math.random() * 50) + 10 + "px";
    stars.style.color = "white";
    let shine = new Audio('shine.m4a');
    shine.play();
});
const inputBox = document.getElementById('text-input');
  const changetext = document.getElementById('message');

inputBox.addEventListener('input', () => {
    changetext.textContent = inputBox.value;
});

container.addEventListener('mouseenter',function(){
    container.style.rotate = "-180deg";
    message.style.rotate = "-90deg";
});
container.addEventListener('mouseleave',function(){
    container.style.rotate = "0deg";
    message.style.rotate = "0deg";
    message.style.top = "48%"   
    message.style.left = "48%"
});


resetButton.addEventListener("click", function() {
    container.style.backgroundColor = "black";
    container.style.borderRadius = "0";
    container.style.border = "none";
    while (container.firstChild) {
    container.removeChild(container.firstChild);
    }
    let rewind = new Audio('rewind.m4a');
    rewind.play();
});
