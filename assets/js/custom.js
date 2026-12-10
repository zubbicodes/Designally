// Route every legacy chat trigger through the active Tawk widget. The contact
// page remains a usable fallback if the third-party widget has not loaded.
document.addEventListener('click', function (event) {
    var trigger = event.target.closest('.chat, a[href*="$zopim.livechat"]');

    if (!trigger) {
        return;
    }

    event.preventDefault();
    event.stopImmediatePropagation();

    if (window.Tawk_API && typeof window.Tawk_API.toggle === 'function') {
        window.Tawk_API.toggle();
        return;
    }

    if (window.DesignallyChat && typeof window.DesignallyChat.open === 'function') {
        window.DesignallyChat.open();
        return;
    }

    window.location.href = '/contact-us.html';
}, true);

/* Owl Carousel marks its focusable arrow buttons as presentational. */
(function ($) {
    if (!$) {
        return;
    }

    function labelCarouselControls(carousel) {
        $(carousel).find('.owl-prev')
            .removeAttr('role')
            .attr('aria-label', 'Previous slide');
        $(carousel).find('.owl-next')
            .removeAttr('role')
            .attr('aria-label', 'Next slide');
    }

    $('.owl-carousel').on('initialized.owl.carousel refreshed.owl.carousel', function () {
        labelCarouselControls(this);
    });

    $(function () {
        $('.owl-carousel').each(function () {
            labelCarouselControls(this);
        });
    });
})(window.jQuery);


$(document).ready(function(){
    $(document).on('click','.start-project-btn',function(){
        var package_type = $(this).data('package-type');
        var get_pkg_name = '';
        var get_pkg_payment = '';
        
        if(package_type == "logo" || package_type == "web" || package_type == "other" ){
            get_pkg_name = $(this).parent('.pkg-min-box').find('.package-name').text().replace(/\s+/g, " ");
            get_pkg_payment = $(this).parent('.pkg-min-box').find('.package-price').text();
        }else if(package_type == "combo"){
            get_pkg_name = $(this).data('combopkg');
            get_pkg_payment = $(this).parent('.get-combo').find('.package-price').text();
        }
        
        
        $('.get_pkg_name').val(get_pkg_name);
        $('.get_pkg_price').val(get_pkg_payment);
        $('.get_pkg_type').val(package_type);
        
    });
    
    
    $(document).on('click','.combo-start-project-btn',function(){
        var package_type = $(this).data('package-type');
        var get_pkg_name = '';
        var get_pkg_payment = '';
        
        $('.get_pkg_name').val($(this).parent('.pkg-min-box').find('.package-name').text().replace(/\s+/g, " "));
        $('.get_pkg_price').val($(this).parent('.pkg-min-box').find('.package-price').text());
        $('.get_pkg_type').val(package_type);
        
    });
});


 // setInterval(function () {
           //  $('#modal').modal('show');
           //      }, 5000);
           $(document).ready(function(){
            var y = 1;
            
                setInterval(function () {
                  if(y == 1){
                     y = 0;
                     $('#modal').show();
                   }
                }, 2000);
            
           });

           $(document).on('click','.new-custom-close',function(){
            $('#modal').hide(); 
           });
           
           
          function showPopup() {        
            $(document).ready(function() {
                $("#modal").show();
             });
            return false;
   };



// Accessibility (Dec 2026 audit): owl-carousel renders its pagination dots as empty
// <button>s. Give each one an accessible name, and refresh it whenever owl rebuilds them.
(function () {
    function labelOwlDots() {
        document.querySelectorAll('.owl-carousel').forEach(function (carousel) {
            carousel.querySelectorAll('.owl-dot').forEach(function (dot, i) {
                dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
            });
        });
    }
    if (window.jQuery) {
        jQuery(document).on('initialized.owl.carousel refreshed.owl.carousel resized.owl.carousel', function () {
            setTimeout(labelOwlDots, 0);
        });
    }
    window.addEventListener('load', labelOwlDots);
    document.addEventListener('DOMContentLoaded', labelOwlDots);
})();
