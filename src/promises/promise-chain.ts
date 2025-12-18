


// try {
//     let promise = new Promise(function(resolve, reject) {
//         // setTimeout(() => { throw new Error("Whoops!")}, 1000);
//         setTimeout(() => resolve("Promise"), 2000);
//     });
//     promise.then(function(result) {
//         console.log(result); // 1
//     }).catch(function(error) {
//         console.log('catch', error.message); // 1
//     });
// } catch (error) {
//     console.log('catch', error.message);
// }

console.log('1')
new Promise((resolve, reject) => {
    console.log('start')
    setTimeout(() => resolve("Promise"), 2000);
}).then((value) => {
    console.log('then1', value)
}).then((value) => {
    console.log('then2', value)
})
console.log('2')