  document.addEventListener('DOMContentLoaded', function() {
            // Элементы DOM
            const addTaskForm = document.getElementById('addTaskForm');
            const taskTitleInput = document.getElementById('taskTitle');
            const taskDescriptionInput = document.getElementById('taskDescription');
            const tasksContainer = document.getElementById('tasksContainer');
            const emptyState = document.getElementById('emptyState');
            
            // Обработчик отправки формы
            addTaskForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Получаем значения из формы
                const title = taskTitleInput.value.trim();
                const description = taskDescriptionInput.value.trim();
                
                // Проверяем, что название задачи не пустое
                if (!title) {
                    alert('Пожалуйста, введите название задачи');
                    return;
                }
                
                // Создаем новую задачу
                addTask(title, description);
                
                // Очищаем форму
                addTaskForm.reset();
            });
            
            // Функция добавления задачи
            function addTask(title, description) {
                // Скрываем состояние "пустой список", если оно отображается
                if (emptyState.style.display !== 'none') {
                    emptyState.style.display = 'none';
                }
                
                // Создаем элемент карточки задачи
                const taskCard = document.createElement('div');
                taskCard.className = 'task-card';
                
                // Заполняем содержимое карточки
                taskCard.innerHTML = `
                    <h3 class="task-title">${escapeHtml(title)}</h3>
                    ${description ? `<p class="task-description">${escapeHtml(description)}</p>` : ''}
                    <div class="task-actions">
                        <button class="btn-delete">Удалить</button>
                    </div>
                `;
                
                // Добавляем обработчик для кнопки удаления
                const deleteButton = taskCard.querySelector('.btn-delete');
                deleteButton.addEventListener('click', function() {
                    taskCard.remove();
                    
                    // Показываем состояние "пустой список", если задач не осталось
                    if (tasksContainer.children.length === 1) { // 1 элемент - emptyState
                        emptyState.style.display = 'block';
                    }
                });
                
                // Добавляем карточку в контейнер
                tasksContainer.appendChild(taskCard);
            }
            
            // Функция для экранирования HTML (предотвращение XSS)
            function escapeHtml(text) {
                const div = document.createElement('div');
                div.textContent = text;
                return div.innerHTML;
            }
        });