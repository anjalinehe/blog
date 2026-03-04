const searchBox = document.getElementById("searchBox");
const blogCards = document.querySelectorAll(".blog-card");

searchBox.addEventListener("keyup", function () {
    const searchValue = searchBox.value.toLowerCase();

    blogCards.forEach(function (card) {
        const title = card.querySelector("h3").textContent.toLowerCase();

        if (title.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});