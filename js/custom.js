$(document).ready(function () {
    $(".menu-toggle").on("click", function () {
        $("ul").toggleClass("active");
        $(this).toggleClass("menu-open");
    });
    $(".link").on("click", function () {
        $(".link").removeClass("mark");
        $(this).addClass("mark");
    })
});