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