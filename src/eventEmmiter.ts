// @ts-ignore
const mapObjects: Map<string, any> = new WeakMap();
function $(value){

    if(mapObjects.has(value)) return mapObjects.get(value);
    const obj = {
        value,
        eventListenerMap: {},
        on(eventType, fun) {
            let listenerArr = this.eventListenerMap[eventType];
            if(!listenerArr) {
                listenerArr = [];
                this.eventListenerMap[eventType] = listenerArr
            }
            listenerArr.push(fun);
        },
        fire(eventType) {
            this.eventListenerMap[eventType]?.forEach((fun) => {
                fun.call(null);
            })
        }
    };

    mapObjects?.set(value, obj);
    return mapObjects.get(value);
}

//{
// 'move': []
// }


$('john').on('click', function(){
    console.log('Hello Dude you clicked john');
});

$('john').on('click', function(){
    console.log('Hello Dude you clicked john twice');
});


$('john').on('move', function(){
    console.log('Hello Dude you moved on john');
});

$('jenny').on('move', function(){
    console.log('Hello Dude you moved on jenny');
});

$('john').fire('click');
//should print
'Hello Dude your clicked john'
'Hello Dude your clicked john twice'


$('jenny').fire('move');
//should print 'Hello Dude you moved over jenny'