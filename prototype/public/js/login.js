$('#login-form').on('submit', function (event) {

    event.preventDefault();
    event.stopPropagation();

    const $form = $(this);

    $form.find('.is-invalid').removeClass('is-invalid');

    if (!this.checkValidity()) {
        $form.addClass('was-validated');
        return;
    }

    $.ajax({
        url: "/prototype/api/login.php",
        type: "POST",
        data: new FormData(this),
        processData: false,
        contentType: false,
    }).done(function (response) {
        window.location.href = "/prototype/dashboard.html";
    }).fail(function (xhr, status, errorThrown) {
        // Handle unexpected server errors
        if (!xhr.responseJSON) {
            $form.find('[role="alert"]').removeClass('d-none')
                .text("An unexpected error occurred. Please try again later.");
        }
        if (xhr.responseJSON?.data) {
            // Handle server input errors
            $.each(xhr.responseJSON.data, function (field, message) {
                const $input = $form.find(`#${field}`);
                $input.addClass('is-invalid');
                $input.siblings('.invalid-feedback').text(message);
            })
            return
        }

        if (xhr.responseJSON?.message) {
            $form.find('[role="alert"]').removeClass('d-none')
                .text(xhr.responseJSON?.message);
            return;
        }
    })
});
