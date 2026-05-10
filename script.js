
lucide.createIcons();

const upload = document.getElementById("upload");
const image = document.getElementById("profileImage");

// Handle image change
upload.addEventListener("change", (event) => {
  const file = event.target.files[0];

  if (file) {
   
    const imageUrl = URL.createObjectURL(file);
    
    // Update the image src
    image.src = imageUrl;

    // Optional: Clean up memory after the image loads
    image.onload = () => {
      URL.revokeObjectURL(imageUrl);
    };
  }
});