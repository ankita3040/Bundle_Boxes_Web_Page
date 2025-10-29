const bundles = document.querySelectorAll('.bundle-box');

bundles.forEach(box => {
  box.addEventListener('click', () => {
    bundles.forEach(b => b.classList.remove('active'));
    box.classList.add('active');
    box.querySelector('input[type="radio"]').checked = true;
  });
});
