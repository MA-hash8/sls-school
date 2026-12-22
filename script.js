document.querySelectorAll('.menu-toggle').forEach(button => {
  button.addEventListener('click', () => {
    const nav = button.parentElement.querySelector('.nav');
    nav.classList.toggle('open');
    button.textContent = nav.classList.contains('open') ? '×' : '☰';
  });
});
