/* ============================================================
   PROPERTY ENQUIRY WIZARD — 4 steps
   
   NOTE: addEnquiry() is now async. Submit handler uses
   async/await with try/catch and a loading state.
   ============================================================ */
(function () {
  'use strict';

  const STATE = {
    step: 1,
    totalSteps: 4,
    data: {}
  };

  function init() {
    const wizard = document.querySelector('.wizard[data-wizard="property"]');
    if (!wizard) return;

    const panels = wizard.querySelectorAll('.wizard-panel');
    const stepDots = wizard.querySelectorAll('.wizard-step');
    const progressBar = wizard.querySelector('.wizard-progress__bar');
    const backBtns = wizard.querySelectorAll('[data-wizard-back]');
    const nextBtns = wizard.querySelectorAll('[data-wizard-next]');
    const submitBtn = wizard.querySelector('[data-wizard-submit]');
    const reviewList = wizard.querySelector('.review-list');
    const successEl = wizard.querySelector('.success-screen');
    const formWrapper = wizard.querySelector('.wizard-form');

    const setStep = (n) => {
      STATE.step = Math.max(1, Math.min(STATE.totalSteps, n));
      panels.forEach((p, i) => p.classList.toggle('is-active', i + 1 === STATE.step));
      stepDots.forEach((d, i) => {
        d.classList.toggle('is-active', i + 1 === STATE.step);
        d.classList.toggle('is-complete', i + 1 < STATE.step);
      });
      if (progressBar) {
        const pct = ((STATE.step - 1) / (STATE.totalSteps - 1)) * 100;
        progressBar.style.width = pct + '%';
      }
      wizard.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (STATE.step === STATE.totalSteps) renderReview();
    };

    const collectStepData = (stepEl) => {
      stepEl.querySelectorAll('input, select, textarea').forEach(el => {
        if (!el.name) return;
        if (el.type === 'checkbox') {
          if (!Array.isArray(STATE.data[el.name])) STATE.data[el.name] = [];
          if (el.checked && !STATE.data[el.name].includes(el.value)) STATE.data[el.name].push(el.value);
          if (!el.checked) STATE.data[el.name] = STATE.data[el.name].filter(v => v !== el.value);
        } else if (el.type === 'radio') {
          if (el.checked) STATE.data[el.name] = el.value;
        } else {
          STATE.data[el.name] = el.value;
        }
      });
    };

    const validateStep = (stepEl) => {
      let valid = true;
      stepEl.querySelectorAll('[data-validate]').forEach(field => {
        if (!FormHelpers.validateField(field)) valid = false;
      });
      return valid;
    };

    const escapeHtml = (s) => String(s).replace(/[&<>"']/g, c => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));

    const renderReview = () => {
      if (!reviewList) return;
      const rows = [];
      const labelMap = {
        propertyType: 'Property type',
        furnishing: 'Furnishing',
        locations: 'Preferred locations',
        customLocation: 'Custom location',
        budget: 'Monthly budget',
        bedrooms: 'Bedrooms',
        bathrooms: 'Bathrooms',
        occupants: 'Occupants',
        moveIn: 'Move-in date',
        duration: 'Rental duration',
        preferences: 'Additional preferences',
        additionalRequirements: 'Additional requirements',
        firstName: 'First name',
        lastName: 'Last name',
        email: 'Email',
        phone: 'Phone',
        phoneCode: 'Phone code',
        whatsappAvailable: 'WhatsApp available',
        whatsappNumber: 'WhatsApp number',
        customerCategory: 'Customer category',
        preferredLanguage: 'Preferred language',
        contactMethod: 'Preferred contact method',
        message: 'Message'
      };
      Object.keys(STATE.data).forEach(key => {
        const val = STATE.data[key];
        if (val === '' || val === undefined || (Array.isArray(val) && val.length === 0)) return;
        const display = Array.isArray(val) ? val.join(', ') : String(val);
        rows.push(
          `<div class="review-row">` +
            `<div class="review-row__label">${labelMap[key] || key}</div>` +
            `<div class="review-row__value">${escapeHtml(display)}</div>` +
          `</div>`
        );
      });
      reviewList.innerHTML = rows.join('') ||
        '<div class="review-row"><div class="review-row__value">No data collected.</div></div>';
    };

    /* Next / Back */
    nextBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const current = wizard.querySelector('.wizard-panel.is-active');
        if (!validateStep(current)) return;
        collectStepData(current);
        setStep(STATE.step + 1);
      });
    });

    backBtns.forEach(btn => {
      btn.addEventListener('click', () => setStep(STATE.step - 1));
    });

    /* Submit — async aware */
    if (submitBtn) {
      submitBtn.addEventListener('click', async () => {
        const privacy = wizard.querySelector('[name="privacyAck"]');
        if (privacy && !privacy.checked) {
          showToast('Please confirm', 'You must acknowledge the privacy notice.', 'error');
          return;
        }

        const current = wizard.querySelector('.wizard-panel.is-active');
        collectStepData(current);

        const originalLabel = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Submitting…</span>';

        try {
          const enquiry = await DemoStorage.addEnquiry({
            service: 'property-assistance',
            name: (STATE.data.firstName || '') + ' ' + (STATE.data.lastName || ''),
            email: STATE.data.email || '',
            phone: (STATE.data.phoneCode || '') + ' ' + (STATE.data.phone || ''),
            summary: `${STATE.data.propertyType || 'Property'} — ${STATE.data.budget || ''}`,
            payload: Object.assign({}, STATE.data)
          });

          if (formWrapper) formWrapper.style.display = 'none';
          if (successEl) {
            successEl.style.display = 'block';
            const refEl = successEl.querySelector('.success-ref__code');
            if (refEl) refEl.textContent = enquiry.reference;
            successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
          showToast('Property enquiry recorded', 'Reference ' + enquiry.reference, 'success');
        } catch (err) {
          showToast('Submission failed', err.message || 'Please try again.', 'error');
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalLabel;
        }
        /* On success we keep the button disabled — the wizard is hidden anyway */
      });
    }

    /* Conditional custom location field */
    const otherLocation = wizard.querySelector('input[value="Other / Flexible"]');
    const customLocationField = wizard.querySelector('[data-custom-location]');
    if (otherLocation && customLocationField) {
      const sync = () => {
        customLocationField.style.display = otherLocation.checked ? 'flex' : 'none';
      };
      otherLocation.addEventListener('change', sync);
      wizard.querySelectorAll('input[name="locations"]').forEach(cb => {
        cb.addEventListener('change', sync);
      });
      sync();
    }

    setStep(1);
  }

  window.addEventListener('DOMContentLoaded', init);
})();