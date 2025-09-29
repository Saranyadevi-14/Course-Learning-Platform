 document.addEventListener('DOMContentLoaded', function() {
  // Hamburger menu toggle
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // Courses Dropdown overlay
  const coursesDropdownBtn = document.getElementById('coursesDropdownBtn');
  const coursesDropdown = document.getElementById('coursesDropdown');
  if (coursesDropdownBtn && coursesDropdown) {
    function closeCoursesDropdown(e) {
      if (!coursesDropdown.contains(e.target) && !coursesDropdownBtn.contains(e.target)) {
        coursesDropdown.classList.remove('open');
        document.removeEventListener('mousedown', closeCoursesDropdown);
      }
    }
    
    coursesDropdownBtn.addEventListener('click', function(e) {
      coursesDropdown.classList.toggle('open');
      if (coursesDropdown.classList.contains('open')) {
        document.addEventListener('mousedown', closeCoursesDropdown);
      }
    });
  }

  // Show/Hide Popups
  function showPopup(id) {
    const loginPopup = document.getElementById('loginPopup');
    const signupPopup = document.getElementById('signupPopup');
    if (loginPopup) loginPopup.classList.remove('active');
    if (signupPopup) signupPopup.classList.remove('active');
    
    const popup = document.getElementById(id);
    if (popup) popup.classList.add('active');
  }
  function closePopup(id) {
    const popup = document.getElementById(id);
    if (popup) popup.classList.remove('active');
  }

  const loginBtn = document.querySelector('.login');
  const signupBtn = document.querySelector('.signup');

  if (loginBtn) {
    loginBtn.addEventListener('click', () => showPopup('loginPopup'));
  }
  if (signupBtn) {
    signupBtn.addEventListener('click', () => showPopup('signupPopup'));
  }

  // Expose closePopup to global for close button usage
  window.closePopup = closePopup;
});
