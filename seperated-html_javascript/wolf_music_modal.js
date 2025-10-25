document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('music-modal');
    const btnYes = document.getElementById('music-yes');
    const btnNo = document.getElementById('music-no');
    const audioPlayer = document.getElementById('bg-music');

    const getScrollbarWidth = () => {
        const outer = document.createElement('div');
        outer.style.visibility = 'hidden';
        outer.style.overflow = 'scroll';
        outer.style.msOverflowStyle = 'scrollbar';
        document.body.appendChild(outer);

        const scrollbarWidth = outer.offsetWidth - outer.clientWidth;

        document.body.removeChild(outer);
        return scrollbarWidth;
    };

    const hideModal = () => {
        if (!modal) return;
        
        modal.style.display = 'none';
        
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';
    };

    const showModal = () => {
        if (!modal) return;
        
        const scrollbarWidth = getScrollbarWidth();
        
        document.body.style.paddingRight = `${scrollbarWidth}px`;
        
        document.body.style.overflow = 'hidden';
        modal.style.display = 'flex';
    };

    btnYes.addEventListener('click', (event) => {
        event.stopPropagation();
        hideModal();
        if (audioPlayer) {
            audioPlayer.play().catch(error => {
            });
        }
    });

    btnNo.addEventListener('click', (event) => {
        event.stopPropagation();
        hideModal();
    });
    
    showModal();
});