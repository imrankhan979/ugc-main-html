// popup JS
const OPTIONS = {};

const viewportNodeMainCarousel = document.querySelector(".embla-wrapper");
const emblaApiMain = EmblaCarousel(viewportNodeMainCarousel, OPTIONS);
const slides = document.querySelectorAll(".embla__slide");

slides.forEach((slide, index) => {
	slide.addEventListener("click", () => {
		emblaApiMain.scrollTo(index);
	});
});
