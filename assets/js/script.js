document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a.nav-link').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Handle contact form submission via AJAX
    const contactForm = document.querySelector('#contact form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = new FormData(this);
            fetch(this.action, {
                method: 'POST',
                body: formData
            })
            .then(response => response.text())
            .then(result => {
                alert(result); // Display server response
                if (result.includes('succès')) { // Simple check for success message
                    this.reset(); // Clear form fields on success
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('Une erreur est survenue lors de l\'envoi du message.');
            });
        });
    }

    // Initialize Bootstrap Carousel for testimonials
    const testimonialCarousel = document.getElementById('testimonialCarousel');
    if (testimonialCarousel) {
        new bootstrap.Carousel(testimonialCarousel, {
            interval: 5000, // Change slide every 5 seconds
            wrap: true
        });
    }

    // Simple Lightbox for project images (using Bootstrap Modal as a base)
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        const detailButton = card.querySelector('.btn-outline-primary');
        if (detailButton) {
            detailButton.addEventListener('click', function(e) {
                e.preventDefault();
                const projectTitle = card.querySelector('.card-title').textContent;
                const projectDescription = card.querySelector('.card-text').textContent;
                const projectImage = card.querySelector('.card-img-top').src;

                // Create and show a Bootstrap modal dynamically
                const modalHtml = `
                    <div class="modal fade" id="projectModal" tabindex="-1" aria-labelledby="projectModalLabel" aria-hidden="true">
                        <div class="modal-dialog modal-dialog-centered modal-lg">
                            <div class="modal-content">
                                <div class="modal-header">
                                    <h5 class="modal-title" id="projectModalLabel">${projectTitle}</h5>
                                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                </div>
                                <div class="modal-body text-center">
                                    <div id="projectCarousel" class="carousel slide" data-bs-ride="carousel">
                                        <div class="carousel-inner">
                                            <div class="carousel-item active">
                                                <img src="${projectImage}" class="d-block w-100" alt="${projectTitle}">
                                            </div>
                                            <div class="carousel-item">
                                                <img src="${projectImage.replace('.jpg', '_2.jpg')}" class="d-block w-100" alt="${projectTitle}">
                                            </div>
                                            <div class="carousel-item">
                                                <img src="${projectImage.replace('.jpg', '_3.jpg')}" class="d-block w-100" alt="${projectTitle}">
                                            </div>
                                        </div>
                                        <button class="carousel-control-prev" type="button" data-bs-target="#projectCarousel" data-bs-slide="prev">
                                            <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                                            <span class="visually-hidden">Précédent</span>
                                        </button>
                                        <button class="carousel-control-next" type="button" data-bs-target="#projectCarousel" data-bs-slide="next">
                                            <span class="carousel-control-next-icon" aria-hidden="true"></span>
                                            <span class="visually-hidden">Suivant</span>
                                        </button>
                                    </div>
                                    <p class="mt-3">${projectDescription}</p>
                                </div>
                                <div class="modal-footer">
                                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Fermer</button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                document.body.insertAdjacentHTML('beforeend', modalHtml);
                const projectModal = new bootstrap.Modal(document.getElementById('projectModal'));
                projectModal.show();

                // Remove modal from DOM after it's hidden
                document.getElementById('projectModal').addEventListener('hidden.bs.modal', function () {
                    this.remove();
                });
            });
        }
    });
});

