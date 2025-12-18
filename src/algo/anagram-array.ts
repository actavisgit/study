const anagramArray = ['xyz', 'axz', 'zxy', 'zax', 'aza', 'abc']


const isAnagram= (str1: string, str2: string) => {
  return  str1 === str2.split("").sort().join('')
}

const processAnagramArray = (array: string[]) => {
    const map = new Map<string, string[]>()
    const anagramArray = []
    const notAnagramArray = []
    array.forEach((str) => {
        const sorted = str.split("").sort().join('')
        const group = map.get(sorted)
        if (group) {
            group.push(str)
        } else {
            map.set(sorted, [str])
        }
    })
    for (const value of map.values()) {
        if (value.length > 1) {
            anagramArray.push(...value)
        } else {
            notAnagramArray.push(value[0])
        }
    }
    return [notAnagramArray, anagramArray]
}


const process = (arr: string[]) => {
    const anagramMap: Record<string, string[]>= {}
    arr.forEach((el) => {
        const sorted = el.toLowerCase().split('').sort().join('')
        if (!anagramMap[sorted]){
            anagramMap[sorted] = [el]
        } else {
            anagramMap[sorted].push(el)
        }
    })
    return Object.values(anagramMap);
}

console.log(processAnagramArray(anagramArray))
console.log(process(anagramArray))