<template>
  <ul class="task-list">
    <li v-for="task in taskStore.tasks" :key="task.id" :class="{ done: task.completed }">
      <span @click="taskStore.toggleTask(task.id)">
        {{ task.title }}
      </span>
      <button @click="taskStore.deleteTask(task.id)">❌</button>
    </li>
  </ul>
</template>
<script setup>
import { useTaskStore } from '../stores/taskStore'
const taskStore = useTaskStore()
</script>
<style scoped>
.task-list {
  list-style: none;
  padding: 0;
}
.task-list li {
  display: flex;
  justify-content: space-between;
  background: #f3f3f3;
  margin-bottom: 10px;
  padding: 10px;
  border-radius: 6px;
}
.task-list li.done span {
  text-decoration: line-through;
  color: gray;
}
button {
  border: none;
  background: transparent;
  cursor: pointer;
}
</style>
