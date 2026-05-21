import fs from 'node:fs';
import path from 'node:path';

/*
 * Easy to understand nothing difficult
 */

setTimeout(() => console.log('1'));
const readFile = async () => {
    console.log('2');
    return new Promise((resolve, reject) => {
        console.log('3');
        setTimeout(() => console.log('4'));
        fs.readFile(path.resolve(__dirname, './test.txt'), 'utf8', (err, data) => {
            console.log('5');
            setTimeout(() => console.log('6'));
            if (err) throw err;
            resolve(data);
            console.log(`10 data: ${data}`);
        })
        console.log('12');
    })
}

const done = (data) => {
    console.log('8');
    setTimeout(() => console.log('12'));
    console.log(`11 data: ${data}`);
}
readFile().then(done);
console.log('9')