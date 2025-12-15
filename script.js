// JavaScript Document
// --- Global Modal Functions (Used by yourcomments.html) ---

function showModal(title, message, isSuccess) {
    const modal = document.getElementById('statusModal');
    const modalTitle = document.getElementById('modal-title');
    const modalMessage = document.getElementById('modal-message');
    const modalIcon = document.getElementById('modal-icon');
    const errorColor = '#EF4444'; // Tailwind red-500 equivalent
    const successColor = '#01927C'; // Bright Emerald

    modalTitle.textContent = title;
    modalMessage.textContent = message;

    // Set icon color based on success/error status
    const strokeColor = isSuccess ? successColor : errorColor;
    
    const iconHtml = isSuccess 
        ? `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="${strokeColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`
        : `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="${strokeColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>`;
    
    modalIcon.innerHTML = iconHtml;

    // Show modal
    modal.classList.remove('invisible', 'opacity-0');
    modal.classList.add('visible', 'opacity-100');
}

function closeModal() {
    const modal = document.getElementById('statusModal');
    modal.classList.remove('visible', 'opacity-100');
    modal.classList.add('invisible', 'opacity-0');
}


// --- DOMContentLoaded Handlers (Combined) ---

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle (Used on all 5 pages)
    const menuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    menuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // 2. Icon Initialization (Used on pages with Lucide icons)
    // NOTE: This assumes lucide.js is loaded via CDN link in the HTML header
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }


    // 3. Form Submission Handling (Only used on yourcomments.html)
    const form = document.getElementById('commentForm');
    if (form) { // Only run if the form element exists on the page
        const errorMessage = document.getElementById('error-message');

        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const comment = document.getElementById('comment').value.trim();

            if (name === '' || email === '' || comment === '') {
                errorMessage.classList.remove('hidden');
                showModal("Form Error", "Please ensure all fields are filled out before submitting.", false);
                return;
            }
            
            errorMessage.classList.add('hidden');
            
            // Simulate success
            showModal("Success!", "Thank you for your comment! Your message has been received.", true);
            
            // Clear the form fields after successful 'submission'
            form.reset();
        });
    }
});