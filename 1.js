
let count = localStorage.getItem("cartCount") || 0;
document.getElementById("cart-count").innerText = count;
function addToCart() {
    count++;
    document.getElementById("cart-count").innerText = count;
    localStorage.setItem("cartCount", count);
    alert("Product added to cart!");
}

function searchProduct() {
    let input = document
        .querySelector(".search-input")
        .value
        .toLowerCase();
    let boxes = document.querySelectorAll(".box-content");
    boxes.forEach(box => {
        let title = box
            .querySelector("h2")
            .innerText
            .toLowerCase();
        if (title.includes(input)) {
            box.parentElement.style.display = "block";
        } else {
            box.parentElement.style.display = "none";
        }
    });
}
document
.querySelector(".footer-panel1")
.addEventListener("click", () => {
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
});
document
.querySelector(".search-input")
.addEventListener("keypress", function(e){
    if(e.key==="Enter"){
        searchProduct();
    }
});