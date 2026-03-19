const buttonAD = document.getElementById("buttonAD");
const buttonPF = document.getElementById("buttonPF");
const showAD = document.getElementById("buttonType");
const showPF = document.getElementById("buttonTypePF");
const result = document.getElementById("result");

buttonAD.addEventListener("click", () => {
  showAD.style.display = "block";
  showPF.style.display = "none";
  images.src = "/static/images/LetterG.png";
  headerSan.style.color = "black";
  result.style.display = "none";
  gradingShowG.style.display = "block";
  passShow.style.display = "none";
  failShow.style.display = "none";
  showDRank.style.display = "none";
  dRank.style.display = "none";

});

buttonPF.addEventListener("click", () => {
  showAD.style.display = "none";
  showPF.style.display = "block";
  images.src = "/static/images/LetterR.png";
  headerSan.style.color = "black";
  result.style.display = "block";
  gradingShowG.style.display = "none";
  passShow.style.display = "none";
  failShow.style.display = "none";
  gradingShowG.style.display = "none";
  gradingShowA.style.display = "none";
  gradingShowB.style.display = "none";
  gradingShowC.style.display = "none";
  gradingShowD.style.display = "none";
  showDRank.style.display = "none";
  dRank.style.display = "none";
});

const showA = document.getElementById("clickA");
const showB = document.getElementById("clickB");
const showC = document.getElementById("clickC");
const showD = document.getElementById("clickD");
const pass = document.getElementById("pass");
const fail = document.getElementById("fail");
const images = document.getElementById("images");

const gradingShowG = document.getElementById("gradingShowG");
const gradingShowA = document.getElementById("gradingShowA");
const gradingShowB = document.getElementById("gradingShowB");
const gradingShowC = document.getElementById("gradingShowC");
const gradingShowD = document.getElementById("gradingShowD");

const headerSan = document.getElementById("headerSan");
const headerSan1 = document.getElementById("headerSan1");
const dRank = document.getElementById("dRank");
const showDRank = document.getElementById("showDRank");
const resultShow = document.getElementById("resultShow");
const passShow = document.getElementById("passShow");
const failShow = document.getElementById("failShow");

pass.addEventListener("click", () => {
  images.src = "/static/images/LetterP.png";
  gradingShowG.style.display = "none";
  gradingShowA.style.display = "none";
  gradingShowB.style.display = "none";
  gradingShowC.style.display = "none";
  gradingShowD.style.display = "none";
  passShow.style.display = "block";
  failShow.style.display = "none";
  passShow.style.color = "blue";
  headerSan.style.color = "blue";
  result.style.display = "none";
  showDRank.style.display = "none";
  dRank.style.display = "none";
});

fail.addEventListener("click", () => {
  images.src = "/static/images/LetterF.png";
  gradingShowG.style.display = "none";
  gradingShowA.style.display = "none";
  gradingShowB.style.display = "none";
  gradingShowC.style.display = "none";
  gradingShowD.style.display = "none";
  passShow.style.display = "none";
  failShow.style.display = "block";
  failShow.style.color = "red";
  headerSan.style.color = "red";
  result.style.display = "none";
  showDRank.style.display = "none";
  dRank.style.display = "none";
});

showA.addEventListener("click", () => {
  images.src = "/static/images/LetterA.png";
  gradingShowG.style.display = "none";
  gradingShowA.style.display = "block";
  gradingShowB.style.display = "none";
  gradingShowC.style.display = "none";
  gradingShowD.style.display = "none";
  gradingShowA.style.color = "rgb(58, 141, 235)";
  headerSan.style.color = "rgb(58, 141, 235)";
  headerSan1.style.color = "rgb(58, 141, 235)";
  showDRank.style.display = "none";
  dRank.style.display = "none";
});

showB.addEventListener("click", () => {
  images.src = "/static/images/LetterB.png";
  gradingShowG.style.display = "none";
  gradingShowA.style.display = "none";
  gradingShowB.style.display = "block";
  gradingShowC.style.display = "none";
  gradingShowD.style.display = "none";
  gradingShowB.style.color = "rgb(122, 236, 122)";
  headerSan.style.color = "rgb(122, 236, 122)";
  headerSan1.style.color = "rgb(122, 236, 122)";
  showDRank.style.display = "none";
  dRank.style.display = "none";
});

showC.addEventListener("click", () => {
  images.src = "/static/images/LetterC.png";
  gradingShowG.style.display = "none";
  gradingShowA.style.display = "none";
  gradingShowB.style.display = "none";
  gradingShowC.style.display = "block";
  gradingShowD.style.display = "none";
  gradingShowC.style.color = "rgb(250, 139, 139)";
  headerSan.style.color = "rgb(250, 139, 139)";
  headerSan1.style.color = "rgb(250, 139, 139)";
  showDRank.style.display = "none";
  dRank.style.display = "none";
});

showD.addEventListener("click", () => {
  images.src = "/static/images/LetterD.png";
  gradingShowG.style.display = "none";
  gradingShowA.style.display = "none";
  gradingShowB.style.display = "none";
  gradingShowC.style.display = "none";
  gradingShowD.style.display = "block";
  gradingShowD.style.color = "gray";
  headerSan.style.color = "gray";
  headerSan1.style.color = "gray";
  dRank.style.display = "block";
  showDRank.style.display = "block";
  updateCheckbox();
});

const inputNumber = document.getElementById("inputNumber");
const inputEstablishment = document.getElementById("inputEstablishment");
const inputDate = document.getElementById("inputDate");
const inputAddress = document.getElementById("inputAddress");

const showNumber = document.getElementById("showNumber");
const showEstablishmentName = document.getElementById("showEstablishmentName");
const showDate = document.getElementById("showDate");
const showAddress = document.getElementById("showAddress");

inputNumber.addEventListener("input", () => {
  showNumber.textContent = inputNumber.value;
});

inputEstablishment.addEventListener("input", () => {
  showEstablishmentName.textContent = inputEstablishment.value;
});

inputDate.addEventListener("input", () => {
  showDate.textContent = inputDate.value;
});

inputAddress.addEventListener("input", () => {
  showAddress.textContent = inputAddress.value;
});

const showFirst = document.getElementById("showFirst");
const showSecond = document.getElementById("showSecond");
const showThird = document.getElementById("showThird");

const first = document.getElementById("first");
const second = document.getElementById("second");
const third = document.getElementById("third");

function updateCheckbox() {
  showFirst.classList.toggle("line-through", !first.checked);
  showSecond.classList.toggle("line-through", !second.checked);
  showThird.classList.toggle("line-through", !third.checked);
}

first.addEventListener("change", updateCheckbox);
second.addEventListener("change", updateCheckbox);
third.addEventListener("change", updateCheckbox);

const boxInput = document.getElementById("boxInput");

const doubleClickButtonFront = document.getElementById(
  "doubleClickButtonFront",
);
const doubleClickButtonBack = document.getElementById("doubleClickButtonBack");
const frontCard = document.getElementById("frontCard");
const backCard = document.getElementById("backCard");
const chImage = document.getElementById("chImage");

doubleClickButtonFront.ondblclick = function () {
  backCard.style.display = "block";
  frontCard.style.display = "none";
  chImage.style.display = "block";
  boxInput.style.display = "none";
};

doubleClickButtonBack.ondblclick = function () {
  backCard.style.display = "none";
  frontCard.style.display = "block";
  chImage.style.display = "none";
  boxInput.style.display = "block";
};

const logoFirst = document.getElementById("logoFirst");
const logoSecond = document.getElementById("logoSecond");
const logoThird = document.getElementById("logoThird");

const inputLogoFirst = document.getElementById("inputLogoFirst");
const inputLogoSecond = document.getElementById("inputLogoSecond");
const inputLogoThird = document.getElementById("inputLogoThird");

inputLogoFirst.addEventListener("click", () => {
  logoFirst.style.display = "block";
  logoSecond.style.display = "none";
  logoThird.style.display = "none";
});

inputLogoSecond.addEventListener("click", () => {
  logoFirst.style.display = "none";
  logoSecond.style.display = "block";
  logoThird.style.display = "none";
});

inputLogoThird.addEventListener("click", () => {
  logoFirst.style.display = "none";
  logoSecond.style.display = "none";
  logoThird.style.display = "block";
});

const dropdown = document.getElementById("dropdown");
const showType = document.getElementById("showType");

dropdown.addEventListener("change", () => {
  showType.textContent = dropdown.value;
})
