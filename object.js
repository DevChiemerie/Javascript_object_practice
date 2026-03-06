//TASK ONE: Create a Person Object
const person = {
    firstName: "John",
    lastName: "Doe",
    age: 40,
    country: "Australia"
};

let text = "My name is" + " " + 
person.firstName + " " + person.lastName + " " + "and I am" + " " + 
person.age + " " + "years old from" + " " + 
person.country;
//console.log(text);


//TASK TWO: Access Object Properties
const car = {
    brand: "Benz",
    model: "S-Class",
    year: 2026
};

//dot notation
// console.log("Car brand:", car.brand);
// console.log("Car model:", car.model);
// console.log("Car year:", car.year);

//bracket notation
// console.log("Car brand:", car["brand"]);
// console.log("Car model:", car["model"]);
// console.log("Car year:", car["year"]);

//TASK THREE: Add a New Property Later
const student = {
    name: "Ebuka",
    age: 25,
};

student.course = "Geography";
//console.log(student);

//TASK FOUR: Objects with Methods
const calc = {
    firstNumber: 5,
    secondNumber: 3,

    sum: function(){
        return this.firstNumber + this.secondNumber;
    }
}

let total = calc.sum();
//console.log(total)

//TASK FIVE: USE "this"
const user = {
    firstName: "Emeka",
    lastName: "David",

    fullName: function (){
        return this.firstName + " " + this.lastName
    }
}

let fullName = user.fullName ();
//console.log(fullName);


//TASK SIX: Build a Simple Bank Account
const bankAccount = {
    accountOwner: "Emeka",
    balance: 2500.00,

    deposit: function (money){
       this.balance += money
       return 
    },

    withdraw: function (money) {
       this.balance -= money
       return 
    }
}

let newBalance = bankAccount.deposit(50.00);
let debit = bankAccount.withdraw(10.00)
//console.log(bankAccount.balance)


//TASK SEVEN: Store Multiple Objects
const Objects = [
    book1 = {
        deepwork: "Calnewport"
    },

    book2 = {
        bible: "KingJames"
    },

    book3 = {
        jotter: "Stella"
    }
];

for (let obj of Objects) {
    let title = Object.keys(obj)[0];
    //console.log(title);
}



//TASK EIGHT: Crypto Portfolio Object
const portfolio = {
    ownerName: "DevChi",
    assetsList: [],

    addAssest: function(coin, amount){
        const asset ={
            coin: coin,
            amount: amount
        };

        this.assetsList.push(asset);
    }
    
};
//Adding assets
portfolio.addAssest("BNB", 400)
portfolio.addAssest("ETH", 300)
portfolio.addAssest("SCRT", 200)
portfolio.addAssest("SOL", 500)

//console.log(portfolio.assetsList)
//console.log(portfolio)


//BONUS CHALLENGE
const tweet = {
    username: "Bukola",
    content: "Happy day to learn JS",
    Likes: 0,
    comments: [],

    addLike: function () {
        this.Likes += 1
    },

    addComment: function(comment) {
        this.comments.push(comment)
    }

}

tweet.addLike()
tweet.addLike()
tweet.addLike()

tweet.addComment("Looks great man")
tweet.addComment("Keep learning")

console.log(tweet)

