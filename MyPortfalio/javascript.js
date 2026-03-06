function toggleMenu(){
    let menu = document.getElementById("sideMenu");
    let overlay = document.getElementById("overlay");
    if(menu.style.width === "250px"){
        menu.style.width = "0";
        overlay.style.display = "none";
    }
    else{
        menu.style.width="250px";
        overlay.style.display="block"
    }
}
function closeMenu(){
    document.getElementById("sideMenu").style.width="0";
    document.getElementById("overlay").style.display="none"
}