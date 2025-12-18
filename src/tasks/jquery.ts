
class JQNode {
    private domNode: Element

    constructor(element: Element) {
        this.domNode = element
    }
    appendClass(className: string) {
        this.domNode.classList.add(className)

        return this
    }

    setHTML(html: string){
        this.domNode.setHTMLUnsafe(html)
        return this
    }
    onClick(callback: () => void){
        this.domNode.addEventListener('click', callback)
        return this
    }
}

class Test {
    name: string
    constructor(name: string) {
        this.name = name
    }

    setName = (name: string) => {
        this.name = name
        return this
    }

    printName = () => {
        console.log(this.name)
        return this
    }
}


const test = new Test('John')

test.printName().setName('Alex').printName()


const $ = (selector: string) => {
    const domNode = document.querySelector(selector);
    if (domNode) {
        return new JQNode(domNode);
    }
    return null
}

// const node = $('.super-class')
//
// if (node) {
//     node.appendClass('new-class')
//         .setHTML('<div></div>')
//         .onClick(()=> console.log('click'))
// }