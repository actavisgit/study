function Count() {
    let counter = 0;
    return () => {
        console.log(counter++);
    };
}

const c = new Count();
// c();
// c();

for (let i = []; i.length < 3; i.push(2)) {
    // const arr = [...i];
    setTimeout(
        (arr) => {
            console.log(arr);
        },
        i.length * 1000,
        [...i],
    );
    // console.log(i.length);
}
