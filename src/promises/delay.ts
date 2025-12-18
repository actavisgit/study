function delay(ms: number) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(`Executed in ${ms} ms`)
        }, ms)
    })
}

delay(3000).then((value) => {
    console.log(value)
})