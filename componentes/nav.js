class MobileNavbar {
  constructor() {
    this.mobileMenu = document.querySelector(".mobile-menu");
    this.menu = document.querySelector(".menu");
    this.links = document.querySelectorAll(".menu li");

    this.activeClass = "active";

    this.handleClick = this.handleClick.bind(this);
    this.handleOutsideClick = this.handleOutsideClick.bind(this);
  }

  handleClick() {
    this.menu.classList.toggle(this.activeClass);
    this.mobileMenu.classList.toggle(this.activeClass);
  }

  handleOutsideClick(event) {
    if (
      !this.menu.contains(event.target) &&
      !this.mobileMenu.contains(event.target)
    ) {
      this.menu.classList.remove(this.activeClass);
      this.mobileMenu.classList.remove(this.activeClass);
    }
  }

  addClickEvents() {
    this.mobileMenu.addEventListener("click", this.handleClick);
    document.addEventListener("click", this.handleOutsideClick);

    this.links.forEach((link) => {
      link.addEventListener("click", () => {
        this.menu.classList.remove(this.activeClass);
        this.mobileMenu.classList.remove(this.activeClass);
      });
    });
  }

  init() {
    if (this.mobileMenu) {
      this.addClickEvents();
    }
  }
}

const mobileNavbar = new MobileNavbar();
mobileNavbar.init();