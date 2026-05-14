
  const colorDots = document.querySelectorAll('.color-dot');
  const mainImage = document.getElementById('mainImage');

  colorDots.forEach(dot => {
    dot.addEventListener('click', function () {
      // Remove 'active' from all dots
      colorDots.forEach(d => d.classList.remove('active'));
      // Highlight clicked dot
      this.classList.add('active');

      // Change main image
      const newImage = this.getAttribute('data-image');
      if (newImage) {
        mainImage.setAttribute('src', newImage);
      }
    });
  });

  // SIZE FUNCTIONALITY (safe without hidden input)
  const sizeBoxes = document.querySelectorAll('.size-box');

  sizeBoxes.forEach(box => {
    box.addEventListener('click', function () {
      sizeBoxes.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });


  

function changeImage(thumbnail) {
    let mainImg = document.getElementById("mainImage");
    mainImg.src = thumbnail.src;
  }
