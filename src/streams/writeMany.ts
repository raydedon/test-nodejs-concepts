import fs from 'node:fs';
import fsP from 'node:fs/promises'
import path from 'node:path';
console.log(path.resolve(__dirname, './test.txt'));

fs.unlinkSync(path.resolve(__dirname, './test.txt'));

/*
console.time('writeManyCb');
fs.open(path.resolve(__dirname, './test.txt'), 'w+', (e, fd) => {
    if (e) {
        console.error('1');
        console.error(e);
        throw e;
    }
    console.log(fd);
    for(let i = 0; i<1000000; i++) {
        fs.writeSync(fd, `      ${i}    \n`);
    }
    console.timeEnd('writeManyCb');
});
*/

(async () => {
    console.time('writeMany');
    const fileHandler = await fsP.open(path.resolve(__dirname, './test.txt'), 'w+');
    for(let i = 0; i<1000000; i++) {
        await fileHandler.write(`      ${i}    \n`);
    }
    console.timeEnd('writeMany');

})()

console.time('writeManyStr');
const stream = fs.createWriteStream(path.resolve(__dirname, './test.txt'));
let j= 0;
for(let i = 0; i<1000000; i++) {

    stream.write(`      ${i}    \n`, 'utf-8', (e) => {
        if (e) {
            console.error('1');
            console.error(e);
            throw e;
        }
        console.log(`i: ${i} j: ${j}`);
        j++;
        if(j === 1000000) {
            console.timeEnd('writeManyStr');
        }
    });
}

