import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import "../index.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import sphere3d from "../assets/3d-sphere.png";
import triangle3d from "../assets/3d-triangle.png";
import teamHero from "../assets/team-hero.jpg";


gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const heroRef = useRef(null);
  const sphereRef = useRef(null);
  const triangleRef = useRef(null);
  const [customerCount, setCustomerCount] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-text", {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      });

      if (sphereRef.current) {
        gsap.to(sphereRef.current, {
          y: -30,
          rotation: 360,
          duration: 8,
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut",
        });
      }

      if (triangleRef.current) {
        gsap.to(triangleRef.current, {
          y: -20,
          rotation: -360,
          duration: 6,
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut",
        });
      }

      gsap.to(".hero-3d-sphere", {
        y: 200,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".hero-3d-triangle", {
        y: 150,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to({}, {
        duration: 2.5,
        ease: "power2.out",
        onUpdate: function () {
          const progress = this.progress();
          setCustomerCount(1.7 * progress);
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      className="relative overflow-hidden"
     style={{
  backgroundImage: `
    linear-gradient(90deg, #EEF2FF 20%, #DDF4F8FF 50%, #F6E9EB 60%),
    linear-gradient(to bottom, rgba(255,255,255,1) 60%, rgba(255,255,255,0) 100%)
  `,
  backgroundBlendMode: "multiply",
}}
    >
      

      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* soft color overlays */}
        <div
          className="absolute inset-0 z-0"
          style={{
          
          }}
        />

        {/* floating 3D shapes */}
        <img
          ref={sphereRef}
          src={sphere3d}
          alt=""
          className="hero-3d-sphere z-50 absolute right-[10%] top-[20%] w-64 h-64 md:w-96 md:h-96 object-contain opacity-90 pointer-events-none"
        />
        <img
          ref={triangleRef}
          src={triangle3d}
          alt=""
          className="hero-3d-triangle  absolute left-[15%] top-[15%] w-32 h-32 md:w-48 md:h-48 object-contain opacity-90 pointer-events-none"
        />

        {/* hero content */}
        <div className="relative z-10 container mx-auto px-6 pt-24 pb-16">
          <div className="max-w-5xl">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold mb-8">
              <span className="hero-text block text-foreground">
                Finest solutions for
              </span>
              <span className="hero-text block text-foreground flex items-center gap-4 flex-wrap">
                all
                <span className="relative inline-block">
                  <img
                    src={teamHero}
                    alt="Team"
                    className="w-32 h-16 md:w-48 md:h-20 rounded-2xl object-cover"
                  />
                </span>
                challenges
              </span>
            </h1>

            <div className="hero-text flex items-center gap-4 mt-12">
              <div className="flex -space-x-4">
                <div
                  className="w-12 h-12 rounded-full border-2 border-background"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, hsl(263,70%,56%), hsl(280,80%,65%))",
                  }}
                />
                <div
                  className="w-12 h-12 rounded-full border-2 border-background"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, hsl(280,80%,65%), hsl(25,95%,63%))",
                  }}
                />
                <div
                  className="w-12 h-12 rounded-full border-2 border-background"
                  style={{
                    backgroundColor: "hsl(263,70%,56%)",
                  }}
                />
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-bold text-foreground">
                  {customerCount.toFixed(1)}M+
                </p>
                <p className="text-sm text-muted-foreground">
                  satisfied customers
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="relative w-full">
  {/*<div
  
   className="mx-4 bg-blue-400 md:mx-12 lg:mx-20 h-[50rem] overflow-hidden rounded-3xl ">
    <video
      src="/path-to-your-video.mp4" // <-- replace with your video path
      autoPlay
      loop
      muted
      className="w-full h-full object-cover"
    />
  </div>*/}
</section>
    </div>
  );
};

export default HeroSection;
