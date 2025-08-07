const person = {
  myFunction: function () {
    return this.first + " " + this.last;
  }
};

const person1 = { first: "Ravi", last: "Kumar" };

//call()
console.log(person.myFunction.call(person1)); 

//apply()
console.log(person.myFunction.apply(person1));

//bind()
const getmyFunction = person.myFunction.bind(person1);
console.log(getmyFunction());