 // DOM elementlarini olish
        const themeToggle = document.getElementById('theme-toggle');
        
        // 1. Saqlangan rejimni yuklash
        function loadTheme() {
            const savedTheme = localStorage.getItem('theme');
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            
            if (savedTheme === 'dark') {
                document.body.classList.add('dark');
                themeToggle.textContent = '☀️ Light rejim';
            } 
            else if (savedTheme === 'light') {
                document.body.classList.remove('dark');
                themeToggle.textContent = '🌙 Dark rejim';
            }
            else {
                // Saqlangan rejim bo'lmasa, tizim rejimiga qarab sozlash
                if (prefersDark) {
                    document.body.classList.add('dark');
                    themeToggle.textContent = '☀️ Light rejim';
                } else {
                    document.body.classList.remove('dark');
                    themeToggle.textContent = '🌙 Dark rejim';
                }
            }
        }
        
        // 2. Rejimni almashtirish funksiyasi
        function toggleTheme() {
            const isDark = document.body.classList.contains('dark');
            
            if (isDark) {
                document.body.classList.remove('dark');
                localStorage.setItem('theme', 'light');
                themeToggle.textContent = '🌙 Dark rejim';
            } else {
                document.body.classList.add('dark');
                localStorage.setItem('theme', 'dark');
                themeToggle.textContent = '☀️ Light rejim';
            }
        }
        
        // 3. Tizim rejimi o'zgarganda (agar saqlangan rejim bo'lmasa)
        function handleSystemThemeChange(e) {
            const savedTheme = localStorage.getItem('theme');
            if (!savedTheme) {
                if (e.matches) {
                    document.body.classList.add('dark');
                    themeToggle.textContent = '☀️ Light rejim';
                } else {
                    document.body.classList.remove('dark');
                    themeToggle.textContent = '🌙 Dark rejim';
                }
            }
        }
        
        // Event listenerlar
        themeToggle.addEventListener('click', toggleTheme);
        
        // Tizim rejimi o'zgarishini kuzatish
        const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        darkModeMediaQuery.addEventListener('change', handleSystemThemeChange);
        
        // Sahifa yuklanganda rejimni yuklash
        loadTheme();