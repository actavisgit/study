const input = [
    {value: 'abcd', order: 4, expired: false},
    {value: 'qwer', order: 2, expired: true},
    {value: 'xyz1', order: 1, expired: false},
    {value: 'abx2', order: 3, expired: false},
]

// const filteredSorted = input
//     .filter(item => !item.expired)
//     .sort((a, b) => a.order - b.order)
//
// console.log(filteredSorted)
//
// const resultSet = new Set();
//
// filteredSorted.forEach(item => {
//     const reversedItemArray = item.value.split('').reverse()
//     reversedItemArray.forEach((char, index) => {
//         resultSet.add(char)
//     })
// })

const sorted = input.sort((a, b) => a.order - b.order)

// const str = sorted.reduce((acc, item) => {
//  if (!item.expired){
//      return acc + item.value.split('').reverse().join('')
//  }
//  return acc
// }, '')

const str = sorted.reduce((acc, item) => {
    if (!item.expired) {
        const reversed = item.value.split('').reverse().join('')
        acc += reversed
    }
    return acc
}, '')

console.log(str)

console.log(Array.from(new Set(str)).join(''))

// consolele.log(Array.from(resultSet).join(''))
