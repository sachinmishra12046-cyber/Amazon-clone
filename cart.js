let count =
localStorage.getItem("cartCount") || 0;
document.getElementById("total-items")
.innerHTML = count;
function goHome(){
    window.location.href =
    "1.html";
}