const products = {
  crazy: {
    name: "Crazy",
    price: 31000,
    img: "images/products/burger-1.png",
    amount: 0,
    get totalSum() {
      return this.price * this.amount;
    },
  },
  light: {
    name: "Light",
    price: 26000,
    img: "images/products/burger-2.png",
    amount: 0,
    get totalSum() {
      return this.price * this.amount;
    },
  },
  cheeseburger: {
    name: "CheeseBurger",
    price: 29000,
    img: "images/products/burger-3.png",
    amount: 0,
    get totalSum() {
      return this.price * this.amount;
    },
  },
  dburger: {
    name: "dBurger",
    price: 24000,
    img: "images/products/burger-4.png",
    amount: 0,
    get totalSum() {
      return this.price * this.amount;
    },
  },
};

// кнопки бургеров
const productsBtns = document.querySelectorAll(".wrapper__list-btn");

// кнопка корзины
const basketBtn = document.querySelector(".wrapper__navbar-btn");

// окно корзины
const basketModal = document.querySelector(".wrapper__navbar-basket");

// счетик на кнопке корзины
const basketBtnCount = document.querySelector(".warapper__navbar-count");

// кнопка закрытия окна корзины
const basketClose = document.querySelector(".wrapper__navbar-close");

const totalPriceBtn = document.querySelector(".wrapper__navbar-totalprice");

const basketChecklist = document.querySelector(".wrapper__navbar-checklist");

const orderBtn = document.querySelector(".wrapper__navbar-bottom");

const print__body = document.querySelector(".print__body"),
  print__footer = document.querySelector(".print__footer");

productsBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    addBurger(btn);
  });
});

function addBurger(btn) {
  let parent = btn.closest(".wrapper__list-card");
  let parentID = parent.id;
  products[parentID].amount++;
  addToBasket();
}

function addToBasket() {
  let basketArr = [];
  for (const key in products) {
    const po = products[key];
    let productCard = document.querySelector(`#${po.name.toLowerCase()}`);
    const productIndecator = productCard.querySelector(".wrapper__list-count");
    if (po.amount) {
      basketArr = [...basketArr, po];
      productIndecator.classList.add("active");
      productIndecator.innerHTML = po.amount;
    } else {
      productIndecator.classList.remove("active");
      productIndecator.innerHTML = 0;
    }
  }
  let totalAmountProducts = totalAmount();
  if (totalAmountProducts) {
    basketBtnCount.innerHTML = totalAmountProducts;
    basketBtnCount.classList.add("active");
  } else {
    basketBtnCount.classList.remove("active");
    basketBtnCount.innerHTML = 0;
  }
  totalPriceBtn.innerHTML = totalPrice().toLocaleString() + " сум";
  basketChecklist.innerHTML = "";
  basketArr.forEach((item) => {
    basketChecklist.innerHTML += addCardItem(item);
  });
}
addToBasket();

function totalAmount() {
  let total = 0;
  for (const key in products) {
    total += products[key].amount;
  }
  return total;
}

function totalPrice() {
  let total = 0;
  for (const key in products) {
    total += products[key].totalSum;
  }
  return total;
}

function addCardItem(item) {
  const { img, name, totalSum: price, amount } = item;
  return `
    <div class="wrapper__navbar-product">
        <div class="wrapper__navbar-info">
            <img class="wrapper__navbar-productImage" src="${img}" alt="">
            <div class="wrapper__navbar-infoSub">
                <p class="wrapper__navbar-infoName">${name}</p>
                <p class="wrapper__navbar-infoPrice"><span>${price.toLocaleString()}</span> сум</p>
            </div>
        </div>
        <div class="wrapper__navbar-option" id="${name.toLowerCase()}_card">
            <button class="wrapper__navbar-symbol fa-minus" data-symbol="-">-</button>
            <output class="wrapper__navbar-count">${amount}</output>
            <button class="wrapper__navbar-symbol fa-plus" data-symbol="+">+</button>
        </div>
    </div>
  `;
}

basketBtn.addEventListener("click", () => {
  basketModal.classList.add("active");
});

basketClose.addEventListener("click", () => {
  basketModal.classList.remove("active");
});

window.addEventListener("click", (event) => {
  const btn = event.target;
  if (btn.classList.contains("wrapper__navbar-symbol")) {
    let attr = btn.getAttribute("data-symbol");
    let parent = btn.closest(".wrapper__navbar-option");
    if (parent) {
      const parentID = parent.id.split("_")[0];
      if (attr == "-") products[parentID].amount--;
      if (attr == "+") products[parentID].amount++;
      addToBasket();
    }
  }
});

orderBtn.addEventListener("click", () => {
  print__body.innerHTML = "";
  for (const key in products) {
    if (products[key].amount) {
      print__body.innerHTML += addToCheck(products[key]);
    }
  }
  print__footer.innerHTML = totalPrice().toLocaleString() + " сум";
  print();
});

function addToCheck(obj) {
  const { name, amount, totalSum: price } = obj;
  return `
    <div class="print__body-item">
      <p class="print__body-item_name">${name} ${amount}</p>
      <p class="print__body-item_price">${price}</p>
    </div>
  `;
}
const levelScore = document.querySelector(".level__score");

function randomColor() {
  let r = Math.floor(Math.random() * 256);
  let g = Math.floor(Math.random() * 256);
  let b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

function addLevelScore(score = 0) {
  let speed = score >= 50 ? 150 : 100;

  if (score > 100) return; 

  setTimeout(() => {
    if (score === 100) {
      levelScore.innerHTML = score + " LVL!!!";
      levelScore.style.color = "black";
      return;
    }

    levelScore.innerHTML = score;

    levelScore.style.color = randomColor();

    addLevelScore(score + 1);
  }, speed);
}

addLevelScore();