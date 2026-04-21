$(document).ready(function() {

    // ===== Длобавление class BODY при загрузке страницы
	$('body').addClass('_load');

	if (navigator.userAgent.indexOf('Mac OS X') != -1) {
		$("body").addClass("mac");
	} else {
		$("body").addClass("pc");
	}

	// === Burger menu
	$(document).on('click', '.burger', function () {
		$(this).toggleClass('active');
		$('.burger-content').slideToggle();
		$('body').toggleClass('no-scroll');
	});

	// === Desktop dropdown menu (hover, 780px+)
	const desktopBreakpoint = 780;
	let menuHideTimeout = null;

	function bindDesktopMenu() {
		$(document).on('mouseenter', '.menu-item-has-children', function () {
			if ($(window).width() < desktopBreakpoint) return;
			clearTimeout(menuHideTimeout);
			$(this).find('> a').addClass('active');
			$(this).find('> .sub-menu').addClass('active');
		});

		$(document).on('mouseleave', '.menu-item-has-children', function () {
			if ($(window).width() < desktopBreakpoint) return;
			const $item = $(this);
			menuHideTimeout = setTimeout(function () {
				$item.find('> a').removeClass('active');
				$item.find('> .sub-menu').removeClass('active');
			}, 100);
		});

		$(document).on('mouseenter', '.sub-menu', function () {
			if ($(window).width() < desktopBreakpoint) return;
			clearTimeout(menuHideTimeout);
		});

		$(document).on('mouseleave', '.sub-menu', function () {
			if ($(window).width() < desktopBreakpoint) return;
			const $item = $(this).closest('.menu-item-has-children');
			menuHideTimeout = setTimeout(function () {
				$item.find('> a').removeClass('active');
				$item.find('> .sub-menu').removeClass('active');
			}, 100);
		});
	}

	bindDesktopMenu();

	// === Header scroll
	$(window).on('scroll', function () {
		if ($(this).scrollTop() > 0) {
			$('.header').addClass('active');
		} else {
			$('.header').removeClass('active');
		}
	});

	// === Burger accordeon
	$('.burger-content .menu-item-has-children').click(function() {
		$(this).find('.sub-menu').slideToggle();
		$(this).find('a:not(.sub-menu > li > a)').toggleClass('active');
	});

	// accordeon
	$('.faq__item-top').click(function() {
		$(this).toggleClass('active');
		$(this).next().slideToggle();
	});

	// sliders
	let otherservSlider = new Swiper('.otherserv__slider', {
		slidesPerView: 1.1,
		spaceBetween: 13,
		navigation: {
			nextEl: '.otherserv__arrow--next',
			prevEl: '.otherserv__arrow--prev',
		},
		breakpoints: {
			480: {
				slidesPerView: 1.6,
			},
			768: {
				slidesPerView: 2.2,
			},
			992: {
				slidesPerView: 3,
			}
		}
	});
});

