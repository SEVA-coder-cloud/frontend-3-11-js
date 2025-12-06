
const bankAccount = {
  ownerName: "Олександр Петренко",
  accountNumber: "UA1234567890",
  balance: 5000,

  deposit() {
    const amount = prompt("Введіть суму для поповнення:", "1000");
    if (amount === null) return; // скасування
    const sum = Number(amount);
    if (isNaN(sum) || sum <= 0) {
      alert("Неправильна сума!");
      return;
    }
    this.balance += sum;
    alert(`Рахунок успішно поповнено на ${sum} грн!\nЗалишок: ${this.balance} грн`);
  },

  withdraw() {
    const amount = prompt(`Введіть суму для зняття (залишок: ${this.balance} грн):`, "500");
    if (amount === null) return;
    const sum = Number(amount);
    if (isNaN(sum) || sum <= 0) {
      alert("Неправильна сума!");
      return;
    }
    if (sum > this.balance) {
      alert("Недостатньо коштів на рахунку!");
      return;
    }
    this.balance -= sum;
    alert(`Ви зняли ${sum} грн.\nЗалишок на рахунку: ${this.balance} грн`);
  }
};


const weather = {
  temperature: 0,
  humidity: 65,
  windSpeed: 5,

  isFreezing() {
    const tempInput = prompt("Введіть поточну температуру (°C):", "0");
    if (tempInput === null) return;
    this.temperature = Number(tempInput);

    if (isNaN(this.temperature)) {
      alert("Будь ласка, введіть число!");
      return;
    }

    if (this.temperature < 0) {
      alert("Температура нижче 0 градусів Цельсія ❄️");
      return true;
    } else {
      alert("Температура 0 або вище градусів Цельсія ☀️");
      return false;
    }
  }
};

const user = {
  name: "Анна",
  email: "anna@example.com",
  password: "secret123",

  login(inputEmail, inputPassword) {
    if (inputEmail === this.email && inputPassword === this.password) {
      alert(`Вітаємо, ${this.name}! Успішний вхід! 🎉`);
      return true;
    } else {
      alert("Неправильний email або пароль! ❌");
      return false;
    }
  }
};


function tryLogin() {
  const email = prompt("Введіть email:");
  const pass = prompt("Введіть пароль:");
  user.login(email, pass);
}



const movie = {
  title: "Інцепція",
  director: "Крістофер Нолан",
  year: 2010,
  rating: 8.8,

  isHighlyRated() {
    return this.rating > 8;
  }
};

console.log("Назва фільму:", movie.title);
console.log("Режисер:", movie.director);
console.log("Рік випуску:", movie.year);
console.log("Рейтинг:", movie.rating);


if (movie.isHighlyRated()) {
  console.log(`"${movie.title}" — високооцінений фільм! (рейтинг ${movie.rating} > 8) ⭐`);
  alert(`Фільм "${movie.title}" має високий рейтинг!`);
} else {
  console.log(`"${movie.title}" — хороший фільм, але рейтинг ≤ 8`);
}


function checkMovieRating(m) {
  console.log(`\nФільм: ${m.title}`);
  console.log(`Режисер: ${m.director}`);
  console.log(`Рік: ${m.year}`);
  console.log(`Рейтинг: ${m.rating}`);
  console.log(m.isHighlyRated() ? "Високооцінений! (>8)" : "Рейтинг 8 або нижче");
}


const anotherMovie = {
  title: "Форсаж 9",
  director: "Джастін Лін",
  year: 2021,
  rating: 5.2,
  isHighlyRated() { return this.rating > 8; }
};

checkMovieRating(movie);
checkMovieRating(anotherMovie);