const draggableEl = document.querySelector('#draggableElement');
const droppableEl = document.querySelector('#droppableArea');

draggableEl.addEventListener('dragstart', (event) => {
    console.log(`in dragStart id: ${event.target.id}`);
    event.dataTransfer.setData('text/plain', event.target.id);
})

droppableEl.addEventListener('drop', (event) => {
    console.log('in drop');
    event.preventDefault();

    // Retrieve the data that was set during the drag operation
    const data = event.dataTransfer.getData('text/plain');

    // Find the draggable element based on the data
    const draggableElement = document.getElementById(data);

    // Append the draggable element to the droppable area
    event.target.appendChild(draggableElement);
})

droppableEl.addEventListener('dragover', (event) => {
    console.log('in dragover');
    event.preventDefault();
})
