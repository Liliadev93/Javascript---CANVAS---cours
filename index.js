const canvas = document.getElementById("art");
//console.log(canvas);
const ctx = canvas.getContext("2d");

// 2eme : pour connaitre la position de la souris dans le canvas / on va pouvoir la reutiliser et dans mousedown et dans mousemove
// 3eme : si on log rect et ....*
function getMousePos(e) {
    const rect = canvas.getBoundingClientRect(); // permet dʼobtenir les dimensions du canvas
    //4eme: pour savoir exactement la position du canva dans la page / on retourne un objet avec la position de x et y
    return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
    };
}

//6eme : il faut dʼabord quʼil sache où est la souris puis tu me dessine ligne (avec lineTo et stroke)
function mouseMove(e) {
    const mousePos = getMousePos(e);
    ctx.lineTo(mousePos.x, mousePos.y);
    ctx.stroke();
    ctx.strokeStyle = "salmon"; //on peut mettre une variable color quʼon recup dans un input a la place de salmon pour que lʼutilisateur puisse choisir sa couleur
    ctx.lineWidth = 10; // pareil ici avec lineWeight
}

// 1er : evenement quand on appuie sur la souris / on se recup les données de la souri et on commence avec beginPath (qui prepare le chemin) et moveTo
//mousedown prepare juste la position de la souri , avant de dessiner
canvas.addEventListener("mousedown", (e) => {
    e.preventDefault(); //comportement par defaut annulé
    // *.... et si ecrit la function getMousePos(e) ici et quʼon mouse down dans le canva on a toutes les infos du canva et notamment la position de la souris
    const mousePos = getMousePos(e); //donc mousePos cʼest lʼobjet qui retourne la position de la souri x et y
    ctx.beginPath(); // tu commences a te preparer a dessiner
    ctx.moveTo(mousePos.x, mousePos.y); //valeurs dynamiques

    //5eme : evenement quand la souri bouge se met dans levenement mousedown car cʼest uniquement quand on clique sur la souris quʼil se déclenche
    canvas.addEventListener("mousemove", mouseMove); //on lui passe la fonction mouseMouse

    //7eme : pour arreter levenement quand on déclick
    canvas.addEventListener("mouseup", () => {
        canvas.removeEventListener("mousemove", mouseMove);
    });
});

// parametre du boutton reset
reset.addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});
