const diyaContainer = document.getElementById('diyaContainer');
        const flame = document.getElementById('flame');
        const instruction = document.getElementById('instruction');
        const sections = document.getElementById('sections');
        const body = document.body;
        let isLit = false;

        diyaContainer.addEventListener('click', function() {
            if (!isLit) {
                isLit = true;
                flame.classList.add('active');
                body.classList.add('lit');
                instruction.classList.add('hide');
                sections.classList.add('visible');
                
                // Start fireworks
                startFireworks();
            }
        });

        function createFirework(x, y) {
            const colors = ['#ff6b35', '#f7931e', '#ffd700', '#ff1744', '#00e676', '#00bcd4', '#e91e63'];
            const particles = 30;
            
            for (let i = 0; i < particles; i++) {
                const firework = document.createElement('div');
                firework.className = 'firework';
                firework.style.left = x + 'px';
                firework.style.top = y + 'px';
                firework.style.background = colors[Math.floor(Math.random() * colors.length)];
                
                document.body.appendChild(firework);
                
                const angle = (Math.PI * 2 * i) / particles;
                const velocity = 2 + Math.random() * 3;
                const vx = Math.cos(angle) * velocity;
                const vy = Math.sin(angle) * velocity;
                
                animateFirework(firework, vx, vy);
            }
        }

        function animateFirework(element, vx, vy) {
            let posX = parseFloat(element.style.left);
            let posY = parseFloat(element.style.top);
            let opacity = 1;
            let gravity = 0.15;
            
            function update() {
                posX += vx;
                posY += vy;
                vy += gravity;
                opacity -= 0.02;
                
                element.style.left = posX + 'px';
                element.style.top = posY + 'px';
                element.style.opacity = opacity;
                
                if (opacity > 0) {
                    requestAnimationFrame(update);
                } else {
                    element.remove();
                }
            }
            
            update();
        }

        function startFireworks() {
            let count = 0;
            const maxFireworks = 15;
            
            const interval = setInterval(() => {
                const x = Math.random() * window.innerWidth;
                const y = Math.random() * (window.innerHeight / 2);
                createFirework(x, y);
                
                count++;
                if (count >= maxFireworks) {
                    clearInterval(interval);
                }
            }, 300);
        }