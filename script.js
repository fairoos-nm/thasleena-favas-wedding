/* ==========================================================================
   THASLEENA & FAVAS — Interactive Static Invitation Script
   Reads all editable details from window.WEDDING_CONFIG (config.js)
   ========================================================================== */

(function () {
  "use strict";

  const cfg = window.WEDDING_CONFIG || {};

  // Helper: set text safely if element exists
  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && value !== undefined && value !== null) {
      el.textContent = value;
    }
  }

  // Helper: toast feedback
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
  }

  // Helper: copy text with fallback
  async function copyToClipboard(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy");
        showToast(successMsg);
      } catch {
        showToast("Please copy manually");
      }
      document.body.removeChild(area);
    }
  }

  // Populate core text from config.js
  function hydrateContent() {
    setText("brand-monogram", cfg.monogram || "T & F");
    setText("hero-bismillah", cfg.openingArabic);
    setText("hero-tagline", cfg.tagline);
    setText("hero-blessing", cfg.blessingLine);
    setText("hero-eyebrow", cfg.eyebrow);
    setText("hero-bride", cfg.bride);
    setText("hero-groom", cfg.groom);
    setText("hero-date", cfg.displayDate);
    setText("hero-daytime", cfg.displayDayTime);
    setText("hero-venue-name", cfg.venue?.name);
    setText("hero-venue-city", cfg.venue?.city);
    setText("hero-invite-copy", cfg.inviteMessage);

    // Save the Date Video (Zero-Chrome Poster + MP4 / Embed on Click)
    const videoSection = document.getElementById("video");
    if (videoSection && cfg.video) {
      if (cfg.video.show === false || (!cfg.video.mp4Url && !cfg.video.embedUrl)) {
        videoSection.style.display = "none";
      } else {
        setText("video-eyebrow", cfg.video.eyebrow || "A Little Preview");
        setText("video-heading", cfg.video.heading || "Save the Date Film");
        setText("video-subtext", cfg.video.subtext || "");

        const shell = document.getElementById("video-shell");
        if (shell) {
          shell.classList.toggle("portrait", cfg.video.orientation === "portrait");
        }

        const posterImg = document.getElementById("video-poster-img");
        if (posterImg && cfg.video.poster) {
          posterImg.src = cfg.video.poster;
        }

        const posterBtn = document.getElementById("video-poster");
        const frame = document.getElementById("video-frame");
        if (frame && cfg.video.mp4Url) {
          // Chromeless native HTML5 video with scroll-triggered muted autoplay
          const video = document.createElement("video");
          video.src = cfg.video.mp4Url;
          video.muted = true;
          video.defaultMuted = true;
          video.loop = true;
          video.playsInline = true;
          video.preload = "metadata";
          video.setAttribute("muted", "");
          video.setAttribute("playsinline", "");
          if (cfg.video.poster) video.poster = cfg.video.poster;
          video.setAttribute("aria-label", `${cfg.bride} & ${cfg.groom} — Save the Date Film`);

          const soundBtn = document.createElement("button");
          soundBtn.type = "button";
          soundBtn.className = "video-sound-btn";
          const setSoundLabel = () => {
            if (video.muted) {
              soundBtn.setAttribute("aria-label", "Unmute video");
              soundBtn.innerHTML =
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg><span>Sound</span>';
            } else {
              soundBtn.setAttribute("aria-label", "Mute video");
              soundBtn.innerHTML =
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg><span>Mute</span>';
            }
          };
          setSoundLabel();

          soundBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            video.muted = !video.muted;
            if (!video.muted && video.paused) {
              video.play().catch(() => {});
            }
            setSoundLabel();
          });

          // Tap video itself to pause / resume
          video.addEventListener("click", () => {
            if (video.paused) {
              video.play().catch(() => {});
            } else {
              video.pause();
            }
          });

          frame.innerHTML = "";
          frame.append(video, soundBtn);

          // Autoplay when scrolled into view, pause when scrolled away
          if ("IntersectionObserver" in window) {
            const videoObserver = new IntersectionObserver(
              (entries) => {
                entries.forEach((entry) => {
                  if (entry.isIntersecting) {
                    video.play().catch(() => {});
                  } else {
                    video.pause();
                  }
                });
              },
              { threshold: 0.4 }
            );
            videoObserver.observe(frame);
          } else {
            video.play().catch(() => {});
          }
        } else if (posterBtn && frame && cfg.video.embedUrl) {
          posterBtn.addEventListener("click", () => {
            const iframe = document.createElement("iframe");
            iframe.title = `${cfg.bride} & ${cfg.groom} — Save the Date Film`;
            iframe.src = cfg.video.embedUrl;
            iframe.allow = "autoplay; fullscreen; picture-in-picture";
            iframe.allowFullscreen = true;
            frame.innerHTML = "";
            frame.appendChild(iframe);
          });
        }
      }
    }

    // Quote & optional families
    const quoteWrap = document.getElementById("quote-section");
    if (cfg.quote?.text) {
      setText("quote-text", `“${cfg.quote.text}”`);
      setText("quote-source", cfg.quote.source || "");
    } else if (quoteWrap) {
      quoteWrap.style.display = "none";
    }

    const familiesWrap = document.getElementById("families-grid");
    if (familiesWrap && cfg.families?.show) {
      familiesWrap.hidden = false;
      setText("bride-heading", cfg.families.brideHeading || "Bride");
      setText("bride-parents", cfg.families.brideParents || "");
      setText("groom-heading", cfg.families.groomHeading || "Groom");
      setText("groom-parents", cfg.families.groomParents || "");
    }

    // Venue section
    setText("venue-name", cfg.venue?.name);
    setText("venue-city", cfg.venue?.city);
    setText("venue-note", cfg.venue?.note);
    setText("venue-detail-date", `${cfg.displayDate} · ${cfg.displayDayTime}`);
    setText("venue-detail-address", cfg.venue?.fullAddress || `${cfg.venue?.name}, ${cfg.venue?.city}`);

    const mapLink = document.getElementById("venue-maps-link");
    if (mapLink && cfg.venue?.mapsUrl) {
      mapLink.href = cfg.venue.mapsUrl;
    }

    const mapEmbed = document.getElementById("venue-map-embed");
    if (mapEmbed && cfg.venue?.mapsEmbedUrl) {
      mapEmbed.src = cfg.venue.mapsEmbedUrl;
    }

    // RSVP section
    setText("rsvp-heading", cfg.rsvp?.heading);
    setText("rsvp-subtext", cfg.rsvp?.subtext);
    setText("rsvp-helper", cfg.rsvp?.deadlineText);

    // Footer
    setText("footer-arabic", cfg.closingArabic);
    setText("footer-closing", cfg.closingLine);
    setText("footer-monogram", cfg.monogram || "T & F");
    setText("footer-meta", `${cfg.coupleTitle} · ${cfg.displayDate}`);
    setText("footer-note", cfg.footerNote);

    renderEvents();
    renderStory();
    renderGallery();
  }

  function renderEvents() {
    const container = document.getElementById("events-grid");
    if (!container || !Array.isArray(cfg.events)) return;

    container.innerHTML = "";
    cfg.events.forEach((event) => {
      const card = document.createElement("article");
      card.className = `event-card reveal${event.featured ? " featured" : ""}`;

      const badge = document.createElement("p");
      badge.className = "event-badge";
      badge.textContent = event.badge || "";

      const title = document.createElement("h3");
      title.className = "event-title";
      title.textContent = event.title || "";

      const time = document.createElement("p");
      time.className = "event-time";
      time.textContent = event.time || "";

      const venue = document.createElement("p");
      venue.className = "event-venue";
      venue.textContent = event.venue || "";

      const desc = document.createElement("p");
      desc.className = "event-desc";
      desc.textContent = event.description || "";

      card.append(badge, title, time, venue, desc);

      if (event.dressNote) {
        const dress = document.createElement("p");
        dress.className = "event-dress";
        dress.textContent = event.dressNote;
        card.appendChild(dress);
      }

      container.appendChild(card);
    });
  }

  function renderStory() {
    const container = document.getElementById("story-timeline");
    if (!container || !Array.isArray(cfg.story)) return;

    container.innerHTML = "";
    cfg.story.forEach((milestone) => {
      const item = document.createElement("div");
      item.className = "timeline-item reveal";

      const dot = document.createElement("span");
      dot.className = "timeline-dot";
      dot.setAttribute("aria-hidden", "true");

      const date = document.createElement("span");
      date.className = "timeline-date";
      date.textContent = milestone.date || "";

      const title = document.createElement("h3");
      title.className = "timeline-title";
      title.textContent = milestone.title || "";

      const text = document.createElement("p");
      text.className = "timeline-text";
      text.textContent = milestone.text || "";

      item.append(dot, date, title, text);
      container.appendChild(item);
    });
  }

  function renderGallery() {
    const container = document.getElementById("gallery-grid");
    if (!container || !Array.isArray(cfg.gallery)) return;

    container.innerHTML = "";
    cfg.gallery.forEach((photo) => {
      const figure = document.createElement("figure");
      figure.className = "gallery-card reveal";
      figure.setAttribute("tabindex", "0");
      figure.setAttribute("role", "button");
      figure.setAttribute("aria-label", `View image: ${photo.caption || photo.alt}`);

      const wrap = document.createElement("div");
      wrap.className = "gallery-img-wrap";

      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.alt || "";
      img.loading = "lazy";
      wrap.appendChild(img);

      const caption = document.createElement("figcaption");
      caption.textContent = photo.caption || "";

      figure.append(wrap, caption);

      const openPhoto = () => openLightbox(photo.src, photo.caption || photo.alt || "");
      figure.addEventListener("click", openPhoto);
      figure.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openPhoto();
        }
      });

      container.appendChild(figure);
    });
  }

  // Lightbox
  function openLightbox(src, caption) {
    const box = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    const cap = document.getElementById("lightbox-caption");
    if (!box || !img) return;
    img.src = src;
    img.alt = caption;
    if (cap) cap.textContent = caption;
    box.classList.add("open");
    box.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    const box = document.getElementById("lightbox");
    if (!box) return;
    box.classList.remove("open");
    box.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  // Live Countdown Timer
  function startCountdown() {
    const target = new Date(cfg.dateISO).getTime();
    const grid = document.getElementById("countdown-grid");
    const msg = document.getElementById("countdown-message");
    if (Number.isNaN(target) || !grid) return;

    function pad(num) {
      return String(Math.max(0, num)).padStart(2, "0");
    }

    function update() {
      const now = Date.now();
      const diff = target - now;

      if (diff <= 0) {
        grid.style.display = "none";
        if (msg) {
          msg.hidden = false;
          const daysSince = Math.floor(Math.abs(diff) / (1000 * 60 * 60 * 24));
          msg.textContent =
            daysSince === 0
              ? "Today is the blessed day — Alhamdulillah!"
              : "Alhamdulillah, our forever has begun!";
        }
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setText("cd-days", pad(days));
      setText("cd-hours", pad(hours));
      setText("cd-minutes", pad(minutes));
      setText("cd-seconds", pad(seconds));
    }

    update();
    setInterval(update, 1000);
  }

  // Calendar (.ics download & Google Calendar link)
  function formatICSDate(dateObj) {
    return dateObj.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  }

  function setupCalendarActions() {
    const start = new Date(cfg.dateISO);
    const end = new Date(cfg.endDateISO || start.getTime() + 4 * 60 * 60 * 1000);
    if (Number.isNaN(start.getTime())) return;

    const title = `${cfg.bride} & ${cfg.groom} — Wedding Celebration`;
    const location = cfg.venue?.fullAddress || `${cfg.venue?.name}, ${cfg.venue?.city}`;
    const details = `${cfg.blessingLine} ${cfg.inviteMessage} (${cfg.displayDayTime})`;

    const gcalBtn = document.getElementById("google-calendar-btn");
    if (gcalBtn) {
      const params = new URLSearchParams({
        action: "TEMPLATE",
        text: title,
        dates: `${formatICSDate(start)}/${formatICSDate(end)}`,
        details,
        location,
      });
      gcalBtn.href = `https://calendar.google.com/calendar/render?${params.toString()}`;
    }

    const icsBtn = document.getElementById("download-ics-btn");
    if (icsBtn) {
      icsBtn.addEventListener("click", () => {
        const icsLines = [
          "BEGIN:VCALENDAR",
          "VERSION:2.0",
          "PRODID:-//Thasleena & Favas//Wedding Invitation//EN",
          "CALSCALE:GREGORIAN",
          "METHOD:PUBLISH",
          "BEGIN:VEVENT",
          `UID:${Date.now()}@thasleena-favas-wedding`,
          `DTSTAMP:${formatICSDate(new Date())}`,
          `DTSTART:${formatICSDate(start)}`,
          `DTEND:${formatICSDate(end)}`,
          `SUMMARY:${title}`,
          `DESCRIPTION:${details.replace(/\n/g, "\\n")}`,
          `LOCATION:${location}`,
          "END:VEVENT",
          "END:VCALENDAR",
        ].join("\r\n");

        const blob = new Blob([icsLines], { type: "text/calendar;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "thasleena-favas-wedding.ics";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        showToast("Calendar invite downloaded");
      });
    }
  }

  // RSVP Handler (WhatsApp + Optional Formspree + Copy Fallback)
  function setupRSVP() {
    const form = document.getElementById("rsvp-form");
    const statusBox = document.getElementById("rsvp-status");
    const copyBtn = document.getElementById("rsvp-copy-btn");
    if (!form) return;

    function buildMessage() {
      const name = (document.getElementById("rsvp-name")?.value || "").trim();
      const attending = document.getElementById("rsvp-attending")?.value || "attending";
      const guests = document.getElementById("rsvp-guests")?.value || "1";
      const note = (document.getElementById("rsvp-message")?.value || "").trim();

      const statusText =
        attending === "attending"
          ? `Joyfully attending (${guests} ${Number(guests) === 1 ? "guest" : "guests"})`
          : "Unable to attend — sending warm prayers & duas";

      const lines = [
        `Assalamu Alaikum! RSVP for ${cfg.bride} & ${cfg.groom}'s Wedding (${cfg.displayDate}):`,
        `Name: ${name || "Guest"}`,
        `Status: ${statusText}`,
      ];
      if (note) lines.push(`Message: ${note}`);
      return lines.join("\n");
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = (document.getElementById("rsvp-name")?.value || "").trim();
      if (!name) {
        showToast("Please enter your name");
        return;
      }

      const message = buildMessage();
      const whatsapp = String(cfg.rsvp?.whatsappNumber || "").replace(/[^\d]/g, "");

      // Optional Formspree background submission
      if (cfg.rsvp?.formspreeUrl) {
        try {
          await fetch(cfg.rsvp.formspreeUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              name,
              attending: document.getElementById("rsvp-attending")?.value,
              guests: document.getElementById("rsvp-guests")?.value,
              message: document.getElementById("rsvp-message")?.value,
            }),
          });
        } catch {
          // Proceed gracefully to WhatsApp or confirmation message
        }
      }

      if (whatsapp) {
        const waUrl = `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;
        window.open(waUrl, "_blank", "noopener,noreferrer");
        if (statusBox) {
          statusBox.textContent = "Opening WhatsApp with your RSVP message. JazakAllah Khair!";
          statusBox.classList.add("visible");
        }
      } else {
        await copyToClipboard(message, "RSVP message copied to clipboard");
        if (statusBox) {
          statusBox.textContent =
            "Thank you! Your RSVP message has been copied so you can paste it directly into WhatsApp. (Add your WhatsApp number in config.js to launch WhatsApp automatically.)";
          statusBox.classList.add("visible");
        }
      }
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const msg = buildMessage();
        copyToClipboard(msg, "RSVP message copied");
      });
    }
  }

  // Navigation, Sticky Header, Share, Copy Address, Scroll Reveals
  function setupUI() {
    const header = document.getElementById("site-header");
    const onScroll = () => {
      if (!header) return;
      header.classList.toggle("scrolled", window.scrollY > 36);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Mobile drawer
    const openNavBtn = document.getElementById("nav-toggle");
    const closeNavBtn = document.getElementById("mobile-nav-close");
    const drawer = document.getElementById("mobile-nav");

    function closeDrawer() {
      if (!drawer) return;
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    if (openNavBtn && drawer) {
      openNavBtn.addEventListener("click", () => {
        drawer.classList.add("open");
        drawer.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
      });
    }
    if (closeNavBtn) closeNavBtn.addEventListener("click", closeDrawer);
    drawer?.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    // Copy venue address
    const copyAddrBtn = document.getElementById("copy-address-btn");
    if (copyAddrBtn) {
      copyAddrBtn.addEventListener("click", () => {
        const addr = cfg.venue?.fullAddress || `${cfg.venue?.name}, ${cfg.venue?.city}`;
        copyToClipboard(addr, "Venue address copied");
      });
    }

    // Build rich formatted invitation message for sharing
    function getShareMessage() {
      const url = window.location.origin + window.location.pathname;
      if (cfg.shareMessage) {
        return cfg.shareMessage.includes("{url}")
          ? cfg.shareMessage.replace(/\{url\}/g, url)
          : `${cfg.shareMessage}\n\n${url}`;
      }
      return [
        cfg.openingArabic,
        "",
        `_${cfg.tagline}_`,
        cfg.blessingLine,
        "",
        `*${cfg.eyebrow}*`,
        `*${cfg.coupleTitle}*`,
        "",
        `📅 *${cfg.displayDate}*`,
        cfg.displayDayTime,
        "",
        `📍 *${cfg.venue?.name}*`,
        cfg.venue?.city,
        "",
        cfg.inviteMessage,
        "",
        cfg.closingArabic,
        `_${cfg.closingLine}_`,
        "",
        `✨ View invitation & RSVP:\n${url}`,
      ]
        .filter((line) => line !== undefined && line !== null)
        .join("\n");
    }

    // Direct Share on WhatsApp (opens contact picker, no number needed)
    const shareWaBtn = document.getElementById("share-whatsapp-btn");
    if (shareWaBtn) {
      shareWaBtn.href = `https://wa.me/?text=${encodeURIComponent(getShareMessage())}`;
    }

    // Share invitation (native share sheet with formatted message, or copy message)
    const shareBtn = document.getElementById("share-invite-btn");
    if (shareBtn) {
      shareBtn.addEventListener("click", async () => {
        const message = getShareMessage();
        const shareData = {
          title: `${cfg.bride} & ${cfg.groom} — Wedding Invitation`,
          text: message,
        };
        if (navigator.share) {
          try {
            await navigator.share(shareData);
          } catch {
            // User dismissed share sheet
          }
        } else {
          copyToClipboard(message, "Formatted invitation copied");
        }
      });
    }

    // Copy full formatted invitation message
    const copyInviteBtn = document.getElementById("copy-invite-btn");
    if (copyInviteBtn) {
      copyInviteBtn.addEventListener("click", () => {
        copyToClipboard(getShareMessage(), "Invitation message copied");
      });
    }

    // Lightbox events
    document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
    document.getElementById("lightbox")?.addEventListener("click", (e) => {
      if (e.target.id === "lightbox") closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeLightbox();
        closeDrawer();
      }
    });

    // Scroll reveal observer
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
      reveals.forEach((el) => observer.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    hydrateContent();
    setupCalendarActions();
    setupRSVP();
    startCountdown();
    setupUI();
  });
})();
