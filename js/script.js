 const toggleButton = document.querySelector('.toggle-button');
const navbarLinks = document.querySelector('.navbar-links');
const bars = document.querySelectorAll('.bar');

toggleButton.addEventListener('click', (e) => {
    e.preventDefault();
    
     navbarLinks.classList.toggle('active');
    
     toggleButton.classList.toggle('active');
});

 document.querySelectorAll('.navbar-links a').forEach(link => {
    link.addEventListener('click', () => {
        navbarLinks.classList.remove('active');
        toggleButton.classList.remove('active');
    });
});

 document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar') && navbarLinks.classList.contains('active')) {
        navbarLinks.classList.remove('active');
        toggleButton.classList.remove('active');
    }
});
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
    btn.classList.add('active');
        const tabId = btn.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('active');
    });
});

const reservationForm = document.getElementById('reservationForm');
if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(reservationForm);
        const reservation = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        date: formData.get('date'),
        time: formData.get('time'),
        guests: formData.get('guests'),
        requests: formData.get('requests')
        };
        
        console.log('Reservation Details:', reservation);
        alert(`Thank you, ${reservation.name}! Your reservation for ${reservation.date} at ${reservation.time} has been received. We'll contact you shortly to confirm.`);
        reservationForm.reset();
    });
}

window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;
    document.querySelector('.navbar').style.boxShadow = scrollPosition > 50 
        ? '0 2px 10px rgba(0, 0, 0, 0.1)' 
        : 'none';
});

if (tabBtns.length > 0) {
    tabBtns[0].click();
}