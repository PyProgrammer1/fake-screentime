function codeEntered()  {
const video = document.createElement("video");
video.style.top = "0";
video.style.left = "0";
video.style.transform = "none";
video.style.width = "100vw";
video.style.height = "100vh";
video.controls = false;
video.autoplay = true;
video.muted = false;
video.playsInline = true;
video.style.fill = "stretch";
video.style.objectFit = "cover";
video.style.position = "fixed";
video.style.zIndex = "10000";
const sourceWebM = document.createElement('source');
sourceWebM.src = 'crk.webm';
sourceWebM.type = 'video/webm';
video.appendChild(sourceWebM);
const videocontainer = document.getElementById("video-container");
if (videocontainer) {
videocontainer.appendChild(video);
} else {
document.body.appendChild(video);
}
video.onended = (event) => {
  alert(window.code)
};
// In the parent window
}   

let enteredCode = null; // store the code globally
window.addEventListener("message", removeiframe, false);
function removeiframe(event) {
  if (event.data === "code-success") {
    codeEntered();
    document.getElementById("iframe")?.remove();
    document.getElementById("overlay")?.remove();
} else if (event.data?.type === "code-value") {
    // Save the code so video.onended can use it
    window.code = event.data.value;
  } else if (event.data === 1 || event.data === "close-iframe") {
    document.getElementById("iframe")?.remove();
    document.getElementById("overlay")?.remove();
  }
}
function entercode() {
var iframe = document.createElement("iframe");
iframe.src = "code.html";
iframe.width = "300";
iframe.height = "500";
iframe.style.position = "fixed";
iframe.style.top = "50%";
iframe.style.left = "50%";
iframe.style.transform = "translate(-50%, -50%)";
iframe.style.border = "1px solid #ccc";
iframe.style.background = "#fff";
iframe.style.boxShadow = "0 4px 32px rgba(0,0,0,0.25)";
iframe.style.zIndex = "9999";
iframe.style.borderRadius = "50px";
iframe.id = "iframe";
// Create overlay to dim the background
var overlay = document.createElement("div");
overlay.style.position = "fixed";
overlay.style.top = "0";
overlay.style.left = "0";
overlay.style.width = "100vw";
overlay.style.height = "100vh";
overlay.style.background = "rgba(0,0,0,0.4)";
overlay.style.zIndex = "9998";
overlay.style.backdropFilter = "blur(1px)";
overlay.id = "overlay";
// Add overlay and iframe to the document
document.body.appendChild(overlay);
document.body.appendChild(iframe);
}

if ('serviceWorker' in navigator) {
window.addEventListener('load', () => {
navigator.serviceWorker
.register('sw.js') // Relative path is fine here
.then((reg) => {
console.log('✅ Service Worker registered:', reg.scope);
})
.catch((err) => {
console.error('❌ Service Worker registration failed:', err);
});
});
}

 