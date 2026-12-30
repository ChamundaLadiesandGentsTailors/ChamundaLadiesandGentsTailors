const loader = document.getElementById("loader");
        const nav = document.getElementById("nav");
        const hamb = document.getElementById("hamb");
        const navLinks = document.getElementById("navLinks");
        const backTop = document.getElementById("backTop");
        const progressBar = document.getElementById("progressBar");

        const hideLoader = () => setTimeout(() => loader?.classList.add("hide"), 600);
        if (document.readyState === "complete") hideLoader();
        else window.addEventListener("load", hideLoader, { once: true });

        hamb.addEventListener("click", () => {
            const open = navLinks.classList.toggle("open");
            hamb.setAttribute("aria-expanded", open);
            hamb.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        });

        navLinks.querySelectorAll("a").forEach(a => {
            a.addEventListener("click", () => {
                navLinks.classList.remove("open");
                hamb.setAttribute("aria-expanded", "false");
                hamb.setAttribute("aria-label", "Open menu");
            });
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape" && navLinks.classList.contains("open")) {
                navLinks.classList.remove("open");
                hamb.setAttribute("aria-expanded", "false");
                hamb.setAttribute("aria-label", "Open menu");
                hamb.focus();
            }
        });

        window.addEventListener("scroll", () => {
            nav.classList.toggle("scrolled", window.scrollY > 45);
            backTop.classList.toggle("show", window.scrollY > 600);

            const max = document.documentElement.scrollHeight - innerHeight;
            progressBar.style.transform = `scaleX(${max ? window.scrollY / max : 0})`;
        }, { passive:true });

        backTop.addEventListener("click", () => window.scrollTo({top:0,behavior:"smooth"}));

        const sections = document.querySelectorAll("main section[id]");
        const navItems = document.querySelectorAll(".nav-links a[href^='#']");

        const sectionObserver = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                navItems.forEach(link => {
                    link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
                });
            });
        }, {rootMargin:"-35% 0px -55% 0px", threshold:0}) : null;

        sections.forEach(section => sectionObserver?.observe(section));

        const revealObserver = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
            entries.forEach((entry, index) => {
                if (!entry.isIntersecting) return;
                entry.target.style.transitionDelay = `${Math.min(index * 45, 250)}ms`;
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            });
        }, {threshold:.12}) : null;

        document.querySelectorAll(".reveal").forEach(el => {
            if (revealObserver) revealObserver.observe(el);
            else el.classList.add("visible");
        });

        document.getElementById("year").textContent = new Date().getFullYear();

        // Small desktop-only pointer tilt for a premium tactile feel.
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches && matchMedia("(pointer:fine)").matches) {
            document.querySelectorAll(".service,.contact-card").forEach(card => {
                card.addEventListener("pointermove", e => {
                    const r = card.getBoundingClientRect();
                    const x = (e.clientX-r.left)/r.width-.5;
                    const y = (e.clientY-r.top)/r.height-.5;
                    card.style.transform = `perspective(800px) rotateX(${(-y*2.2).toFixed(2)}deg) rotateY(${(x*2.5).toFixed(2)}deg) translateY(-7px)`;
                });
                card.addEventListener("pointerleave", () => card.style.transform = "");
            });
        }
