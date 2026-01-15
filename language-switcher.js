class CustomLanguageSwitcher extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                .language-switcher {
                    position: fixed;
                    bottom: 1rem;
                    right: 1rem;
                    z-index: 50;
                    display: flex;
                    gap: 0.5rem;
                }
                .language-btn {
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background-color: white;
                    color: #4B5563;
                    border: 1px solid #E5E7EB;
                    cursor: pointer;
                    transition: all 0.3s;
                    font-weight: 500;
                }
                .language-btn:hover {
                    background-color: #F3F4F6;
                }
                .language-btn.active {
                    background-color: #4F46E5;
                    color: white;
                    border-color: #4F46E5;
                }
                @media (max-width: 768px) {
                    .language-switcher {
                        bottom: 0.5rem;
                        right: 0.5rem;
                    }
                    .language-btn {
                        width: 36px;
                        height: 36px;
                        font-size: 0.875rem;
                    }
                }
            </style>
            <div class="language-switcher">
                <button class="language-btn active" data-lang="de">DE</button>
                <button class="language-btn" data-lang="en">EN</button>
                <button class="language-btn" data-lang="tr">TR</button>
            </div>
        `;

        // Language switcher functionality
        this.shadowRoot.querySelectorAll('.language-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active state
                this.shadowRoot.querySelectorAll('.language-btn').forEach(b => {
                    b.classList.remove('active');
                });
                btn.classList.add('active');
                
                // Change language
                const lang = btn.getAttribute('data-lang');
                changeLanguage(lang);
            });
        });
    }
}
customElements.define('custom-language-switcher', CustomLanguageSwitcher);