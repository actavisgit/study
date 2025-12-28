const run = () => {
    setTimeout(() => console.log("timeout"), 0);
    console.log("1");

    new Promise((resolve) => {
        console.log("promise");
        setTimeout(() => {
            console.log("promise timeout");
            resolve("Promise");
        }, 0);
    })
        .then(() => console.log("then"))
        .then(() => console.log("then2"));
    console.log("2");

    setTimeout(() => {
        new Promise((resolve) => {
            console.log("promise in timeout");
            resolve("value");
        }).then(() => {
            console.log("then promise in timeout");
        });
    }, 0);

    setTimeout(() => console.log("timeout2"), 0);
};

// run()

const task2 = () => {
    new Promise((resolve) => {
        resolve("value");
    })
        .then((value) => {
            throw new Error("Error 1");
            console.log(1);
        })
        .catch((err) => {
            console.log(2);
            throw err;
        })
        .then(() => {
            console.log(3);
        })
        .catch((err) => {
            console.log(4);
            return "value";
        })
        .then((value) => {
            console.log(5);
            console.log(value);
        })
        .catch((err) => {
            console.log("5");
        });
};

// task2();

const task3 = () => {
    setTimeout(() => {
        console.log(1);
    });
    Promise.reject(2).catch(console.log);
    Promise.resolve().then(() => {
        setTimeout(() => {
            console.log(3);
        });
    });
    new Promise((resolve) => {
        console.log("in promise");
        resolve("promise resolve");
    }).then((value) => {
        console.log(value);
    });

    new Promise((resolve) => {
        setTimeout(resolve);
    }).then(() => {
        console.log(4);
    });
    Promise.resolve(5).then(console.log);
    setTimeout(() => {
        console.log(6);
    });
    console.log(7);
};

task3();

//macro  2 7 4
//micro 3 st4 5

// 1 6 3 5 2 7 4
