// Wait for the DOM to fully load
document.addEventListener("DOMContentLoaded", () => {
  // --- NAVBAR SCROLL EFFECT ---
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("shadow-sm");
      navbar.style.backgroundColor = "#fffefc";
    } else {
      navbar.classList.remove("shadow-sm");
      navbar.style.backgroundColor = "white";
    }
  });

  // --- SMOOTH SCROLLING FOR NAV LINKS ---
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const section = document.querySelector(link.getAttribute("href"));
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // --- BANNER BUTTON ACTIONS ---
  const viewMenuBtn = document.querySelector(".custom-button");
  const orderNowBtn = document.querySelector(".custom-outline-button");
  if (viewMenuBtn) {
    viewMenuBtn.addEventListener("click", () => {
      const target = document.querySelector("#exploreMenuSection");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
   
  }
  if (orderNowBtn) {
    orderNowBtn.addEventListener("click", () => {
      const target = document.querySelector("#deliveryPaymentSection");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  }

  // --- ANIMATE CARDS ON SCROLL ---
  const cards = document.querySelectorAll(".wcu-card, .menu-item-card");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate__animated", "animate__fadeInUp");
      }
    });
  }, { threshold: 0.2 });
  cards.forEach(card => observer.observe(card));

  // --- REDEEM GIFT INTERACTIVE POPUP ---
  const giftBtn = document.querySelector(".thanking-customers-section .custom-button");
  if (giftBtn) {
    giftBtn.textContent = "Redeem Your Gift ";
    giftBtn.addEventListener("click", () => {
      const popup = document.createElement("div");
      popup.classList.add("popup-message");
      popup.innerHTML = `
        <div class="popup-card animate__animated animate__zoomIn">
          <div class="gift-box">
            <div class="lid"></div>
            <div class="box"></div>
          </div>
          <h3>Surprise Gift!</h3>
          <p>Thank you for being an awesome customer </p>
          <p>You've unlocked a <strong>Free Dessert Coupon!</strong></p>
          <p>Use code <b>YUMMY50</b> at checkout </p>
          <button id="closePopup">Close</button>
        </div>
      `;
      document.body.appendChild(popup);
      // simple open-lid animation
      setTimeout(() => {
        document.querySelector(".gift-box .lid").classList.add("open");
      }, 300);
      document.querySelector("#closePopup").addEventListener("click", () => popup.remove());
    });
  }

  // --- FOLLOW US ICON EFFECTS ---
  document.querySelectorAll(".follow-us-icon-container").forEach(icon => {
    icon.addEventListener("mouseenter", () => {
      icon.style.transform = "scale(1.2)";
      icon.style.transition = "transform 0.3s";
    });
    icon.addEventListener("mouseleave", () => {
      icon.style.transform = "scale(1)";
    });
  });
});

// --- POPUP & GIFT STYLES ---
const style = document.createElement("style");
style.textContent = `
.popup-message {
  position: fixed;
  top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0,0,0,0.5);
  display: flex; align-items: center; justify-content: center;
  z-index: 1000;
}
.popup-card {
  background: white;
  padding: 25px 35px;
  border-radius: 16px;
  text-align: center;
  font-family: "Roboto";
  box-shadow: 0 4px 10px rgba(0,0,0,0.3);
  width: 340px;
  max-width: 90%;
}
.popup-card h3 { margin-bottom: 10px; color: #d0b200; }
.popup-card button {
  background-color: #d0b200;
  color: white;
  border: none;
  border-radius: 8px;
  margin-top: 12px;
  padding: 8px 16px;
  cursor: pointer;
}
.popup-card button:hover { background-color: #b19500; }

/* animated gift box */
.gift-box {
  position: relative;
  width: 100px;
  height: 80px;
  margin: 0 auto 20px auto;
}
.gift-box .box {
  width: 100%;
  height: 100%;
  background: #d0b200;
  border-radius: 6px;
  position: relative;
}
.gift-box .lid {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 25px;
  background: #b19500;
  border-radius: 6px 6px 0 0;
  transform-origin: top center;
  transition: transform 0.5s ease;
}
.gift-box .lid.open { transform: rotateX(130deg); }
`;
document.head.appendChild(style);

