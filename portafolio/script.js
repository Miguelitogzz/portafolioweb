document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.portfolio-section');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    const sectionArray = Array.from(sections);
    let currentIndex = 0;

    function showSection(index) {
        sections.forEach(sec => sec.classList.remove('active'));
        links.forEach(link => link.classList.remove('active'));

        sectionArray[index].classList.add('active');
        
        const targetId = sectionArray[index].id;
        const activeLink = document.querySelector(`.nav-link[data-target="${targetId}"]`);
        if (activeLink) activeLink.classList.add('active');
        
        currentIndex = index;
    }

    links.forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetIndex = sectionArray.findIndex(sec => sec.id === link.getAttribute('data-target'));
            if (targetIndex !== -1) showSection(targetIndex);
        });
    });

    nextBtn.addEventListener('click', () => {
        let nextIndex = currentIndex + 1;
        if (nextIndex >= sectionArray.length) nextIndex = 0;
        showSection(nextIndex);
    });

    prevBtn.addEventListener('click', () => {
        let prevIndex = currentIndex - 1;
        if (prevIndex < 0) prevIndex = sectionArray.length - 1;
        showSection(prevIndex);
    });
});