  const images = [
    "images/me1.png",
    "images/me2.png",
    "images/me3.png",
    "images/me4.png"
  ];
  
  let shuffledImages = [];
  let currentIndex = 0;
  
  // Shuffle function
  function shuffleArray(array) {
  
    const newArray = [...array];
  
    for (let i = newArray.length - 1; i > 0; i--) {
  
      const j = Math.floor(Math.random() * (i + 1));
  
      [newArray[i], newArray[j]] =
        [newArray[j], newArray[i]];
    }
  
    return newArray;
  }
  
  // Start first shuffle
  shuffledImages = shuffleArray(images);
  
  function generateImage() {
  
    // Reshuffle after all images used
    if (currentIndex >= shuffledImages.length) {
  
      shuffledImages = shuffleArray(images);
  
      currentIndex = 0;
    }
  
    // Select image
    const selectedImage =
      shuffledImages[currentIndex];
  
    // Show image
    document.getElementById("image").src =
      selectedImage;
  
    // Move to next image
    currentIndex++;
  }
  
  // Show image immediately on page load
  generateImage();