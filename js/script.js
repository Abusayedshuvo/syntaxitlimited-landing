 
/*START MENU JS*/
function windowScroll() {
    const navbar = document.getElementById("navbar");
    if (
        document.body.scrollTop >= 50 ||
        document.documentElement.scrollTop >= 50
    ) {
        navbar.classList.add("sticky");
    } else {
        navbar.classList.remove("sticky");
    }
}

window.addEventListener('scroll', (ev) => {
    ev.preventDefault();
    windowScroll();
});


$('#navbarSupportedContent .nav-item .nav-link').on('click', function () {
    $('.navbar-collapse').collapse('hide');
});


$(document).on('click', function () {
    $('.navbar-collapse').collapse('hide');
});

AOS.init();

 
$(document).on("change", "#select-price", function () {
    if ($(this).is(":checked")) {
        $(".monthyly").removeClass("select")
    }
    else {
        $(".monthyly").addClass("select")
    }
});
 
$(document).on("change", "#select-price", function () {
    if ($(this).is(":checked")) {
        $(".yearly").addClass("select")
    }
    else {
        $(".yearly").removeClass("select")
    }
});


let counter = document.querySelectorAll(".counter");
let arr = Array.from(counter);

arr.map((item) => {
    let count = item.innerHTML;
    item.innerHTML = 0;
    let counterValue = 1;

    function counterUP() {
        item.innerHTML = counterValue++;

        if (counterValue > count) {
            clearInterval(counting);
        }
    }

    let counting = setInterval(() => {
        counterUP();
    }, item.dataset.speed / count);
});