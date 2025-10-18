import { defineStore } from 'pinia'

export const useTaskStore = defineStore('taskStore', {
    state: () => ({
        tasks: [],
        nextId: 1,
    }),
    actions: {
        addTask(title) {
            if (!title) return
            
            this.tasks.push({ id: this.nextId++, title, completed: false })
        },
        deleteTask(id) {
            this.tasks = this.tasks.filter(task => task.id !== id)
        },
        toggleTask(id) {
            const task = this.tasks.find(task => task.id === id)
            if (task) {
                task.completed = !task.completed
            }
        }
    }
})