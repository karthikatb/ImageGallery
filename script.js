const images = [
    {
        url: "https://picsum.photos/id/1015/600/400",
        caption: "Mountain View"
    },
    {
        url: "https://picsum.photos/id/1025/600/400",
        caption: "Cute Dog"
    },
    {
        url: "https://picsum.photos/id/1035/600/400",
        caption: "Beautiful Forest"
    },
    {
        url: "https://picsum.photos/id/1043/600/400",
        caption: "Beach Sunset"
    }
];

let currentIndex = 0;

const mainImage = document.getElementById("mainImage");
const caption = document.getElementById("caption");
const thumbnails = document.getElementById("thumbnails");

function showImage(index) {
    mainImage.src = images[index].url;
    caption.textContent = images[index].caption;
}

showImage(currentIndex);

// Loop to create thumbnails
images.forEach((image, index) => {
    const img = document.createElement("img");
    img.src = image.url;

    // Event listener
    img.addEventListener("click", () => {
        currentIndex = index;
        showImage(currentIndex);
    });

    thumbnails.appendChild(img);
});

// Next button
document.getElementById("nextBtn").addEventListener("click", () => {
    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    showImage(currentIndex);
});

// Previous button
document.getElementById("prevBtn").addEventListener("click", () => {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    showImage(currentIndex);
});