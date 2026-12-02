const videoLink = document.querySelector(".about-photo");
const videoModal = document.querySelector(".video-modal");
const videoFrame = videoModal.querySelector(".video-frame");

function openVideo(event) {
  event.preventDefault();

  const player = document.createElement("iframe");
  player.src = `https://www.youtube-nocookie.com/embed/${videoLink.dataset.video}?autoplay=1&rel=0`;
  player.title = videoLink.dataset.title;
  player.allow = "autoplay; encrypted-media; picture-in-picture";
  player.allowFullscreen = true;
  player.referrerPolicy = "strict-origin-when-cross-origin";

  videoFrame.replaceChildren(player);
  videoModal.showModal();
}

videoLink.addEventListener("click", openVideo);

videoModal.addEventListener("close", () => {
  videoFrame.replaceChildren();
});

videoModal.addEventListener("click", (event) => {
  if (event.target === videoModal) {
    videoModal.close();
  }
});
