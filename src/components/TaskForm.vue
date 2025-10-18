<template>
    <form @submit.prevent="addNewTask" class="task-form">
        <input 
            v-model="newTask" 
            type="text" 
            placeholder="Enter new task" 
            required 
            class="task-input"
        />
        <button type="submit" class="add-task-button">Add Task</button>
    </form>
</template>
<script setup>
import { ref } from "vue";
import { useTaskStore } from "../stores/taskStore";

const taskStore = useTaskStore();
const newTask = ref("");

function addNewTask() {
    taskStore.addTask(newTask.value);
    newTask.value = "";
}
</script>
<style scoped>
.task-form {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
}
input {
  flex: 1;
  padding: 8px;
}
button {
  padding: 8px 12px;
  background: #42b883;
  color: white;
  border: none;
  cursor: pointer;
  border-radius: 4px;
}
</style>