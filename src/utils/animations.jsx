import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// === All reusable scroll-trigger animations === //
export const animateScrollSections = () => {
  const ctx = gsap.context(() => {
   // Web card — from left
gsap.utils.toArray(".web").forEach((el) => {
  gsap.fromTo(
    el,
    { x: -100, opacity: 0 },
    {
      x: 0,
      opacity: 1,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none none",
      },
      immediateRender: false,
    }
  );
});

// Woman card — from right
gsap.utils.toArray(".woman").forEach((el) => {
  gsap.fromTo(
    el,
    { x: 100, opacity: 0 },
    {
      x: 0,
      opacity: 1,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none none",
      },
      immediateRender: false,
    }
  );
});

// Mobile + Digital cards — slide up
gsap.utils.toArray([".mobile", ".digital"]).forEach((el) => {
  gsap.fromTo(
    el,
    { y: 100, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none none",
      },
      immediateRender: false,
    }
  );
});

    // Generic slide-up fade-in (headings, paragraphs, etc.)
   gsap.utils.toArray(".slideup").forEach((el) => {
  gsap.fromTo(
    el,
    { y: 50, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none none",
      },
      immediateRender: false,
    }
  );
});

// Generic slide-down fade-in (headings, paragraphs, etc.)
gsap.utils.toArray(".slidedown").forEach((el) => {
  gsap.fromTo(
    el,
    { y: -50, opacity: 0 }, // start above
    {
      y: 0, // slide down to original position
      opacity: 1,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 100%",
        toggleActions: "play none none none",
      },
      immediateRender: false,
    }
  );
});


    // Pop-in elements (badges, buttons, etc.)
    gsap.utils.toArray(".popin").forEach((el) => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, scale: 0.8 },
        {
          autoAlpha: 1,
          scale: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          immediateRender: false,
          transformOrigin: "center center",
        }
      );
    });
  });

  // Staggered slide-up fade-in (headings, paragraphs, etc.)
gsap.utils.toArray(".slideup").forEach((container) => {
  const children = container.querySelectorAll(".slideup-item"); // select multiple items inside
  if (children.length > 0) {
    gsap.fromTo(
      children,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        stagger: 0.2, // delay between each item
        scrollTrigger: {
          trigger: container,
          start: "top 85%",
          toggleActions: "play none none none",
        },
        immediateRender: false,
      }
    );
  } else {
    // fallback: animate the container itself if no child items
    gsap.fromTo(
      container,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container,
          start: "top 85%",
          toggleActions: "play none none none",
        },
        immediateRender: false,
      }
    );
  }
});


  // ✅ Cleanup — kills ScrollTriggers when component unmounts
  return () => ctx.revert();
};
