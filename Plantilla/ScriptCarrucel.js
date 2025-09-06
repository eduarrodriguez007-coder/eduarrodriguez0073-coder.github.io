function toggleInfo(button) {
    const infoDiv = button.parentElement.querySelector('.info');
    infoDiv.classList.toggle('show'); // agrega/quita la clase show
  
    if(infoDiv.classList.contains('show')){
      button.textContent = "Ver Menos";
    } else {
      button.textContent = "Ver Más";
    }
  }
  