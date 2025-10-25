document.addEventListener('DOMContentLoaded', () => {

    const featureImageMap = {
        'Training':      '../vtube-video.png',
        'Strategic':     '../drawing.png',
        'Team':          '../playing.jpg',
        'Coaching':      '../gym.jpg',
        'Rewards':       '../hanging-out.jpg',
    };

    const imageModal = document.getElementById('image-modal');
    const modalImage = document.getElementById('modal-image');
    const modalDescription = document.getElementById('modal-description');
    const closeBtn = document.getElementById('image-modal-close');
    const clickableFigures = document.querySelectorAll('.clickable-image'); 

    window.openImageModalBySourceOrFeature = (srcOrFeatureName, description) => {
        let imageSrc;

        if (featureImageMap[srcOrFeatureName]) {
            imageSrc = featureImageMap[srcOrFeatureName];
        } else {
            imageSrc = srcOrFeatureName;
        }

        modalImage.src = imageSrc;
        modalDescription.textContent = description;
        imageModal.classList.remove('image-modal-hidden'); 
        imageModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        imageModal.style.display = 'none';
        imageModal.classList.add('image-modal-hidden');
        document.body.style.overflow = '';
    };

    closeBtn.addEventListener('click', closeModal);

    imageModal.addEventListener('click', (event) => {
        if (event.target === imageModal) {
            closeModal();
        }
    });

    clickableFigures.forEach(figure => {
        figure.style.cursor = 'pointer'; 
        figure.addEventListener('click', () => {
            const imgSrc = figure.dataset.imageSrc;
            const description = figure.dataset.description;
            window.openImageModalBySourceOrFeature(imgSrc, description);
        });
    });
});