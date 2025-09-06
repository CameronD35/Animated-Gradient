setInterval(() => {

    const colorArray = ["darkerblue", "lightblue", "purple1", "purple2", "lightyellow", "darkyellow"];

    const bg = document.querySelector(".spectrum-background");

    for (let i = 0; i < colorArray.length; i++) {
        bg.style.setProperty(`--${colorArray[i]}-x`, `${Math.floor(Math.random() * 101)}%`);
        bg.style.setProperty(`--${colorArray[i]}-y`, `${Math.floor(Math.random() * 101)}%`);
    }

}, 2500)