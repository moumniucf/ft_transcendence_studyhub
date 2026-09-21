class test{
    // let x1,x2;
    constructor(){}
    print(){console.log("Hello World!")}
}

class test1 extends test{
    constructor(){super()}
}

let t = new test1

t.print()