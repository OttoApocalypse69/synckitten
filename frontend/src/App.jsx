import React, { useState, useEffect, useRef } from 'react';

const API_BASE = 'http://127.0.0.1:8000/api';

// Animated Kawaii Mascot SVGs
function MimiSvg({ state }) {
  let eyes = (
    <>
      <circle cx="38" cy="50" r="3.5" fill="#4a3c54" />
      <circle cx="62" cy="50" r="3.5" fill="#4a3c54" />
      <circle cx="36.5" cy="48.5" r="1.2" fill="#fff" />
      <circle cx="60.5" cy="48.5" r="1.2" fill="#fff" />
    </>
  );
  if (state === 'sleeping') {
    eyes = (
      <>
        <path d="M 34 50 Q 38 53 42 50" fill="none" stroke="#4a3c54" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 58 50 Q 62 53 66 50" fill="none" stroke="#4a3c54" strokeWidth="2.5" strokeLinecap="round" />
      </>
    );
  } else if (state === 'working') {
    eyes = (
      <>
        <path d="M 34 52 Q 38 48 42 52" fill="none" stroke="#4a3c54" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 58 52 Q 62 48 66 52" fill="none" stroke="#4a3c54" strokeWidth="2.5" strokeLinecap="round" />
      </>
    );
  } else if (state === 'sad') {
    eyes = (
      <>
        <path d="M 34 49 L 42 53" stroke="#4a3c54" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 66 49 L 58 53" stroke="#4a3c54" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 38 56 C 38 60 36 62 38 64" fill="none" stroke="#a9def9" strokeWidth="2" strokeLinecap="round" />
        <path d="M 62 56 C 62 60 60 62 62 64" fill="none" stroke="#a9def9" strokeWidth="2" strokeLinecap="round" />
      </>
    );
  }

  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      {/* Ears */}
      <path d="M 18 35 L 34 15 L 44 38 Z" fill="#ffffff" stroke="#ffccd5" strokeWidth="3" strokeLinejoin="round" />
      <path d="M 22 33 L 31 18 L 38 34 Z" fill="#ffccd5" />
      <path d="M 82 35 L 66 15 L 56 38 Z" fill="#ffffff" stroke="#ffccd5" strokeWidth="3" strokeLinejoin="round" />
      <path d="M 78 33 L 69 18 L 62 34 Z" fill="#ffccd5" />
      {/* Head */}
      <circle cx="50" cy="55" r="35" fill="#ffffff" stroke="#ffccd5" strokeWidth="3" />
      {/* Eyes */}
      {eyes}
      {/* Blush */}
      <circle cx="28" cy="58" r="5" fill="#ff85a2" opacity="0.4" />
      <circle cx="72" cy="58" r="5" fill="#ff85a2" opacity="0.4" />
      {/* Mouth */}
      <path d="M 46 58 Q 50 62 50 58 Q 50 62 54 58" fill="none" stroke="#4a3c54" strokeWidth="2.5" strokeLinecap="round" />
      {/* Whiskers */}
      <line x1="12" y1="55" x2="22" y2="57" stroke="#ffd3e0" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="13" y1="61" x2="21" y2="61" stroke="#ffd3e0" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="88" y1="55" x2="78" y2="57" stroke="#ffd3e0" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="87" y1="61" x2="79" y2="61" stroke="#ffd3e0" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function KumaSvg({ state }) {
  let eyes = (
    <>
      <circle cx="36" cy="50" r="3.5" fill="#4a3c54" />
      <circle cx="64" cy="50" r="3.5" fill="#4a3c54" />
      <circle cx="34.5" cy="48.5" r="1.2" fill="#fff" />
      <circle cx="62.5" cy="48.5" r="1.2" fill="#fff" />
    </>
  );
  if (state === 'sleeping') {
    eyes = (
      <>
        <path d="M 32 50 Q 36 53 40 50" fill="none" stroke="#4a3c54" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 60 50 Q 64 53 68 50" fill="none" stroke="#4a3c54" strokeWidth="2.5" strokeLinecap="round" />
      </>
    );
  } else if (state === 'working') {
    eyes = (
      <>
        <path d="M 32 52 Q 36 48 40 52" fill="none" stroke="#4a3c54" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 60 52 Q 64 48 68 52" fill="none" stroke="#4a3c54" strokeWidth="2.5" strokeLinecap="round" />
      </>
    );
  } else if (state === 'sad') {
    eyes = (
      <>
        <path d="M 32 49 L 40 53" stroke="#4a3c54" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 68 49 L 60 53" stroke="#4a3c54" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 36 56 C 36 60 34 62 36 64" fill="none" stroke="#a9def9" strokeWidth="2" strokeLinecap="round" />
        <path d="M 64 56 C 64 60 62 62 64 64" fill="none" stroke="#a9def9" strokeWidth="2" strokeLinecap="round" />
      </>
    );
  }

  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      {/* Ears */}
      <circle cx="25" cy="25" r="12" fill="#f5cb5c" stroke="#ffd3e0" strokeWidth="3" />
      <circle cx="25" cy="25" r="7" fill="#ffd3e0" />
      <circle cx="75" cy="25" r="12" fill="#f5cb5c" stroke="#ffd3e0" strokeWidth="3" />
      <circle cx="75" cy="25" r="7" fill="#ffd3e0" />
      {/* Head */}
      <circle cx="50" cy="55" r="35" fill="#f5cb5c" stroke="#ffd3e0" strokeWidth="3" />
      {/* Eyes */}
      {eyes}
      {/* Blush */}
      <circle cx="26" cy="56" r="4.5" fill="#ff85a2" opacity="0.4" />
      <circle cx="74" cy="56" r="4.5" fill="#ff85a2" opacity="0.4" />
      {/* Snout */}
      <ellipse cx="50" cy="58" rx="8" ry="6" fill="#fffdfa" stroke="#ffd3e0" strokeWidth="1.5" />
      <polygon points="48,56 52,56 50,59" fill="#4a3c54" />
      <path d="M 50 59 L 50 62" stroke="#4a3c54" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function UsagiSvg({ state }) {
  let eyes = (
    <>
      <circle cx="36" cy="56" r="3.5" fill="#4a3c54" />
      <circle cx="64" cy="56" r="3.5" fill="#4a3c54" />
      <circle cx="34.5" cy="54.5" r="1.2" fill="#fff" />
      <circle cx="62.5" cy="54.5" r="1.2" fill="#fff" />
    </>
  );
  if (state === 'sleeping') {
    eyes = (
      <>
        <path d="M 32 56 Q 36 59 40 56" fill="none" stroke="#4a3c54" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 60 56 Q 64 59 68 56" fill="none" stroke="#4a3c54" strokeWidth="2.5" strokeLinecap="round" />
      </>
    );
  } else if (state === 'working') {
    eyes = (
      <>
        <path d="M 32 58 Q 36 54 40 58" fill="none" stroke="#4a3c54" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 60 58 Q 64 54 68 58" fill="none" stroke="#4a3c54" strokeWidth="2.5" strokeLinecap="round" />
      </>
    );
  } else if (state === 'sad') {
    eyes = (
      <>
        <path d="M 32 55 L 40 59" stroke="#4a3c54" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 68 55 L 60 59" stroke="#4a3c54" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 36 62 C 36 66 34 68 36 70" fill="none" stroke="#a9def9" strokeWidth="2" strokeLinecap="round" />
        <path d="M 64 62 C 64 66 62 68 64 70" fill="none" stroke="#a9def9" strokeWidth="2" strokeLinecap="round" />
      </>
    );
  }

  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      {/* Long Ears */}
      <rect x="30" y="5" width="12" height="38" rx="6" fill="#ffffff" stroke="#ffccd5" strokeWidth="3" />
      <rect x="33" y="10" width="6" height="25" rx="3" fill="#ffccd5" />
      <rect x="58" y="5" width="12" height="38" rx="6" fill="#ffffff" stroke="#ffccd5" strokeWidth="3" />
      <rect x="61" y="10" width="6" height="25" rx="3" fill="#ffccd5" />
      {/* Head */}
      <circle cx="50" cy="60" r="30" fill="#ffffff" stroke="#ffccd5" strokeWidth="3" />
      {/* Eyes */}
      {eyes}
      {/* Blush */}
      <circle cx="28" cy="62" r="4.5" fill="#ff85a2" opacity="0.4" />
      <circle cx="72" cy="62" r="4.5" fill="#ff85a2" opacity="0.4" />
      {/* Mouth */}
      <path d="M 48 64 L 52 67 M 52 64 L 48 67" stroke="#4a3c54" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function MascotSvg({ type, state }) {
  if (type === 'kuma') {
    return <KumaSvg state={state} />;
  }
  if (type === 'usagi') {
    return <UsagiSvg state={state} />;
  }
  return <MimiSvg state={state} />;
}

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [status, setStatus] = useState({
    pipeline_running: false,
    mode: 'simulation',
    whisper_model: 'tiny',
    counts: { queued: 0, syncing: false, pending_review: 0, approved: 0, error: 0 },
    current_song: null
  });
  const [songs, setSongs] = useState([]);
  const [logs, setLogs] = useState([]);
  const [newSong, setNewSong] = useState({ artist: '', title: '', lyrics: '' });
  const [settings, setSettings] = useState({ mode: 'simulation', whisper_model: 'tiny' });
  
  // Customization States
  const [theme, setTheme] = useState(() => localStorage.getItem('synckitten-theme') || 'pink');
  const [mascot, setMascot] = useState(() => localStorage.getItem('synckitten-mascot') || 'mimi');
  const [mascotMessage, setMascotMessage] = useState('😺 Purr... Welcome to SyncKitten! Add some songs to get started!');
  const [mascotState, setMascotState] = useState('happy'); // 'happy', 'working', 'sleeping', 'sad'
  const [sparkles, setSparkles] = useState([]);
  const [isPublishing, setIsPublishing] = useState(false);
  const [isFetching, setIsFetching] = useState(false);
  const [fetchQuery, setFetchQuery] = useState('');

  // Review Studio States
  const [selectedSong, setSelectedSong] = useState(null);
  const [playbackTime, setPlaybackTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [editingWord, setEditingWord] = useState(null); // { wordIndex: 0, word: '', start: 0, end: 0 }
  const [lrcEditorText, setLrcEditorText] = useState('');
  const [publishToLrclib, setPublishToLrclib] = useState(true);

  const audioRef = useRef(null);
  const logTerminalRef = useRef(null);

  // Mascot Configurations
  const mascotsInfo = {
    mimi: {
      name: 'Mimi',
      emoji: '🐱',
      faces: { happy: '(=^･ωcirc;^=)🐾', working: '⚙️ ฅ(•ㅅ•)ฅ', sleeping: '(ᴗ͈ˬᴗ͈)💤', sad: '｡･ﾟﾟ･(>д<)･ﾟﾟ･｡' }
    },
    kuma: {
      name: 'Kuma',
      emoji: '🐻',
      faces: { happy: 'ʕ•ᴥ•ʔ 🍡', working: '🛠️ ʕ •̀ ω •́ ʔ', sleeping: 'ʕ - ᴥ - ʔ💤', sad: 'ʕ⊙ ᴥ ⊙ʔ💔' }
    },
    usagi: {
      name: 'Usagi',
      emoji: '🐰',
      faces: { happy: '(ㅅ• - •)🐰', working: '⚡ (✿◠‿◠)', sleeping: '(─‿─)💤', sad: '🐰 (╥﹏╥)' }
    }
  };

  // Web Audio Chime Synthesizer
  const playChime = (type) => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (type === 'click') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.12);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.12);
      } else if (type === 'success') {
        const playNote = (freq, time, duration) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, time);
          gain.gain.setValueAtTime(0.06, time);
          gain.gain.linearRampToValueAtTime(0, time + duration);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(time);
          osc.stop(time + duration);
        };
        playNote(523.25, ctx.currentTime, 0.08); // C5
        playNote(659.25, ctx.currentTime + 0.07, 0.12); // E5
      } else if (type === 'level_up') {
        const playNote = (freq, time, duration) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, time);
          gain.gain.setValueAtTime(0.06, time);
          gain.gain.linearRampToValueAtTime(0, time + duration);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(time);
          osc.stop(time + duration);
        };
        const base = ctx.currentTime;
        playNote(523.25, base, 0.08); // C5
        playNote(659.25, base + 0.06, 0.08); // E5
        playNote(783.99, base + 0.12, 0.08); // G5
        playNote(1046.50, base + 0.18, 0.25); // C6
      } else if (type === 'error') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(260, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(100, ctx.currentTime + 0.35);
        gain.gain.setValueAtTime(0.04, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.35);
      }
    } catch (e) {
      console.warn('AudioContext failed:', e);
    }
  };

  // Sparkle Confetti Blast
  const triggerSparkles = () => {
    const emojis = ['✨', '💖', '⭐', '🐾', '🎀', '🍡', '🍭', '🧁', '🌈'];
    const newSparkles = [];
    for (let i = 0; i < 40; i++) {
      const angle = Math.random() * 2 * Math.PI;
      const dist = 60 + Math.random() * 280;
      const dx = `${Math.cos(angle) * dist}px`;
      const dy = `${Math.sin(angle) * dist}px`;
      const scale = 0.5 + Math.random() * 1.2;
      const rotateAngle = `${Math.random() * 360}deg`;
      const delay = `${Math.random() * 0.2}s`;
      const color = `hsl(${Math.random() * 360}, 100%, 75%)`;
      
      newSparkles.push({
        id: Math.random(),
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        dx,
        dy,
        scale,
        angle: rotateAngle,
        delay,
        color
      });
    }
    setSparkles(newSparkles);
    setTimeout(() => setSparkles([]), 1500);
  };

  // Sync theme selection to DOM attributes and local storage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('synckitten-theme', theme);
  }, [theme]);

  // Sync mascot selection to local storage
  useEffect(() => {
    localStorage.setItem('synckitten-mascot', mascot);
  }, [mascot]);

  // Poll status and songs
  useEffect(() => {
    fetchStatus();
    fetchSongs();
    
    const interval = setInterval(() => {
      fetchStatus();
      if (activeTab === 'dashboard') {
        fetchLogs();
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [activeTab]);

  // Reactively update Mascot Message based on status
  useEffect(() => {
    const mName = mascotsInfo[mascot].name;
    if (isPublishing) {
      setMascotState('working');
      setMascotMessage(`🧩 ${mName} is crunching numbers! Solving the cryptographic Proof-of-Work to publish your lyrics directly to LRCLIB! 🌐`);
    } else if (isFetching) {
      setMascotState('working');
      setMascotMessage(`🔍 ${mName} is scanning LRCLIB database looking for songs with missing word-synchronization! 🐾`);
    } else if (status.current_song) {
      setMascotState('working');
      setMascotMessage(`⚙️ Aligning "${status.current_song.artist} - ${status.current_song.title}" on the GPU! Let ${mName} handle the timing! 🎶`);
    } else if (status.pipeline_running) {
      setMascotState('working');
      setMascotMessage(`👀 ${mName} is watching the queue for new songs to align... drop one in or trigger an Auto-Fetch! 🍡`);
    } else {
      if (status.counts.error > 0) {
        setMascotState('sad');
        setMascotMessage(`😿 Oh no! ${mName} sees an error in the logs! Click on the delete/fix button so I can stop crying! 💔`);
      } else if (status.counts.pending_review > 0) {
        setMascotState('happy');
        setMascotMessage(`✨ Synchronization complete! ${mName} found ${status.counts.pending_review} song(s) waiting for your review in the Review Studio! 🧁`);
      } else {
        setMascotState('sleeping');
        setMascotMessage(`💤 Zzz... ${mName} is sleeping. Wake me up by toggling the Aligner Pipeline in the header! 🌸`);
      }
    }
  }, [status, mascot, isPublishing, isFetching]);

  useEffect(() => {
    if (logTerminalRef.current) {
      logTerminalRef.current.scrollTop = logTerminalRef.current.scrollHeight;
    }
  }, [logs]);

  // Synchronize audio playback Seek Bar
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setPlaybackTime(audio.currentTime);
    };

    const handleEnded = () => {
      setIsPlaying(false);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [selectedSong]);

  const fetchStatus = async () => {
    try {
      const res = await fetch(`${API_BASE}/status?_=${Date.now()}`);
      const data = await res.json();
      setStatus(data);
      setSettings({ mode: data.mode, whisper_model: data.whisper_model });
    } catch (err) {
      console.error('Error fetching status:', err);
    }
  };

  const fetchSongs = async () => {
    try {
      const res = await fetch(`${API_BASE}/songs?_=${Date.now()}`);
      const data = await res.json();
      setSongs(data);
    } catch (err) {
      console.error('Error fetching songs:', err);
    }
  };

  const fetchLogs = async () => {
    try {
      const res = await fetch(`${API_BASE}/logs?_=${Date.now()}`);
      const data = await res.json();
      setLogs(data.logs);
    } catch (err) {
      console.error('Error fetching logs:', err);
    }
  };

  const togglePipeline = async () => {
    playChime('click');
    const endpoint = status.pipeline_running ? 'stop' : 'start';
    try {
      await fetch(`${API_BASE}/pipeline/${endpoint}`, { method: 'POST' });
      fetchStatus();
      fetchLogs();
    } catch (err) {
      console.error('Error toggling pipeline:', err);
    }
  };

  const handleSettingChange = async (key, val) => {
    playChime('click');
    const updatedSettings = { ...settings, [key]: val };
    setSettings(updatedSettings);
    try {
      await fetch(`${API_BASE}/settings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedSettings),
      });
      fetchStatus();
      fetchLogs();
    } catch (err) {
      console.error('Error saving settings:', err);
    }
  };

  const handleAddSong = async (e) => {
    e.preventDefault();
    if (!newSong.artist || !newSong.title || !newSong.lyrics) return;
    playChime('click');
    try {
      await fetch(`${API_BASE}/songs/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSong),
      });
      setNewSong({ artist: '', title: '', lyrics: '' });
      fetchSongs();
      fetchStatus();
      playChime('success');
    } catch (err) {
      console.error('Error adding song:', err);
    }
  };

  const handleAutoFetch = async (e) => {
    e.preventDefault();
    if (!fetchQuery) return;
    playChime('click');
    setIsFetching(true);
    try {
      const res = await fetch(`${API_BASE}/lrclib/auto-fetch`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: fetchQuery }),
      });
      const data = await res.json();
      setIsFetching(false);
      setFetchQuery('');
      fetchSongs();
      fetchStatus();
      
      if (data.added > 0) {
        playChime('level_up');
        triggerSparkles();
        alert(data.message);
      } else if (data.found === 0) {
        playChime('error');
        alert(`No songs found on LRCLIB matching "${fetchQuery}". Try another search term! 🐾`);
      } else {
        playChime('success');
        alert(`Finished scanning. All discovered songs (${data.found}) are already in your queue! 🌸`);
      }
    } catch (err) {
      setIsFetching(false);
      playChime('error');
      alert(`Auto-fetch scanner failed: ${err.message}`);
    }
  };

  const handleDeleteSong = async (id) => {
    playChime('click');
    if (!confirm('Are you sure you want to delete this track from the database? 🐾')) return;
    try {
      await fetch(`${API_BASE}/songs/${id}`, { method: 'DELETE' });
      if (selectedSong && selectedSong.id === id) {
        setSelectedSong(null);
        setIsPlaying(false);
      }
      fetchSongs();
      fetchStatus();
    } catch (err) {
      console.error('Error deleting song:', err);
    }
  };

  const handleRejectSong = async (id) => {
    playChime('click');
    if (!confirm('Are you sure you want to reject this song and send it back to the alignment queue? 🐾')) return;
    try {
      const res = await fetch(`${API_BASE}/songs/${id}/reject`, { method: 'POST' });
      if (res.ok) {
        playChime('success');
        alert('Song rejected! It has been returned to the queue for re-alignment. 🌸');
        setSelectedSong(null);
        setIsPlaying(false);
        fetchSongs();
        fetchStatus();
      } else {
        alert('Failed to reject song.');
      }
    } catch (err) {
      console.error('Error rejecting song:', err);
    }
  };

  // Setup Review Studio
  const handleSelectSongForReview = (song) => {
    playChime('click');
    setSelectedSong(song);
    setIsPlaying(false);
    setPlaybackTime(0);
    setLrcEditorText(song.lrc);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  const handlePlayPause = () => {
    const audio = audioRef.current;
    if (!audio) return;
    playChime('click');
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(err => console.error(err));
    }
  };

  const handleSeekChange = (e) => {
    const time = parseFloat(e.target.value);
    setPlaybackTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  const formatTimeMinutes = (time) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    const ms = Math.floor((time - Math.floor(time)) * 100);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
  };

  const rebuildLrc = (words) => {
    const lines = {};
    words.forEach(w => {
      if (!lines[w.line_idx]) {
        lines[w.line_idx] = [];
      }
      lines[w.line_idx].push(w);
    });

    const lrcLines = [];
    Object.keys(lines).sort((a,b) => parseInt(a) - parseInt(b)).forEach(lineIdx => {
      const lineWords = lines[lineIdx];
      if (lineWords.length === 0) return;
      
      const lineStart = formatTimeMinutes(lineWords[0].start);
      let lineLrc = `[${lineStart}]`;
      
      lineWords.forEach(w => {
        lineLrc += ` <${formatTimeMinutes(w.start)}>${w.word}`;
      });
      lrcLines.push(lineLrc);
    });

    return lrcLines.join('\n');
  };

  const handleWordClick = (word, index) => {
    playChime('click');
    setEditingWord({
      index,
      ...word
    });
  };

  const saveWordEdit = () => {
    if (!editingWord || !selectedSong) return;
    
    const updatedWords = [...selectedSong.words];
    updatedWords[editingWord.index] = {
      word: editingWord.word,
      start: parseFloat(editingWord.start),
      end: parseFloat(editingWord.end),
      line_idx: editingWord.line_idx
    };
    
    updatedWords.sort((a,b) => {
      if (a.line_idx === b.line_idx) {
        return a.start - b.start;
      }
      return a.line_idx - b.line_idx;
    });

    const newLrc = rebuildLrc(updatedWords);
    
    setSelectedSong({
      ...selectedSong,
      words: updatedWords,
      lrc: newLrc
    });
    setLrcEditorText(newLrc);
    setEditingWord(null);
    playChime('success');
  };

  const handleSaveReview = async (approved) => {
    if (!selectedSong) return;
    playChime('click');

    // If approved and the user wants to publish to LRCLIB
    if (approved && publishToLrclib) {
      setIsPublishing(true);
      try {
        // 1. Save local changes first
        await fetch(`${API_BASE}/songs/${selectedSong.id}/review`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            lrc: lrcEditorText,
            words: selectedSong.words,
            approved: false // save changes but don't finalize/delete audio yet
          })
        });

        // 2. Solve PoW Challenge and Publish to LRCLIB (Synchronous call, takes a few seconds)
        const pubRes = await fetch(`${API_BASE}/songs/${selectedSong.id}/publish`, {
          method: 'POST'
        });
        
        if (!pubRes.ok) {
          const errData = await pubRes.json();
          throw new Error(errData.detail || 'Failed publishing to LRCLIB.');
        }
        
        setIsPublishing(false);
        playChime('level_up');
        triggerSparkles();
        alert(`Successfully published to LRCLIB! 🌐✨\nYour synced lyrics are now live and globally available.`);
        
        setSelectedSong(null);
        setIsPlaying(false);
        fetchSongs();
        fetchStatus();
      } catch (err) {
        setIsPublishing(false);
        playChime('error');
        alert(`LRCLIB Publishing failed: ${err.message}\nSaved changes locally as draft.`);
      }
      return;
    }

    // Standard local approval/saving
    try {
      const res = await fetch(`${API_BASE}/songs/${selectedSong.id}/review`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lrc: lrcEditorText,
          words: selectedSong.words,
          approved
        })
      });
      const data = await res.json();
      
      setSelectedSong(data);
      fetchSongs();
      fetchStatus();
      
      if (approved) {
        playChime('level_up');
        triggerSparkles();
        alert('Song approved locally! Audio cache cleaned up. 💖🐾');
        setSelectedSong(null);
        setIsPlaying(false);
      } else {
        playChime('success');
        alert('Draft changes saved successfully! 🌸');
      }
    } catch (err) {
      console.error('Error saving review:', err);
    }
  };

  const getMascotFace = () => {
    const info = mascotsInfo[mascot];
    return info.faces[mascotState] || info.faces.happy;
  };

  return (
    <div className="app-container">
      {/* Sparkles Overlay */}
      {sparkles.length > 0 && (
        <div className="sparkle-container">
          {sparkles.map(s => (
            <div 
              key={s.id} 
              className="sparkle-particle"
              style={{
                '--dx': s.dx,
                '--dy': s.dy,
                '--scale': s.scale,
                '--angle': s.angle,
                animationDelay: s.delay,
                color: s.color
              }}
            >
              {s.emoji}
            </div>
          ))}
        </div>
      )}

      {/* App Header */}
      <header className="app-header">
        <div className="logo-section">
          <h1>
            <span className="logo-paw">🐾</span>
            SyncKitten
          </h1>
        </div>
        <div className="header-status">
          <button 
            className={`cute-btn ${status.pipeline_running ? 'danger' : 'primary'}`} 
            onClick={togglePipeline}
          >
            {status.pipeline_running ? (
              <><i className="fa-solid fa-pause"></i> Stop Pipeline</>
            ) : (
              <><i className="fa-solid fa-play"></i> Start Pipeline</>
            )}
          </button>
          <span className={`status-badge ${status.pipeline_running ? 'running' : 'stopped'}`}>
            {status.pipeline_running ? 'Aligner Active ✨' : 'Sleeping Zzz 💤'}
          </span>
        </div>
      </header>

      {/* Mascot Card */}
      <section className="mascot-card">
        <div className="mascot-avatar">
          <MascotSvg type={mascot} state={mascotState} />
          <div className="mascot-status-icon">💖</div>
        </div>
        <div className="mascot-bubble">
          <div className="mascot-text">
            <strong>{getMascotFace()} says:</strong>
            <p>{mascotMessage}</p>
          </div>
          {/* Mascot Selector */}
          <div className="mascot-selector">
            <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center' }}>Choose Mascot:</span>
            <button className={`mascot-selector-btn ${mascot === 'mimi' ? 'active' : ''}`} onClick={() => { playChime('click'); setMascot('mimi'); }}>🐱 Mimi</button>
            <button className={`mascot-selector-btn ${mascot === 'kuma' ? 'active' : ''}`} onClick={() => { playChime('click'); setMascot('kuma'); }}>🐻 Kuma</button>
            <button className={`mascot-selector-btn ${mascot === 'usagi' ? 'active' : ''}`} onClick={() => { playChime('click'); setMascot('usagi'); }}>🐰 Usagi</button>
          </div>
        </div>
      </section>

      {/* Tab Selectors */}
      <nav className="app-tabs">
        <button 
          className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => { playChime('click'); setActiveTab('dashboard'); }}
        >
          <i className="fa-solid fa-chart-line"></i> Dashboard
        </button>
        <button 
          className={`tab-btn ${activeTab === 'queue' ? 'active' : ''}`}
          onClick={() => { playChime('click'); setActiveTab('queue'); }}
        >
          <i className="fa-solid fa-list-ol"></i> Manage Queue ({songs.length})
        </button>
        <button 
          className={`tab-btn ${activeTab === 'review' ? 'active' : ''}`}
          onClick={() => { playChime('click'); setActiveTab('review'); }}
        >
          <i className="fa-solid fa-music"></i> Review Studio ({songs.filter(s => s.status === 'pending_review').length})
        </button>
      </nav>

      {/* Main Body Tabs */}
      {activeTab === 'dashboard' && (
        <div className="dashboard-grid">
          {/* Left Column: Logs and Status */}
          <div className="dashboard-left">
            <div className="kawaii-panel">
              <div className="panel-header">
                <h2><i className="fa-solid fa-terminal"></i> Live Aligner Log</h2>
                <button className="cute-btn secondary" onClick={() => { playChime('click'); fetchLogs(); }} style={{ padding: '6px 12px', fontSize: '12px' }}>
                  <i className="fa-solid fa-rotate"></i> Refresh
                </button>
              </div>
              <div className="terminal-container" ref={logTerminalRef}>
                {logs.length > 0 ? (
                  logs.map((log, i) => (
                    <div key={i} className={`log-line ${log.includes('===') ? 'system' : ''}`}>
                      {log}
                    </div>
                  ))
                ) : (
                  <div className="empty-state">No logs yet. Click "Start Pipeline" to launch the aligner loop.</div>
                )}
              </div>
            </div>

            {status.current_song && (
              <div className="kawaii-panel" style={{ borderLeftColor: 'var(--color-primary)' }}>
                <div className="panel-header">
                  <h2><i className="fa-solid fa-spinner fa-spin"></i> Aligning Right Now...</h2>
                </div>
                <div style={{ display: 'flex', justifycontent: 'space-between', marginBottom: '8px' }}>
                  <strong>{status.current_song.artist} - {status.current_song.title}</strong>
                  <span className="badge syncing">syncing</span>
                </div>
                <div style={{ background: '#f1f3f5', height: '14px', borderRadius: '10px', overflow: 'hidden', position: 'relative' }}>
                  <div style={{ background: 'var(--color-primary)', width: '60%', height: '100%', borderRadius: '10px', animation: 'pulse 1.5s infinite alternate' }}></div>
                </div>
                <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '8px' }}>
                  Searching audio, downloading track, and aligning words via WhisperX or DirectML.
                </p>
              </div>
            )}
          </div>

          {/* Right Column: Settings & Setup */}
          <div className="dashboard-right">
            <div className="kawaii-panel">
              <div className="panel-header">
                <h2><i className="fa-solid fa-gears"></i> Settings</h2>
              </div>
              <div className="settings-list">
                <div className="setting-row">
                  <div className="setting-label">
                    <span>App Theme</span>
                    <span className="setting-desc">Pastel color palettes</span>
                  </div>
                  <div className="theme-picker">
                    <button className={`theme-picker-btn ${theme === 'pink' ? 'active' : ''}`} style={{ background: '#ff85a2' }} onClick={() => setTheme('pink')}></button>
                    <button className={`theme-picker-btn ${theme === 'green' ? 'active' : ''}`} style={{ background: '#52b788' }} onClick={() => setTheme('green')}></button>
                    <button className={`theme-picker-btn ${theme === 'purple' ? 'active' : ''}`} style={{ background: '#b5179e' }} onClick={() => setTheme('purple')}></button>
                  </div>
                </div>

                <div className="setting-row">
                  <div className="setting-label">
                    <span>GPU / Sim Mode</span>
                    <span className="setting-desc">DirectML GPU or Mock</span>
                  </div>
                  <select 
                    className="cute-select" 
                    value={settings.mode}
                    onChange={(e) => handleSettingChange('mode', e.target.value)}
                  >
                    <option value="simulation">Simulated (Instant)</option>
                    <option value="directml">DirectML GPU (AMD)</option>
                    <option value="whisperx">WhisperX (CPU/CUDA)</option>
                  </select>
                </div>

                <div className="setting-row">
                  <div className="setting-label">
                    <span>Whisper Model</span>
                    <span className="setting-desc">Smaller models align faster</span>
                  </div>
                  <select 
                    className="cute-select" 
                    value={settings.whisper_model}
                    onChange={(e) => handleSettingChange('whisper_model', e.target.value)}
                  >
                    <option value="tiny">Tiny (Super Fast)</option>
                    <option value="base">Base (Fast)</option>
                    <option value="small">Small (Balanced)</option>
                    <option value="medium">Medium (Smart)</option>
                    <option value="large-v3">Large V3 (Genius)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="kawaii-panel">
              <div className="panel-header">
                <h2><i className="fa-solid fa-chart-pie"></i> Pipeline Stats</h2>
              </div>
              <div className="stats-container">
                <div className="stat-item">
                  <div className="stat-val">{status.counts.queued}</div>
                  <div className="stat-lbl">In Queue</div>
                </div>
                <div className="stat-item">
                  <div className="stat-val">{status.counts.pending_review}</div>
                  <div className="stat-lbl">Need Review</div>
                </div>
                <div className="stat-item">
                  <div className="stat-val">{status.counts.approved}</div>
                  <div className="stat-lbl">Approved</div>
                </div>
                <div className="stat-item" style={{ backgroundColor: status.counts.error > 0 ? 'var(--color-error)' : '' }}>
                  <div className="stat-val" style={{ color: status.counts.error > 0 ? 'var(--color-error-dark)' : '' }}>{status.counts.error}</div>
                  <div className="stat-lbl">Errors</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'queue' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          {/* Left Column: Manual Addition & Auto Fetcher */}
          <div>
            {/* Auto-Fetch Form */}
            <div className="kawaii-panel">
              <div className="panel-header">
                <h2><i className="fa-solid fa-cloud-arrow-down"></i> Auto-Fetch Unsynced Songs</h2>
              </div>
              <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '14px' }}>
                Type an artist's name (e.g. <em>Hatsune Miku</em>). SyncKitten will scan **LRCLIB** to automatically discover songs with missing word-timings and add them to the queue!
              </p>
              <form onSubmit={handleAutoFetch} style={{ display: 'flex', gap: '8px' }}>
                <input 
                  type="text" 
                  style={{ flexGrow: 1, padding: '10px', borderRadius: '12px', border: '2px solid var(--color-border)', outline: 'none' }}
                  placeholder="e.g. Taylor Swift" 
                  value={fetchQuery} 
                  onChange={e => setFetchQuery(e.target.value)}
                  required
                  disabled={isFetching}
                />
                <button type="submit" className="cute-btn primary" disabled={isFetching}>
                  {isFetching ? (
                    <><i className="fa-solid fa-spinner fa-spin"></i> Scanning...</>
                  ) : (
                    <><i className="fa-solid fa-magnifying-glass"></i> Auto-Fetch</>
                  )}
                </button>
              </form>
            </div>

            {/* Manual Form */}
            <div className="kawaii-panel">
              <div className="panel-header">
                <h2><i className="fa-solid fa-plus-circle"></i> Queue Song Manually</h2>
              </div>
              <form onSubmit={handleAddSong}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="form-group">
                    <label htmlFor="artist">Artist Name</label>
                    <input 
                      type="text" 
                      id="artist" 
                      placeholder="e.g. Hatsune Miku" 
                      value={newSong.artist} 
                      onChange={e => setNewSong({...newSong, artist: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="title">Song Title</label>
                    <input 
                      type="text" 
                      id="title" 
                      placeholder="e.g. Melt" 
                      value={newSong.title} 
                      onChange={e => setNewSong({...newSong, title: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="lyrics">Lyrics (Plain Text)</label>
                  <textarea 
                    id="lyrics" 
                    rows="4" 
                    placeholder="Insert lyrics here... one line per lyric" 
                    value={newSong.lyrics} 
                    onChange={e => setNewSong({...newSong, lyrics: e.target.value})}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="cute-btn primary">
                  <i className="fa-solid fa-folder-plus"></i> Queue Track
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Song List */}
          <div>
            <div className="kawaii-panel" style={{ minHeight: '480px' }}>
              <div className="panel-header">
                <h2><i className="fa-solid fa-list-check"></i> Database History ({songs.length})</h2>
              </div>
              {songs.length > 0 ? (
                <div className="song-queue-list">
                  {songs.map((song) => (
                    <div key={song.id} className="song-card">
                      <div className="song-info">
                        <h3>{song.artist} - {song.title}</h3>
                        <p style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                          <span>ID: {song.id.slice(0, 8)}...</span>
                          {song.duration > 0 && <span>• {Math.floor(song.duration / 60)}m {Math.floor(song.duration % 60)}s</span>}
                        </p>
                      </div>
                      <div className="song-actions">
                        <span className={`badge ${song.status}`}>
                          {song.status.replace('_', ' ')}
                        </span>
                        {song.status === 'pending_review' && (
                          <button 
                            className="cute-btn secondary" 
                            onClick={() => {
                              setActiveTab('review');
                              handleSelectSongForReview(song);
                            }}
                            style={{ padding: '6px 12px', fontSize: '12px' }}
                          >
                            <i className="fa-solid fa-music"></i> Review
                          </button>
                        )}
                        {song.status !== 'queued' && song.status !== 'syncing' && (
                          <button 
                            className="cute-btn secondary" 
                            onClick={() => handleRejectSong(song.id)}
                            style={{ padding: '6px 12px', fontSize: '12px' }}
                            title="Reject & Re-align"
                          >
                            <i className="fa-solid fa-rotate-left"></i> Re-align
                          </button>
                        )}
                        <button 
                          className="cute-btn danger" 
                          onClick={() => handleDeleteSong(song.id)}
                          style={{ padding: '6px 12px', fontSize: '12px' }}
                        >
                          <i className="fa-solid fa-trash-can"></i>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state" style={{ marginTop: '40px' }}>
                  <div className="empty-state-icon">🐾</div>
                  <p>No songs added yet. Try running an Auto-Fetch search!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'review' && (
        <div className="reviewer-layout">
          {/* Left Column: Synced Songs */}
          <div>
            <div className="kawaii-panel" style={{ height: '580px', display: 'flex', flexDirection: 'column' }}>
              <div className="panel-header">
                <h2><i className="fa-solid fa-folder-open"></i> Select Song</h2>
              </div>
              <div className="sidebar-song-list">
                {songs.filter(s => s.status === 'pending_review' || s.status === 'approved' || s.status === 'published').map((song) => (
                  <div 
                    key={song.id} 
                    className={`sidebar-song-item ${selectedSong && selectedSong.id === song.id ? 'active' : ''}`}
                    onClick={() => handleSelectSongForReview(song)}
                  >
                    <div style={{ fontWeight: 'bold', fontSize: '14px' }}>{song.artist}</div>
                    <div style={{ fontSize: '13px' }}>{song.title}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px', alignItems: 'center' }}>
                      <span className={`badge ${song.status}`} style={{ fontSize: '9px', padding: '2px 6px' }}>
                        {song.status.replace('_', ' ')}
                      </span>
                      <span style={{ fontSize: '10px' }}>{Math.floor(song.duration / 60)}m {Math.floor(song.duration % 60)}s</span>
                    </div>
                  </div>
                ))}
                {songs.filter(s => s.status === 'pending_review' || s.status === 'approved' || s.status === 'published').length === 0 && (
                  <div className="empty-state" style={{ padding: '24px 12px' }}>
                    <p style={{ fontSize: '13px' }}>No synced songs available yet. Align a song first! 🌸</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Review Workspace */}
          <div>
            {selectedSong ? (
              <div className="studio-editor">
                {/* Header */}
                <div className="studio-header">
                  <div className="studio-title">
                    <h3>{selectedSong.artist} - {selectedSong.title}</h3>
                    <p>Status: {selectedSong.status.replace('_', ' ')}</p>
                  </div>
                  {/* Sync to LRCLIB Toggle Checkbox */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: '500' }}>
                      <input 
                        type="checkbox" 
                        checked={publishToLrclib} 
                        onChange={(e) => { playChime('click'); setPublishToLrclib(e.target.checked); }}
                        style={{ cursor: 'pointer', width: '16px', height: '16px' }}
                        disabled={isPublishing}
                      />
                      <span>Publish to LRCLIB 🌐</span>
                    </label>
                    
                    <button 
                      className="cute-btn secondary" 
                      onClick={() => handleSaveReview(false)}
                      disabled={isPublishing}
                    >
                      <i className="fa-solid fa-floppy-disk"></i> Save Draft
                    </button>
                    <button 
                      className="cute-btn danger" 
                      onClick={() => handleRejectSong(selectedSong.id)}
                      disabled={isPublishing}
                      style={{ background: '#ffccd5', color: '#ff4d6d', borderColor: '#ffccd5' }}
                    >
                      <i className="fa-solid fa-rotate-left"></i> Reject & Re-align 🔄
                    </button>
                    <button 
                      className="cute-btn primary" 
                      onClick={() => handleSaveReview(true)}
                      disabled={isPublishing}
                    >
                      {isPublishing ? (
                        <><i className="fa-solid fa-spinner fa-spin"></i> Publishing... 🐾</>
                      ) : (
                        <><i className="fa-solid fa-heart"></i> Approve & Publish 💖</>
                      )}
                    </button>
                  </div>
                </div>

                {/* Audio Player */}
                <div className="cute-audio-player">
                  <button className="play-pause-btn" onClick={handlePlayPause} disabled={isPublishing}>
                    {isPlaying ? <i className="fa-solid fa-pause"></i> : <i className="fa-solid fa-play"></i>}
                  </button>
                  <div className="audio-controls">
                    <input 
                      type="range" 
                      className="time-seeker"
                      min="0"
                      max={selectedSong.duration || 100}
                      step="0.01"
                      value={playbackTime}
                      onChange={handleSeekChange}
                      disabled={isPublishing}
                    />
                    <div className="time-display">
                      {formatTimeMinutes(playbackTime)} / {formatTimeMinutes(selectedSong.duration)}
                    </div>
                  </div>
                  {/* Keep audio tag if audio_path exists, otherwise play simulated audio */}
                  {selectedSong.audio_path ? (
                    <audio 
                      ref={audioRef} 
                      src={`${API_BASE}/songs/${selectedSong.id}/audio`}
                    />
                  ) : (
                    <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Audio purged (approved)</span>
                  )}
                </div>

                {/* Lyrics highlighting workspace */}
                <div className="lyrics-view-container">
                  {selectedSong.words && selectedSong.words.length > 0 ? (
                    Object.entries(
                      selectedSong.words.reduce((acc, word, idx) => {
                        const lineIdx = word.line_idx;
                        if (!acc[lineIdx]) acc[lineIdx] = [];
                        acc[lineIdx].push({ ...word, globalIdx: idx });
                        return acc;
                      }, {})
                    ).map(([lineIdx, lineWords]) => {
                      const isActiveLine = lineWords.some(w => playbackTime >= w.start && playbackTime <= w.end);
                      const lineStartTime = lineWords[0].start;
                      
                      return (
                        <div key={lineIdx} className={`lyric-line-row ${isActiveLine ? 'active' : ''}`}>
                          <div className="line-info-row">
                            <span className="line-timestamp">Line Start: {formatTimeMinutes(lineStartTime)}</span>
                            <span>Line #{parseInt(lineIdx) + 1}</span>
                          </div>
                          <div className="word-bubbles-container">
                            {lineWords.map((word) => {
                              const isActiveWord = playbackTime >= word.start && playbackTime <= word.end;
                              return (
                                <div 
                                  key={word.globalIdx}
                                  className={`word-bubble ${isActiveWord ? 'active' : ''}`}
                                  onClick={() => !isPublishing && handleWordClick(word, word.globalIdx)}
                                >
                                  <span>{word.word}</span>
                                  <span className="word-bubble-time">{word.start.toFixed(1)}s</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="empty-state">
                      <p>No alignment word timestamps found.</p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="kawaii-panel" style={{ height: '580px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div className="empty-state">
                  <div className="empty-state-icon">🐾</div>
                  <h3>Welcome to Review Studio</h3>
                  <p style={{ marginTop: '8px' }}>Select a synced song from the sidebar to review, play the track, and edit word-level timings!</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Popover Modal for Editing Word Details */}
      {editingWord && (
        <>
          <div className="popover-backdrop" onClick={() => setEditingWord(null)}></div>
          <div className="editor-popover">
            <div className="popover-header">
              <h3><i className="fa-solid fa-pen-nib"></i> Edit Word Timing</h3>
              <button 
                onClick={() => setEditingWord(null)} 
                style={{ background: 'none', border: 'none', fontSize: '18px', cursor: 'pointer', color: 'var(--color-text-muted)' }}
              >
                ×
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="form-group">
                <label>Word Spelled</label>
                <input 
                  type="text" 
                  value={editingWord.word}
                  onChange={(e) => setEditingWord({ ...editingWord, word: e.target.value })}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-group">
                  <label>Start (s)</label>
                  <input 
                    type="number" 
                    step="0.05"
                    value={editingWord.start}
                    onChange={(e) => setEditingWord({ ...editingWord, start: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>End (s)</label>
                  <input 
                    type="number" 
                    step="0.05"
                    value={editingWord.end}
                    onChange={(e) => setEditingWord({ ...editingWord, end: e.target.value })}
                  />
                </div>
              </div>
            </div>
            <div className="popover-actions">
              <button className="cute-btn secondary" onClick={() => setEditingWord(null)}>
                Cancel
              </button>
              <button className="cute-btn primary" onClick={saveWordEdit}>
                Apply Timings 🐾
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
