
const obj = {
    value: {
        name: 'John'
    },
    address: {
        street: 'Street'
    }
}

const correctPath = 'value.name'
const incorrectPath1 = 'foo.bar'
const incorrectPath2 = 'value.email'
const incorrectPath3 = 'value.name.email'



export const getByPath = (obj, path: string) => {
    const keys = path.split('.');
    let currentValue = obj;

    for (let i = 0; i < keys.length; i++) {
       const currentKey = keys[i]
        if (typeof currentValue === 'object' && currentKey in currentValue) {
            currentValue = currentValue[currentKey]
        } else {
            return undefined
        }
    }
    
    return currentValue;
}

export const setByPath = (target, path: string, value) => {
    const keys = path.split('.')
    let currentValue = target
    for (let i = 0; i < keys.length; i++) {
        const currentKey = keys[i]
        if (typeof currentValue === 'object' && currentKey in currentValue) {

        }
    }
}

console.log(getByPath(obj, correctPath));
console.log(getByPath(obj, incorrectPath1));
console.log(getByPath(obj, incorrectPath2));
console.log(getByPath(obj, incorrectPath3));
