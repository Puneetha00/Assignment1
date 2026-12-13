
$(document).ready(function () {

    // MOBILE NAVIGATION
    $(".menu-toggle").click(function () {
        $(".nav-links").toggleClass("active");
    });

    // CLOSE MENU AFTER CLICKING A LINK
    $(".nav-links a").click(function () {
        $(".nav-links").removeClass("active");
    });

    // SMOOTH SCROLLING
    $('a[href^="#"]').click(function (e) {
        let target = $(this).attr("href");

        if (target.length > 1 && $(target).length) {
            e.preventDefault();

            $("html, body").animate({
                scrollTop: $(target).offset().top - 75
            }, 650);
        }
    });

    // SCROLL REVEAL ANIMATIONS
    $(".section, .hero-content, .hero-visual, .project-card, .skill-card")
        .addClass("reveal");

    function revealElements() {
        $(".reveal").each(function () {
            let elementTop = $(this).offset().top;
            let windowBottom = $(window).scrollTop() + $(window).height() - 60;

            if (windowBottom > elementTop) {
                $(this).addClass("visible");
            }
        });
    }

    $(window).on("scroll", revealElements);
    revealElements();

    // ACTIVE NAVIGATION LINK
    $(window).on("scroll", function () {
        let currentSection = "";

        $("main section[id]").each(function () {
            let sectionTop = $(this).offset().top - 120;

            if ($(window).scrollTop() >= sectionTop) {
                currentSection = $(this).attr("id");
            }
        });

        $(".nav-links a").removeClass("active-link");

        if (currentSection) {
            $('.nav-links a[href="#' + currentSection + '"]')
                .addClass("active-link");
        }
    });

});
