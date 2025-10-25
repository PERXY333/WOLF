document.addEventListener('DOMContentLoaded', function() {
    const iframe = document.getElementById('roll-credits-iframe');

    iframe.onload = function() {
        const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
        const creditsContent = iframeDoc.getElementById('credits-content');

        if (!creditsContent) return;

        const speed = 0.5;
        let position = iframe.clientHeight;
        
        const contentHeight = creditsContent.scrollHeight; 

        function scrollCredits() {
            position -= speed; 

            if (position < -contentHeight) {
                position = iframe.clientHeight; 
            }

            creditsContent.style.transform = `translateY(${position}px)`;

            requestAnimationFrame(scrollCredits);
        }

        requestAnimationFrame(scrollCredits);
    };
});