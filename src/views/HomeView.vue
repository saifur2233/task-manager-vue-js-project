<template>
  <div class="home">
    <h1>🗒️ Task Manager</h1>
    <TaskForm />
    <TaskList />
  </div>
</template>
<script setup>
import TaskForm from '../components/TaskForm.vue'
import TaskList from '../components/TaskList.vue'
</script>
<style scoped>
.home {
  max-width: 500px;
  margin: 50px auto;
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 0 10px rgba(0,0,0,0.1);
  text-align: center;
}
</style>