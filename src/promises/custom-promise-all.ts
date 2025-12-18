export function customPromiseAll(promises: Promise<any>[]) {
    const result: any[] = []
    let count = 0
    return new Promise((resolve, reject) => {
        promises.forEach((promise, index) => {
            promise.then((value) => {
                result[index] = value
                count++
                if (count === promises.length) {
                    resolve(result)
                }
            }).catch(reject)
        })
    })
}

const promises = [
    Promise.resolve(1),
    Promise.reject(2),
    Promise.resolve(3),
]

customPromiseAll(promises).then((result) => {
    console.log(result)
}).catch((error) => {
    console.log('error', error)
})
