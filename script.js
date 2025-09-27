let songs =["Invisible.mp3","Savannah.mp3","Cold.mp3","Invincible.mp3","Fearless.mp3"];
let masterPlay = document.getElementById("masterPlay");
let masterPrev = document.getElementById("masterPrevious");
let masterForw = document.getElementById("masterForward");
let equalizer = document.getElementById("equalizer");
let progressBar = document.getElementById("progressbar");
let playButton = document.querySelectorAll(".songList .playButton");
let songDisplay = document.getElementById("songname");
let currentAudio = null, currentButton = null, currentIndex=-1;

function songPlay(audioElement, button, songIndex){
    if (!audioElement) {
        return;
    }
    if(audioElement.paused || audioElement.currentTime <= 0){
        if (currentAudio && currentAudio != audioElement) {
            currentAudio.pause();
            if (currentButton) {
                currentButton.innerHTML = `<span class="ri-play-circle-fill"></span>`;
            }
        }
        currentAudio = audioElement;
        currentButton = button;
        currentIndex = songIndex;
        button.innerHTML=`<span class="ri-pause-circle-fill"></span>`;
        masterPlay.classList.remove("ri-play-circle-fill");
        masterPlay.classList.add("ri-pause-circle-fill");
        songDisplay.textContent = audioElement.src.split("/").pop().replace(".mp3","");
        equalizer.innerHTML=`<video id="eqVideo" src="Equalizer2.webm" autoplay loop muted></video>`;
        const eqVideo = document.getElementById("eqVideo").playbackRate=4.0;
        audioElement.play();
        

        audioElement.addEventListener("timeupdate",() => {
            let progress = parseInt((audioElement.currentTime/audioElement.duration)*100);
            progressBar.value = progress;
        });

    

        audioElement.addEventListener("ended", () => {
            button.innerHTML=`<span class="ri-play-circle-fill"></span>`;
            equalizer.innerHTML="";
            masterPlay.classList.remove("ri-pause-circle-fill");
            masterPlay.classList.add("ri-play-circle-fill");
            progressBar.value = 0;
        });
    }else{
        button.innerHTML=`<span class="ri-play-circle-fill"></span>`;
        equalizer.innerHTML="";
        masterPlay.classList.remove("ri-pause-circle-fill");
        masterPlay.classList.add("ri-play-circle-fill");
        audioElement.pause();
    }
}
    playButton.forEach((button, index) => {
        let audio = new Audio(songs[index]);
        button.addEventListener("click",() => {
            songPlay(audio,button,index);
        });
    });   
    
    masterPlay.addEventListener("click", () => {
    if (currentAudio && currentButton && currentIndex) {
        songPlay(currentAudio, currentButton, currentIndex);
        }
    });

    masterPrev.addEventListener("click",()=>{
        currentAudio.pause();
        currentButton.innerHTML=`<span class="ri-play-circle-fill"></span>`;
        currentIndex=currentIndex-1;
        if (currentIndex < 0) {
            currentIndex = songs.length-1;
        }
        currentAudio = new Audio(songs[currentIndex]);
        currentButton =  playButton[currentIndex];
        songPlay(currentAudio, currentButton, currentIndex);
    });

    masterForw.addEventListener("click",()=>{
        currentAudio.pause();
        currentButton.innerHTML=`<span class="ri-play-circle-fill"></span>`;
        currentIndex=currentIndex+1;
        if (currentIndex >= songs.length) {
            currentIndex = 0;
        }
        currentAudio = new Audio(songs[currentIndex]);
        currentButton =  playButton[currentIndex];
        songPlay(currentAudio, currentButton, currentIndex);
    });

    progressBar.addEventListener("input",()=>{
        currentAudio.currentTime = (progressBar.value/100)*currentAudio.duration;
    });