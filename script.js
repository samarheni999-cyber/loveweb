const noBtn = document.getElementById("no");

noBtn.addEventListener("mouseover", () => {
    const maxX = window.innerWidth - noBtn.offsetWidth;
    const maxY = window.innerHeight - noBtn.offsetHeight;

    let x = Math.random() * maxX;
    let y = Math.random() * maxY;

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});

function showLove(){
    document.getElementById("message").style.display = "block";
    createHearts();
}

function createHearts(){
    const container = document.getElementById("hearts-container");

    for(let i=0; i<20; i++){
        let heart = document.createElement("div");
        heart.className = "heart";
        heart.innerHTML = "❤️";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.top = window.innerHeight + "px";
        heart.style.fontSize = (10 + Math.random() * 30) + "px";
        container.appendChild(heart);

        // نحذف القلب بعد ما يكمل التحرك
        setTimeout(()=>heart.remove(),2000);
    }
}