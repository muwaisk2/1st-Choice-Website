// animation.js
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const initAnimations = () => {
    // Fade in the header on load
    gsap.from(".title", {
        opacity: 0,
        y: -50,
        duration: 1,
        ease: "power3.out",
    });

    gsap.from(".subheading", {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 0.5,
        ease: "power3.out",
    });

    // Mirror sections reveal on scroll
    gsap.utils.toArray(".mirror-section").forEach((section) => {
        gsap.from(section.querySelector(".mirror-text"), {
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none none",
            },
            opacity: 0,
            y: 50,
            duration: 1,
            ease: "power3.out",
        });
    });

    // Product cards stagger animation
    gsap.utils.toArray(".product-card").forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none none",
            },
            opacity: 0,
            y: 30,
            duration: 0.8,
            delay: i * 0.1,
            ease: "power3.out",
        });
    });

    // Button hover effects
    gsap.utils.toArray(".buy-button").forEach((btn) => {
        btn.addEventListener("mouseenter", () => {
            gsap.to(btn, { scale: 1.05, duration: 0.2, ease: "power1.out" });
        });
        btn.addEventListener("mouseleave", () => {
            gsap.to(btn, { scale: 1, duration: 0.2, ease: "power1.out" });
        });
    });

    // Success notification slide-in
    gsap.from(".success-notification", {
        scrollTrigger: {
            trigger: ".success-notification",
            start: "top 90%",
        },
        opacity: 0,
        y: -20,
        duration: 0.5,
        ease: "power2.out",
    });
};
