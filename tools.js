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

function filterMarkedTool() {
  const isFiltered = Array.from(draggables).some(el => el.style.display === 'none');

  if (isFiltered) {
    draggables.forEach(el => {
      el.style.display = '';
      el.style.visibility = '';
    });
    return;
  }

  const hasMarked = Array.from(draggables).some(el => el.classList.contains('marked'));
  if (!hasMarked) {
    draggables.forEach(el => el.style.display = 'none');
  } else {
    draggables.forEach(el => {
      if (el.classList.contains('marked')) {
        el.style.display = '';
        el.style.visibility = 'visible';
      } else {
        el.style.display = 'none';
      }
    });
  }
}