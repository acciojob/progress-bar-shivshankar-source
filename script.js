//your JS code here. If required.
   const circles = document.querySelectorAll('.circle');
const progressFill = document.querySelector('.progress-fill');
const prevButton = document.getElementById('prev');
const nextButton = document.getElementById('next');

let currentActive = 1; // Shuruaat mein pehla circle active hoga


nextButton.addEventListener('click', () => {
  currentActive++;
  if (currentActive > circles.length) {
    currentActive = circles.length;
  }
  updateProgress();
});

prevButton.addEventListener('click', () => {
  currentActive--;
  if (currentActive < 1) {
    currentActive = 1;
  }
  updateProgress();
});


function updateProgress() {
  circles.forEach((circle, idx) => {
    if (idx < currentActive) {
      circle.classList.add('active');
    } else {
      circle.classList.remove('active');
    }
  });

  
  const activePercentage = ((currentActive - 1) / (circles.length - 1)) * 100;
  progressFill.style.width = activePercentage + '%';

  
  if (currentActive === 1) {
    prevButton.disabled = true;
  } else {
    prevButton.disabled = false;
  }

  if (currentActive === circles.length) {
    nextButton.disabled = true;
  } else {
    nextButton.disabled = false;
  }
}
