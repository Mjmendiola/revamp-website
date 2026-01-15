
// Photo Gallery Slides
function changeImage(element) {
    const mainImage = document.getElementById('galleryMain');
    mainImage.style.opacity = 0;

    setTimeout(() => {
      mainImage.src = element.src;
      mainImage.style.opacity = 1;
    }, 200);
  }


// CONTACT FORM 

function toggleHours() {
  const dropdown = document.getElementById("hoursDropdown");
  const arrow = document.querySelector(".arrow");

  const isOpen = dropdown.style.display === "block";

  dropdown.style.display = isOpen ? "none" : "block";
  arrow.style.transform = isOpen ? "rotate(0deg)" : "rotate(180deg)";
}

