export function promiseAll(promises: Promise<any>[]): Promise<any[]> {
    const results: any[] = []
    let count = 0
    return new Promise((resolve, reject) => {
        promises.forEach((promise, index) => {
            promise.then((data) => {
                results[index] = data;
                count++
                if (count === promises.length) {
                    resolve(results)
                }
            }).catch(reject)
        })
    })
}


const promises = [
    Promise.resolve(1),
    Promise.resolve(2),
    Promise.resolve(3),
]

promiseAll(promises).then((result) => {
    console.log(result)
}).catch((error) => {
    console.log('error', error)
})