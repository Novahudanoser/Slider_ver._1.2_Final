let images = [
    {
        url: "./images/Backdrop_2.1.jpg",
        title: "Rostov-on-Don, Admiral",
    },
    {
        url: "./images/Backdrop_2.2.jpg",
        title: "Sochi Thieves",
    },
    {
        url: "./images/Backdrop_2.3.jpg",
        title: "Rostov-on-Don Patriotic",
    },
];

let projectData = [
    {
        city: ["Rostov-on-Don", "LCD Admiral"],
        area: "81 m2",
        time: "3.5 months",
        cost: "Upon request",
    },
    {
        city: ["Sochi", "Thieves"],
        area: "105 m2",
        time: "4 months",
        cost: "Upon request",
    },
    {
        city: ["Rostov-on-Don", "Patriotic"],
        area: "93 m2",
        time: "3 months",
        cost: "Upon request",
    },
];

function initSlider(options) {
    if (!images || !images.length) return;

    options = options || {
        titles: false,
        dots: true,
        autoplay: false,
    };

    const sliderImages = document.querySelector(".slider__images");
    const sliderArrows = document.querySelector(".slider__arrows");
    const sliderDots = document.querySelector(".slider__dots");
    const navigationLinks = document.querySelectorAll(".main__navigation-link");

    function updateNavigation(num) {
        navigationLinks.forEach((link, index) => {
            link.classList.toggle("active", index === num);
        });
    }

    initImages();
    initArrows();
    initEverything();
    initDots();
    initTitles();
    initAutoplay();

    function initImages() {
        images.forEach((image, index) => {
            const imageDiv = `
                <div class="image n${index} ${index === 0 ? "active" : ""}"
                    style="background-image:url(${image.url});"
                    data-index="${index}">
                </div>
            `;
            sliderImages.innerHTML += imageDiv;
        });
    }

    function initEverything() {
        if (navigationLinks.length > 0) {
            navigationLinks[0].classList.add("active");
        }

        navigationLinks.forEach((link, index) => {
            link.addEventListener("click", (e) => {
                e.preventDefault();
                moveSlider(index);
            });
        });
    }

    function initArrows() {
        sliderArrows.querySelectorAll(".slider__arrow").forEach((arrow) => {
            arrow.addEventListener("click", () => {
                const current =
                    +sliderImages.querySelector(".active").dataset.index;
                const next = arrow.classList.contains("left")
                    ? current === 0
                        ? images.length - 1
                        : current - 1
                    : current === images.length - 1
                    ? 0
                    : current + 1;
                moveSlider(next);
            });
        });
    }

    function initDots() {
        if (!options.dots) return;

        images.forEach((image, index) => {
            const dot = `
                <div class="slider__dots-item n${index} ${
                index === 0 ? "active" : ""
            }"
                    data-index="${index}"></div>
            `;
            sliderDots.innerHTML += dot;
        });

        sliderDots.querySelectorAll(".slider__dots-item").forEach((dot) => {
            dot.addEventListener("click", () => {
                const num = +dot.dataset.index;
                moveSlider(num);
            });
        });
    }

    function moveSlider(num) {
        const current = +sliderImages.querySelector(".active").dataset.index;

        if (current === num) return;

        sliderImages.querySelector(".active").classList.remove("active");
        sliderImages.querySelector(`.n${num}`).classList.add("active");

        if (options.dots) {
            sliderDots.querySelector(".active").classList.remove("active");
            sliderDots.querySelector(`.n${num}`).classList.add("active");
        }

        updateNavigation(num);
        changeTitle(num);
        updateProjectInfo(num);
    }

    function updateProjectInfo(num) {
        const project = projectData[num];

        const cityElement = document.querySelector(
            "#project-city .text__three"
        );
        const areaElement = document.querySelector(
            "#project-details .text__three.area"
        );
        const timeElement = document.querySelector(
            "#project-city .text__three.time"
        );
        const costElement = document.querySelector(
            "#project-details .text__three.cost"
        );

        cityElement.classList.add("fade-out");
        areaElement.classList.add("fade-out");
        timeElement.classList.add("fade-out");
        costElement.classList.add("fade-out");

        setTimeout(() => {
            if (cityElement) {
                cityElement.innerHTML = `
                <span>${project.city[0]}</span>
                <span>${project.city[1]}</span>
            `;
                cityElement.classList.remove("fade-out");
            }

            if (areaElement) {
                areaElement.textContent = project.area;
                areaElement.classList.remove("fade-out");
            }

            if (timeElement) {
                timeElement.textContent = project.time;
                timeElement.classList.remove("fade-out");
            }

            if (costElement) {
                costElement.textContent = project.cost;
                costElement.classList.remove("fade-out");
            }
        }, 500);
    }

    function initTitles() {
        let titleDiv = `<div class="slider__images__title">${images[0].title}</div>`;
        sliderImages.innerHTML += cropTitle(titleDiv, 70);
    }

    function changeTitle(num) {
        if (!images[num].title) return;

        const sliderTitle = sliderImages.querySelector(
            ".slider__images__title"
        );

        const currentTitle = sliderTitle.innerText;

        sliderTitle.classList.add("fade-out");

        setTimeout(() => {
            sliderTitle.innerText = cropTitle(images[num].title, 50);
            sliderTitle.classList.remove("fade-out");
        }, 500);
    }

    function cropTitle(title, size) {
        if (title.length <= size) {
            return title;
        } else {
            return title.substr(0, size) + "...";
        }
    }

    function initAutoplay() {
        const interval = setInterval(() => {
            let curNumber =
                +sliderImages.querySelector(".active").dataset.index;
            let nextNumber =
                curNumber === images.length - 1 ? 0 : curNumber + 1;
            moveSlider(nextNumber);
        }, options.autoplayInterval);
    }
}

let sliderOptions = {
    dots: true,
    titles: true,
    autoplay: true,
    autoplayInterval: 6000,
};

document.addEventListener("DOMContentLoaded", function () {
    initSlider(sliderOptions);
});
