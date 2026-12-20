if (typeof window.particlesJS === 'function' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.particlesJS('particles-js', {
        particles: {
            number: { value: 32, density: { enable: true, value_area: 950 } },
            color: { value: '#c5e0a7' },
            shape: { type: 'circle' },
            opacity: { value: 0.2, random: true },
            size: { value: 2, random: true },
            line_linked: { enable: true, distance: 130, color: '#c5e0a7', opacity: 0.1, width: 1 },
            move: { enable: true, speed: 0.6, out_mode: 'out' },
        },
        interactivity: {
            events: { onhover: { enable: false }, onclick: { enable: false }, resize: true },
        },
        retina_detect: true,
    });
}
