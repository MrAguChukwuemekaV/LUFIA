document.addEventListener('DOMContentLoaded', function() {
    // Any additional scripts can go here
    console.log('Website loaded successfully');
});

// FAQ SCRIPT
// LOGIC FOR OPENING FAQ TABS

const skillsContent = document.getElementsByClassName('faq-content'),
      skillsHeader = document.querySelectorAll('.faq-header')

    function skillsClose(){
        let itemClass = this.parentNode.className

        for(let j = 0; j < skillsContent.length; j++) {
            skillsContent[j].className = 'faq-content faq-close'

            if(itemClass === 'faq-content faq-close'){
                this.parentNode.className = 'faq-content faq-open'
            } 
        }
    }

    skillsHeader.forEach((el) =>{
        el.addEventListener('click', skillsClose)
    })


