let imgBox = document.querySelector(".imgBox");
let qrImage = document.getElementById("qrImage");
let qrText = document.getElementById("qrText");
let errorText = document.getElementById("errorText");


function generateQRCode() {
   if(qrText.value.length>0) {
        qrImage.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + qrText.value;
        imgBox.classList.add("show-img");
   } else {
       qrText.classList.add("error");
       errorText.textContent = "Please enter a valid text or URL";
       qrImage.src = "";
       imgBox.classList.remove("show-img");
      setTimeout(() => {
           qrText.classList.remove("error");
           errorText.textContent = "";
      }, 3000);
   }

}
