// Highlight the nav link of the section currently on screen
const links = document.querySelectorAll('.abeni_navigation_list a');
const sections = [...links].map(a => document.querySelector(a.getAttribute('href')));

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            links.forEach(a => a.classList.toggle(
                'abeni_active_link',
                a.getAttribute('href') === '#' + entry.target.id
            ));
        }
    });
}, { rootMargin: '-45% 0px -50% 0px' });

sections.forEach(s => s && observer.observe(s));

// Close the mobile menu after choosing a link
links.forEach(a => a.addEventListener('click', () => {
    document.getElementById('abeni-menu-toggle').checked = false;
}));

// Contact form: opens the visitor's email app with the message filled in
const form = document.querySelector('.abeni_contact_form');
form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = data.get('subject') || 'Portfolio inquiry from ' + data.get('name');
    const body = data.get('message') + '\n\n' + data.get('name') + '\n' + data.get('email');
    window.location.href = 'mailto:abenithegrace@gmail.com'
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(body);
});
