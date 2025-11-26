const inp = document.querySelector(".inp1")
$(inp).css("fontSize", "2rem")

$("#colorSelect").on("change", function () {
    let color = $("#colorSelect").val();
    $(inp).css("color", color)
    console.log("ok");
})

$("#paddingChaner").on("change", function () {
    let padding = $("#paddingChaner").val();
    $(inp).css("padding-bottom", padding)
    console.log("ok");
})


$(".btn").on("click", function () {
    let randomNumber = Math.floor(Math.random() * 100)
    $(".rendnum").text(randomNumber)
})