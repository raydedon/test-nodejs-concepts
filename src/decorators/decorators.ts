

const split = (target, propertyKey, descriptor: PropertyDescriptor) => {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args) {
        this.str = this.str.split('');
        originalMethod.call(this);
    }
    return descriptor;
}

const reverse = (target, propertyKey, descriptor: PropertyDescriptor) => {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args) {
        this.str = this.str.reverse();
        originalMethod.call(this);
    }
    return descriptor;
}

const join = (delimiter: string) => {
    return (target, propertyKey, descriptor: PropertyDescriptor) => {
        const originalMethod = descriptor.value;
        descriptor.value = function (...args) {
            this.str = this.str.join(delimiter);
            originalMethod.call(this);
        }
        return descriptor;
    }
}

class StringManager {
    constructor(private str: string) {}

    @split
    @reverse
    @join('-')
    print() {
        console.info(`this.str: ${this?.str}`);
    }
}


const strManager = new StringManager('hello');
strManager.print();


class Animal {
    static instance;
    constructor() {

    }

    static getInstance() {
        if(!Animal.instance) {
            Animal.instance = new Animal();
            return
        }
    }
}

function spy(fn) {
    return fn;
}

Promise.all()
Promise.allSettled()

