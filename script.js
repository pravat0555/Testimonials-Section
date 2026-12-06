
const testimonials = [
    {
        name: "Priyanka",
        role: "Web Developer",
        image: "1.jpeg",
        rating: 5,
        review: "Working with this team was an amazing experience. Their attention to detail, creativity, and professional approach made the entire project successful."
    },
    {
        name: "Rajani Sing",
        role: "UI/UX Designer",
        image: "2.jpeg",
        rating: 5,
        review: "The design quality and user experience were outstanding. Everything was delivered on time, and the final result exceeded my expectations."
    },
    {
        name: "Aditya Kumar",
        role: "Business Owner",
        image: "3.jpeg",
        rating: 4,
        review: "A very professional and reliable service. The team understood my requirements and transformed my ideas into a beautiful digital experience."
    },
    {
        name: "PK Mirdha",
        role: "web Developer",
        image: "4.jpeg",
        rating: 5,
        review: "Excellent communication, modern design, and impressive results. I would definitely recommend this service to anyone looking for quality work."
    }
];

let currentIndex = 0;

const card = document.getElementById("testimonialCard");
const nameElement = document.getElementById("clientName");
const roleElement = document.getElementById("clientRole");
const imageElement = document.getElementById("clientImage");
const reviewElement = document.getElementById("review");
const starsElement = document.getElementById("stars");
const dotsContainer = document.getElementById("dots");

function displayTestimonial() {

    const person = testimonials[currentIndex];

    card.classList.add("fade");

    setTimeout(() => {

        nameElement.textContent = person.name;
        roleElement.textContent = person.role;
        imageElement.src = person.image;
        imageElement.alt = person.name;
        reviewElement.textContent = person.review;

        starsElement.innerHTML =
            "★".repeat(person.rating) +
            "☆".repeat(5 - person.rating);

        card.classList.remove("fade");

        updateDots();

    }, 200);
}

// Create navigation dots
function createDots() {

    dotsContainer.innerHTML = "";

    testimonials.forEach((_, index) => {

        const dot = document.createElement("button");

        dot.classList.add("dot");
        dot.setAttribute("aria-label", `Show testimonial ${index + 1}`);

        dot.addEventListener("click", () => {
            currentIndex = index;
            displayTestimonial();
        });

        dotsContainer.appendChild(dot);
    });
}

// Update active dot
function updateDots() {

    const dots = document.querySelectorAll(".dot");

    dots.forEach((dot, index) => {

        dot.classList.toggle(
            "active",
            index === currentIndex
        );
    });
}

// Next testimonial
document.getElementById("nextBtn").addEventListener("click", () => {

    currentIndex = (currentIndex + 1) % testimonials.length;

    displayTestimonial();
});

// Previous testimonial
document.getElementById("prevBtn").addEventListener("click", () => {

    currentIndex =
        (currentIndex - 1 + testimonials.length) % testimonials.length;

    displayTestimonial();
});

// Initialize
createDots();
displayTestimonial();
