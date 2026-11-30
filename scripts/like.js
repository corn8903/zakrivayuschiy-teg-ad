document.querySelectorAll('.card__actions').forEach((actions) => {
  const heart = actions.querySelector('.like-icon');
  const iconButton = actions.querySelector('.card__icon-button');
  const likeButton = actions.querySelector('.card__like-button');
  const label = likeButton.querySelector('.button__text');
  let labelTimer;

  function toggleLike() {
    const liked = heart.classList.toggle('is-liked');
    iconButton.setAttribute('aria-pressed', String(liked));
    likeButton.setAttribute('aria-pressed', String(liked));

    clearTimeout(labelTimer);
    labelTimer = setTimeout(() => {
      label.textContent = liked ? 'Unlike' : 'Like';
    }, 500);
  }

  iconButton.addEventListener('click', toggleLike);
  likeButton.addEventListener('click', toggleLike);
});
