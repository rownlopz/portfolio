/**
* PHP Email Form Validation - v3.11
* URL: https://bootstrapmade.com/php-email-form/
* Author: BootstrapMade.com
*/
(function () {
  "use strict";

  let forms = document.querySelectorAll('.php-email-form');

  forms.forEach( function(e) {
    e.addEventListener('submit', function(event) {
      event.preventDefault();

      let thisForm = this;

      let action = thisForm.getAttribute('action');
      let recaptcha = thisForm.getAttribute('data-recaptcha-site-key');
      
      if( ! action ) {
        displayError(thisForm, 'The form action property is not set!');
        return;
      }
      thisForm.querySelector('.loading').classList.add('d-block');
      thisForm.querySelector('.error-message').classList.remove('d-block');
      thisForm.querySelector('.sent-message').classList.remove('d-block');

      let formData = new FormData( thisForm );
      
      /* ✅ YOUR VALIDATION STARTS HERE */

      // Name validation
        let name = thisForm.querySelector('[name="name"]').value.trim();

        let nameRegex = /^[A-Za-z]+( [A-Za-z]+)?$/;

        if (!nameRegex.test(name)) {
         displayError(
          thisForm,
          'Name must contain only letters and only one space is allowed (no numbers or symbols)'
          );
          return;
          }

        // Email validation
        let email = thisForm.querySelector('[name="email"]').value.trim();
        let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
         displayError(thisForm, 'Please enter a valid email address');
        return;
        }

        // subject validation
        let subject = thisForm.querySelector('[name="subject"]').value.trim();

        if (subject.length < 15) {
        displayError(thisForm, 'Subject must be at least 15 characters long');
        return;
        }

        if (subject.length > 40) {
        displayError(thisForm, 'Subject must not exceed 40 characters');
         return;
          }

        // Message validation
        let message = thisForm.querySelector('[name="message"]').value.trim();
      if (message.length < 30) {
        displayError(thisForm, 'Message must be at least 20 characters');
         return;
        }

      /* ✅ YOUR VALIDATION ENDS HERE */

      if ( recaptcha ) {
        if(typeof grecaptcha !== "undefined" ) {
          grecaptcha.ready(function() {
            try {
              grecaptcha.execute(recaptcha, {action: 'php_email_form_submit'})
              .then(token => {
                formData.set('recaptcha-response', token);
                php_email_form_submit(thisForm, action, formData);
              })
            } catch(error) {
              displayError(thisForm, error);
            }
          });
        } else {
          displayError(thisForm, 'The reCaptcha javascript API url is not loaded!')
        }
      } else {
        php_email_form_submit(thisForm, action, formData);
      }
    });
  });

  function php_email_form_submit(thisForm, action, formData) {
    fetch(action, {
      method: 'POST',
      body: formData,
      headers: {'X-Requested-With': 'XMLHttpRequest'}
    })
    .then(response => {
      if( response.ok ) {
        return response.text();
      } else {
        throw new Error(`${response.status} ${response.statusText} ${response.url}`); 
      }
    })
    .then(data => {
      thisForm.querySelector('.loading').classList.remove('d-block');
      if (data.trim() == 'OK') {
        thisForm.querySelector('.sent-message').classList.add('d-block');
        thisForm.reset(); 
      } else {
        throw new Error(data ? data : 'Form submission failed and no error message returned from: ' + action); 
      }
    })
    .catch((error) => {
      displayError(thisForm, error);
    });
  }

  function displayError(thisForm, error) {
    thisForm.querySelector('.loading').classList.remove('d-block');
    thisForm.querySelector('.error-message').innerHTML = error;
    thisForm.querySelector('.error-message').classList.add('d-block');
  }

})();
