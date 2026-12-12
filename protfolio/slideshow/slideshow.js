$(document).ready(function() {

    var anime = [
        {
            title: "Solo Leveling",
            image: "../../fivepages/images/anime2.jpg",
            description: "An exciting fantasy and action series."
        },

        {
            title: "One Piece",
            image: "../../fivepages/images/anime3.jpg",
            description: "An adventure about pirates and friendship."
        },

        {
            title: "Frieren",
            image: ".././/fivepages/images/anime4.jpg",
            description: "A fantasy story about memories and time."
        }
    ];

    var currentSlide = 0;

    function showSlide() {

        $("#animeImage").fadeOut(200, function() {

            $("#animeImage").attr(
                "src", anime[currentSlide].image
            );

            $("#animeImage").attr(
                "alt", anime[currentSlide].title + " artwork"
            );

            $("#animeTitle").text(
                anime[currentSlide].title
            );

            $("#animeDescription").text(
                anime[currentSlide].description
            );

            $(this).fadeIn(200);

        });

    }

    $("#next").click(function() {

        currentSlide++;

        if (currentSlide >= anime.length) {
            currentSlide = 0;
        }

        showSlide();

    });

    $("#previous").click(function() {

        currentSlide--;

        if (currentSlide < 0) {
            currentSlide = anime.length - 1;
        }

        showSlide();

    });

});
