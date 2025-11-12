// Thay thế toàn bộ file main.js
document.addEventListener('DOMContentLoaded', () => {

    // --- Code cho Search Modal (Đã có) ---
    const searchBtn = document.querySelector('.search-btn'); 
    const searchModal = document.getElementById('search-modal');
    const closeSearchBtn = document.getElementById('close-search-btn');

    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            if (searchModal) {
                searchModal.classList.add('active');
            }
        });
    }

    if (closeSearchBtn) {
        closeSearchBtn.addEventListener('click', () => {
            if (searchModal) {
                searchModal.classList.remove('active');
            }
        });
    }

    if (searchModal) {
        searchModal.addEventListener('click', (event) => {
            if (event.target === searchModal) {
                searchModal.classList.remove('active');
            }
        });
    }

    // --- Code cho Mobile Menu (Đã có) ---
    const menuBtn = document.querySelector('.menu-btn'); // Nút hamburger
    const menuModal = document.getElementById('mobile-menu-overlay'); // Modal menu
    const closeMenuBtn = document.getElementById('close-menu-btn'); // Nút X trong menu

    // Mở menu khi click nút hamburger
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            if (menuModal) {
                menuModal.classList.add('active');
            }
        });
    }

    // Đóng menu khi click nút X
    if (closeMenuBtn) {
        closeMenuBtn.addEventListener('click', () => {
            if (menuModal) {
                menuModal.classList.remove('active');
            }
        });
    }
    
    // --- Code cho Accordion (CẬP NHẬT LOGIC: MỞ 1 MỤC DUY NHẤT) ---
    
    // Lấy TẤT CẢ các nút trigger
    const accordionTriggers = document.querySelectorAll('.mobile-nav-trigger');
    // Lấy TẤT CẢ các item cha (để đóng chúng)
    const allAccordionItems = document.querySelectorAll('.mobile-nav-item');

    // Thêm sự kiện click cho MỖI nút
    accordionTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            
            // Lấy item cha của nút vừa click
            const parentItem = trigger.closest('.mobile-nav-item');

            if (!parentItem) return; // Nếu không tìm thấy, thoát ra
            
            // 1. Kiểm tra xem item vừa click CÓ ĐANG MỞ hay không
            const wasActive = parentItem.classList.contains('active');

            // 2. ĐÓNG TẤT CẢ các item khác trước
            allAccordionItems.forEach(item => {
                item.classList.remove('active');
            });

            // 3. Nếu item vừa click KHÔNG phải là item đã mở
            //    thì MỞ nó ra.
            if (!wasActive) {
                parentItem.classList.add('active');
            }
            
            // Nếu item vừa click ĐÃ MỞ (wasActive = true),
            // thì bước số 2 đã đóng nó lại. Xong!
        });
    });
    // --- Hết phần cập nhật ---

});