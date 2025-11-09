// Vue компоненты
const { createApp } = Vue;

// Компонент приветствия
const GreetingComponent = {
  template: `
    <div class="greeting-container">
      <h2 class="greeting-title">Привет из Vue!</h2>
      <p class="greeting-message">{{ message }}</p>
      <button @click="updateMessage" class="greeting-button">
        Обновить сообщение
      </button>
      <div class="counter">
        <p>Счетчик: {{ counter }}</p>
        <button @click="increment" class="counter-button">+</button>
        <button @click="decrement" class="counter-button">-</button>
        <button @click="reset" class="counter-button">Сбросить</button>
      </div>
    </div>
  `,
  data() {
    return {
      message: 'Это мой первый Vue компонент!',
      counter: 0
    }
  },
  methods: {
    updateMessage() {
      const messages = [
        'Это мой первый Vue компонент!',
        'Vue.js - это потрясающе!',
        'Компоненты делают код переиспользуемым!',
        'Реактивность Vue очень мощная!'
      ];
      const randomMessage = messages[Math.floor(Math.random() * messages.length)];
      this.message = randomMessage;
    },
    increment() {
      this.counter++;
    },
    decrement() {
      this.counter--;
    },
    reset() {
      this.counter = 0;
    }
  }
};

// Компонент списка задач
const TodoComponent = {
  template: `
    <div class="todo-container">
      <h3 class="todo-title">Список задач</h3>
      <div class="todo-input">
        <input 
          v-model="newTask" 
          @keyup.enter="addTask"
          placeholder="Добавить новую задачу..."
          class="todo-input-field"
        >
        <button @click="addTask" class="todo-add-button">Добавить</button>
      </div>
      <ul class="todo-list">
        <li 
          v-for="(task, index) in tasks" 
          :key="index" 
          class="todo-item"
          :class="{ completed: task.completed }"
        >
          <span @click="toggleTask(index)" class="todo-text">
            {{ task.text }}
          </span>
          <button @click="removeTask(index)" class="todo-remove-button">
            Удалить
          </button>
        </li>
      </ul>
      <div class="todo-stats">
        <p>Всего задач: {{ tasks.length }}</p>
        <p>Выполнено: {{ completedTasks }}</p>
      </div>
    </div>
  `,
  data() {
    return {
      newTask: '',
      tasks: [
        { text: 'Изучить Vue.js', completed: false },
        { text: 'Создать компонент', completed: true },
        { text: 'Добавить стили', completed: false }
      ]
    }
  },
  computed: {
    completedTasks() {
      return this.tasks.filter(task => task.completed).length;
    }
  },
  methods: {
    addTask() {
      if (this.newTask.trim()) {
        this.tasks.push({
          text: this.newTask.trim(),
          completed: false
        });
        this.newTask = '';
      }
    },
    removeTask(index) {
      this.tasks.splice(index, 1);
    },
    toggleTask(index) {
      this.tasks[index].completed = !this.tasks[index].completed;
    }
  }
};

// Главный компонент приложения
const App = {
  template: `
    <div class="app">
      <header class="app-header">
        <h1 class="app-title">-- Изучаем Vue.js!!! --</h1>
      </header>
      <main class="app-main">
        <GreetingComponent />
        <TodoComponent />
      </main>
    </div>
  `,
  components: {
    GreetingComponent,
    TodoComponent
  }
};

// Создание и монтирование приложения
const app = createApp(App);
app.mount('#app');




