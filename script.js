function showMessage(){
    document.getElementById("message").innerText =
    "Welcome to Kerala Tourism 🌴✨";
}

let images = [
"https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
"https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1",
"https://images.unsplash.com/photo-1501785888041-af3ef285b470"
];

let index = 0;

function nextImage(){
    index++;
    if(index >= images.length){
        index = 0;
    }
    document.getElementById("sliderimage").src = images[index];
}

function toggleMode(){
    document.body.classList.toggle("dark");
}
function scrollToPlaces(){
    document.querySelector(".places").scrollIntoView({
        behavior:"smooth"
    });
}