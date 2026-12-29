// Task 1: rectangle
// Fields, getters and a method.
//
// - The constructor takes width and height and they are private readonly.
// - area and perimeter are getters. isSquare() returns true or false.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 20
// 18
// true
// false

// Write the class Rectangle here.

class Rectangle {
    constructor(private readonly width:number, private readonly height:number){
    }

    get area(): number{
        return this.height * this.width;
    }

    get perimeter(): number {
        return (this.height*2) + (this.width * 2)
    }

    isSquare(){
        if (this.width === this.height){return true}
        return false
    }
}

const room = new Rectangle(4, 5);
const tile = new Rectangle(2, 2);

console.log(room.area);
console.log(room.perimeter);
console.log(tile.isSquare());
console.log(room.isSquare());

