const data = window.KORNBREAD_SITE;

const contactEmail = "kornbreadkapone@gmail.com";

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll("[data-link]").forEach(link => {
  const key = link.dataset.link;
  const url = data.social[key];
  link.href = url && url !== "#" ? url : "#contact";
});

const emailLink = document.getElementById("contactEmailLink");

emailLink.textContent = contactEmail;
emailLink.href = `mailto:${contactEmail}`;

function youtubeEmbed(url) {
  if (!url) return "";

  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([^?&/]+)/
  );

  return match ? `https://www.youtube.com/embed/${match[1]}` : "";
}

const embed = youtubeEmbed(data.featuredYouTubeUrl);

if (embed) {
  document.getElementById("featuredVideo").innerHTML = `
    <iframe
      src="${embed}"
      title="Featured Kornbread video"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen>
    </iframe>
  `;
}

const albumModal = document.getElementById("albumModal");
const modalCover = document.getElementById("modalCover");
const modalTitle = document.getElementById("modalTitle");

const linkMap = {
  spotify: document.getElementById("spotifyLink"),
  apple: document.getElementById("appleLink"),
  youtube: document.getElementById("youtubeMusicLink"),
  buy: document.getElementById("buyLink")
};

document.querySelectorAll(".open-album").forEach(button => {
  button.addEventListener("click", () => {
    const key = button.closest("[data-album]").dataset.album;
    const album = data.albums[key];

    modalCover.src = album.cover;
    modalCover.alt = `${album.title} album cover`;
    modalTitle.textContent = album.title;

    Object.entries(linkMap).forEach(([name, element]) => {
      const url = album[name];

      element.href =
        url && url !== "#"
          ? url
          : `mailto:${contactEmail}?subject=${encodeURIComponent(
              album.title + " music inquiry"
            )}`;
    });

    albumModal.showModal();
    document.body.classList.add("modal-open");
  });
});

document
  .querySelector(".close-modal")
  .addEventListener("click", () => albumModal.close());

albumModal.addEventListener("close", () => {
  document.body.classList.remove("modal-open");
});

albumModal.addEventListener("click", event => {
  if (event.target === albumModal) {
    albumModal.close();
  }
});

const galleryModal = document.getElementById("galleryModal");
const galleryImage = document.getElementById("galleryModalImage");

document.querySelectorAll(".gallery-item").forEach(item => {
  item.addEventListener("click", () => {
    galleryImage.src = item.dataset.full;
    galleryModal.showModal();
    document.body.classList.add("modal-open");
  });
});

document
  .querySelector(".close-gallery")
  .addEventListener("click", () => galleryModal.close());

galleryModal.addEventListener("close", () => {
  document.body.classList.remove("modal-open");
});

galleryModal.addEventListener("click", event => {
  if (event.target === galleryModal) {
    galleryModal.close();
  }
});

document
  .getElementById("emailForm")
  .addEventListener("submit", event => {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const subject = encodeURIComponent("Join Kornbread mailing list");

    const body = encodeURIComponent(
      `Please add ${email} to the Kornbread mailing list.`
    );

    window.location.href =
      `mailto:${contactEmail}?subject=${subject}&body=${body}`;

    document.getElementById("formMessage").textContent =
      "Your email app should open.";
  });

document.getElementById("year").textContent =
  new Date().getFullYear();

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});

const sections = [
  ...document.querySelectorAll("main section[id]")
];

const navLinks = [
  ...document.querySelectorAll(".nav-links a")
];

window.addEventListener("scroll", () => {
  const current = sections
    .filter(section => window.scrollY >= section.offsetTop - 150)
    .at(-1)?.id;

  navLinks.forEach(link => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${current}`
    );
  });
});