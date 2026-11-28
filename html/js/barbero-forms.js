(() => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[+\d\s().-]+$/;
    const bookingFields = ['name', 'email', 'phone', 'service', 'date', 'time'];
    const commentFields = ['name', 'email', 'message'];
    const newsletterFields = ['email'];

    function barberoIsFieldInvalid(field, rawValue) {
        const value = String(rawValue ?? '').trim();
        if (!value) return true;
        if (field === 'email') return !emailPattern.test(value);
        if (field === 'phone') {
            return !phonePattern.test(value) || value.replace(/\D/g, '').length < 7;
        }
        return false;
    }

    function barberoClearFieldError(event) {
        const input = event.currentTarget;
        if (!input.classList.contains('barbero-error-input')) return;
        if (!barberoIsFieldInvalid(input.name, input.value)) {
            input.classList.remove('barbero-error-input');
            const form = input.form;
            if (form) {
                window.jQuery(form).find('[data-barbero-feedback="' + input.name + '"]').stop(true, true).fadeOut(200);
            }
        }
    }

    function barberoSubmitForm(event) {
        event.preventDefault();
        const form = event.currentTarget;
        const booking = form.hasAttribute('data-barbero-booking');
        const newsletter = form.hasAttribute('data-barbero-newsletter');

        const $ = window.jQuery;
        const feedback = $(form).find('[data-barbero-feedback]');
        feedback.stop(true, true).hide();
        const values = new FormData(form);
        const fields = booking ? bookingFields : newsletter ? newsletterFields : commentFields;
        let firstInvalidInput = null;
        let valid = true;

        for (const field of fields) {
            const input = form.elements.namedItem(field);
            if (!input) continue;
            const invalid = barberoIsFieldInvalid(field, values.get(field));
            input.classList.toggle('barbero-error-input', invalid);
            if (invalid) {
                valid = false;
                if (!firstInvalidInput) firstInvalidInput = input;
                if (!booking) feedback.filter('[data-barbero-feedback="' + field + '"]').fadeIn(300);
            }
        }

        if (!valid) {
            if (booking) feedback.filter('[data-barbero-feedback="failure"]').fadeIn(300);
            firstInvalidInput?.focus();
            return;
        }

        form.reset();
        for (const field of fields) {
            form.elements.namedItem(field)?.classList.remove('barbero-error-input');
        }
        feedback.filter('[data-barbero-feedback="success"]').fadeIn(400);
    }

    window.barberoSubmitForm = barberoSubmitForm;
    window.barberoClearFieldError = barberoClearFieldError;
})();
