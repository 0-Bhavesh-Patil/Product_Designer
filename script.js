const cursor = document.querySelector('.cursor-follower');
const spotlight = document.getElementById('spotlight');

document.addEventListener('mousemove', (e) => {
    spotlight.style.opacity = '1';
    cursor.style.left = e.clientX + 'px'; cursor.style.top = e.clientY + 'px';
    spotlight.style.left = e.clientX + 'px'; spotlight.style.top = e.clientY + 'px';
});

const magneticElements = document.querySelectorAll('.magnetic');
magneticElements.forEach((elem) => {
    elem.addEventListener('mousemove', (e) => {
        const rect = elem.getBoundingClientRect();
        elem.style.transform = `translate(${(e.clientX - rect.left - rect.width / 2) / 12}px, ${(e.clientY - rect.top - rect.height / 2) / 12}px)`;
        cursor.style.width = '60px'; cursor.style.height = '60px';
    });
    elem.addEventListener('mouseleave', () => {
        elem.style.transform = `translate(0px, 0px)`;
        cursor.style.width = '20px'; cursor.style.height = '20px';
    });
});

const parallaxImages = document.querySelectorAll('.parallax-img');
const heroName1 = document.getElementById('hero-name-1');
const heroName2 = document.getElementById('hero-name-2');

window.addEventListener('scroll', () => {
    let scrollY = window.scrollY;
    parallaxImages.forEach(img => {
        const rect = img.parentElement.getBoundingClientRect();
        const centerOffset = rect.top + rect.height / 2 - window.innerHeight / 2;
        img.style.transform = `translateY(calc(-15% + ${centerOffset * -0.15}px))`;
    });
    if(heroName1 && heroName2) {
        heroName1.style.transform = `translateX(${scrollY * 0.4}px)`;
        heroName2.style.transform = `translateX(${scrollY * -0.4}px)`;
    }
});

const accItems = document.querySelectorAll('.acc-item');
accItems.forEach(item => {
    const header = item.querySelector('.acc-header');
    header.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        accItems.forEach(acc => { 
            acc.classList.remove('active'); 
            acc.querySelector('.acc-content').style.maxHeight = null; 
        });
        if (!isActive) { 
            item.classList.add('active'); 
            const content = item.querySelector('.acc-content'); 
            content.style.maxHeight = content.scrollHeight + "px"; 
        }
    });
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('active'); } });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));