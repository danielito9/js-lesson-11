// DZ 1

const emailElem = document.getElementById("form-email");
const phoneNumberElem = document.getElementById("form-phone-number");
const buttonElem = document.getElementById("form-submit");

const onSubmit = () => {
  const phoneNumberValue = phoneNumberElem.value;
  const phoneRegExp = /^\+996\s\d{3}\s\d{2}\s\d{2}\s\d{2}$/;
  const emailElemValue = emailElem.value
  const emailRegExp = /^[a-zA-Z.+%0-9]+@gmail.com$/
  if (!emailElemValue.match(emailRegExp)) {
    return alert("Некорректный  email");
  }
  if (!phoneNumberValue.match(phoneRegExp)) {
    return alert("Некорректный  телефон");
  }
  alert("Данные успешно отправлены!");
};

buttonElem.addEventListener("click", onSubmit);

// DZ 2

const blockElem = document.getElementById("block");

const moveBlockToEnd = (px) => {
  blockElem.style.marginLeft = px + "px"
  if(px<500 - 100){
   requestAnimationFrame(() =>  moveBlockToEnd(px+1))
  }
};

moveBlockToEnd(0);
