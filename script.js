document.addEventListener('DOMContentLoaded', () => {
    const burgerBtn = document.querySelector('.burger-card .btn-discover');
    const burgerMenu = document.getElementById('five-guys-menu');

    if (burgerBtn && burgerMenu) {
        burgerBtn.addEventListener('click', (e) => {
            e.preventDefault(); // منع الصفحة من الصعود للفوق

            // تبديل الحالة: إلا كان مخفي يتبان، وإلا كان باين يتخبى (Toggle)
            if (burgerMenu.style.display === 'none') {
                burgerMenu.style.display = 'block';
                // نزول خفيف للمنيو الجديد باش يلاحظه الزبون
                burgerMenu.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            } else {
                burgerMenu.style.display = 'none';
            }
        });
    }
});