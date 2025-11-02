// Select the button and audio element
const button = document.getElementById('musicBtn');
const music = document.getElementById('music');

// When button is clicked
button.addEventListener('click', () => {
  if (music.paused) {
    music.play();
    button.textContent = "Pause Music";  // change button text
  } else {
    music.pause();
    button.textContent = "Play Music";
  }
});