/* =========================================================
   BHSS.js  –  Complete Updated Version
   ========================================================= */

/* ---------- Smooth Scroll for Nav ---------- */
document.querySelectorAll("nav a").forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

/* ---------- Staff Data (with all teachers) ---------- */
const higherStaff = [
  { name: "Mr. Pir mohmmad farooq", subject: "Physics Lecturer",
    residence: "Kupwara",
    img: "image/teacher1.jpg" },
  { name: "Mr. Dr. Sheeraz Ah. Naik",
    subject: "English Lecturer",
    residence: "Sopore", 
    img: "image/English.jpg" },
  { name: "Mr. Abass Aman", 
    subject: "Environmental Science Lecturer",
    residence: "Sopore", 
    img: "image/nothing.jpg" },
  { name: "Ms. Saja Bano", 
    subject: "Political Science Lecturer", 
    residence: "Sopore", 
    img: "image/nothing.jpg" },
  { name: "Mr. G.M Wani", 
    subject: " Lecturer", 
    residence: "Sopore", 
    img: "image/nothing.jpg" },
  { name: "Mr. Pir Mohmmad Iqbal", 
    subject: "Islamic Studies Lecturer", 
    residence: "Sopore", 
    img: "image/nothing.jpg" },
  { name: "Mr. Bashir Ahmad Pir", 
    subject: "Zoology Lecturer", 
    residence: "Sopore", 
    img: "nothing.jpg" },
  { name: "Mr. Shayaq-E-Mujtaba", 
    subject: "Botany Lecturer", 
    residence: "Pulwama", 
    img: "image/seM.jpg" },
  { name: "Mr. G.M. Dar", 
    subject: "Chemistry Lecturer", 
    residence: "Kupwara", 
    img: "image/nothing.jpg" }
];


const lowerStaff = [
  { name: "Mr. Abdul Rashid shiekh", 
    subject: "Teacher",
    Qualification: "M.A. in Education",
    residence: "Handwara",
    img: "image/nothing.jpg" },
  { name: "Fayaz Ahmad Mir",
    subject: "Teacher",
    residence: "kupwara",
    img: "image/faM.jpg" },
  { name: "Mr.Kulsooma Bano",
    subject: "Teacher",
    residence: "Kupwara", 
    img: "image/nothing.jpg" },
  { name: "Mr. Faisl Maqbool Najar",
    subject: "Teacher",
    residence: "Kupwara", 
    img: "image/nothing.jpg" },
  { name: "Mr. Waqas Maqsoodi",
    subject: "Teacher",
    residence: "Kupwara", 
    img: "image/wM.jpg" },
  { name: "Ms. Mahmooda Bano",
    subject: "Teacher",
    residence: "Kupwara", 
    img: "image/nothing.jpg" },
  { name: "Dr. Sajad ahmad lone",
    subject: "Teacher",
    residence: "Kupwara",
    img: "image/saJ.jpg" },
  { name: "Ms. Farida Bano",
    subject: "Teacher",
    residence: "Kupwara", 
    img: "image/nothing.jpg" },
  { name: "Mr. Tariq Ahmad wani",
    subject: "Teacher",
    residence: "Kupwara",
    img: "image/nothing.jpg" },
  { name: "Mr. Naseer ahmad Sofi",
    subject: "Teacher",
    residence: "Kupwara",
    img: "image/nothing.jpg" },
  { name: "Ms. Nasreena Gulzar",
    subject: "Teacher",
    residence: "Kupwara", 
    img: "image/nothing.jpg" },
  { name: "Mr. Abdul Rashid Khan",
    subject: "Teacher",
    residence: "Kupwara",
    img: "image/nothing.jpg" },
  { name: "Mr. Bashir Ahmad Mir",
    subject: "Teacher",
    residence: "Kupwara",
    img: "image/nothing.jpg" },
  { name: "Mr. Shahid Saleem",
    subject: "Teacher", 
    residence: "Kupwara", 
    img: "image/nothing.jpg" },
  { name: "Mr. Shafiq-ul-Rahman",
    subject: "Teacher",
    residence: "Kupwara",
    img: "image/nothing.jpg" },
  { name: "Ms. Afroza Subhan",
    subject: "Teacher",
    residence: "Kupwara",
    img: "image/nothing.jpg" },
  { name: "Mr. Zakir ahmad lone",
    subject: "Teacher",
    residence: "Kupwara",
    img: "image/nothing.jpg" },
  { name: "Mr.Mumtaz Ahmad Khoja",
    subject: "Teacher",
    residence: "Kupwara",
    img: "image/nothing.jpg" }
];

/* ---------- Modal Elements ---------- */
const modal = document.getElementById("staffModal");
const closeBtn = document.querySelector(".close");
const modalName = document.getElementById("modalName");
const modalPost = document.getElementById("modalPost");
const modalResidence = document.getElementById("modalResidence");
const modalTime = document.getElementById("modalTime");

/* ---------- Render Staff Function ---------- */
function renderStaff(staffArray, containerId) {
  const container = document.getElementById(containerId);
  const fallbackImg = "cap-placeholder.png"; // 🎓 put a cap-placeholder.png in project folder

  staffArray.forEach(staff => {
    const card = document.createElement("div");
    card.classList.add("staff-card");

    const imgSrc = staff.img && staff.img.trim() !== "" ? staff.img : fallbackImg;
    const staffName = staff.name && staff.name.trim() !== "" ? staff.name : "Name Unavailable";

    card.dataset.name = staffName;
    card.dataset.post = staff.subject || "Subject Not Specified";
    card.dataset.residence = staff.residence || "Residence N/A";
    card.dataset.time = staff.time || "Time N/A";

    card.innerHTML = `
      <img src="${imgSrc}" alt="${staffName}">
      <h4>${staffName}</h4>
      <p>${staff.subject || "Subject Not Specified"}</p>
    `;

    card.addEventListener("click", () => {
      modalName.textContent = card.dataset.name;
      modalPost.textContent = card.dataset.post;
      modalResidence.textContent = card.dataset.residence;
      modalTime.textContent = card.dataset.time;
      modal.style.display = "block";
    });

    container.appendChild(card);
  });
}

/* ---------- Load Staff ---------- */
renderStaff(higherStaff, "higherStaff");
renderStaff(lowerStaff, "lowerStaff");

/* ---------- Close Modal ---------- */
closeBtn.addEventListener("click", () => (modal.style.display = "none"));
window.addEventListener("click", e => {
  if (e.target === modal) modal.style.display = "none";
});

/* ---------- 3-at-a-time Media Carousel ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector(".media-track");
  const items = document.querySelectorAll(".media-item");
  const prev = document.querySelector(".media-showcase .prev");
  const next = document.querySelector(".media-showcase .next");

  let index = 0;
  const visible = 3;
  const totalPages = Math.ceil(items.length / visible);

  function updateSlide() {
    track.style.transform = `translateX(-${index * 100}%)`;
  }

  next.addEventListener("click", () => {
    index = (index + 1) % totalPages;
    updateSlide();
  });

  prev.addEventListener("click", () => {
    index = (index - 1 + totalPages) % totalPages;
    updateSlide();
  });

  setInterval(() => {
    index = (index + 1) % totalPages;
    updateSlide();
  }, 5000);
});