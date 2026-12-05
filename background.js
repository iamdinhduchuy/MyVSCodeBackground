const initVideoBg = () => {
  if (document.getElementById("vscode-video-bg")) return;
  const video = document.createElement("video");
  video.id = "vscode-video-bg";
  video.src =
    "https://raw.githubusercontent.com/iamdinhduchuy/MyVSCodeBackground/master/assets/BackgroundVideo.mp4";
  video.autoplay = true;
  video.loop = true;
  video.muted = true;
  video.playsInline = true;
  document.body.prepend(video);
};
window.addEventListener("DOMContentLoaded", initVideoBg);
setTimeout(initVideoBg, 5000);
