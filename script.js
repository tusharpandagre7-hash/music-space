const songs = [
    {
        name: "ROOH",
        file: "./songs/rooh.mp3",
        image: "./images/song1.jpg"
    },
    {
        name: "Chahun Mai Ya Naa",
        file: "./songs/chahu mai ya na.mp3",
        image: "./images/song2.jpg"
    },
    {
        name: "Maand",
        file: "./songs/maand.mp3",
        image: "./images/song3.jpg"
    },
    {
        name: "Pal Pal Dil Ke Pas",
        file: "./songs/pal pal dil ke pas.mp3",
        image: "./images/song4.jpg"
    },
    {
        name: "Pyar Tune Kya Kiya",
        file: "./songs/pyar tune kya kiya.mp3",
        image: "./images/song5.jpg"
    },
    {
        name: "Sang Hu Tere",
        file: "./songs/sang hu tere.mp3",
        image: "./images/song6.jpg"
    },
    {
        name: "Titli",
        file: "./songs/titli.mp3",
        image: "./images/song7.jpg"
    }
];

// Track current song
let currentSongIndex = 0;

// Create audio object using playlist
const audio = new Audio(songs[currentSongIndex].file);

// Select the play button
const playBtn = document.querySelector(".play-btn");
const nextBtn = document.querySelector(".next-btn");
const prevBtn = document.querySelector(".prev-btn");

const songList = document.querySelector(".song-list");

// Initially song is not playing
let isPlaying = false;


// PLAY / PAUSE FUNCTION
playBtn.addEventListener("click", async function () {

    if (isPlaying) {

        // Pause the song
        audio.pause();

    } else {

        // Play the song
        try {
            await audio.play();
        } 
        catch (error) {
            console.error("Audio Error:", error);
            alert("Unable to play song. Please check your MP3 file.");
        }

    }

});


// When audio starts playing
audio.addEventListener("play", function () {

    isPlaying = true;
    playBtn.innerHTML = "⏸";

});


// When audio is paused
audio.addEventListener("pause", function () {

    isPlaying = false;
    playBtn.innerHTML = "▶";

});


// When song finishes
audio.addEventListener("ended", function () {

    isPlaying = false;
    playBtn.innerHTML = "▶";

});


// Check whether audio file is loaded
audio.addEventListener("canplay", function () {

    console.log("Music file loaded successfully!");

});


// Handle audio loading errors
audio.addEventListener("error", function () {

    console.error("Could not load music file!");
    console.error("Check: ./songs/music_web.mp3");

});

// Select progress elements
const progressArea = document.querySelector(".progress-area");
const progressBar = document.querySelector(".progress-bar");
const currentTime = document.querySelector(".current-time");
const duration = document.querySelector(".duration");

// Convert seconds into minutes:seconds
function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);

    return `${min}:${sec.toString().padStart(2, "0")}`;
}


function loadSong(index) {

    currentSongIndex = index;

    audio.src = songs[currentSongIndex].file;

    audio.load();

    document.querySelector(".song-info h2").textContent =
    songs[currentSongIndex].name;

    document.querySelector(".album-art img").src =
    songs[currentSongIndex].image;

    audio.play();

    displaySongs();
}


function displaySongs() {

    songList.innerHTML = "";

    songs.forEach(function (song, index) {


        const songElement = document.createElement("div");

        songElement.textContent = song.name;

        if (index === currentSongIndex) {
    songElement.classList.add("active");
}

        songElement.addEventListener("click", function () {

    loadSong(index);

});

        songList.appendChild(songElement);

    });

}

displaySongs();


nextBtn.addEventListener("click", function () {

    currentSongIndex++;

    if (currentSongIndex >= songs.length) {
        currentSongIndex = 0;
    }

    loadSong(currentSongIndex);

});

prevBtn.addEventListener("click", function () {

    currentSongIndex--;

    if (currentSongIndex < 0) {
        currentSongIndex = songs.length - 1;
    }

    loadSong(currentSongIndex);

});

// Display total duration
audio.addEventListener("ended", function () {

    currentSongIndex++;

    if (currentSongIndex >= songs.length) {
        currentSongIndex = 0;
    }

    loadSong(currentSongIndex);

});

// Update progress while playing
audio.addEventListener("timeupdate", function () {

    const percentage = (audio.currentTime / audio.duration) * 100;

    progressBar.style.width = percentage + "%";

    currentTime.textContent = formatTime(audio.currentTime);

});

// Click progress bar to change song position
progressArea.addEventListener("click", function (e) {

    const width = progressArea.clientWidth;
    const clickX = e.offsetX;

    audio.currentTime = (clickX / width) * audio.duration;

});

// Volume control
const volumeSlider = document.querySelector("#volume");

volumeSlider.addEventListener("input", function () {
    audio.volume = volumeSlider.value;
});
