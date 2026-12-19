// Your Published Website Link
const profileUrl = "https://bashisat2.github.io/my-identity-qr/";

let qr;

// Generate QR Code
function makeQR() {

  const box = document.getElementById("qrcode");

  if (typeof QRCode === "undefined") {
    alert("QR Code library load nahi hui. Internet check karo.");
    return;
  }

  box.innerHTML = "";

  qr = new QRCode(box, {
    text: profileUrl,
    width: 200,
    height: 200,
    correctLevel: QRCode.CorrectLevel.H
  });

}

// Download QR Code
function downloadQR() {

  const box = document.getElementById("qrcode");

  const canvas = box.querySelector("canvas");
  const img = box.querySelector("img");

  if (!canvas && !img) {
    alert("QR Code generate nahi hua.");
    return;
  }

  const link = document.createElement("a");

  link.download = "Raj-Yadav-Profile-QR.png";

  link.href = canvas
    ? canvas.toDataURL("image/png")
    : img.src;

  link.click();

}

// Automatically Generate QR Code
window.addEventListener("load", function() {
  makeQR();
});