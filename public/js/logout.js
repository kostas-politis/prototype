$("#logout-button").on("click", function (event) {
    $.ajax({
        url: '/prototype/api/logout.php',
        method: 'POST',
        dataType: 'json'
    }).done(function (data) {
        console.info('logout: User logged out');
        $('body').removeClass('auth auth-professor auth-user');
    }).fail(function (xhr, status, errorThrown) {
        console.error("logout: Error logging out");
    })
});
