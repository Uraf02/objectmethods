console.log("App.js is loaded");

const car = {
    make: 'Toyota',
    model: 'Camry',
    color: 'green',

    sale: function (location) {
        console.log(`On sale right now at ${location}`);
    },

    getmodel: function () {
        console.log(this);
        return this.model;
    }
};

console.log(car.color)

car.sale ('New York');
car.sale ('Toronto');
car.sale ('chinatown');

const carModel = car.getmodel();
console.log(carModel);