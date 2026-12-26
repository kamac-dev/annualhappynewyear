let htmlBody = document.querySelector('body');
let moodBtn = document.querySelector('.mood-btn');

moodBtn.addEventListener('click', () => {
  if (moodBtn.style.display == 'flex') {
    moodBtn.style.display = 'grid';
    moodBtn.textContent = 'Turn Dark';
    htmlBody.style = 'background-color: var(--light); color: var(--dark)';
  } else {
    moodBtn.style.display = 'flex';
    moodBtn.textContent = 'Turn Light';
    htmlBody.style = 'background-color: var(--gray-bg); color: var(--light)';
  }
})
