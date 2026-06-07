const allDetails = document.querySelectorAll('details');

allDetails.forEach(function(item) {
  item.addEventListener('click', function() {

    // If it's currently open, it's about to close — remove active
    if (item.hasAttribute('open')) {
      item.classList.remove('active');
    } else {
      // Remove active + close all others first
      allDetails.forEach(function(other) {
        other.classList.remove('active');
        other.removeAttribute('open');
      });
      // Add active to the clicked one
      item.classList.add('active');
    }

  });
});