/* American English at Work — form behaviour (no backend yet).
 *
 * There is no database or email service connected to this site, so forms
 * are honest about it: the newsletter form says the signup was not saved,
 * and the contact form opens the visitor's own email app addressed to the
 * blog. When a newsletter service is connected, point the newsletter form
 * at it and update the message here. */

'use strict';

(function () {
  function setStatus(form, text) {
    var status = form.querySelector('.form-status');
    if (status) {
      status.hidden = false;
      status.textContent = text;
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('form.newsletter').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        setStatus(form, 'Thanks for signing up! Newsletter delivery is not connected yet, so your address was not saved.');
        form.reset();
      });
    });

    var contact = document.querySelector('form.contact-form');
    if (contact) {
      contact.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = contact.querySelector('#contact-name').value.trim();
        var email = contact.querySelector('#contact-email').value.trim();
        var message = contact.querySelector('#contact-message').value.trim();
        var subject = encodeURIComponent('Blog contact from ' + (name || 'a reader'));
        var body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);
        window.location.href = 'mailto:aqilashah955@gmail.com?subject=' + subject + '&body=' + body;
        setStatus(contact, 'Your email app should now open with the message ready to send.');
      });
    }
  });
})();
