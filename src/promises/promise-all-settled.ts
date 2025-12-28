type PromiseAllSettledResult<T> = { status: "fulfilled"; value: T } | { status: "rejected"; reason: any };

const promiseAllSettled = <T>(promises: Promise<T>[]) => {
    return new Promise((resolve) => {
        const result: PromiseAllSettledResult<T>[] = [];
        let count = 0;

        if (promises.length === 0) {
            resolve([]);
            return;
        }

        promises.forEach((promise, index) => {
            //For synchronous data handling wrap into Promise.resolve()
            promise
                .then((value) => {
                    result[index] = { status: "fulfilled", value };
                })
                .catch((error) => {
                    result[index] = { status: "rejected", reason: error };
                })
                .finally(() => {
                    if (count === promises.length) {
                        resolve(result);
                    }
                });
        });
    });
};

promiseAllSettled([Promise.resolve(5), Promise.reject("Error"), 3, Promise.resolve(7)]);
