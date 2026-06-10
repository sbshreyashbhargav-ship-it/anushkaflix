// ==========================
// ANUSHKAFLIX SCRIPT
// ==========================

const CORRECT_PASSWORD = "19092023";

function checkPassword() {

    const entered =
        document.getElementById("password").value;

    if (entered === CORRECT_PASSWORD) {

        document.getElementById("password-screen")
            .classList.remove("active");

        document.getElementById("profile-screen")
            .classList.add("active");

    } else {

        alert("Wrong password ❤️");

    }
}

function openHome() {

    document.getElementById("profile-screen")
        .classList.remove("active");

    document.getElementById("home-screen")
        .style.display = "block";

    setTimeout(() => {

        alert(`🎂 Happy Birthday Anushka ❤️

You are the most beautiful thing
that has ever happened to me.

Thank you for every laugh,
every memory,
every moment.

I love you forever.

— Shreyash`);

    }, 800);

}

// Enter key support

document.addEventListener(
    "keydown",
    function(e){

        if(e.key === "Enter"){

            checkPassword();

        }

    }
);

function showEpisode(type){

let title = "";
let text = "";

switch(type){

case "beginning":
title = "The Beginning";
text = "Same class. Same school. 11th grade. No idea you would become my favourite person.";
break;

case "worldmark":
title = "Worldmark";
text = "Our second date. Just us. Still one of my favourite memories.";
break;

case "potato":
title = "Potato Theory";
text = "Every FaceTime call starts with 'I look like a potato'. Scientific analysis strongly disagrees.";
break;

case "eyes":
title = "Her Eyes";
text = "My favourite view. No competition.";
break;

case "dedication":
title = "Built Different";
text = "If Baby starts something, she finishes it. Her dedication is one of the things I admire most.";
break;

case "main":
title = "Main Character";
text = "Some people take photos. She accidentally creates movie posters.";
break;

}

document.getElementById("episode-title").innerText = title;
document.getElementById("episode-text").innerText = text;
document.getElementById("episode-modal").style.display = "flex";

}

function closeEpisode(){

document.getElementById("episode-modal").style.display = "none";

}

let slideshowPhotos = [];

for(let i = 1; i <= 40; i++){

    slideshowPhotos.push(`photos2/${i}.jpg`);

}
let currentPhoto = 0;
let slideshowInterval;
function startSlideshow(){

    document.getElementById("introScreen")
        .style.display = "flex";

    setTimeout(() => {

        document.getElementById("introScreen")
            .style.display = "none";

        document.getElementById("slideshowModal")
            .style.display = "flex";

        currentPhoto = 0;

        showPhoto();

        slideshowInterval = setInterval(() => {

            currentPhoto++;

            if(currentPhoto >= slideshowPhotos.length){

                clearInterval(slideshowInterval);

                document.getElementById("slideshowModal")
                    .style.display = "none";

                document.getElementById("endScreen")
                    .style.display = "flex";

                return;
            }

            showPhoto();

        }, 2500);

    }, 2000);

}

function showPhoto(){

    const img = document.getElementById("slideshowImage");

    img.style.opacity = "0";

    img.style.animation = "none";
    img.offsetHeight;

    setTimeout(() => {

        img.src = slideshowPhotos[currentPhoto];

        img.style.opacity = "1";
        img.style.animation = "cinematicZoom 2s linear forwards";

    }, 400);

}
function closeSlideshow(){

    clearInterval(slideshowInterval);

    document.getElementById("slideshowModal")
        .style.display = "none";

}
function closeEndScreen(){

    document.getElementById("endScreen")
        .style.display = "none";

    document.getElementById("home-screen")
        .style.display = "block";

}

function watchAgain(){

    document.getElementById("endScreen")
        .style.display = "none";

    currentPhoto = 0;

    startSlideshow();

}