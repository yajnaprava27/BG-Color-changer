const colorSelect = document.getElementById("colorSelect");
const applyBtn = document.getElementById("applyBtn");
const colorName = document.getElementById("colorName");

applyBtn.addEventListener("click", function () {
    const selectedColor = colorSelect.value;

    if (selectedColor === "") {
        alert("Please select a color!");
        return;
    }

    document.body.style.backgroundColor = selectedColor;

    // Show selected color name
    colorName.textContent =
        "Selected Color: " +
        colorSelect.options[colorSelect.selectedIndex].text;
});