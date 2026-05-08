document.addEventListener("DOMContentLoaded", () => {
  // 1. Initial Load Animations
  const body = document.body;
  setTimeout(() => {
    body.classList.remove("loading");
  }, 500);

  // 2. Navbar Scroll Effect
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // 3. Scroll Reveal Animation (Intersection Observer)
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15,
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        // Optional: Stop observing once revealed
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const revealElements = document.querySelectorAll(".reveal-on-scroll");
  revealElements.forEach((el) => observer.observe(el));

  // 4. Parallax Effect for Hero
  const heroBg = document.querySelector(".hero-bg");
  window.addEventListener("scroll", () => {
    const scroll = window.scrollY;
    if (scroll < window.innerHeight) {
      heroBg.style.transform = `translateY(${scroll * 0.5}px)`;
    }
  });

  // 5. WhatsApp Floating Button Logic (Sticky footer covers this, but we can add bounce)
  // Add pulse effect if user stays on page for 10s
  setTimeout(() => {
    const ctaBtn = document.querySelector(".btn-primary.big-btn");
    if (ctaBtn) ctaBtn.classList.add("pulse");
  }, 10000);

  // 6. Tilt Effect for Intro Image
  const tiltImage = document.querySelector(".image-wrapper");
  if (tiltImage) {
    tiltImage.addEventListener("mousemove", (e) => {
      const { left, top, width, height } = tiltImage.getBoundingClientRect();
      const x = (e.clientX - left) / width - 0.5;
      const y = (e.clientY - top) / height - 0.5;

      tiltImage.querySelector("img").style.transform = `
                scale(1.05)
                perspective(1000px)
                rotateY(${x * 10}deg)
                rotateX(${-y * 10}deg)
            `;
    });

    tiltImage.addEventListener("mouseleave", () => {
      tiltImage.querySelector("img").style.transform =
        "scale(1.00) rotateY(0) rotateX(0)";
    });
  }
    // 7. Lightbox Functionality
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.querySelector('.lightbox-caption');
    const closeBtn = document.querySelector('.lightbox-close');
    
    // Open Lightbox
    document.querySelectorAll('.gallery-item img').forEach(img => {
        img.addEventListener('click', () => {
            lightbox.classList.add('active');
            lightboxImg.src = img.src;
            if(lightboxCaption) lightboxCaption.textContent = img.alt;
            document.body.style.overflow = 'hidden'; 
        });
    });

    // Close Lightbox
    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto'; 
    };

    if(closeBtn) closeBtn.addEventListener('click', closeLightbox);
    
    // Close on background click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });

    // 8. Leaflet Map
    if (document.getElementById('map')) {
        const lat = -22.874924;
        const lng = -47.042521;
        
        const map = L.map('map', {
            scrollWheelZoom: false,
            zoomControl: true
        }).setView([lat, lng], 16);

        // CartoDB Voyager Tiles (Clean, modern look)
        L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
            subdomains: 'abcd',
            maxZoom: 20
        }).addTo(map);

        // Add Area Circle (No Marker)
        L.circle([lat, lng], {
            color: '#C07A5F',       // Brand Secondary Color
            fillColor: '#C07A5F',
            fillOpacity: 0.2,
            radius: 150             // 150m radius
        }).addTo(map);
        
        // Fix for Map Render on Tab/Scroll
        setTimeout(() => map.invalidateSize(), 2000);
    }

    // 9. Load Gallery from JSON
    const loadGallery = async () => {
        const galleryGrid = document.getElementById('gallery-grid');
        if (!galleryGrid) return;
        
        try {
            const response = await fetch('agent-data.json');
            const data = await response.json();
            
            if (data.photos && data.photos.length > 0) {
                galleryGrid.innerHTML = ''; // Clear existing content
                
                // Layout Pattern to mimic the original hardcoded design + random variety
                // Pattern: Large, Tall, Wide, Norm, Norm, Wide, Norm, Tall...
                const pattern = ['item-large', 'item-tall', 'item-wide', '', 'item-wide-2', '', 'item-tall', ''];
                
                data.photos.forEach((photo, index) => {
                    const div = document.createElement('div');
                    div.className = 'gallery-item reveal-on-scroll';
                    
                    // Assign layout class based on pattern, loop pattern
                    const layoutClass = pattern[index % pattern.length];
                    if (layoutClass) div.classList.add(layoutClass);
                    
                    let mediaElement;
                    if (photo.type === 'video') {
                        // Create video element
                        mediaElement = document.createElement('video');
                        mediaElement.src = `assets/${photo.file}`;
                        mediaElement.controls = true;
                        mediaElement.muted = true;
                        mediaElement.loop = true;
                        mediaElement.playsInline = true;
                        mediaElement.preload = 'metadata';
                        mediaElement.style.width = '100%';
                        mediaElement.style.height = '100%';
                        mediaElement.style.objectFit = 'cover';
                        div.classList.add('item-wide-2'); // Make video span wider
                    } else {
                        // Create image element
                        mediaElement = document.createElement('img');
                        mediaElement.src = `assets/${photo.file}`;
                        mediaElement.alt = photo.alt || 'Galeria Casa Vó Lu';
                        mediaElement.loading = 'lazy';
                    }
                    
                    // Observe for scroll reveal since we added it dynamically
                    observer.observe(div);

                    div.appendChild(mediaElement);
                    galleryGrid.appendChild(div);
                });
                
                // Re-init Lightbox listeners for new images
                document.querySelectorAll('.gallery-item img').forEach(img => {
                    img.addEventListener('click', () => {
                        lightbox.classList.add('active');
                        lightboxImg.src = img.src;
                        // lightboxCaption.textContent = img.alt; // Disable caption per user request
                        if(lightboxCaption) lightboxCaption.style.display = 'none'; // Ensure it's hidden
                        document.body.style.overflow = 'hidden'; 
                    });
                });
            }
        } catch (error) {
            console.error("Error loading gallery:", error);
            galleryGrid.innerHTML = `<div style="text-align:center; padding: 20px; color: #ff6b6b; grid-column: 1/-1;">
                <h3>Error Loading Gallery</h3>
                <p>${error.message}</p>
                <p>Please try refreshing the page.</p>
            </div>`;
        }
    };
    
    loadGallery();
});

// console.log("Modern Heritage Theme Loaded");
