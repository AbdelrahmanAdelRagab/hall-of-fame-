document.addEventListener('DOMContentLoaded', function() {
    const menuBtn = document.getElementById('menuBtn');
    const menuDropdown = document.getElementById('menuDropdown');
    const locationsBtn = document.getElementById('locationsBtn');
    const locationsDropdown = document.getElementById('locationsDropdown');

    menuBtn.addEventListener('click', function() {
        toggleDropdown(menuBtn, menuDropdown);
        if (locationsDropdown.classList.contains('show')) {
            toggleDropdown(locationsBtn, locationsDropdown);
        }
    });

    locationsBtn.addEventListener('click', function() {
        toggleDropdown(locationsBtn, locationsDropdown);
        if (menuDropdown.classList.contains('show')) {
            toggleDropdown(menuBtn, menuDropdown);
        }
    });

    function toggleDropdown(button, content) {
        button.classList.toggle('active');
        content.classList.toggle('show');
    }

    document.addEventListener('click', function(event) {
        if (!event.target.closest('.dropdown')) {
            if (menuDropdown.classList.contains('show')) {
                toggleDropdown(menuBtn, menuDropdown);
            }
            if (locationsDropdown.classList.contains('show')) {
                toggleDropdown(locationsBtn, locationsDropdown);
            }
        }
    });
});
