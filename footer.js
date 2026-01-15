class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                footer {
                    background-color: #1F2937;
                    color: #E5E7EB;
                    padding: 2rem 1rem;
                }
                .footer-container {
                    max-width: 1200px;
                    margin: 0 auto;
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 2rem;
                }
                .footer-logo {
                    font-size: 1.5rem;
                    font-weight: 700;
                    color: white;
                    margin-bottom: 1rem;
                    display: block;
                }
                .footer-links {
                    display: flex;
                    flex-direction: column;
                    gap: 0.75rem;
                }
                .footer-link {
                    color: #9CA3AF;
                    text-decoration: none;
                    transition: color 0.3s;
                }
                .footer-link:hover {
                    color: white;
                }
                .footer-bottom {
                    margin-top: 2rem;
                    padding-top: 1rem;
                    border-top: 1px solid #374151;
                    text-align: center;
                    color: #9CA3AF;
                    font-size: 0.875rem;
                }
                .social-links {
                    display: flex;
                    gap: 1rem;
                    margin-top: 1rem;
                }
                .social-link {
                    color: #9CA3AF;
                    transition: color 0.3s;
                }
                .social-link:hover {
                    color: white;
                }
            </style>
            <footer>
                <div class="footer-container">
                    <div>
                        <a href="/" class="footer-logo">PS Web & Hosting</a>
                        <p data-i18n="footerDesc">Professionelle Webentwicklung, Updates und Hosting zu fairen Preisen.</p>
                        <div class="social-links">
                            <a href="#" class="social-link"><i data-feather="facebook"></i></a>
                            <a href="#" class="social-link"><i data-feather="twitter"></i></a>
                            <a href="#" class="social-link"><i data-feather="linkedin"></i></a>
                        </div>
                    </div>
                    <div>
                        <h3 class="font-bold text-white mb-3" data-i18n="footerLinksTitle">Links</h3>
                        <div class="footer-links">
                            <a href="#services" class="footer-link" data-i18n="servicesBtn">Leistungen</a>
                            <a href="#contact" class="footer-link" data-i18n="contactBtn">Kontakt</a>
                            <a href="#" class="footer-link" data-i18n="privacyLink">Datenschutz</a>
                            <a href="#" class="footer-link" data-i18n="imprintLink">Impressum</a>
                        </div>
                    </div>
                    <div>
                        <h3 class="font-bold text-white mb-3" data-i18n="footerContactTitle">Kontakt</h3>
                        <div class="footer-links">
                            <a href="mailto:phil33902@gmail.com" class="footer-link">phil33902@gmail.com</a>
                            <a href="tel:+4915736288497" class="footer-link">+49 1573 6288497</a>
                        </div>
                    </div>
                </div>
                <div class="footer-bottom">
                    <p data-i18n="copyright">&copy; ${new Date().getFullYear()} PS Web & Hosting. Alle Rechte vorbehalten.</p>
                </div>
            </footer>
        `;
        
        feather.replace();
    }
}
customElements.define('custom-footer', CustomFooter);