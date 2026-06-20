/**
 * -------------------------------------------------------------
 * AURA SPA & LOUNGE - JAVASCRIPT SYSTEM
 * Features: Mobile Nav, Modal Booking, Lightbox, FAQs, Scroll Anims
 * -------------------------------------------------------------
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================
       1. STICKY HEADER & ACTIVE SECTION NAV TRACKING
       ========================================================== */
    const header = document.querySelector('.main-header');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    const handleScroll = () => {
        // Sticky Header Toggle
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active Section Navigation Link Highlight
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // accounting for sticky header height
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}` || 
                (currentSectionId === 'home' && link.getAttribute('href') === '#') ||
                (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 50 && link.getAttribute('href') === '#contact')) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger immediately in case page loads scrolled down


    /* ==========================================================
       2. MOBILE HAMBURGER MENU
       ========================================================== */
    const mobileNavToggle = document.getElementById('mobileNavToggle');
    const navMenu = document.getElementById('navMenu');

    if (mobileNavToggle && navMenu) {
        mobileNavToggle.addEventListener('click', () => {
            mobileNavToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile nav when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileNavToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }


    /* ==========================================================
       3. INTERACTIVE APPOINTMENT BOOKING MODAL
       ========================================================== */
    const bookingModal = document.getElementById('bookingModal');
    const openModalBtns = document.querySelectorAll('.open-modal-btn');
    const closeModalBtn = document.getElementById('closeBookingModal');
    const bookingForm = document.getElementById('bookingForm');
    const bookingFeedback = document.getElementById('bookingFeedback');

    const openModal = () => {
        bookingModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        
        // Pre-fill date to tomorrow's date for user convenience
        const dateInput = document.getElementById('bookDate');
        if (dateInput) {
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            const yyyy = tomorrow.getFullYear();
            const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
            const dd = String(tomorrow.getDate()).padStart(2, '0');
            dateInput.value = `${yyyy}-${mm}-${dd}`;
            dateInput.min = `${yyyy}-${mm}-${dd}`; // Prevent booking past dates
        }
    };

    const closeModal = () => {
        bookingModal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restore scroll
        
        // Reset feedback and form if submitted successfully
        setTimeout(() => {
            bookingFeedback.classList.add('hidden');
            bookingFeedback.innerHTML = '';
            bookingForm.classList.remove('hidden');
            bookingForm.reset();
        }, 300);
    };

    openModalBtns.forEach(btn => btn.addEventListener('click', openModal));
    if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);

    // Close modal when clicking on the overlay background
    if (bookingModal) {
        bookingModal.addEventListener('click', (e) => {
            if (e.target === bookingModal) {
                closeModal();
            }
        });
    }


    /* ==========================================================
       4. LIGHTBOX IMAGE PREVIEW GRID
       ========================================================== */
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('galleryLightbox');
    const lightboxImg = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    
    let currentImageIndex = 0;
    const imagesList = [];

    // Harvest image sources and captions from gallery
    galleryItems.forEach((item, index) => {
        const img = item.querySelector('img');
        const title = item.querySelector('h3').textContent;
        const category = item.querySelector('.gallery-category').textContent;
        
        imagesList.push({
            src: img.src,
            caption: `${category} - ${title}`
        });

        item.addEventListener('click', () => {
            currentImageIndex = index;
            showLightboxImage();
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    const showLightboxImage = () => {
        const currentData = imagesList[currentImageIndex];
        if (lightboxImg && lightboxCaption) {
            lightboxImg.src = currentData.src;
            lightboxCaption.textContent = currentData.caption;
        }
    };

    const nextImage = () => {
        currentImageIndex = (currentImageIndex + 1) % imagesList.length;
        showLightboxImage();
    };

    const prevImage = () => {
        currentImageIndex = (currentImageIndex - 1 + imagesList.length) % imagesList.length;
        showLightboxImage();
    };

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxNext) lightboxNext.addEventListener('click', nextImage);
    if (lightboxPrev) lightboxPrev.addEventListener('click', prevImage);

    // Keyboard support for Lightbox
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
    });

    // Close Lightbox clicking outer overlay
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
                closeLightbox();
            }
        });
    }


    /* ==========================================================
       5. FAQ ACCORDION SYSTEM
       ========================================================== */
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const currentItem = question.parentElement;
            
            // Check if active. If so, close it.
            const isActive = currentItem.classList.contains('active');
            
            // Close all items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // Toggle current item
            if (!isActive) {
                currentItem.classList.add('active');
            }
        });
    });


    /* ==========================================================
       6. DYNAMIC SCROLL ANIMATIONS (INTERSECTION OBSERVER)
       ========================================================== */
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    if ('IntersectionObserver' in window) {
        const observerOptions = {
            root: null, // Viewport
            rootMargin: '0px 0px -10% 0px', // Trigger slightly before scrolling into full view
            threshold: 0.15 // 15% visibility trigger
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const delay = el.getAttribute('data-delay') || 0;
                    
                    setTimeout(() => {
                        el.classList.add('active');
                    }, delay);
                    
                    observer.unobserve(el); // Stop observing after animation triggers
                }
            });
        }, observerOptions);

        animatedElements.forEach(el => observer.observe(el));
    } else {
        // Fallback for older browsers: show elements immediately
        animatedElements.forEach(el => el.classList.add('active'));
    }


    /* ==========================================================
       7. CONTACT FORM SUBMISSION HANDLING (SIMULATED ENDPOINT)
       ========================================================== */
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');

    if (contactForm && formFeedback) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Basic UI State: Disable Button, Show Loader
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnHtml = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending message...';

            // Extract values
            const name = document.getElementById('contactName').value;
            const email = document.getElementById('contactEmail').value;

            // Simulate Network Request Delay
            setTimeout(() => {
                // Return Success State
                formFeedback.classList.remove('hidden', 'error');
                formFeedback.classList.add('success');
                formFeedback.innerHTML = `
                    <strong>Thank you, ${name}!</strong><br>
                    Your message has been sent successfully. Our guest relations team will email you at <em>${email}</em> within 2 business hours.
                `;

                // Restore Button & Form Reset
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHtml;
                contactForm.reset();
                
                // Hide alert after 8 seconds
                setTimeout(() => {
                    formFeedback.classList.add('hidden');
                }, 8000);
            }, 1500);
        });
    }


    /* ==========================================================
       8. NEWSLETTER SUBSCRIPTION FORM HANDLING
       ========================================================== */
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterFeedback = document.getElementById('newsletterFeedback');

    if (newsletterForm && newsletterFeedback) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = newsletterForm.querySelector('button[type="submit"]');
            const emailInput = document.getElementById('newsletterEmail');
            
            submitBtn.disabled = true;
            submitBtn.innerText = 'Subscribing...';

            setTimeout(() => {
                newsletterFeedback.classList.remove('hidden', 'error');
                newsletterFeedback.classList.add('success');
                newsletterFeedback.innerHTML = `
                    <i class="fa-solid fa-circle-check"></i> Subscribed! We've sent your <strong>$15 Gift Voucher</strong> to <em>${emailInput.value}</em>.
                `;

                submitBtn.disabled = false;
                submitBtn.innerText = 'Subscribe';
                newsletterForm.reset();

                setTimeout(() => {
                    newsletterFeedback.classList.add('hidden');
                }, 8000);
            }, 1200);
        });
    }


    /* ==========================================================
       9. APPOINTMENT FORM SUBMISSION HANDLING (WITH VISUAL VOUCHER)
       ========================================================== */
    if (bookingForm && bookingFeedback) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = bookingForm.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing Request...';

            // Gather inputs
            const name = document.getElementById('bookName').value;
            const email = document.getElementById('bookEmail').value;
            const serviceSelect = document.getElementById('bookService');
            const serviceName = serviceSelect.options[serviceSelect.selectedIndex].text;
            const date = document.getElementById('bookDate').value;
            const time = document.getElementById('bookTime').value;

            // Formulate readable date
            const formattedDate = new Date(date).toLocaleDateString('en-US', {
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric'
            });

            // Simulate Booking Engine Process
            setTimeout(() => {
                bookingForm.classList.add('hidden');
                bookingFeedback.classList.remove('hidden', 'error');
                bookingFeedback.classList.add('success');
                
                // Show a luxury booking voucher printout
                bookingFeedback.innerHTML = `
                    <div style="text-align: center; padding: 10px 0;">
                        <i class="fa-regular fa-circle-check" style="font-size: 3rem; color: #28a745; margin-bottom: 15px;"></i>
                        <h4 style="font-size: 1.5rem; margin-bottom: 5px; font-family: var(--font-serif); color: var(--text-light)">Booking Requested!</h4>
                        <p style="margin-bottom: 20px; font-size: 0.95rem; color: var(--text-muted)">We have reserved a tentative slot for you. A confirmation SMS/Email has been sent.</p>
                        
                        <div class="booking-receipt" style="background-color: var(--bg-secondary); border: 1px dashed var(--primary); padding: 20px; border-radius: 8px; text-align: left; margin-bottom: 20px;">
                            <p style="margin-bottom: 8px; font-size: 0.85rem; color: var(--primary); text-transform: uppercase; letter-spacing: 1px;">Appointment Voucher</p>
                            <p style="margin-bottom: 6px;"><strong>Guest Name:</strong> ${name}</p>
                            <p style="margin-bottom: 6px;"><strong>Treatment:</strong> ${serviceName}</p>
                            <p style="margin-bottom: 6px;"><strong>Date:</strong> ${formattedDate}</p>
                            <p style="margin-bottom: 6px;"><strong>Time:</strong> ${time} (Central Time)</p>
                            <p style="margin-bottom: 0;"><strong>Status:</strong> <span style="color: #ffc107; font-weight: 600;"><i class="fa-regular fa-clock"></i> Pending Confirmation</span></p>
                        </div>
                        
                        <p style="font-size: 0.85rem; color: var(--text-muted);">Have questions about your appointment? Reference booking ID: <strong>AURA-${Math.floor(100000 + Math.random() * 900000)}</strong> when contacting support.</p>
                        <button class="btn btn-outline" onclick="document.getElementById('closeBookingModal').click();" style="margin-top: 20px;">Close Window</button>
                    </div>
                `;

                submitBtn.disabled = false;
                submitBtn.innerText = 'Submit Booking Request';
            }, 1800);
        });
    }


    /* ==========================================================
       10. BACK TO TOP BUTTON TRIGGERS
       ========================================================== */
    const backToTopBtn = document.getElementById('backToTop');

    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }


    /* ==========================================================
       11. WEB AUDIO API AMBIENT SOUNDSCAPE PLAYER
       ========================================================== */
    const soundscapeToggle = document.getElementById('soundscapeToggle');
    let audioCtx = null;
    let mainDroneOsc = null;
    let mainDroneGain = null;
    let chimeInterval = null;
    let isSoundscapePlaying = false;

    const playSpaMusic = () => {
        try {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            
            // Create a low soothing ambient drone oscillator
            mainDroneOsc = audioCtx.createOscillator();
            mainDroneOsc.type = 'triangle';
            mainDroneOsc.frequency.setValueAtTime(110, audioCtx.currentTime); // A2 note, very grounding
            
            // Create a filter to cut off high frequencies for the drone
            const lowpass = audioCtx.createBiquadFilter();
            lowpass.type = 'lowpass';
            lowpass.frequency.setValueAtTime(220, audioCtx.currentTime);
            
            mainDroneGain = audioCtx.createGain();
            mainDroneGain.gain.setValueAtTime(0.04, audioCtx.currentTime); // keep it low and ambient
            
            // Connect nodes
            mainDroneOsc.connect(lowpass);
            lowpass.connect(mainDroneGain);
            mainDroneGain.connect(audioCtx.destination);
            
            mainDroneOsc.start();
            
            // Program slow, relaxing, wave-like swelling volume for the drone
            const swellVolume = () => {
                if (!audioCtx) return;
                mainDroneGain.gain.linearRampToValueAtTime(0.06, audioCtx.currentTime + 4);
                mainDroneGain.gain.linearRampToValueAtTime(0.03, audioCtx.currentTime + 8);
                setTimeout(swellVolume, 8000);
            };
            swellVolume();

            // Program occasional peaceful wind chime bell triggers (pentatonic scale for harmony)
            const notes = [293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99]; // D4, E4, G4, A4, C5, D5, E5, G5
            
            const triggerChime = () => {
                if (!audioCtx) return;
                
                const noteFreq = notes[Math.floor(Math.random() * notes.length)];
                
                // create bell oscillator
                const osc = audioCtx.createOscillator();
                const gainNode = audioCtx.createGain();
                
                osc.type = 'sine';
                osc.frequency.setValueAtTime(noteFreq, audioCtx.currentTime);
                
                // Add soft frequency modulation to mimic real metal chimes
                osc.frequency.linearRampToValueAtTime(noteFreq + (Math.random() * 4 - 2), audioCtx.currentTime + 2);
                
                gainNode.gain.setValueAtTime(0.001, audioCtx.currentTime);
                // quick attack, slow exponential release
                gainNode.gain.linearRampToValueAtTime(0.05, audioCtx.currentTime + 0.05);
                gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 3.0);
                
                const bandpass = audioCtx.createBiquadFilter();
                bandpass.type = 'bandpass';
                bandpass.frequency.setValueAtTime(noteFreq, audioCtx.currentTime);
                
                osc.connect(bandpass);
                bandpass.connect(gainNode);
                gainNode.connect(audioCtx.destination);
                
                osc.start();
                osc.stop(audioCtx.currentTime + 3.2);
            };

            // Trigger chimes periodically
            chimeInterval = setInterval(() => {
                triggerChime();
                if (Math.random() > 0.4) {
                    setTimeout(triggerChime, 800 + Math.random() * 1200); // multi-chime trigger
                }
            }, 6000);
            
            // Trigger first chime immediately
            triggerChime();

            isSoundscapePlaying = true;
            soundscapeToggle.classList.add('playing');
            soundscapeToggle.innerHTML = '<i class="fa-solid fa-volume-high"></i> <span>Mute Music</span>';
        } catch (e) {
            console.error("Web Audio API failed to load", e);
        }
    };

    const stopSpaMusic = () => {
        if (chimeInterval) clearInterval(chimeInterval);
        if (mainDroneOsc) {
            try { mainDroneOsc.stop(); } catch(e) {}
        }
        if (audioCtx) {
            audioCtx.close();
        }
        audioCtx = null;
        mainDroneOsc = null;
        mainDroneGain = null;
        isSoundscapePlaying = false;
        soundscapeToggle.classList.remove('playing');
        soundscapeToggle.innerHTML = '<i class="fa-solid fa-volume-xmark"></i> <span>Play Music</span>';
    };

    if (soundscapeToggle) {
        soundscapeToggle.addEventListener('click', () => {
            if (isSoundscapePlaying) {
                stopSpaMusic();
            } else {
                playSpaMusic();
            }
        });
    }


    /* ==========================================================
       12. INTERACTIVE SENSORY TREATMENT QUIZ
       ========================================================== */
    const startQuizBtn = document.getElementById('startQuizBtn');
    const quizIntro = document.getElementById('quizIntro');
    const quizStep = document.getElementById('quizStep');
    const quizResult = document.getElementById('quizResult');
    const quizQuestion = document.getElementById('quizQuestion');
    const quizOptions = document.getElementById('quizOptions');
    const quizStepCount = document.getElementById('quizStepCount');
    const quizProgress = document.getElementById('quizProgress');
    const recommendedTitle = document.getElementById('recommendedTitle');
    const recommendedCard = document.getElementById('recommendedCard');
    const bookRecommendedBtn = document.getElementById('bookRecommendedBtn');
    const restartQuizBtn = document.getElementById('restartQuizBtn');

    let currentStep = 0;
    let quizAnswers = {};

    const quizQuestions = [
        {
            question: "What is your body & mind's primary wellness focus today?",
            options: [
                { text: "Release physical tightness & deep knots", value: "tension" },
                { text: "Restore hydration, clarity & skincare glow", value: "skincare" },
                { text: "Soothe anxiety, stress & calm a busy mind", value: "stress" },
                { text: "Purify body toxins & skin exfoliation", value: "detox" }
            ]
        },
        {
            question: "What level of pressure and sensation do you prefer?",
            options: [
                { text: "Firm & Intensive (focusing on deeper layers)", value: "firm" },
                { text: "Gentle & Calming (soft strokes, relaxing scent)", value: "gentle" },
                { text: "Sensory Warmth (heated elements & chimes)", value: "warm" },
                { text: "Exfoliating Scrub (invigorating mud mask)", value: "scrub" }
            ]
        },
        {
            question: "How much time can you dedicate to your therapy session?",
            options: [
                { text: "Under an hour (quick essential refresh)", value: "short" },
                { text: "60 to 90 minutes (complete recovery path)", value: "long" }
            ]
        }
    ];

    const treatments = {
        'deep-tissue': {
            name: 'Deep Tissue & Swedish Massage',
            desc: 'A clinical, restorative massage utilizing deep localized pressure and long gliding strokes to release chronic muscular tension.',
            price: '$120+',
            time: '60 / 90 Mins',
            img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=400',
            value: 'deep-tissue'
        },
        'botanical-facial': {
            name: 'Botanical Hydrating Facial',
            desc: 'Customized deep cleansing and cellular rehydration utilizing organic botanical enzymes and nutrient-rich cooling masks.',
            price: '$95+',
            time: '50 Mins',
            img: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=400',
            value: 'botanical-facial'
        },
        'hot-stone': {
            name: 'Himalayan Hot Stone Ritual',
            desc: 'Heated salt stones placed strategically along core energy lines to melt tension, increase circulation, and ground nervous systems.',
            price: '$145',
            time: '75 Mins',
            img: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&q=80&w=400',
            value: 'hot-stone'
        },
        'mud-wrap': {
            name: 'Mineral Detox Mud Wrap',
            desc: 'Therapeutic full-body Dead Sea mud wrap combined with custom sea-salt exfoliation scrub to draw out impurities.',
            price: '$130',
            time: '60 Mins',
            img: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=400',
            value: 'mud-wrap'
        },
        'aromatherapy': {
            name: 'Aromatherapy Restorative Session',
            desc: 'Personalized herbal blend of lavender, eucalyptus, and chamomile essential oils combined with light-to-medium rhythmic massage.',
            price: '$110',
            time: '60 Mins',
            img: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=400',
            value: 'aromatherapy'
        },
        'couple-escape': {
            name: "Couple's Serenity Escape",
            desc: 'Simultaneous restorative body massages inside our premium private couples suite, complete with sparkling herbal cider.',
            price: '$260',
            time: '90 Mins',
            img: 'https://images.unsplash.com/photo-1591343395902-1adcb454c2e4?auto=format&fit=crop&q=80&w=400',
            value: 'couple-escape'
        }
    };

    const startQuiz = () => {
        currentStep = 0;
        quizAnswers = {};
        quizIntro.classList.add('hidden');
        quizResult.classList.add('hidden');
        quizStep.classList.remove('hidden');
        showQuestion();
    };

    const showQuestion = () => {
        const q = quizQuestions[currentStep];
        quizQuestion.textContent = q.question;
        quizStepCount.textContent = `Question ${currentStep + 1} of ${quizQuestions.length}`;
        
        // Progress bar calc
        const progressPercent = ((currentStep) / quizQuestions.length) * 100;
        quizProgress.style.width = `${progressPercent}%`;

        quizOptions.innerHTML = '';
        q.options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'quiz-option-btn';
            btn.innerHTML = `
                <span class="option-title">${opt.text}</span>
            `;
            btn.addEventListener('click', () => handleOptionClick(opt.value));
            quizOptions.appendChild(btn);
        });
    };

    const handleOptionClick = (value) => {
        quizAnswers[currentStep] = value;
        currentStep++;

        if (currentStep < quizQuestions.length) {
            showQuestion();
        } else {
            showResult();
        }
    };

    const showResult = () => {
        quizProgress.style.width = '100%';
        quizStep.classList.add('hidden');
        quizResult.classList.remove('hidden');

        // Logic recommendation engine
        let recommendationKey = 'aromatherapy'; // Default fall back
        
        const goal = quizAnswers[0];
        const sensory = quizAnswers[1];
        const duration = quizAnswers[2];

        if (goal === 'tension') {
            if (sensory === 'firm') {
                recommendationKey = 'deep-tissue';
            } else if (sensory === 'warm') {
                recommendationKey = 'hot-stone';
            } else {
                recommendationKey = 'deep-tissue';
            }
        } else if (goal === 'skincare') {
            recommendationKey = 'botanical-facial';
        } else if (goal === 'detox') {
            recommendationKey = 'mud-wrap';
        } else if (goal === 'stress') {
            if (duration === 'long') {
                recommendationKey = 'couple-escape';
            } else {
                recommendationKey = 'aromatherapy';
            }
        }

        const rec = treatments[recommendationKey];
        recommendedTitle.textContent = rec.name;
        recommendedCard.innerHTML = `
            <img src="${rec.img}" alt="${rec.name}">
            <div class="recommended-info">
                <h4>${rec.name}</h4>
                <p>${rec.desc}</p>
                <div class="recommended-meta">
                    <span><i class="fa-regular fa-clock"></i> ${rec.time}</span>
                    <span><i class="fa-solid fa-tag"></i> ${rec.price}</span>
                </div>
            </div>
        `;

        // Pre-fill selection in Booking Modal
        if (bookRecommendedBtn) {
            // Remove previous event listeners
            const newBtn = bookRecommendedBtn.cloneNode(true);
            bookRecommendedBtn.parentNode.replaceChild(newBtn, bookRecommendedBtn);
            
            newBtn.addEventListener('click', () => {
                const modalSelect = document.getElementById('bookService');
                if (modalSelect) {
                    modalSelect.value = rec.value;
                }
                // Open booking modal
                document.getElementById('bookingModal').classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        }
    };

    if (startQuizBtn) startQuizBtn.addEventListener('click', startQuiz);
    if (restartQuizBtn) restartQuizBtn.addEventListener('click', startQuiz);


    /* ==========================================================
       13. DYNAMIC AI WELLNESS CONCIERGE CHATBOT
       ========================================================== */
    const aiWidgetToggle = document.getElementById('aiWidgetToggle');
    const aiChatWindow = document.getElementById('aiChatWindow');
    const closeChatBtn = document.getElementById('closeChatBtn');
    const chatInput = document.getElementById('chatInput');
    const sendChatBtn = document.getElementById('sendChatBtn');
    const chatMessages = document.getElementById('chatMessages');

    if (aiWidgetToggle && aiChatWindow) {
        aiWidgetToggle.addEventListener('click', () => {
            aiChatWindow.classList.toggle('hidden');
        });

        if (closeChatBtn) {
            closeChatBtn.addEventListener('click', () => {
                aiChatWindow.classList.add('hidden');
            });
        }

        const botReplies = {
            massage: "We offer several world-class massage rituals: <strong>Deep Tissue</strong> (best for knots), <strong>Swedish Relaxation</strong> (gentle pressure), <strong>Aromatherapy</strong> (essential oil stress relief), and <strong>Himalayan Hot Stones</strong> (calming heat therapy). Would you like to check prices or book?",
            book: "Booking is simple! Click the **Book Now** button in the header, or fill out the booking form located near the bottom of our homepage. You can select your therapist gender, time, and service dynamically.",
            hours: "Aura Spa is open to rejuvenate you during these hours:<br>• <strong>Mon - Fri:</strong> 9:00 AM - 9:00 PM<br>• <strong>Sat - Sun:</strong> 9:00 AM - 6:00 PM",
            price: "Our entry therapies start at $95 (Botanical Hydrating Facial). Massages are $110-$120 depending on type, and our deluxe couples getaway package is $260. You can see the full pricing in the Services section above!",
            location: "Our physical sanctuary is situated at:<br><strong>102 Serenity Lane, Suite A, Austin, TX 78701</strong>. Parking is fully complimentary for guests in the adjacent reserved structure.",
            cancel: "We maintain a 24-hour rescheduling policy. Cancellations with less than 24-hour notice incur a 50% service charge. No-shows will be charged at full value.",
            hello: "Hello! I am Aura's AI guide. How can I help you relax today? You can ask me about treatments, booking, hours, or directions.",
            hi: "Hello! I am Aura's AI guide. How can I help you relax today? You can ask me about treatments, booking, hours, or directions."
        };

        const getBotResponse = (userMsg) => {
            const cleanMsg = userMsg.toLowerCase().trim();
            
            for (const key in botReplies) {
                if (cleanMsg.includes(key)) {
                    return botReplies[key];
                }
            }
            return "I want to make sure you get the best guidance! For custom requests, corporate events, or to speak directly with our reception desk, call us at **(512) 555-0199** or tap the **WhatsApp link** below to text our front desk team.";
        };

        const appendMessage = (sender, text) => {
            const msgEl = document.createElement('div');
            msgEl.className = `msg ${sender}`;
            msgEl.innerHTML = text;
            chatMessages.appendChild(msgEl);
            chatMessages.scrollTop = chatMessages.scrollHeight; // Auto scroll to bottom
        };

        const handleSendMessage = () => {
            const text = chatInput.value.trim();
            if (!text) return;

            appendMessage('user', text);
            chatInput.value = '';

            // Add simulated typing indicator
            const typingIndicator = document.createElement('div');
            typingIndicator.className = 'msg bot typing';
            typingIndicator.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Aura is typing...';
            chatMessages.appendChild(typingIndicator);
            chatMessages.scrollTop = chatMessages.scrollHeight;

            // Simulate AI brain delay
            setTimeout(() => {
                typingIndicator.remove();
                const response = getBotResponse(text);
                appendMessage('bot', response);
            }, 1000);
        };

        sendChatBtn.addEventListener('click', handleSendMessage);
        chatInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') handleSendMessage();
        });
    }
});
