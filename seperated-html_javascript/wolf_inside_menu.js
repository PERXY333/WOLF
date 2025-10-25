document.addEventListener('DOMContentLoaded', function() {
    
    document.addEventListener('click', function(event) {
        if (window.scrollY < 5) { 
            const scrollTarget = window.innerHeight;

            window.scrollTo({
                top: scrollTarget,
                behavior: 'smooth'
            });
        }
    });

    
    const sidebar = document.querySelector('.wolfmini-menu');
    const heroHeight = window.innerHeight; 

    function checkScroll() {
        if (!sidebar) return;
        
        if (window.scrollY > heroHeight * 0.9) { 
            sidebar.classList.add('is-visible');
        } else {
            sidebar.classList.remove('is-visible');
        }
    }

    window.addEventListener('scroll', checkScroll);
    checkScroll(); 

    
    const menuToggleButton = document.getElementById('menu-toggle-btn');
    const menuContent = document.getElementById('menu-content');

    if (menuToggleButton && menuContent) {
        menuToggleButton.addEventListener('click', function() {
            if (menuContent.style.display === 'none' || menuContent.style.display === '') {
                menuContent.style.display = 'block';
                menuToggleButton.textContent = 'CLOSE'; 
            } else {
                menuContent.style.display = 'none';
                menuToggleButton.textContent = 'MENU'; 
            }
        });
    }
});