const draggables = document.querySelectorAll('.draggable')
const containers = document.querySelectorAll('.list')

draggables.forEach(draggable => {
    draggable.addEventListener('dragstart', (e) => {
        draggable.classList.add('dragging')
        e.dataTransfer.setDragImage(new Image(), 0, 0)
    })

    draggable.addEventListener('dragend', () => {
        draggable.classList.remove('dragging')
        
    })
})

containers.forEach(container => {
    container.addEventListener('dragover', e => {
        e.preventDefault()
        const afterElement = getDragAfterElement(container, e.clientY)
        const draggable = document.querySelector('.dragging')
        console.log(afterElement)
        if (afterElement == null){
            container.appendChild(draggable)
        }
        else{
            container.insertBefore(draggable, afterElement)
        }

    })
})

function getDragAfterElement(container, y){
    const draggableElements = [...container.querySelectorAll('.draggable:not(.dragging)')]

    return draggableElements.reduce((closest, child) =>{
        const box = child.getBoundingClientRect()
        const offset = y -box.top - box.height/2
        if (offset < 0 && offset > closest.offset){
            return { offset: offset , element: child }
        }
        else{
            return closest
        }
    }, {offset:Number.NEGATIVE_INFINITY}).element
}

function dragTool() {
  const hasSelect = Array.from(draggables).some(el => el.classList.contains('select'));
  if (!hasSelect){
    draggables.forEach(el => el.classList.add('select'));
    document.documentElement.style.cursor = "pointer";
  }
  else{
    draggables.forEach(el => el.classList.remove('select'));
    document.documentElement.style.cursor = "default";
  }
}

document.addEventListener('DOMContentLoaded', function() {
  const collapseOne = document.getElementById('collapseOne');
  const collapseTwo = document.getElementById('collapseTwo');

  if (collapseOne && collapseTwo) {
    collapseOne.addEventListener('show.bs.collapse', function() {
      const bsCollapse = bootstrap.Collapse.getInstance(collapseTwo);
      if (bsCollapse) {
        bsCollapse.hide();
      }
    });

    collapseTwo.addEventListener('show.bs.collapse', function() {
      const bsCollapse = bootstrap.Collapse.getInstance(collapseOne);
      if (bsCollapse) {
        bsCollapse.hide();
      }
    });
  }
});