/* ============================================================
   FORMS — validation, serialization, submission
   Shared helpers used by all enquiry forms.
   
   NOTE: addEnquiry() is now async (Promise-based) so it works
   identically with localStorage (prototype) and PHP API (production).
   All submit handlers are async and use try/catch.
   ============================================================ */
(function () {
  'use strict';

  const validators = {
    required: v => v && String(v).trim().length > 0,
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v).trim()),
    phone: v => /^[+\d][\d\s().-]{5,}$/.test(String(v).trim())
  };

  function validateField(field) {
    const value = field.value;
    const rules = (field.getAttribute('data-validate') || '').split(' ').filter(Boolean);
    let message = '';

    if (rules.includes('required') && !validators.required(value)) {
      message = Language.t('form.errorRequired');
    } else if (value && rules.includes('email') && !validators.email(value)) {
      message = Language.t('form.errorEmail');
    } else if (value && rules.includes('phone') && !validators.phone(value)) {
      message = Language.t('form.errorPhone');
    }

    const wrapper = field.closest('.form-field');
    if (wrapper) {
      wrapper.classList.toggle('has-error', !!message);
      const err = wrapper.querySelector('.form-error');
      if (err) err.textContent = message;
    }
    return !message;
  }

  function validateForm(form) {
    const fields = form.querySelectorAll('[data-validate]');
    let valid = true;
    fields.forEach(f => {
      if (!validateField(f)) valid = false;
    });
    if (!valid) {
      const firstError = form.querySelector('.has-error');
      if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return valid;
  }

  function serialize(form) {
    const data = {};
    new FormData(form).forEach((value, key) => {
      if (data[key] !== undefined) {
        if (!Array.isArray(data[key])) data[key] = [data[key]];
        data[key].push(value);
      } else {
        data[key] = value;
      }
    });
    return data;
  }

  /* Generic enquiry form handler — async aware */
  function handleEnquiryForm(form, serviceKey, successTarget) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!validateForm(form)) return;

      const submitBtn = form.querySelector('[type="submit"]');
      const originalLabel = submitBtn ? submitBtn.innerHTML : null;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Submitting…</span>';
      }

      try {
        const payload = serialize(form);
        const enquiry = await DemoStorage.addEnquiry({
          service: serviceKey,
          name: payload.fullName || payload.firstName || payload.senderName || 'Guest',
          email: payload.email || '',
          phone: payload.phone || payload.senderPhone || '',
          summary: form.getAttribute('data-summary') || serviceKey,
          payload: payload
        });

        const successEl = document.querySelector(successTarget || '#enquiry-success');
        if (successEl) {
          form.style.display = 'none';
          successEl.style.display = 'block';
          const refEl = successEl.querySelector('.success-ref__code');
          if (refEl) refEl.textContent = enquiry.reference;
          successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        showToast('Enquiry recorded', 'Reference ' + enquiry.reference, 'success');
      } catch (err) {
        showToast('Submission failed', err.message || 'Please try again.', 'error');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalLabel;
        }
      }
    });
  }

  /* Live validation */
  function bindLiveValidation(form) {
    form.querySelectorAll('[data-validate]').forEach(field => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.closest('.form-field')?.classList.contains('has-error')) {
          validateField(field);
        }
      });
    });
  }

  window.FormHelpers = { validateForm, serialize, bindLiveValidation, handleEnquiryForm, validateField };

  window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('form[data-enquiry-form]').forEach(form => {
      bindLiveValidation(form);
      handleEnquiryForm(form, form.getAttribute('data-service') || 'general', form.getAttribute('data-success-target'));
    });
  });
})();