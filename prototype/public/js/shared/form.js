/// <reference path="./types.js" />
// @ts-check

/**
 * @param {(data: Record<string, string>) => Promise<Result<ValidationErrors|undefined>>} apiMethod
 */
export function createAuthHandler(apiMethod) {
  /**
   * @this {HTMLFormElement}
   * @param {JQuery.SubmitEvent} event
   */
  return async function (event) {
    event.preventDefault();
    event.stopPropagation();

    const $form = $(this);

    $form.find(".is-invalid").removeClass("is-invalid");

    if (!this.checkValidity()) {
      $form.addClass("was-validated");
      return;
    }

    const data = Object.fromEntries(
      $form.serializeArray().map((item) => [item.name, item.value]),
    );

    const response = await apiMethod(data);
    if (!response.success && !response.data) {
      $form.find('[role="alert"]').removeClass("d-none").text(response.message);
      return;
    }

    if (!response.success && response.data) {
      $.each(response.data, (field, message) => {
        const $input = $form.find(`#${field}`);
        $input.addClass("is-invalid");
        $input.siblings(".invalid-feedback").text(message);
      });
      return;
    }

    window.location.href = "/prototype/dashboard.html";
  };
}
