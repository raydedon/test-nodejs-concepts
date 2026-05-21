document.addEventListener('click', function (e) {
    let tag = e.target.tagName;
    if(tag === 'LI') {
        console.log(`cloapsed: ${e.target.dataset.collapsed}`);
        e.target.dataset.collapsed = e.target.dataset.collapsed === 'true' ? 'false' : 'true';
    }
})