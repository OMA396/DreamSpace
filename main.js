const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

},{
    threshold:0.2
});

document.querySelectorAll(
'.service-card,.item,.box,.contact-box'
).forEach(el=>{

    el.style.opacity='0';
    el.style.transform='translateY(50px)';
    el.style.transition='1s';

    observer.observe(el);

});