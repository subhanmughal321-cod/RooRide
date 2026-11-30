/* Shared navbar, subtle scroll animation and Help Center interactions. */
const navbar = document.querySelector('.navbar');
function updateNavbar() {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
}
window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar();

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('rr-reveal');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    document.querySelectorAll('.rr-card, .rr-rule-group, .rr-banner').forEach(function (item) {
        observer.observe(item);
    });
}

// Filter FAQs by their text and the selected topic.
const searchInput = document.getElementById('faq-search');
if (searchInput) {
    const categories = document.querySelectorAll('.rr-category');
    const questions = document.querySelectorAll('.rr-faq');
    const count = document.getElementById('faq-count');
    const empty = document.getElementById('no-results');
    let selectedCategory = '';

    function filterQuestions() {
        const search = searchInput.value.trim().toLowerCase();
        let visible = 0;
        questions.forEach(function (question) {
            const matchesCategory = !selectedCategory || question.dataset.category.split(' ').includes(selectedCategory);
            const matchesSearch = question.textContent.toLowerCase().includes(search);
            question.hidden = !(matchesCategory && matchesSearch);
            if (question.hidden) question.open = false;
            else visible++;
        });
        count.textContent = visible + (visible === 1 ? ' question' : ' questions');
        empty.hidden = visible !== 0;
    }

    function selectCategory(category) {
        selectedCategory = category;
        categories.forEach(function (button) {
            button.setAttribute('aria-pressed', String(button.dataset.category === category));
        });
        filterQuestions();
    }

    searchInput.addEventListener('input', function () {
        selectCategory(''); // Searching always searches all questions.
    });
    categories.forEach(function (button) {
        button.addEventListener('click', function () {
            searchInput.value = '';
            selectCategory(selectedCategory === button.dataset.category ? '' : button.dataset.category);
        });
    });
    document.getElementById('show-all').addEventListener('click', function () {
        searchInput.value = '';
        selectCategory('');
    });
    filterQuestions();
}

// Native details/summary handles the FAQ accordion, no extra code needed.
// Validate the support form. Never send, store or transmit its contents.
const supportForm = document.getElementById('support-form');
if (supportForm) {
    const fullName = document.getElementById('full-name');
    const email = document.getElementById('email');
    const issue = document.getElementById('issue-category');
    const message = document.getElementById('message');
    const submit = document.getElementById('support-submit');

    function showError(field, text) {
        alert(text);
        field.focus();
    }

    supportForm.addEventListener('submit', function (event) {
        event.preventDefault();
        if (fullName.value.trim().length < 2 || !/^[\p{L}\p{M} .'-]+$/u.test(fullName.value.trim()) || !/\p{L}/u.test(fullName.value)) {
            showError(fullName, 'Please enter a valid full name.');
            return;
        }
        if (!email.value.trim() || !email.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
            showError(email, 'Please enter a valid email address.');
            return;
        }
        if (!issue.value) {
            showError(issue, 'Please select an issue category.');
            return;
        }
        if (message.value.trim().length < 10) {
            showError(message, 'Please enter a message of at least 10 characters.');
            return;
        }
        alert('Your message is ready. Online support submissions are not currently available, so your message has not been sent or saved.');
        supportForm.reset();
    });
    submit.disabled = false;
    if (window.location.hash === '#report-issue') issue.value = 'safety';
}

// Highlight the rules category when its anchor is selected.
const ruleLinks = document.querySelectorAll('.rr-rules-sidebar nav a');
if (ruleLinks.length) {
    function highlightRule() {
        const activeHash = window.location.hash || '#passenger';
        ruleLinks.forEach(function (link) {
            if (link.getAttribute('href') === activeHash) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
    }
    window.addEventListener('hashchange', highlightRule);
    highlightRule();
}
