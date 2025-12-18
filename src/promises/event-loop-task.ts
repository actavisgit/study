const run = () => {
    setTimeout(() => console.log('timeout'), 0)
    console.log('1')

    new Promise(resolve => {
        console.log('promise')
        setTimeout(() => {
            console.log('promise timeout')
            resolve("Promise")
        }, 0)
    }).then(() => console.log('then'))
        .then(() => console.log('then2'))
    console.log('2')

    setTimeout(() => {
        new Promise((resolve) => {
            console.log('promise in timeout')
            resolve("value")
        }).then(() => {
            console.log('then promise in timeout')
        })
    }, 0)

    setTimeout(() => console.log('timeout2'), 0)
}

// run()


new Promise((resolve) => {
    resolve('value')
}).then((value) => {
    throw new Error("Error 1")
    console.log(1)
}).catch((err) => {
    console.log(2)
    throw err
}).then(() => {
    console.log(3)
}).catch((err) => {
  console.log(4)
    return 'value'
}).then((value) => {
    console.log(5)
    console.log(value)
}).catch((err) => {
    console.log('5')
})
