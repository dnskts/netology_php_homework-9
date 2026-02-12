$(document).ready(function () {

    console.log("jQuery загружен, кнопка найдена: " + ($("#send_btn").length > 0));

    $("#send_btn").on("click", function () {

        console.log("Кнопка нажата");

        var ip = $("#ip").val();
        var url = "https://suggestions.dadata.ru/suggestions/api/4_1/rs/iplocate/address";
        var token = "82e7d6d2b0a91f157a2c99f7480b1c6ad10bfa89";

        console.log("Отправляем запрос для IP: " + ip);

        $.ajax({
            type: "POST",
            url: url,
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Authorization": "Token " + token
            },
            data: JSON.stringify({ ip: ip }),
            dataType: "json"
        }).done(function (result) {
            console.log("Ответ получен:");
            console.log(result);
        }).fail(function (xhr, status, error) {
            console.log("Ошибка: " + status + " " + error);
            console.log("Код: " + xhr.status);
            console.log("Ответ: " + xhr.responseText);
        });

    });

});
