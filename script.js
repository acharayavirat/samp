document.addEventListener('DOMContentLoaded', () => {

  /* -------------------------------------------
     1. GSAP HERO SCROLL CANVAS ANIMATION
  ------------------------------------------- */
  const canvas = document.getElementById('hero-canvas');
  if (canvas && typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);

      const ctx = canvas.getContext('2d');
      const frameCount = 168; 
      const images = [];
      let loadedImages = 0;
      
      const framePath = './assets/animations/hero_section/ezgif-2a4e7bc7c4f9052c-jpg/ezgif-frame-'; 
      const frameExt = '.jpg';
      
      // Set precise layout bounds with High DPR (Device Pixel Ratio) for Crystal Clear Sharpness
      function resize() {
          const dpr = window.devicePixelRatio || 1;
          
          // Physical pixels
          canvas.width = window.innerWidth * dpr;
          canvas.height = window.innerHeight * dpr;
          
          // Logical CSS styling to keep it 100vh/vw
          canvas.style.width = window.innerWidth + 'px';
          canvas.style.height = window.innerHeight + 'px';
          
          // Scale context to match logical pixels
          ctx.scale(dpr, dpr);
          
          render(playhead.frame);
      }
      window.addEventListener('resize', resize);

      const playhead = { frame: 0 };

      for (let i = 1; i <= frameCount; i++) {
          const img = new Image();
          const paddedNum = String(i).padStart(3, '0');
          img.src = `${framePath}${paddedNum}${frameExt}`;
          
          // Make absolutely sure we trigger the first render ONLY when the 1st frame specifically loads
          if (i === 1) {
              img.onload = () => {
                  loadedImages++;
                  resize(); 
              };
          } else {
              img.onload = () => { 
                  loadedImages++; 
              };
          }
          
          images.push(img);
      }

      function render(index) {
          const safeIndex = Math.floor(index);
          const img = images[safeIndex];

          if (img && img.complete) {
              const logicalWidth = window.innerWidth;
              const logicalHeight = window.innerHeight;
              
              const canvasRatio = logicalWidth / logicalHeight;
              const imgRatio = img.width / img.height;
              let renderWidth, renderHeight, xPos, yPos;

              if (canvasRatio > imgRatio) {
                  renderWidth = logicalWidth;
                  renderHeight = logicalWidth / imgRatio;
              } else {
                  renderHeight = logicalHeight;
                  renderWidth = logicalHeight * imgRatio;
              }
              
              xPos = (logicalWidth - renderWidth) / 2;
              yPos = (logicalHeight - renderHeight) / 2;

              // Use logical dimensions to clear and draw because ctx is scaled
              ctx.clearRect(0, 0, logicalWidth, logicalHeight);
              ctx.drawImage(img, xPos, yPos, renderWidth, renderHeight);
          }
      }

      gsap.to(playhead, {
          frame: frameCount - 1,
          snap: "frame",
          ease: "none",
          scrollTrigger: {
              trigger: "#hero-wrapper",
              start: "top top",
              end: "bottom bottom",
              scrub: 0.5 
          },
          onUpdate: () => requestAnimationFrame(() => render(playhead.frame))
      });
      
      resize();
  }

  /* -------------------------------------------
     2. ORDER FORM SUBMISSION
  ------------------------------------------- */
  const orderForms = document.querySelectorAll('.order-form');
  orderForms.forEach(form => {
      form.addEventListener('submit', (e) => {
          e.preventDefault();
          
          const formData = new FormData(form);
          const plan = formData.get('plan');
          const name = formData.get('name');
          const email = formData.get('email');
          const phone = formData.get('phone');
          const desc = formData.get('desc');
          const type = formData.get('type') || '';
          
          const pref3d = formData.get('3d_pref') || '';
          const domain = formData.get('domain') || '';
          const color = formData.get('color') || '';

          let message = `*New Order Application*\n\n`;
          message += `*Plan Selected:* ${plan}\n`;
          message += `*Name:* ${name}\n`;
          message += `*Phone:* ${phone}\n`;
          message += `*Email:* ${email}\n`;
          message += `*Project Type:* ${type}\n`;
          message += `*Description:* ${desc}\n`;
          
          if(pref3d) message += `*3D Option:* ${pref3d}\n`;
          if(domain) message += `*Domain Name:* ${domain}\n`;
          if(color) message += `*Color Pref:* ${color}\n`;

          const encodedMessage = encodeURIComponent(message);
          
          alert("We will contact you within 24 hours. Redirecting to WhatsApp/Email now.");
          
          window.open(`https://wa.me/919879864754?text=${encodedMessage}`, '_blank');
          
          setTimeout(() => {
              window.location.href = `mailto:pixelflair.webpage@gmail.com?subject=New Order - ${plan}&body=${encodedMessage}`;
          }, 500);

          form.reset();
      });
  });
});
