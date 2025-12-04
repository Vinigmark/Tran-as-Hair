document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    const navLinksA = document.querySelectorAll('.nav-links a');
    const scrollToTopBtn = document.createElement('button'); // Cria o botão "Voltar ao Topo"

    // --- 1. Botão "Voltar ao Topo" (Scroll to Top) ---
    scrollToTopBtn.innerHTML = '&#9650;'; // Seta para cima (ou use um ícone)
    scrollToTopBtn.classList.add('scroll-to-top');
    document.body.appendChild(scrollToTopBtn);

    // Esconde/Mostra o botão ao rolar a página
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) { // Mostra após rolar 400px
            scrollToTopBtn.style.display = 'block';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    });

    // Função para rolar até o topo com suavidade
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // --- 2. Scroll Suave para Itens da NavBar ---
    navLinksA.forEach(link => {
        link.addEventListener('click', function(e) {
            // Fecha o menu mobile se estiver aberto
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            }

            // Garante que o link é uma âncora interna
            if (this.hash !== "") {
                e.preventDefault();
                const hash = this.hash;
                
                document.querySelector(hash).scrollIntoView({
                    behavior: 'smooth' // A chave para o scroll suave
                });
            }
        });
    });


    // --- 3. Toggle da Navbar no Mobile ---
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // --- 4. Animação de "mexer" no Portfólio (LightBox com efeito sutil) ---
    portfolioItems.forEach(item => {
        item.addEventListener('click', () => {
            // Cria o LightBox (Janela Modal)
            const lightbox = document.createElement('div');
            lightbox.classList.add('lightbox');
            document.body.appendChild(lightbox);

            const imgContainer = document.createElement('div');
            imgContainer.classList.add('lightbox-content-wrapper');

            const img = document.createElement('img');
            img.src = item.querySelector('img').src;
            img.alt = item.querySelector('img').alt;
            imgContainer.appendChild(img);

            // Adiciona a descrição (opcional, para expandir detalhes da trança)
            const description = document.createElement('div');
            description.classList.add('lightbox-description');
            description.innerHTML = `<h3>${item.querySelector('.item-overlay h3').textContent}</h3>
                                     <p>Detalhes e Cuidados da Trança</p>
                                     <span class="close-lightbox">X</span>`;
            imgContainer.appendChild(description);
            
            lightbox.appendChild(imgContainer);

            // Adiciona a classe para animação de movimento sutil (a ser definida no CSS)
            img.classList.add('animate-on-click');

            // Fechar LightBox ao clicar fora ou no 'X'
            lightbox.addEventListener('click', (e) => {
                if (e.target.classList.contains('lightbox') || e.target.classList.contains('close-lightbox')) {
                    document.body.removeChild(lightbox);
                }
            });
        });
    });
});