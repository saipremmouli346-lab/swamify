const songs = [
    { title: "Vighneshwara Vinayaka", artist: "S Ravi Kumar", url: "https://res.cloudinary.com/dohztktv3/video/upload/v1778757830/Vighneshwara_Vinayaka___Sung_by_S_Ravi_Kumar_mv3etd.mp3", cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=500" },
    { title: "Kalyana Ranga Kamaneeya Ranga", artist: "Ananth V S", url: "https://res.cloudinary.com/dohztktv3/video/upload/v1778757827/Kalyana_Ranga_Kamaneeya_Ranga___Sung_by_Ananth_V_S_1_qikdsr.mp3", cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=500" },
    { title: "Kalyana Ranga Kamaneeya Ranga (Alt)", artist: "Ananth V S", url: "https://res.cloudinary.com/dohztktv3/video/upload/v1778757826/Kalyana_Ranga_Kamaneeya_Ranga___Sung_by_Ananth_V_S_ydh8hh.mp3", cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=500" },
    { title: "Bhagawan Bhagawan Darshan Do Bhagawan", artist: "Prabhakar Team", url: "https://res.cloudinary.com/dohztktv3/video/upload/v1778757822/Bhagawan_Bhagawan_Darshan_Do_Bhagawan___Sung_by_Prabhakar_Team_fuf1yg.mp3", cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=500" },
    { title: "Hum Ko Tum Se Pyar Kitna", artist: "MSV Birthday 2013", url: "https://res.cloudinary.com/dohztktv3/video/upload/v1778757820/MSV_2013_11_23_BIRTHDAY_08_HUM_KO_TUM_SE_PYAR_KITNA_qqnmet.mp3", cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=500" },
    { title: "Instrumental Piece 1", artist: "Unknown", url: "https://res.cloudinary.com/dohztktv3/video/upload/v1778757819/audio_file_1__SPLIT__1725278413484_rapjhk.mp3", cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=500" },
    { title: "Kaliyuga Avataram", artist: "Unknown", url: "https://res.cloudinary.com/dohztktv3/video/upload/v1778757816/Kaliyuga_Avataram_f5gxyz.mp3", cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=500" },
    { title: "Divine Echoes", artist: "Unknown", url: "https://res.cloudinary.com/dohztktv3/video/upload/v1778757814/audio_file_1__SPLIT__1757505683279_pvg3dt.mp3", cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=500" },
    { title: "Soulful Chants", artist: "Unknown", url: "https://res.cloudinary.com/dohztktv3/video/upload/v1778757814/audio_file_1__SPLIT__1741523818709_zxgfin.mp3", cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=500" },
    { title: "Devi Partheeshwari Jagat", artist: "BV Mandir Bhajans", url: "https://res.cloudinary.com/dohztktv3/video/upload/v1778757814/BV_MANDIR_BHAJANS_VOL_004_02_DEVI_PARTHEESHWARI_JAGAT_h9131w.mp3", cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=500" },
    { title: "Serene Melody 1", artist: "Unknown", url: "https://res.cloudinary.com/dohztktv3/video/upload/v1778757813/audio_file_1__SPLIT__1696594686046_1_jxfs79.mp3", cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=500" },
    { title: "Serene Melody 2", artist: "Unknown", url: "https://res.cloudinary.com/dohztktv3/video/upload/v1778757803/audio_file_1__SPLIT__1696045488607_jswius.mp3", cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=500" },
    { title: "Serene Melody 3", artist: "Unknown", url: "https://res.cloudinary.com/dohztktv3/video/upload/v1778757799/audio_file_1__SPLIT__1694229776086_v0hqjl.mp3", cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=500" },
    { title: "Serene Melody 4", artist: "Unknown", url: "https://res.cloudinary.com/dohztktv3/video/upload/v1778757799/audio_file_1__SPLIT__1694495136649_isx37x.mp3", cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=500" },
    { title: "Serene Melody 5", artist: "Unknown", url: "https://res.cloudinary.com/dohztktv3/video/upload/v1778757796/audio_file_1__SPLIT__1694517334195_eshtst.mp3", cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=500" },
    { title: "Aao Aao Nandalala", artist: "S Ravi Kumar", url: "https://res.cloudinary.com/dohztktv3/video/upload/v1778757796/Aao_Aao_Nandalala___Sung_by_S_Ravi_Kumar_ow3xg3.mp3", cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=500" },
    { title: "Morning Prayer", artist: "Unknown", url: "https://res.cloudinary.com/dohztktv3/video/upload/v1778757796/audio_file_1__SPLIT__1694313991712_wv4ulp.mp3", cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=500" },
    { title: "Allah Sai Maula Sai", artist: "Prabhakar", url: "https://res.cloudinary.com/dohztktv3/video/upload/v1778757787/Allah_Sai_Maula_Sai___Sung_by_Prabhakar_dpofou.mp3", cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=500" },
    { title: "Allah Naama Bhajo", artist: "Prabhakar", url: "https://res.cloudinary.com/dohztktv3/video/upload/v1778757785/Allah_Naama_Bhajo_Bhajore_Bhajo_Moula_Naama_Bhajo___Sung_by_Prabhakar_u570ei.mp3", cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=500" }
];

const songsListEl = document.getElementById('songs-list');
const audio = document.getElementById('audio-element');
const playPauseBtn = document.getElementById('play-pause-btn');
const mainPlayBtn = document.getElementById('main-play-btn');
const playIcon = document.getElementById('play-icon');
const mainPlayIcon = document.getElementById('main-play-icon');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const progressArea = document.getElementById('progress-area');
const volumeBar = document.getElementById('volume-bar');
const volumeArea = document.getElementById('volume-area');
const currentTimeEl = document.getElementById('current-time');
const totalDurationEl = document.getElementById('total-duration');

const currentCover = document.getElementById('current-cover');
const currentTitle = document.getElementById('current-title');
const currentArtist = document.getElementById('current-artist');

let currentSongIndex = 0;
let isPlaying = false;

// Render Songs
function renderSongs() {
    songsListEl.innerHTML = '';
    songs.forEach((song, index) => {
        const tr = document.createElement('div');
        tr.className = 'song-row';
        tr.innerHTML = `
            <div class="song-num">${index + 1}</div>
            <div class="song-info">
                <img src="${song.cover}" alt="cover" class="song-thumb">
                <div class="song-title-wrap">
                    <div class="song-title">${song.title}</div>
                    <div class="song-artist">${song.artist}</div>
                </div>
            </div>
            <div class="song-album">Divine Melodies</div>
            <div class="song-duration">--:--</div>
        `;
        tr.addEventListener('click', () => loadAndPlaySong(index));
        songsListEl.appendChild(tr);
    });
}

function loadAndPlaySong(index) {
    currentSongIndex = index;
    const song = songs[index];
    audio.src = song.url;
    
    currentCover.src = song.cover;
    currentTitle.textContent = song.title;
    currentArtist.textContent = song.artist;
    
    updateActiveRow();
    playSong();
}

function updateActiveRow() {
    const rows = document.querySelectorAll('.song-row');
    rows.forEach((row, idx) => {
        if (idx === currentSongIndex) {
            row.classList.add('playing');
            row.querySelector('.song-num').innerHTML = isPlaying ? '<i class="ph ph-speaker-high" style="color:var(--accent)"></i>' : '<i class="ph ph-speaker-high" style="color:var(--accent)"></i>';
        } else {
            row.classList.remove('playing');
            row.querySelector('.song-num').innerHTML = idx + 1;
        }
    });
}

function playSong() {
    isPlaying = true;
    playIcon.classList.replace('ph-play-fill', 'ph-pause-fill');
    mainPlayIcon.classList.replace('ph-play-fill', 'ph-pause-fill');
    audio.play();
    updateActiveRow();
}

function pauseSong() {
    isPlaying = false;
    playIcon.classList.replace('ph-pause-fill', 'ph-play-fill');
    mainPlayIcon.classList.replace('ph-pause-fill', 'ph-play-fill');
    audio.pause();
    updateActiveRow();
}

function prevSong() {
    currentSongIndex--;
    if (currentSongIndex < 0) {
        currentSongIndex = songs.length - 1;
    }
    loadAndPlaySong(currentSongIndex);
}

function nextSong() {
    currentSongIndex++;
    if (currentSongIndex > songs.length - 1) {
        currentSongIndex = 0;
    }
    loadAndPlaySong(currentSongIndex);
}

function formatTime(time) {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

// Event Listeners
playPauseBtn.addEventListener('click', () => {
    if (audio.src) {
        isPlaying ? pauseSong() : playSong();
    } else {
        loadAndPlaySong(0);
    }
});

mainPlayBtn.addEventListener('click', () => {
    if (audio.src) {
        isPlaying ? pauseSong() : playSong();
    } else {
        loadAndPlaySong(0);
    }
});

prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);

audio.addEventListener('timeupdate', (e) => {
    const currentTime = e.target.currentTime;
    const duration = e.target.duration;
    let progressWidth = (currentTime / duration) * 100;
    progressBar.style.width = `${progressWidth}%`;
    
    currentTimeEl.textContent = formatTime(currentTime);
    if(duration) {
        totalDurationEl.textContent = formatTime(duration);
    }
});

audio.addEventListener('ended', nextSong);

progressArea.addEventListener('click', (e) => {
    let progressWidth = progressArea.clientWidth;
    let clickedOffsetX = e.offsetX;
    let songDuration = audio.duration;
    audio.currentTime = (clickedOffsetX / progressWidth) * songDuration;
    if (!isPlaying) playSong();
});

volumeArea.addEventListener('click', (e) => {
    let volumeWidth = volumeArea.clientWidth;
    let clickedOffsetX = e.offsetX;
    let newVolume = clickedOffsetX / volumeWidth;
    audio.volume = newVolume;
    volumeBar.style.width = `${newVolume * 100}%`;
});

// Initialize
renderSongs();
document.getElementById('total-songs').textContent = `${songs.length} songs`;

// Set initial volume
audio.volume = 1;
