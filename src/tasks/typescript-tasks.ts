type NestedArray<T> = T | NestedArray<T>[]
const array: NestedArray<number> = [1, [2, [3]], [4, 5, 6], [7, 8, [9, 10]]]


type ExampleType = {
    Field1: string
    Field2: string
    Field3: number
    Field4: boolean
}

type T1<S, T> = {[K in keyof S]: S[K] extends T ? K : never}[keyof S]

type Result = T1<ExampleType, string | number>

type CustomOptional<T> = {
   [K in keyof T]?: T[K]
}

type CustomPick<T, K extends keyof T> = {
    [P in K]: T[P];
};

type OptionalExample = CustomOptional<ExampleType>


const x = {a: 1, b: 2, c: 3}

function getProperty<T>(obj: T, key: keyof T): T[keyof T] {
    return obj[key]
}
getProperty(x, 'd')