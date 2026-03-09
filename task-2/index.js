const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {

  const question = item.querySelector('.faq-question');

  question.addEventListener('click', () => {

    // Close any open FAQ except this one
    faqItems.forEach(other => {
      if(other !== item){
        other.classList.remove('active');
      }
    });

    // Toggle this FAQ
    item.classList.toggle('active');
  });

});