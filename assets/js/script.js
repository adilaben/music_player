"use strict";

const musicData = [
  {
    backgroundImage: "./assets/images/Damn.webp",
    posterUrl: "./assets/images/Damn.webp",
    title: "Damn",
    album: "Love All Serve All",
    year: 2022,
    artist: "Fujii Kaze",
    musicPath: "./assets/music/Damn.mp3",
  },
  {
    backgroundImage: "./assets/images/Kaerou.jpg",
    posterUrl: "./assets/images/Kaerou.jpg",
    title: "Kaerou",
    album: "Help Ever Hurt Never",
    year: 2020,
    artist: "Fujii Kaze",
    musicPath: "./assets/music/Kaerou.mp3",
  },
  {
    backgroundImage: "./assets/images/Mo-Eh-Wa.jpg",
    posterUrl: "./assets/images/Mo-Eh-Wa.jpg",
    title: "Mo-Eh-Wa",
    album: "Help Ever Hurt Never",
    year: 2020,
    artist: "Fujii Kaze",
    musicPath: "./assets/music/Mo-Eh-Wa.mp3",
  },
  {
    backgroundImage: "./assets/images/Kirari.webp",
    posterUrl: "./assets/images/Kirari.webp",
    title: "Kirari",
    album: "Love All Serve All",
    year: 2022,
    artist: "Fujii Kaze",
    musicPath: "./assets/music/Kirari.mp3",
  },
  {
    backgroundImage: "./assets/images/Grace.jpg",
    posterUrl: "./assets/images/Grace.jpg",
    title: "Grace",
    album: "Love All Serve All",
    year: 2022,
    artist: "Fujii Kaze",
    musicPath: "./assets/music/Grace.mp3",
  },
  {
    backgroundImage: "./assets/images/YASASHISA.jpg",
    posterUrl: "./assets/images/YASASHISA.jpg",
    title: "YASASHISA",
    album: "Help Ever Hurt Never",
    year: 2020,
    artist: "Fujii Kaze",
    musicPath: "./assets/music/YASASHISA.mp3",
  },
  {
    backgroundImage: "./assets/images/Seishun-Sick.jpg",
    posterUrl: "./assets/images/Seishun-Sick.jpg",
    title: "Seishun Sick",
    album: "Love All Serve All",
    year: 2022,
    artist: "Fujii Kaze",
    musicPath: "./assets/music/Seishun-Sick.mp3",
  },
  {
    backgroundImage: "./assets/images/Matsuri.jpg",
    posterUrl: "./assets/images/Matsuri.jpg",
    title: "Matsuri",
    album: "Love All Serve All",
    year: 2022,
    artist: "Fujii Kaze",
    musicPath: "./assets/music/Matsuri.mp3",
  },
  {
    backgroundImage: "./assets/images/Tabiji.jpg",
    posterUrl: "./assets/images/Tabiji.jpg",
    title: "Tabiji",
    album: "Love All Serve All",
    year: 2022,
    artist: "Fujii Kaze",
    musicPath: "./assets/music/Tabiji.mp3",
  },
  {
    backgroundImage: "./assets/images/Kiri_Ga_Naikara.jpg",
    posterUrl: "./assets/images/Kiri_Ga_Naikara.jpg",
    title: "Kiri Ga Naikara",
    album: "Help Ever Hurt Never",
    year: 2020,
    artist: "Fujii Kaze",
    musicPath: "./assets/music/Kiri_Ga_Naikara.mp3",
  },
  {
    backgroundImage: "./assets/images/night-dancer.jpg",
    posterUrl: "./assets/images/night-dancer.jpg",
    title: "Night Dancer",
    album: "Night Dancer",
    year: 2022,
    artist: "Imase",
    musicPath: "./assets/music/Night_Dancer.mp3",
  },
  {
    backgroundImage: "./assets/images/Omoinotake_One-Day.jpg",
    posterUrl: "./assets/images/Omoinotake_One-Day.jpg",
    title: "One Day",
    album: "Long For",
    year: 2020,
    artist: "Omoinotake",
    musicPath: "./assets/music/Omoinotake_One-Day.mp3",
  },
];

/**
 * add eventListnere on all elements that are passed
 */

const addEventOnElements = function (elements, eventType, callback) {
  for (let i = 0, len = elements.length; i < len; i++) {
    elements[i].addEventListener(eventType, callback);
  }
};

/**
 * PLAYLIST
 *
 * add all music in playlist, from 'musicData'
 */

const playlist = document.querySelector("[data-music-list]");

const changeCardInfo = function () {
  playlist.innerHTML = musicData.map((track, index) => `
    <li>
      <button class="music-item" data-playlist-item="${index}" aria-label="Play ${track.title}">
      <div class="music-poster">
        <img src="${track.posterUrl}" width="400" height="400" alt="${track.title} Album Poster"
            class="img-cover">
          <div class="item-icon">
          <img
          width="498"
          height="149"
          src="./assets/images/sound-bars.gif"
          alt="sound-bars"
          class="soundBars"
        />
          </div>
        </div>
        <div class="music-info">
          <h2 class="headline-sm">${track.title}</h2>
          <p class="label-md artist">${track.artist}</p>
        </div>
      </button>
    </li>
    `).join("");
};

changeCardInfo();

/**
 * PLAYLIST MODAL SIDEBAR TOGGLE
 *
 * show 'playlist' modal sidebar when click on playlist button in top app bar
 * and hide when click on overlay or any playlist-item
 */

const playlistSideModal = document.querySelector("[data-playlist]");
const playlistTogglers = document.querySelectorAll("[data-playlist-toggler]");
const overlay = document.querySelector("[data-overlay]");

const togglePlaylist = function (force) {
  const isOpen = typeof force === "boolean"
    ? force
    : !playlistSideModal.classList.contains("active");

  playlistSideModal.classList.toggle("active", isOpen);
  overlay.classList.toggle("active", isOpen);
  document.body.classList.toggle("modalActive", isOpen);
  playlistTogglers.forEach((button) => button.setAttribute("aria-expanded", isOpen));
};

addEventOnElements(playlistTogglers, "click", togglePlaylist);

/**
 * PLAYLIST ITEM
 *
 * remove active state from last time played music
 * and add active state in clicked music
 */

const playlistItems = document.querySelectorAll("[data-playlist-item]");

let currentMusic = 0;
let lastPlayedMusic = 0;

const changePlaylistItem = function () {
  playlistItems[lastPlayedMusic].classList.remove("playing");
  playlistItems[currentMusic].classList.add("playing");
};

addEventOnElements(playlistItems, "click", function () {
  lastPlayedMusic = currentMusic;
  currentMusic = Number(this.dataset.playlistItem);
  changePlaylistItem();
  togglePlaylist(false);
});

/**
 * PLAYER
 *
 * change all visual information on player, based on current music
 */

const playerBanner = document.querySelector("[data-player-banner]");
const playerTitle = document.querySelector("[data-title]");
const playerAlbum = document.querySelector("[data-album]");
const playerYear = document.querySelector("[data-year]");
const playerArtist = document.querySelector("[data-artist]");
const playerStatus = document.querySelector("[data-status]");

const audioSource = new Audio(musicData[currentMusic].musicPath);

const changePlayerInfo = function () {
  playerBanner.src = musicData[currentMusic].posterUrl;
  playerBanner.setAttribute(
    "alt",
    `${musicData[currentMusic].title} Album Poster`
  );
  document.body.style.backgroundImage = `url(${musicData[currentMusic].backgroundImage})`;
  playerTitle.textContent = musicData[currentMusic].title;
  playerAlbum.textContent = musicData[currentMusic].album;
  playerYear.textContent = musicData[currentMusic].year;
  playerArtist.textContent = musicData[currentMusic].artist;

  audioSource.src = musicData[currentMusic].musicPath;

  audioSource.addEventListener("loadeddata", updateDuration);

  playMusic();
};

addEventOnElements(playlistItems, "click", changePlayerInfo);

/** update player duration */
const playerDuration = document.querySelector("[data-duration]");
const playerSeekRange = document.querySelector("[data-seek]");
/** pass seconds and get timcode formate */
const getTimecode = function (duration) {
  const minutes = Math.floor(duration / 60);
  const seconds = Math.ceil(duration - minutes * 60);
  const timecode = `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  return timecode;
};

const updateDuration = function () {
  playerSeekRange.max = Math.ceil(audioSource.duration);
  playerDuration.textContent = getTimecode(Number(playerSeekRange.max));
};

audioSource.addEventListener("loadeddata", updateDuration);

/**
 * PLAY MUSIC
 *
 * play and pause music when click on play button
 */

const playBtn = document.querySelector("[data-play-btn]");

let playInterval;

const playMusic = function () {
  if (audioSource.paused) {
    audioSource.play();
    playBtn.classList.add("active");
    playerStatus.textContent = "Now playing";
    playInterval = setInterval(updateRunningTime, 500);
  } else {
    audioSource.pause();
    playBtn.classList.remove("active");
    playerStatus.textContent = "Paused";
    clearInterval(playInterval);
  }
};

playBtn.addEventListener("click", function () {
  playMusic();
});

/** update running time while playing music */

const playerRunningTime = document.querySelector("[data-running-time]");

const updateRunningTime = function () {
  playerSeekRange.value = audioSource.currentTime;
  playerRunningTime.textContent = getTimecode(audioSource.currentTime);

  updateRangeFill();
  isMusicEnd();
};

/**
 * RANGE FILL WIDTH
 *
 * change 'rangeFill' width, while changing range value
 */

const ranges = document.querySelectorAll("[data-range]");
const rangeFill = document.querySelector("[data-range-fill]");

const updateRangeFill = function () {
  const element = this && this instanceof HTMLInputElement ? this : ranges[0];

  const rangeValue = (element.value / element.max) * 100;
  element.nextElementSibling.style.width = `${Math.min(rangeValue, 100)}%`;
};

addEventOnElements(ranges, "input", updateRangeFill);

/**
 * SEEK MUSIC
 *
 * seek music while changing player seek range
 */

const seek = function () {
  audioSource.currentTime = playerSeekRange.value;
  playerRunningTime.textContent = getTimecode(playerSeekRange.value);
};

playerSeekRange.addEventListener("input", seek);

/**
 * END MUSIC
 */

const isMusicEnd = function () {
  if (audioSource.ended) {
    playBtn.classList.remove("active");
    audioSource.currentTime = 0;
    playerSeekRange.value = audioSource.currentTime;
    playerRunningTime.textContent = getTimecode(audioSource.currentTime);
    updateRangeFill();
    clearInterval(playInterval);
  }
};

/**
 * SKIP TO NEXT MUSIC
 */

const playerSkipNextBtn = document.querySelector("[data-skip-next]");

const skipNext = function () {
  lastPlayedMusic = currentMusic;

  if (isShuffled) {
    shuffleMusic();
  } else {
    currentMusic >= musicData.length - 1 ? (currentMusic = 0) : currentMusic++;
  }

  changePlayerInfo();
  changePlaylistItem();
};

playerSkipNextBtn.addEventListener("click", skipNext);

/**
 * SKIP TO PREVIOUS MUSIC
 */

const playerSkipPrevBtn = document.querySelector("[data-skip-prev]");

const skipPrev = function () {
  lastPlayedMusic = currentMusic;

  if (isShuffled) {
    shuffleMusic();
  } else {
    currentMusic <= 0 ? (currentMusic = musicData.length - 1) : currentMusic--;
  }

  changePlayerInfo();
  changePlaylistItem();
};

playerSkipPrevBtn.addEventListener("click", skipPrev);

/**
 * SHUFFLE MUSIC
 */

/** get random number for shuffle */
const getRandomMusic = () => Math.floor(Math.random() * musicData.length);

const shuffleMusic = () => (currentMusic = getRandomMusic());

const playerShuffleBtn = document.querySelector("[data-shuffle]");
let isShuffled = false;

const shuffle = function () {
  playerShuffleBtn.classList.toggle("active");

  isShuffled = isShuffled ? false : true;
};

playerShuffleBtn.addEventListener("click", shuffle);

/**
 * REPEAT MUSIC
 */

const playerRepeatBtn = document.querySelector("[data-repeat]");

const repeat = function () {
  if (!audioSource.loop) {
    audioSource.loop = true;
    this.classList.add("active");
  } else {
    audioSource.loop = false;
    this.classList.remove("active");
  }
};

playerRepeatBtn.addEventListener("click", repeat);

/**
 * MUSIC VOLUME
 *
 * increase or decrease music volume when change the volume range
 */

const playerVolumeRange = document.querySelector("[data-volume]");
const playerVolumeBtn = document.querySelector("[data-volume-btn]");

const changeVolume = function () {
  audioSource.volume = playerVolumeRange.value;
  audioSource.muted = false;

  if (audioSource.volume <= 0.1) {
    playerVolumeBtn.children[0].textContent = "volume_mute";
  } else if (audioSource.volume <= 0.5) {
    playerVolumeBtn.children[0].textContent = "volume_down";
  } else {
    playerVolumeBtn.children[0].textContent = "volume_up";
  }
};

playerVolumeRange.addEventListener("input", changeVolume);

/**
 * MUTE MUSIC
 */

const muteVolume = function () {
  if (!audioSource.muted) {
    audioSource.muted = true;
    playerVolumeBtn.children[0].textContent = "volume_off";
  } else {
    changeVolume();
  }
};

playerVolumeBtn.addEventListener("click", muteVolume);
