document.addEventListener("DOMContentLoaded", () => {
    
    // ================= SLIDING WINDOW PAGE SWITCHING =================
    const navButtons = document.querySelectorAll(".nav-btn, .nav-btn-trigger");
    const pageSections = document.querySelectorAll(".page-section");
    let isTransitioning = false;

    function switchPage(targetPageId) {
        const currentPage = document.querySelector(".page-section.active");
        const nextPage = document.getElementById(targetPageId);

        if (!nextPage || currentPage === nextPage || isTransitioning) return;

        isTransitioning = true;

        // Update Nav Link Active States
        document.querySelectorAll(".nav-btn").forEach(btn => {
            btn.classList.remove("active");
            if (btn.getAttribute("data-page") === targetPageId) {
                btn.classList.add("active");
            }
        });

        // 1. Prepare Next Page off-screen to the right
        nextPage.classList.remove("slide-out-left", "active");
        nextPage.classList.add("slide-in-right");

        // Force a layout repaint so browser recognizes starting position
        void nextPage.offsetWidth;

        // 2. Slide current page to the left
        if (currentPage) {
            currentPage.classList.remove("active");
            currentPage.classList.add("slide-out-left");
        }

        // 3. Slide next page into view
        nextPage.classList.remove("slide-in-right");
        nextPage.classList.add("active");

        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Clean up classes after transition completes
        setTimeout(() => {
            if (currentPage) {
                currentPage.classList.remove("slide-out-left");
                currentPage.style.display = "none";
            }
            nextPage.style.display = "block";
            isTransitioning = false;
        }, 500); // Matches CSS 0.5s duration
    }

    navButtons.forEach(button => {
        button.addEventListener("click", (e) => {
            e.preventDefault();
            const pageId = button.getAttribute("data-page");
            if (pageId) {
                switchPage(pageId);
            }
        });
    });

    // ================= INTERACTIVE SYSTEM ARCHITECTURE NODES =================
    const archNodes = document.querySelectorAll(".arch-node");
    const infoCards = document.querySelectorAll(".arch-info-card");

    archNodes.forEach(node => {
        node.addEventListener("click", () => {
            archNodes.forEach(n => n.classList.remove("active"));
            node.classList.add("active");

            const targetId = node.getAttribute("data-target");
            infoCards.forEach(card => card.classList.remove("active"));
            
            const activeCard = document.getElementById(targetId);
            if (activeCard) {
                activeCard.classList.add("active");
            }
        });
    });
});

// Toggle Academic Details Drawers
function toggleDrawer(drawerId, button) {
    const drawer = document.getElementById(drawerId);
    
    if (drawer) {
        drawer.classList.toggle("open");
        
        if (drawer.classList.contains("open")) {
            button.innerHTML = '<i class="fas fa-minus-circle"></i> Hide Academic Details';
        } else {
            button.innerHTML = '<i class="fas fa-plus-circle"></i> View Academic Details';
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
  const projectCards = document.querySelectorAll('.project-card');

  projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.borderColor = '#60a5fa';
    });

    card.addEventListener('mouseleave', () => {
      card.style.borderColor = '#334155';
    });
  });
});