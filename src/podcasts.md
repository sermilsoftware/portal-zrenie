---
layout: base.njk
title: Подкаст ОРИЕНТИР
permalink: /podcasts/
---

# Подкаст «ОРИЕНТИР»

<div style="margin: 20px 0;">
  <img src="/images/orientir-podcast.jpg" alt="Обложка подкаста ОРИЕНТИР: стилизованные руки держат смартфон, из которого исходит ярко светящаяся волна с иконками приложений и нотами" style="width: 100%; max-width: 500px; height: auto; border-radius: 8px;">
</div>

Информация, практические советы и аудиоматериалы для тех, кто теряет или потерял зрение, а также для их близких.

---

## Выпуск №1: Первые шаги при потере зрения. Что делать и куда обратиться?

В этом выпуске мы разбираем алгоритм действий для людей, сталкивающихся с развивающейся или внезапной потерей зрения. Вы узнаете, с чего начать реабилитацию, куда обращаться за бытовой и психологической помощью, какие существующие государственные и общественные организации могут оказать бесплатную поддержку, а также как сделать первые шаги к независимой жизни.

<div class="yt-player" tabindex="0" aria-label="Аудиоплеер подкаста. Используйте клавиши K для паузы, J и L для перемотки" style="background: #0f0f0f; color: #ffffff; padding: 20px; border-radius: 12px; max-width: 650px; margin: 20px 0; font-family: sans-serif;">

  <audio id="podcast-audio" preload="metadata">
    <source src="/audio/001.mp3" type="audio/mpeg">
    Ваш браузер не поддерживает встроенный аудиоплеер.
  </audio>

  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
    <span style="font-weight: bold; font-size: 1.1rem; color: #f1f1f1;">Выпуск №1</span>
    <span id="yt-time-display" aria-live="off" style="font-family: monospace; font-size: 1rem; color: #aaa;">00:00 / 00:00</span>
  </div>

  <div style="margin-bottom: 15px;">
    <label for="yt-seek-slider" class="sr-only" style="position:absolute; width:1px; height:1px; overflow:hidden;">Перемотка подкаста</label>
    <input 
      type="range" 
      id="yt-seek-slider" 
      value="0" 
      max="100" 
      aria-label="Полоса прокрутки аудиозаписи"
      style="width: 100%; height: 8px; cursor: pointer; accent-color: #ff0000; background: #444; border-radius: 4px;"
    >
  </div>

  <div style="display: flex; flex-wrap: wrap; gap: 10px; align-items: center; justify-content: space-between;">

    <div style="display: flex; align-items: center; gap: 8px;">
      <button id="yt-play-btn" aria-label="Воспроизвести подкаст" style="background: #ff0000; color: #fff; border: none; padding: 10px 16px; border-radius: 6px; font-weight: bold; cursor: pointer; font-size: 1rem;">
        ► Играть
      </button>

      <button id="yt-rewind-btn" aria-label="Перемотать на 10 секунд назад" title="Назад 10 сек (Клавиша J)" style="background: #272727; color: #fff; border: 1px solid #444; padding: 10px 12px; border-radius: 6px; cursor: pointer;">
        ↺ 10с
      </button>

      <button id="yt-forward-btn" aria-label="Перемотать на 10 секунд вперед" title="Вперед 10 сек (Клавиша L)" style="background: #272727; color: #fff; border: 1px solid #444; padding: 10px 12px; border-radius: 6px; cursor: pointer;">
        ↻ 10с
      </button>
    </div>

    <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">

      <div style="display: flex; align-items: center; gap: 6px;">
        <span aria-hidden="true">🔊</span>
        <label for="yt-volume-slider" style="font-size: 0.9rem; color: #ccc;">Громкость:</label>
        <input 
          type="range" 
          id="yt-volume-slider" 
          min="0" 
          max="100" 
          step="1" 
          value="100" 
          aria-label="Громкость"
          style="width: 80px; height: 6px; cursor: pointer; accent-color: #fff;"
        >
        <span id="volume-text" aria-live="off" style="font-size: 0.85rem; color: #aaa; min-width: 35px;">100%</span>
      </div>

      <div style="display: flex; align-items: center; gap: 4px;">
        <label for="yt-speed-select" style="font-size: 0.9rem; color: #ccc;">Скорость:</label>
        <select id="yt-speed-select" aria-label="Скорость воспроизведения" style="background: #272727; color: #fff; border: 1px solid #444; padding: 6px 8px; border-radius: 6px; cursor: pointer; font-weight: bold;">
          <option value="0.75">0.75x</option>
          <option value="1" selected>1x (Обычная)</option>
          <option value="1.25">1.25x</option>
          <option value="1.5">1.5x</option>
          <option value="1.75">1.75x</option>
          <option value="2">2x (Быстрая)</option>
        </select>
      </div>

    </div>
  </div>

  <div style="margin-top: 15px; padding-top: 10px; border-top: 1px solid #333; font-size: 0.95rem;">
    📥 <strong>Скачать файл:</strong> 
    <a href="/audio/001.mp3" download="001.mp3" style="color: #3ea6ff; text-decoration: underline;">Выпуск №1 (MP3)</a>
  </div>
</div>

<script>
  const ytAudio = document.getElementById('podcast-audio');
  const ytPlayBtn = document.getElementById('yt-play-btn');
  const ytRewindBtn = document.getElementById('yt-rewind-btn');
  const ytForwardBtn = document.getElementById('yt-forward-btn');
  const ytSeekSlider = document.getElementById('yt-seek-slider');
  const ytVolumeSlider = document.getElementById('yt-volume-slider');
  const volumeText = document.getElementById('volume-text');
  const ytSpeedSelect = document.getElementById('yt-speed-select');
  const ytTimeDisplay = document.getElementById('yt-time-display');

  let isUserInteracting = false;

  function ytFormatTime(seconds) {
    if (isNaN(seconds)) return "00:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }

  ytAudio.addEventListener('loadedmetadata', () => {
    ytSeekSlider.max = Math.floor(ytAudio.duration);
    ytTimeDisplay.textContent = `00:00 / ${ytFormatTime(ytAudio.duration)}`;
  });

  function togglePlay() {
    if (ytAudio.paused) {
      ytAudio.play();
      ytPlayBtn.textContent = '❚❚ Пауза';
      ytPlayBtn.setAttribute('aria-label', 'Поставить подкаст на паузу');
    } else {
      ytAudio.pause();
      ytPlayBtn.textContent = '► Играть';
      ytPlayBtn.setAttribute('aria-label', 'Воспроизвести подкаст');
    }
  }

  ytPlayBtn.addEventListener('click', togglePlay);

  ytRewindBtn.addEventListener('click', () => {
    ytAudio.currentTime = Math.max(0, ytAudio.currentTime - 10);
  });

  ytForwardBtn.addEventListener('click', () => {
    ytAudio.currentTime = Math.min(ytAudio.duration, ytAudio.currentTime + 10);
  });

  // Во время авто-воспроизведения меняем только позиции без вызова событий скринридера
  ytAudio.addEventListener('timeupdate', () => {
    if (!isUserInteracting) {
      ytSeekSlider.value = Math.floor(ytAudio.currentTime);
    }
    ytTimeDisplay.textContent = `${ytFormatTime(ytAudio.currentTime)} / ${ytFormatTime(ytAudio.duration)}`;
  });

  // Озвучивать позицию только при ручном перемещении ползунка
  ytSeekSlider.addEventListener('pointerdown', () => { isUserInteracting = true; });
  ytSeekSlider.addEventListener('pointerup', () => { isUserInteracting = false; });

  ytSeekSlider.addEventListener('input', () => {
    ytAudio.currentTime = ytSeekSlider.value;
    const mins = Math.floor(ytSeekSlider.value / 60);
    const secs = Math.floor(ytSeekSlider.value % 60);
    ytSeekSlider.setAttribute('aria-valuetext', `${mins} мин ${secs} сек`);
  });

  ytVolumeSlider.addEventListener('input', () => {
    const val = ytVolumeSlider.value;
    ytAudio.volume = val / 100;
    volumeText.textContent = `${val}%`;
  });

  ytSpeedSelect.addEventListener('change', () => {
    ytAudio.playbackRate = parseFloat(ytSpeedSelect.value);
  });

  document.addEventListener('keydown', (e) => {
    if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'SELECT') return;

    if (e.key === 'k' || e.key === 'K' || e.key === ' ') {
      e.preventDefault();
      togglePlay();
    } else if (e.key === 'j' || e.key === 'J') {
      ytAudio.currentTime = Math.max(0, ytAudio.currentTime - 10);
    } else if (e.key === 'l' || e.key === 'L') {
      ytAudio.currentTime = Math.min(ytAudio.duration, ytAudio.currentTime + 10);
    }
  });
</script>

---
[← Вернуться на главную страницу](/)
