/* Template Name: Landrick - Saas & Software Landing Page Template
   Author: Shreethemes
   E-mail: shreethemes@gmail.com
   Created: August 2019
   Version: 2.1
   Updated: March 2020
   File Description: Main JS file of the template
*/

/****************************/
/*         INDEX            */
/*===========================
 *     01.  Menu            *
 *     02.  Sticky Menu     *
 *     03.  Back to top     *
 ===========================*/

!(function ($) {
    'use strict';
    const copyrightYear = document.querySelector('[data-copyright-year]');
    if (copyrightYear) {
        copyrightYear.textContent = '-' + new Date().getFullYear();
    }

    // Menu
    $('.navbar-toggle').filter('a').replaceWith(function () {
        return $('<button type="button" class="navbar-toggle" aria-label="切换导航菜单" aria-controls="navigation" aria-expanded="false">').append($(this).contents());
    });
    var $toggle = $('.navbar-toggle');
    var $navigation = $('#navigation');
    var $submenus = $navigation.find('.has-submenu');

    function setSubmenuOpen($item, open) {
        $item.toggleClass('open', open);
        $item.children('.submenu').toggleClass('open', open);
        $item.children('a').attr('aria-expanded', String(open));
    }

    function setMenuOpen(open) {
        $toggle.toggleClass('open', open).attr('aria-expanded', String(open));
        $navigation.stop(true, true);
        if (open) {
            $navigation.slideDown(200);
        } else {
            setSubmenuOpen($submenus, false);
            $navigation.slideUp(200);
        }
    }

    $toggle.on('click', function () {
        setMenuOpen(!$toggle.hasClass('open'));
    });

    $navigation.find('a[href$="#contact"], .menu-btn').on('click', function () {
        if ($toggle.hasClass('open')) {
            setMenuOpen(false);
        }
    });

    $('.navigation-menu>li').slice(-1).addClass('last-elements');

    var $current = $navigation.find('a[aria-current="page"]');
    if (!$current.length) {
        $current = $navigation.find('a[href]').filter(function () {
            return this.origin === location.origin && this.pathname === location.pathname && !this.hash;
        });
    }
    $current.parentsUntil($navigation, 'li').addClass('active');

    $submenus.children('a').attr({ role: 'button', 'aria-expanded': 'false' }).on('keydown', function (event) {
        if (event.key === ' ') {
            event.preventDefault();
            this.click();
        }
    });

    $submenus.children('a, .menu-arrow').on('click', function (event) {
        event.preventDefault();
        if (window.innerWidth < 992 || !event.detail) {
            var $item = $(this).parent();
            setSubmenuOpen($item, !$item.hasClass('open'));
        }
    });

    $submenus.on('focusout', function (event) {
        if (window.innerWidth >= 992 && !this.contains(event.relatedTarget)) {
            setSubmenuOpen($(this), false);
        }
    });

    $('#topnav').on('keydown', function (event) {
        if (event.key !== 'Escape') {
            return;
        }
        var $item = $(event.target).closest('.has-submenu.open');
        if ($item.length) {
            setSubmenuOpen($item, false);
            $item.children('a').trigger('focus');
        } else if ($toggle.hasClass('open')) {
            setMenuOpen(false);
            $toggle.trigger('focus');
        }
    });

    //Sticky
    $(window).scroll(function () {
        var scroll = $(window).scrollTop();

        if (scroll >= 50) {
            $('.sticky').addClass('nav-sticky');
        } else {
            $('.sticky').removeClass('nav-sticky');
        }
    });

    // Back to top
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.back-to-top').fadeIn();
        } else {
            $('.back-to-top').fadeOut();
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({ scrollTop: 0 }, 600);
        return false;
    });

    //Feather icon
    feather.replace();

    $('#wechat-customer-close').on('click', () => {
        $('#wechat-customer').hide();
    });
})(jQuery);
