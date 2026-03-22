let nextDom = document.getElementById("next");
let prevDom = document.getElementById("prev");
let carouselDom = document.querySelector(".carousel");
let listItemDom = document.querySelector(".carousel .list");
let thumbnailDom = document.querySelector(".carousel .thumbnail");

nextDom.onclick = function () {
  showSlider("next");
};

prevDom.onclick = function () {
  showSlider("prev");
};

let timeRunning = 400;
let timeAutoNext = 7000;
let runTimeOut;
let runAutoRun = setTimeout(() => {
  nextDom.onclick();
}, timeAutoNext);

function showSlider(type) {
  let itemSlider = document.querySelectorAll(".carousel .list .item");
  let itemThumbnail = document.querySelectorAll(".carousel .thumbnail .item");

  if (type === "next") {
    listItemDom.appendChild(itemSlider[0]);
    thumbnailDom.appendChild(itemThumbnail[0]);
    carouselDom.classList.add("next");
  } else {
    let positionLastItem = itemSlider.length - 1;
    listItemDom.prepend(itemSlider[positionLastItem]);
    thumbnailDom.prepend(itemThumbnail[positionLastItem]);
    carouselDom.classList.add("prev");
  }

  clearTimeout(runTimeOut);
  runTimeOut = setTimeout(() => {
    carouselDom.classList.remove("next");
    carouselDom.classList.remove("prev");
  }, timeRunning);

  clearTimeout(runAutoRun);
  runAutoRun = setTimeout(() => {
    nextDom.onclick();
  }, timeAutoNext);
}
 document.addEventListener("DOMContentLoaded", function() {

    // --- Get all the elements we need ---
    const modal = document.getElementById("characterModal");
    
    // Check if the modal element actually exists
    if (modal) {
      const seeMoreBtns = document.querySelectorAll(".see-more-btn");
      const closeBtn = document.querySelector(".close-btn");
      const modalName = document.getElementById("modal-name");
      const modalHouse = document.getElementById("modal-house");
      const modalWand = document.getElementById("modal-wand");
      const modalDesc = document.getElementById("modal-desc");

      // --- Create the function that opens the modal ---
      function openModal(event) {
        const button = event.currentTarget; 

        // 1. Get the data from the button's data-* attributes
        const name = button.dataset.name;
        const house = button.dataset.house;
        const wand = button.dataset.wand;
        const desc = button.dataset.desc;

        // 2. Put that data into the modal's HTML
        modalName.textContent = name;
        modalHouse.textContent = house;
        modalWand.textContent = wand;
        modalDesc.textContent = desc;
        
        // 3. Show the modal
        modal.style.display = "block";
      }

      // --- Create the function that closes the modal ---
      function closeModal() {
        modal.style.display = "none";
      }

      // --- Attach the functions to the correct events ---

      // Loop through all "See More" buttons and add the click event
      seeMoreBtns.forEach(btn => {
        btn.addEventListener("click", openModal);
      });

      // When the user clicks on the (x), close the modal
      if (closeBtn) {
        closeBtn.addEventListener("click", closeModal);
      }

      // When the user clicks anywhere outside of the modal content, close it
      window.addEventListener("click", function(event) {
        if (event.target == modal) {
          closeModal();
        }
      });

    } else {
      console.error("Modal element with ID 'characterModal' was not found.");
    }
  });
 