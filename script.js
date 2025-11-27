document.addEventListener("DOMContentLoaded", () => {
    const originalBlocksContent = {};
    const blockSelectors = ['.block-1', '.block-2', '.block-3', '.block-4', '.block-5', '.block-6'];
    
    blockSelectors.forEach(selector => {
        const el = document.querySelector(selector);
        if (el) {
            originalBlocksContent[selector] = el.innerHTML;
        }
    });

    const blockX = document.querySelector('.box-x');
    const blockY = document.querySelector('.box-y');

    if (blockX && blockY) {
        const tempContent = blockX.innerHTML;
        blockX.innerHTML = blockY.innerHTML;
        blockY.innerHTML = tempContent;
    }

    function calculateCircleArea(radius) {
        return Math.PI * Math.pow(radius, 2);
    }

    const radiusVar = 10;
    const area = calculateCircleArea(radiusVar);
    
    const block3 = document.querySelector('.block-3 .content');
    if (block3) {
        const areaResult = document.createElement('div');
        areaResult.style.marginTop = '20px';
        areaResult.style.padding = '10px';
        areaResult.style.border = '1px solid #00579D';
        areaResult.innerHTML = `<strong>Завдання 2:</strong> Площа кола (R=${radiusVar}) = ${area.toFixed(2)}`;
        block3.appendChild(areaResult);
    }

    function setCookie(name, value, days) {
        const d = new Date();
        d.setTime(d.getTime() + (days * 24 * 60 * 60 * 1000));
        let expires = "expires=" + d.toUTCString();
        document.cookie = name + "=" + value + ";" + expires + ";path=/";
    }

    function getCookie(name) {
        let nameEQ = name + "=";
        let ca = document.cookie.split(';');
        for (let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) == ' ') c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
        }
        return null;
    }

    // --- ВИПРАВЛЕНА ФУНКЦІЯ ---
    function deleteCookie(name) {
        document.cookie = name + '=; Max-Age=-99999999; path=/;';
    }
    // ---------------------------

    const cookieName = 'maxCountResult';
    const savedResult = getCookie(cookieName);

    if (savedResult) {
        const deleteConfirm = confirm(`Інформація з cookies: ${savedResult}\nНатисніть OK, щоб видалити дані, або Скасувати, щоб залишити.`);
        
        if (deleteConfirm) {
            deleteCookie(cookieName);
            alert('Cookies видалено. Сторінка буде оновлена.');
            location.reload();
        } else {
            alert('Cookies залишились. Для коректної роботи форми потрібно перезавантажити сторінку з видаленням кукі.');
        }
    } else {
        const formContainer = document.createElement('div');
        formContainer.innerHTML = '<h4>Завдання 3: Знайти кількість максимальних чисел</h4><form id="maxForm" style="display:grid; gap:5px; margin-bottom:15px;"></form>';
        
        const form = formContainer.querySelector('form');
        for(let i=0; i<10; i++) {
            const input = document.createElement('input');
            input.type = 'number';
            input.placeholder = `Число ${i+1}`;
            input.required = true;
            input.style.padding = '5px';
            form.appendChild(input);
        }
        
        const submitBtn = document.createElement('button');
        submitBtn.textContent = 'Обчислити';
        submitBtn.style.marginTop = '10px';
        submitBtn.style.padding = '8px';
        submitBtn.style.background = '#00579D';
        submitBtn.style.color = 'white';
        submitBtn.style.border = 'none';
        submitBtn.style.cursor = 'pointer';
        
        form.appendChild(submitBtn);
        
        if (block3) {
            block3.appendChild(formContainer);
        }

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const inputs = form.querySelectorAll('input');
            const values = Array.from(inputs).map(input => parseFloat(input.value));
            
            const maxVal = Math.max(...values);
            const countMax = values.filter(v => v === maxVal).length;
            const resultText = `Максимальне число: ${maxVal}, Кількість: ${countMax}`;
            
            alert(resultText);
            setCookie(cookieName, resultText, 1);
            location.reload();
        });
    }

    const block2 = document.querySelector('.block-2');
    const lsKeyColor = 'block2Color';
    
    const savedColor = localStorage.getItem(lsKeyColor);
    if (savedColor && block2) {
        block2.style.backgroundColor = savedColor;
    }

    if (block2) {
        const colorInputDiv = document.createElement('div');
        colorInputDiv.innerHTML = `
            <hr>
            <label style="font-size:0.8em;">Колір фону (введіть назву або #hex і клікніть ззовні): 
                <input type="text" id="colorInput" placeholder="#ffffff">
            </label>
        `;
        block2.querySelector('.content').appendChild(colorInputDiv);
        
        const colorInput = document.getElementById('colorInput');
        
        colorInput.addEventListener('blur', () => {
            const newColor = colorInput.value;
            if (newColor) {
                block2.style.backgroundColor = newColor;
                localStorage.setItem(lsKeyColor, newColor);
            }
        });
    }

    blockSelectors.forEach(selector => {
        const savedContent = localStorage.getItem(`edited_${selector}`);
        const el = document.querySelector(selector);
        if (savedContent && el) {
            el.innerHTML = savedContent;
            addDeleteButton(selector, el);
        }
    });

    blockSelectors.forEach(selector => {
        const el = document.querySelector(selector);
        if (!el) return;

        el.addEventListener('dblclick', function(e) {
            if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'BUTTON') return;

            const currentHTML = el.innerHTML;
            const height = el.offsetHeight;
            
            el.innerHTML = '';
            
            const textarea = document.createElement('textarea');
            textarea.value = currentHTML;
            textarea.style.width = '100%';
            textarea.style.minHeight = height + 'px';
            textarea.style.marginBottom = '10px';
            
            const saveBtn = document.createElement('button');
            saveBtn.textContent = 'Зберегти зміни';
            saveBtn.style.marginRight = '10px';
            
            const cancelBtn = document.createElement('button');
            cancelBtn.textContent = 'Скасувати';
            
            el.appendChild(textarea);
            el.appendChild(saveBtn);
            el.appendChild(cancelBtn);

            saveBtn.addEventListener('click', () => {
                const newContent = textarea.value;
                localStorage.setItem(`edited_${selector}`, newContent);
                el.innerHTML = newContent;
                el.style.backgroundColor = getRandomColor();
                addDeleteButton(selector, el);
            });

            cancelBtn.addEventListener('click', () => {
                const saved = localStorage.getItem(`edited_${selector}`);
                if (saved) {
                    el.innerHTML = saved;
                    addDeleteButton(selector, el);
                } else {
                    el.innerHTML = originalBlocksContent[selector];
                }
            });
        });
    });

    function addDeleteButton(selector, element) {
        if (element.querySelector('.delete-ls-btn')) return;

        const delBtn = document.createElement('button');
        delBtn.className = 'delete-ls-btn';
        delBtn.textContent = 'Відновити початковий вміст';
        delBtn.style.marginTop = '10px';
        delBtn.style.display = 'block';
        delBtn.style.background = '#dc3545';
        delBtn.style.color = 'white';
        delBtn.style.border = 'none';
        delBtn.style.padding = '5px 10px';
        delBtn.style.cursor = 'pointer';

        delBtn.addEventListener('click', () => {
            localStorage.removeItem(`edited_${selector}`);
            element.innerHTML = originalBlocksContent[selector];
            element.style.backgroundColor = ''; 
        });

        element.appendChild(delBtn);
    }

    function getRandomColor() {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }
});