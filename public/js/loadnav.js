$.get("navbar.html#navbar-container", function (data) {
    $("#navbar-container").replaceWith(data);

    $("#logout-button").on("click", function (event) {
        $.ajax({
            url: '/prototype/api/logout.php',
            method: 'POST',
            dataType: 'json'
        }).done(function (data) {
            window.location.href = '/prototype/index.html';
        }).fail(function (xhr, status, errorThrown) {
            console.error("loadnav: Error logging out");
        });
    });
});

// CODE SNIPPET SOURCES
// https://stackoverflow.com/questions/1344030/how-can-i-use-jquery-load-to-replace-a-div-including-the-div
