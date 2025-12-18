'use strict'

 export const obj = {
    a: 1,
    b: 2,
    c: 3,
    foo() {
        const arrow = () => this.a
        const bound = arrow.bind({a: 3})
        console.log(bound())
    },
    bar() {
        const func = function() {
            return this.a
        }
        const bound = func.bind({a: 3})
        console.log(bound())
    }
}

const shape = {
    radius: 10,
    diameter() {
        return this.radius * 2
    },
    perimeter: () => {
        console.log(this)
        return 2 * Math.PI * this.radius
    }
}

console.log(shape.perimeter())


// obj.foo()
// obj.bar()
// let number = 0
// console.log(number++)
// console.log(++number)
// console.log(number)
