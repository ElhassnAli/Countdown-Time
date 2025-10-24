// fetch("https://fakestoreapi.com/products")
//   .then((response) => response.json())
//   .then((data) => console.log(data));
// fetch("https://dummyjson.com/products")
//   .then((res) => res.json())
//   .then((data) => console.log(data.products));
const day = document.getElementById("days");
const hour = document.getElementById("hours");
const minute = document.getElementById("min");
const second = document.getElementById("sec");
const eventTime = new Date(2025, 10, 5, 23, 59, 59);
setInterval(() => {
  const timeNow = new Date();
  const betweenTimes = eventTime - timeNow;
  if (betweenTimes <= 0) {
    return;
  }
  const days = Math.floor(betweenTimes / 1000 / 60 / 60 / 24);

  const hours = Math.floor(
    (betweenTimes % (1000 * 60 * 60 * 24)) / 1000 / 60 / 60
  );
  const minutes = Math.floor((betweenTimes % (1000 * 60 * 60)) / 1000 / 60);
  const seconds = Math.floor((betweenTimes % (1000 * 60)) / 1000);

  day.innerText = days < 10 ? `0${days}` : days;
  hour.innerText = hours < 10 ? `0${hours}` : hours;
  minute.innerText = minutes < 10 ? `0${minutes}` : minutes;
  second.innerText = seconds < 10 ? `0${seconds}` : seconds;
}, 1000);
