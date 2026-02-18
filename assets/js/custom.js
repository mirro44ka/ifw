
$(function(){

	$('.status-carousel').on('initialized.owl.carousel translate.owl.carousel', function(e){
		idx = e.item.index;
		setTimeout(function() {
			$('.owl-item.center').removeClass('center');
			$('.owl-item.medium').removeClass('medium');
			$('.owl-item').eq(idx).addClass('center');
			$('.owl-item').eq(idx-1).addClass('medium');
			$('.owl-item').eq(idx+1).addClass('medium');

			$('.certificates-descriptions > div').hide();
			var status = $('.owl-item').eq(idx).find('img').attr('alt');
			$('#' + status.toLowerCase()).show();
		}, 200);
	});
	$('.status-carousel').owlCarousel({
		center: true,
		items:5,
		loop:false,
		autoplay: false,
	});
	setTimeout(function() {
		$('.owl-stage-outer').trigger('to.owl.carousel', 3);
	}, 200);
	$('.status-carousel .owl-item').on('click', function() {
		var index = $(this).index();
		$('.status-carousel').trigger('to.owl.carousel', [index, 300]);
	});

	Fancybox.bind("[data-fancybox]", {});

	$('.expand_project').on('click', function(e) {
		e.preventDefault();
		$(this).closest('.project_wrap').addClass('expanded');
	});
	$('.collapse_project').on('click', function(e) {
		e.preventDefault();
		$(this).closest('.project_wrap').removeClass('expanded');
	});




});


$(document).ready(function() {
	const form = document.getElementById('submitRequestForm');
	const submitBtn = document.getElementById('submitBtn');

	// Функция для проверки валидности всех полей
	function checkFormValidity() {
		const name = form.querySelector('[name="name"]').value.trim();
		const phone = form.querySelector('[name="phone"]').value.trim();
		const phoneRegex = /^[+]?\(?\d{1,3}\)?[\s\-]?\(?\d{1,4}\)?[\s\-]?\d{1,4}[\s\-]?\d{1,4}$/; // Регулярное выражение для телефона
		const email = form.querySelector('[name="email"]').value.trim();
		const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
		const isAgree = form.querySelector('[name="agree"]').checked; // Проверка галочки согласия

		const isValid = name.length > 0 && phoneRegex.test(phone) &&
			(email === "" || emailRegex.test(email)) &&
			isAgree;

		// Включаем/выключаем кнопку в зависимости от валидности
		submitBtn.disabled = !isValid;

		if (isValid) {
			submitBtn.classList.remove('disabled');
		} else {
			submitBtn.classList.add('disabled');
		}
	}

	// Проверка при изменении значений в полях
	form.addEventListener('input', checkFormValidity);
	form.querySelector('[name="agree"]').addEventListener('change', checkFormValidity);

	// Валидация полей при потере фокуса
	form.querySelectorAll('.input_wrap input').forEach(input => {
		input.addEventListener('blur', function () {
			validateField(this);
		});

		input.addEventListener('input', function () {
			if (this.classList.contains('error')) {
				validateField(this);
			}
		});
	});

	// Валидация конкретного поля
	function validateField(input) {
		const errorId = input.name + 'Error';
		let isValid = true;

		if (input.name === 'name') {
			isValid = input.value.trim().length > 0;
		} else if (input.name === 'phone') {
			const phoneRegex = /^[+]?\(?\d{1,3}\)?[\s\-]?\(?\d{1,4}\)?[\s\-]?\d{1,4}[\s\-]?\d{1,4}$/;
			isValid = phoneRegex.test(input.value.trim());
		} else if (input.name === 'email') {
			const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
			isValid = input.value.trim() === "" || emailRegex.test(input.value.trim());
		}

		// Показать/скрыть ошибку
		if (!isValid) {
			showError(input, errorId);
		} else {
			hideError(input, errorId);
		}
	}

	// Показать ошибку
	function showError(input, errorId) {
		const errorElement = document.getElementById(errorId);
		input.classList.add('error');  // Добавляем класс ошибки
		if (errorElement) {
			errorElement.style.display = 'block';  // Показываем ошибку
		}
	}

	// Скрыть ошибку
	function hideError(input, errorId) {
		const errorElement = document.getElementById(errorId);
		input.classList.remove('error');  // Убираем класс ошибки
		if (errorElement) {
			errorElement.style.display = 'none';  // Скрываем ошибку
		}
	}

	// Отправка формы
	form.addEventListener('submit', function (e) {
		e.preventDefault();

		const formData = new FormData(form);
		const data = {};

		formData.forEach((value, key) => {
			if (key === 'agree') {
				data[key] = true;
			} else {
				data[key] = value.trim();
			}
		});

		console.log('Данные формы в формате JSON:');
		console.log(JSON.stringify(data, null, 2));
	});
});






