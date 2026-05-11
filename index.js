class Menu {
    constructor(main) {
        this.main = main;
    }
}

class Side extends Menu{
    constructor(main,side){
        super(main)
        this.side = side;
    }
}


let order = new Side ("Chicken", "Ice Cream")

console.log(order.main)
console.log(order.side)