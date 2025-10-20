        const inputFields = document.querySelectorAll('input, textarea')
        const myform = document.querySelector('.myform');
        const close_btn = document.querySelector('.close-btn');
        const popup = document.querySelector('.check-empty-popup');
        const overlay = document.querySelector('.popup-overlay');

        myform.addEventListener('submit', (e) => {
            let isEmpty = false;

            inputFields.forEach(field => {
                if (field.value.trim() === '') {
                    isEmpty = true;
                }
            });

            if (isEmpty) {
                e.preventDefault();
                popup.style.display = 'block';
                overlay.style.display = 'block';
                return;
            }
        });


        close_btn.addEventListener('click', () => {
            popup.style.display = 'none';
            overlay.style.display = 'none';
        });

        