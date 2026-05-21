setTimeout(() => console.log('1'));
const readFile = async () => {
    console.log('2');
    return new Promise(async (resolve, reject) => {
        console.log('3');
        setTimeout(() => console.log('4'));
        const data = await Promise.resolve('test');
        resolve(data);
        console.log('5');
    })
}

const done = (data) => {
    console.log('8');
    setTimeout(() => console.log('6'));
    console.log(`11 data: ${data}`);
}
readFile().then(done);
console.log('9')