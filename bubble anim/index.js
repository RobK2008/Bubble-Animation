const can = document.getElementById("anim_can");
const ctx = can.getContext('2d');

can.width = window.innerWidth;
can.height = window.innerHeight;

document.body.style.margin = "0";
document.body.style.overflow = "hidden";
document.body.style.backgroundColor = "#a7a7a7";

can.style.border = "5px solid black";
can.style.display = "block";

class Bubble {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * can.width; 
        this.y = can.height + Math.random() * 100; 
        this.size = Math.random() * 15 + 5; 
        this.speed = Math.random() * 2 + 1; 
        this.opacity = Math.random() * 0.5 + 0.2; 
        this.color = `rgba(0, 191, 255, ${this.opacity})`; 
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.closePath();
    }

    update() {
        this.y -= this.speed;

        if (this.y + this.size < 0) {
            this.reset();
        }
    }
}

const bubblesArray = [];

for (let i = 0; i < 100; i++) {
    bubblesArray.push(new Bubble());
}

function animate() {
    ctx.clearRect(0, 0, can.width, can.height);

    bubblesArray.forEach(element => {
       element.draw();
       element.update();
    });

    requestAnimationFrame(animate);
}

animate();

window.addEventListener('resize', () => {
    can.width = window.innerWidth;
    can.height = window.innerHeight;
});