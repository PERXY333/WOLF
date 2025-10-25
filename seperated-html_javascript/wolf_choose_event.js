const scrollContainer = document.getElementById('scroll-container');
const figures = scrollContainer.querySelectorAll('.scrollable-figure');
const statusMessage = document.getElementById('status-message');
const selectButton = document.getElementById('iframe-select-button');

let selectionMode = false;

function activateSelectionMode() {
    if (selectionMode) return;
    selectionMode = true;
    scrollContainer.classList.add('selection-active');
    statusMessage.textContent = 'SELECTION MODE ACTIVE. CLICK YOUR CHOSEN FEATURE!';
    statusMessage.style.color = '#70ecfaff';
    selectButton.textContent = 'SELECTION ACTIVE...';
    selectButton.disabled = true;
    selectButton.style.backgroundColor = '#2fa7b0ff';
    figures.forEach(f => f.classList.remove('selected-choice'));
}

function handleFeatureClick(event) {
    const chosenFigure = event.currentTarget;
    const choiceName = chosenFigure.getAttribute('data-choice'); 
    const descriptionText = chosenFigure.getAttribute('data-description');
    

    if (!selectionMode) {
        statusMessage.textContent = 'ERROR: Click "BEGIN SELECTION" first to view features!';
        statusMessage.style.color = '#ff0000';
        setTimeout(() => {
            statusMessage.textContent = 'CLICK "BEGIN SELECTION" BELOW TO ACTIVATE FEATURE CHOICE';
            statusMessage.style.color = '#ff0000';
        }, 1500); 
        return; 
    }


    if (window.parent && window.parent.openImageModalBySourceOrFeature) {
        window.parent.openImageModalBySourceOrFeature(choiceName, descriptionText); 
    }


    figures.forEach(f => f.classList.remove('selected-choice'));
    chosenFigure.classList.add('selected-choice');

    selectionMode = false;
    scrollContainer.classList.remove('selection-active');
    
    statusMessage.textContent = `CHOICE CONFIRMED: ${choiceName} selected.`;
    statusMessage.style.color = '#a0f5ffff';
    
    selectButton.textContent = 'CHOICE MADE. RE-ENABLE?';
    selectButton.disabled = false;
    selectButton.style.backgroundColor = 'rgba(40, 196, 239, 1)';
}

selectButton.addEventListener('click', activateSelectionMode);

figures.forEach(figure => {
    figure.addEventListener('click', handleFeatureClick);
});