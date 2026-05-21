document.querySelectorAll('button').forEach((el) => {
/*
    el.addEventListener('mouseout', function (e) {
        console.log('mouseout');
        console.log(e.currentTarget.getBoundingClientRect());
    })
*/
    el.addEventListener('mouseenter', function (e) {
        console.log('mouseenter');
        console.log(e.currentTarget.getBoundingClientRect());
    })
    el.addEventListener('mouseup', function (e) {
        console.log('mouseup');
        console.log(e.currentTarget.getBoundingClientRect());
    })
/*
    el.addEventListener('mousemove', function (e) {
        console.log('mousemove');
        console.log(e.currentTarget.getBoundingClientRect());
    })
*/
    el.addEventListener('mouseleave', function (e) {
        console.log('mouseleave');
        console.log(e.currentTarget.getBoundingClientRect());
    })
});