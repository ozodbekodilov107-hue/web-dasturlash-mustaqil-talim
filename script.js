$(document).ready(function () {
    var savatcha = [];

    // Savatchani ekranda yangilash funksiyasi
    function savatchaniYangila() {
        $("#savat-soni").text(savatcha.length);
        $("#savat-royxati").empty();

        var jami = 0;

        if (savatcha.length === 0) {
            $("#savat-royxati").append("<li>Savatcha hozircha bo'sh.</li>");
        } else {
            for (var i = 0; i < savatcha.length; i++) {
                jami = jami + savatcha[i].narx;
                $("#savat-royxati").append(
                    "<li>" +
                        "<span>" + savatcha[i].nomi + " — " + savatcha[i].narx.toLocaleString() + " so'm</span>" +
                        "<button type='button' class='ochir-btn' data-index='" + i + "'>O'chirish</button>" +
                    "</li>"
                );
            }
        }

        $("#jami-narx").text(jami.toLocaleString());
    }

    // 1. Tungi rejim tugmasi
    $("#rejim-tugmasi").click(function () {
        $("body").toggleClass("dark");

        if ($("body").hasClass("dark")) {
            $(this).text("Kunduzgi rejim");
        } else {
            $(this).text("Tungi rejim");
        }
    });

    // 2. Mahsulotlarni saralash (filtr)
    $(".filter-btn").click(function () {
        var tur = $(this).data("tur");

        if (tur === "hammasi") {
            $(".card").show();
        } else {
            $(".card").hide();
            $('.card[data-tur="' + tur + '"]').show();
        }
    });

    // 3. Sotib olish bosilganda alert chiqarmasdan savatchaga qo'shish
    $(".buyurtma-btn").click(function () {
        var nomi = $(this).data("nomi");
        var narx = Number($(this).data("narx"));
        var tugma = $(this);

        savatcha.push({
            nomi: nomi,
            narx: narx
        });

        savatchaniYangila();

        tugma.text("Qo'shildi ✓");
        setTimeout(function () {
            tugma.text("Sotib olish");
        }, 800);
    });

    // 4. Savatchadan bitta mahsulotni o'chirish
    $(document).on("click", ".ochir-btn", function () {
        var index = $(this).data("index");
        savatcha.splice(index, 1);
        savatchaniYangila();
    });

    // 5. Savatchani butunlay tozalash
    $("#savatchani-tozalash").click(function () {
        savatcha = [];
        savatchaniYangila();
    });

    // 6. Aloqa formasini yuborish
    $("#aloqa-forma").submit(function (event) {
        event.preventDefault();
        var ism = $("#ism").val();
        var tel = $("#telefon").val();

        $("#natija").text("Rahmat, " + ism + "! Tez orada " + tel + " raqamiga qo'ng'iroq qilamiz.");
        this.reset();
    });

});