let user = {
    hobby: "cycling",
    premium: true,
}

user = {...user, mood: "happy"} 

for (element of Object.keys(user)) {
    console.log(`${element}: ${user[element]}`);
}



// // //



function getAllPropValues(arr, prop) {
    for ({[prop]: value} of arr) {
        console.log(
            arr[index][prop]
        );
        

    }

}

let movies = [
{movie: "flow", rating: 9},
{movie: "How to train your dragon", rating: 10},
{movie: "Ne Zha", rating: 8.7},
]

getAllPropValues(movies, "movie")

/*
 * Типів транзацкій всього два.
 * Можна покласти або зняти гроші з рахунку.
 */
const Transaction = {
  DEPOSIT: "deposit",
  WITHDRAW: "withdraw",
};

/*
 * Кожна транзакція - це об'єкт з властивостями: id, type і amount
 */
const account = {
  // Поточний баланс рахунку
  balance: 1000,

  // Історія транзакцій

  transactions: [],

  id: 1,
  /*
   * Метод створює і повертає об'єкт транзакції.
   * Приймає суму і тип транзакції.
   */

  createTransaction(amount, type) {
    const transaction = {
      amount: amount,
      type: type,
      id: this.id,
    };
    this.id += 1;

    return transaction;
    
  },
  /*
   * Метод відповідає за додавання суми до балансу.
   * Приймає суму танзакції.
   * Викликає createTransaction для створення об'єкта транзакції
   * після чого додає його в історію транзакцій
   */
  deposit(amount) {
    this.balance += amount;
    const transaction = this.createTransaction(amount, Transaction.DEPOSIT);

    this.transactions.push(transaction);
    return this.balance
  },

  /*
   * Метод відповідає за зняття суми з балансу.
   * Приймає суму танзакції.
   * Викликає createTransaction для створення об'єкта транзакції
   * після чого додає його в історію транзакцій.
   *
   * Якщо amount більше, ніж поточний баланс, виводь повідомлення
   * про те, що зняття такої суми не можливо, недостатньо коштів.
   */
  withdraw(amount) {
    if (amount > this.balance) {
      console.log("зняття такої суми не можливо, недостатньо коштів");
      return;
    }
    this.balance -= amount;
    const transaction = this.createTransaction(amount, Transaction.WITHDRAW);
    this.transactions.push(transaction);

    return this.balance

  },

  /*
   * Метод повертає поточний баланс
   */
  getBalance() {
    return this.balance
  },
  /*
   * Метод шукає і повертає об'єкт транзакції по id
   */
  getTransactionDetails(id) {
   for (let i = 0; i < this.transactions.length; i++) {
    if (this.transactions[i].id === id)
        return this.transactions[i]
    
   }
  },

  /*

   * Метод повертає кількість коштів
   * певного типу транзакції з усієї історії транзакцій
   */
  getTransactionTotal(type) {
    let total = 0;
    for(let i = 0; i < this.transactions.length; i++){
        if (this.transactions[i].type === type) {
        
        total += this.transactions[i].amount
        console.log(this.transactions[i]);
        
    }
    }
    return total
  },
};

console.log(account.withdraw(100));

console.log(account.withdraw(100));

console.log(account.withdraw(100));

console.log(account.withdraw(100));

console.log(account.getTransactionDetails(2));


console.log(account.getTransactionTotal("withdraw"));




// рахуємо загальну вартість товарів в корзині

const cart = [
  { label: "apple", price: 100, quantity: 2, },
  { label: "banana", price: 70, quantity: 3, },
  { label: "lemons", price: 50, quantity: 5, },
];

const sum = Array.reduce((Array, {price, quantity}) => Array + price*quantity)

// отримати масив усіх tags

