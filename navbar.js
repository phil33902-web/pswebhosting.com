class CustomNavbar extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                nav {
                    background-color: white;
                    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
                }
                .nav-container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 1rem;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                .logo {
                    font-size: 1.5rem;
                    font-weight: 700;
                    color: #4F46E5;
                    text-decoration: none;
                }
                .nav-links {
                    display: flex;
                    gap: 2rem;
                }
                .nav-link {
                    color: #4B5563;
                    text-decoration: none;
                    font-weight: 500;
                    transition: color 0.3s;
                }
                .nav-link:hover {
                    color: #4F46E5;
                }
                .mobile-menu-button {
                    display: none;
                    background: none;
                    border: none;
                    color: #4B5563;
                    cursor: pointer;
                }
                @media (max-width: 768px) {
                    .mobile-menu-button {
                        display: block;
                    }
                    .nav-links {
                        display: none;
                        flex-direction: column;
                        position: absolute;
                        top: 70px;
                        left: 0;
                        right: 0;
                        background: white;
                        padding: 1rem;
                        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
                    }
                    .nav-links.active {
                        display: flex;
                    }
                }
            </style>
            <nav>
                <div class="nav-container">
                    <a href="/" class="logo">PS Web & Hosting</a>
                    <button class="mobile-menu-button">
                        <i data-feather="menu"></i>
                    </button>
                    <div class="nav-links">
                        <a href="#services" class="nav-link" data-i18n="servicesBtn">Meine Leistungen</a>
                        <a href="#contact" class="nav-link" data-i18n="contactBtn">Kontakt</a>
                    </div>
                </div>
            </nav>
        `;

        // Mobile menu toggle
        const mobileButton = this.shadowRoot.querySelector('.mobile-menu-button');
        const navLinks = this.shadowRoot.querySelector('.nav-links');

        mobileButton?.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            feather.replace();
        });

        // Close menu when clicking a link
        this.shadowRoot.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });

        feather.replace();
    }
}
customElements.define('custom-navbar', CustomNavbar);