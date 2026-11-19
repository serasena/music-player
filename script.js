const playButton = document.getElementById("play");
const nextButton = document.getElementById("next");
const previousButton = document.getElementById("previous");
const repeatBtn = document.getElementById("repeat");
const shuffleBtn = document.getElementById("shuffle");
const volumeBar = document.getElementById("volume-bar");
const volumeBtn = document.getElementById("volume-btn");
const volumeIconEl = document.getElementById("volume-icon");
const progressBar = document.getElementById("progress");

const playlistSongs = document.getElementById("playlist-songs");
const playingSong = document.getElementById("player-song-title");
const songArtist = document.getElementById("player-song-artist");
const allSongs = [
  {
    id: 0,
    title: "The Fallen",
    album: "8-bit",
    artist: "Sena",
    duration: "00:44",
    src: "assets/musics/8bit/the_fallen.mp3",
  },
  {
    id: 1,
    title: "The First Sin",
    album: "8-bit",
    artist: "Sena",
    duration: "00:32",
    src: "assets/musics/8bit/the-first-sin.mp3",
  },
  {
    id: 2,
    title: "Balance",
    album: "Darkness And Flowers",
    artist: "Sena",
    duration: "00:48",
    src: "assets/musics/darkness-and-flowers/balance.mp3",
  },
  {
    id: 3,
    title: "Bloom",
    album: "Darkness And Flowers",
    artist: "Sena",
    duration: "00:45",
    src: "assets/musics/darkness-and-flowers/bloom.mp3",
  },
  {
    id: 4,
    title: "Farewell",
    album: "Darkness And Flowers",
    artist: "Sena",
    duration: "02:07",
    src: "assets/musics/darkness-and-flowers/farewell.mp3",
  },
  {
    id: 5,
    title: "First Sight",
    album: "Darkness And Flowers",
    artist: "Sena",
    duration: "01:16",
    src: "assets/musics/darkness-and-flowers/first-sight.mp3",
  },
  {
    id: 6,
    title: "Lament",
    album: "Darkness And Flowers",
    artist: "Sena",
    duration: "01:16",
    src: "assets/musics/darkness-and-flowers/lament.mp3",
  },
  {
    id: 7,
    title: "Stay",
    album: "Darkness And Flowers",
    artist: "Sena",
    duration: "00:57",
    src: "assets/musics/darkness-and-flowers/stay.mp3",
  },
  {
    id: 8,
    title: "All Men Must Die",
    album: "Undefined",
    artist: "Sena",
    duration: "01:42",
    src: "assets/musics/undefined/all-men-must-die.mp3",
  },
  {
    id: 9,
    title: "Alt - Happy Birtday Violin",
    album: "Undefined",
    artist: "Sena",
    duration: "01:16",
    src: "assets/musics/undefined/alt-happy-birthday-violin.mp3",
  },
  {
    id: 10,
    title: "Boat",
    album: "Undefined",
    artist: "Sena",
    duration: "00:22",
    src: "assets/musics/undefined/boat.mp3",
  },
  {
    id: 11,
    title: "Cellolin",
    album: "Undefined",
    artist: "Sena",
    duration: "01:12",
    src: "assets/musics/undefined/cellolin.mp3",
  },
  {
    id: 12,
    title: "Cute Cafe",
    album: "Undefined",
    artist: "Sena",
    duration: "00:13",
    src: "assets/musics/undefined/cute-cafe.mp3",
  }, {
    id: 13,
    title: "Elite",
    album: "Undefined",
    artist: "Sena",
    duration: "00:40",
    src: "assets/musics/undefined/elite.mp3",
  }, {
    id: 14,
    title: "Fickle Gaze",
    album: "Undefined",
    artist: "Sena",
    duration: "00:48",
    src: "assets/musics/undefined/fickle-gaze.mp3",
  }, {
    id: 15,
    title: "Field",
    album: "Undefined",
    artist: "Sena",
    duration: "00:29",
    src: "assets/musics/undefined/field.mp3",
  }, {
    id: 16,
    title: "Galaxy",
    album: "Undefined",
    artist: "Sena",
    duration: "00:14",
    src: "assets/musics/undefined/galaxy.mp3",
  }, {
    id: 17,
    title: "Lost Magik",
    album: "Undefined",
    artist: "Sena",
    duration: "00:20",
    src: "assets/musics/undefined/lost-magik.mp3",
  }, {
    id: 18,
    title: "Reunited",
    album: "Undefined",
    artist: "Sena",
    duration: "00:12",
    src: "assets/musics/undefined/reunited.mp3",
  }, {
    id: 19,
    title: "Solitary Piano v1",
    album: "Undefined",
    artist: "Sena",
    duration: "00:16",
    src: "assets/musics/undefined/solitary-piano.mp3",
  }, {
    id: 20,
    title: "Solitary Piano v2",
    album: "Undefined",
    artist: "Sena",
    duration: "01:04",
    src: "assets/musics/undefined/solitary-piano-v2.mp3",
  }, {
    id: 21,
    title: "Wise Hands Rotten Head",
    album: "Undefined",
    artist: "Sena",
    duration: "00:57",
    src: "assets/musics/undefined/wise-hands-rotten-head.mp3",
  },
];

const audio = new Audio();

const userData = {
  songs: allSongs,
  shuffledOrder: suffleSongs(allSongs),
  currentSong: null,
  songCurrentTime: 0,
  paused: false,
  repeat: 0,
  shuffle: false
};

const setVolumeIcon = () => {
  const volume = volumeBar.value;

  if (volume === 0)
    return "volume_off";
  else if (volume < 0.4)
    return "volume_down";
  else
    return "volume_up";
}

const getCurrentPlaylist = () => userData.shuffle ? userData.shuffledOrder : userData.songs;

loadSongs(getCurrentPlaylist());
volumeIconEl.innerHTML = setVolumeIcon();

const playSong = (id, start = true) => {
  const song = userData.songs.find((song) => song.id === id);
  audio.src = song.src;
  audio.title = song.title;
  if (userData.currentSong === null || start) {
    audio.currentTime = 0;
  } else {
    audio.currentTime = userData.songCurrentTime;
  }
  userData.currentSong = song;
  playButton.classList.add("playing");
  setPlayerDisplay();
  highlightCurrentSong();
  setPlayButtonAccessibleText();
  audio.play();
  setPlayingEl(true);
  userData.paused = false;
};

const setPlayingEl = (bool) => {
  playButton.querySelector("span").innerHTML = bool ? "pause" : "play_arrow"
}

const pauseSong = () => {
  userData.songCurrentTime = audio.currentTime;
  playButton.classList.remove("playing");
  audio.pause();
  setPlayingEl(false);
  userData.paused = true;
};

const getCurrentSongIndex = () => getCurrentPlaylist().indexOf(userData.currentSong)

const getNextSong = () => getCurrentPlaylist()[getCurrentSongIndex() + 1];

const getPreviousSong = () => getCurrentPlaylist()[getCurrentSongIndex() - 1];

const playPreviousSong = () => {
  if (userData.currentSong === null) return;
  const previousSong = getPreviousSong();
  if (previousSong) {
    playSong(previousSong.id);
  } else {
    playSong(userData.songs[0].id);
  }
};

const nextSongHandler = () => {
  if (userData.currentSong === null) {
    playSong(getCurrentPlaylist()[0].id);
    highlightCurrentSong();
    setPlayButtonAccessibleText();
    return;
  }

  const nextSong = getNextSong();

  if (nextSong) {
    playSong(userData.repeat === 2 ? userData.currentSong.id : nextSong.id);
    highlightCurrentSong();
    setPlayButtonAccessibleText();
    return;
  }

  if (userData.repeat === 1) {
    playSong(getCurrentPlaylist()[0].id);
    highlightCurrentSong();
    setPlayButtonAccessibleText();
    return;
  }

  userData.currentSong = null;
  userData.songCurrentTime = 0;
  setPlayerDisplay();
  highlightCurrentSong();
  setPlayButtonAccessibleText();
  pauseSong();
  setPlayingEl(false);
};

const setPlayerDisplay = () => {
  const currentTitle = userData.currentSong?.title;
  const currentArtist = userData.currentSong?.artist;

  playingSong.textContent = currentTitle ? currentTitle : "";
  songArtist.textContent = currentArtist ? currentArtist : "";
};

const highlightCurrentSong = () => {
  const previousCurrentSong = document.querySelector('.playlist-song[aria-current="true"]');
  previousCurrentSong?.removeAttribute("aria-current");
  const songToHighlight = document.getElementById(
    `song-${getCurrentPlaylist()[getCurrentSongIndex()].id}`
  );

  songToHighlight?.setAttribute("aria-current", "true");
};

const setPlayButtonAccessibleText = () => {
  const song = userData.currentSong;
  playButton.setAttribute("aria-label", userData.currentSong ? `Play ${song.title}` : "Play");
};

playButton.addEventListener("click", () => {
  if (userData.currentSong === null) {
    playSong(userData.songs[0].id);
  }
  else if (userData.paused) {
    playSong(userData.currentSong.id, false);
  }
  else {
    pauseSong();
  }
});

repeatBtn.addEventListener("click", setRepeatState);

shuffleBtn.addEventListener("click", setShuffleState);

nextButton.addEventListener("click", nextSongHandler);

previousButton.addEventListener("click", playPreviousSong);

volumeBar.addEventListener("input", (e) => {

  audio.volume = e.target.value;

  if (!audio.muted) {
    volumeIconEl.innerHTML = setVolumeIcon();
  }
})

volumeBtn.addEventListener("click", (e) => muteHandler())

audio.addEventListener('timeupdate', () => {
  if (!audio.duration) return;
  progressBar.value = (audio.currentTime / audio.duration) * 100;
  // tempo.textContent = `${formatarTempo(audio.currentTime)} / ${formatarTempo(audio.duration)}`;
});

progressBar.addEventListener("input", (e) => {
  audio.currentTime = e.target.value * audio.duration / 100;
})

audio.addEventListener("ended", nextSongHandler);

function loadSongs(arr) {
  playlistSongs.innerHTML = ""

  for (let i = 0; i < arr.length; i++) {
    playlistSongs.innerHTML +=
      `
        <li id="song-${arr[i].id}" class="playlist-song">
          <button class="playlist-song-info" >
            <span class="playlist-song-title">${arr[i].title}</span>
            <span class="playlist-song-artist">${arr[i].artist}</span>
            <span class="playlist-song-duration">${arr[i].duration}</span>
          </button>
        </li>
    `

    // add - <span class="playlist-song-album">${allSongs[i].album}</span>
  }

  const songs = document.querySelectorAll(".playlist-song");

  songs.forEach((song) => {
    const id = song.getAttribute("id").slice(5);
    const songBtn = song.querySelector("button");
    songBtn.addEventListener("click", () => {
      playSong(Number(id));
    });
  });
}

function setRepeatState() {

  const repeatIcon = repeatBtn.querySelector("span");

  switch (userData.repeat) {

    case 0: {
      userData.repeat = 1;
      repeatIcon.classList.add("active-icon");
      break;
    }

    case 1: {
      userData.repeat = 2;
      repeatIcon.innerHTML = "repeat_one";
      break;
    }

    case 2: {
      userData.repeat = 0;
      repeatIcon.innerHTML = "repeat";
      repeatIcon.classList.remove("active-icon");
      break;
    }

    default: {
      throw Error("Invalid repeat state")
    }
  }
}

function setShuffleState() {

  const shuffleIcon = shuffleBtn.querySelector("span");

  shuffleIcon.classList.toggle("active-icon");
  userData.shuffle = !userData.shuffle;

  userData.shuffledOrder = suffleSongs(allSongs);

  loadSongs(getCurrentPlaylist());
  highlightCurrentSong();
  setPlayButtonAccessibleText();
}

function suffleSongs(arr) {

  const shuffledArr = arr.slice();

  let currentIndex = arr.length;

  while (currentIndex != 0) {

    let randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [shuffledArr[currentIndex], shuffledArr[randomIndex]] = [
      shuffledArr[randomIndex], shuffledArr[currentIndex]];
  }

  return shuffledArr;
}

function muteHandler() {
  audio.muted = !audio.muted;

  volumeIconEl.innerHTML = audio.muted ? "volume_off" : setVolumeIcon();
}