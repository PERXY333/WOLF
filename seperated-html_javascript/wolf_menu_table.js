function setupActivityInteraction() {
    const activityCells = document.querySelectorAll('td[data-activity-img], td[data-caption]');

    activityCells.forEach(cell => {
        const activityName = cell.textContent.trim();
        
        cell.style.cursor = 'pointer';

        cell.addEventListener('mouseenter', function() {
            console.log(`Hovering over: ${activityName}`); 
        });

        cell.addEventListener('mouseleave', function() {
            console.log(`Left cell: ${activityName}.`); 
        });

        cell.addEventListener('click', (event) => {
            const imagePath = cell.getAttribute('data-activity-img');
            const caption = cell.getAttribute('data-caption');
            
            if (window.parent && window.parent.openImageModalBySourceOrFeature) {
                window.parent.openImageModalBySourceOrFeature(imagePath, caption);
            } else {
                console.error("Parent modal function 'openImageModalBySourceOrFeature' not accessible.");
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', setupActivityInteraction);