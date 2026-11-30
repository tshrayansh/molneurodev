/**
 * Accessible Lightbox Component
 * Features: Keyboard navigation (Esc, Left, Right), touch swipe, focus trap, focus restoration.
 */

export class Lightbox {
  constructor() {
    this.items = [];
    this.currentIndex = 0;
    this.triggerElement = null;
    this.isOpen = false;
    this.touchStartX = 0;
    this.touchEndX = 0;

    this.createDom();
    this.bindEvents();
  }

  createDom() {
    this.modal = document.createElement('div');
    this.modal.className = 'lightbox-modal';
    this.modal.setAttribute('role', 'dialog');
    this.modal.setAttribute('aria-modal', 'true');
    this.modal.setAttribute('aria-label', 'Image preview');

    this.modal.innerHTML = `
      <button type="button" class="lightbox-close-btn" aria-label="Close image preview">✕</button>
      <button type="button" class="lightbox-prev-btn" aria-label="Previous image">‹</button>
      <button type="button" class="lightbox-next-btn" aria-label="Next image">›</button>
      <div class="lightbox-content">
        <picture>
          <source id="lightbox-webp" type="image/webp" srcset="">
          <img id="lightbox-img" class="lightbox-image" src="" alt="">
        </picture>
        <div class="lightbox-caption-bar">
          <p id="lightbox-caption" style="margin-bottom:0.25rem;"></p>
          <span id="lightbox-counter" style="font-family:var(--font-mono); font-size:0.8rem; opacity:0.8;"></span>
        </div>
      </div>
    `;

    document.body.appendChild(this.modal);

    this.img = this.modal.querySelector('#lightbox-img');
    this.webpSource = this.modal.querySelector('#lightbox-webp');
    this.caption = this.modal.querySelector('#lightbox-caption');
    this.counter = this.modal.querySelector('#lightbox-counter');
    this.closeBtn = this.modal.querySelector('.lightbox-close-btn');
    this.prevBtn = this.modal.querySelector('.lightbox-prev-btn');
    this.nextBtn = this.modal.querySelector('.lightbox-next-btn');
  }

  bindEvents() {
    this.closeBtn.addEventListener('click', () => this.close());
    this.prevBtn.addEventListener('click', () => this.prev());
    this.nextBtn.addEventListener('click', () => this.next());

    // Click backdrop to close
    this.modal.addEventListener('click', (e) => {
      if (e.target === this.modal || e.target.classList.contains('lightbox-content')) {
        this.close();
      }
    });

    // Keyboard events
    window.addEventListener('keydown', (e) => {
      if (!this.isOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        this.close();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        this.prev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        this.next();
      } else if (e.key === 'Tab') {
        // Focus trap
        const focusable = [this.closeBtn, this.prevBtn, this.nextBtn];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    // Touch swipe gestures
    this.modal.addEventListener('touchstart', (e) => {
      this.touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    this.modal.addEventListener('touchend', (e) => {
      this.touchEndX = e.changedTouches[0].screenX;
      this.handleSwipe();
    }, { passive: true });
  }

  handleSwipe() {
    const swipeDistance = this.touchEndX - this.touchStartX;
    if (Math.abs(swipeDistance) > 50) {
      if (swipeDistance < 0) {
        this.next(); // swipe left -> next
      } else {
        this.prev(); // swipe right -> prev
      }
    }
  }

  open(items, startIndex = 0, trigger = null) {
    if (!items || items.length === 0) return;
    this.items = items;
    this.currentIndex = startIndex;
    this.triggerElement = trigger || document.activeElement;
    this.isOpen = true;

    this.updateContent();
    this.modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    this.closeBtn.focus();
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.modal.classList.remove('active');
    document.body.style.overflow = '';

    if (this.triggerElement && typeof this.triggerElement.focus === 'function') {
      this.triggerElement.focus();
    }
  }

  prev() {
    if (this.items.length <= 1) return;
    this.currentIndex = (this.currentIndex - 1 + this.items.length) % this.items.length;
    this.updateContent();
  }

  next() {
    if (this.items.length <= 1) return;
    this.currentIndex = (this.currentIndex + 1) % this.items.length;
    this.updateContent();
  }

  updateContent() {
    const item = this.items[this.currentIndex];
    if (!item) return;

    this.webpSource.srcset = item.webp || item.src;
    this.img.src = item.jpg || item.src;
    this.img.alt = item.alt || 'Gallery photo';
    this.caption.textContent = item.caption || item.alt || '';
    this.counter.textContent = `${this.currentIndex + 1} of ${this.items.length}`;

    if (this.items.length <= 1) {
      this.prevBtn.style.display = 'none';
      this.nextBtn.style.display = 'none';
    } else {
      this.prevBtn.style.display = 'flex';
      this.nextBtn.style.display = 'flex';
    }
  }
}
