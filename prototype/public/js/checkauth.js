$.ajax({
    url: '/prototype/api/checkauth.php',
    method: 'GET',
    dataType: 'json'
}).done(function (data) {
    if (!data.data) {
        console.info("checkAuth: User not authenticated");
        return;
    }

    console.info('checkAuth: User authenticated', data.data);
    $('body').addClass(`auth auth-${data.data.role}`);
}).fail(function (xhr, status, errorThrown) {
    console.error("checkAuth: Error checking authentication");
})
