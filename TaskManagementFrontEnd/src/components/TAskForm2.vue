<script setup lang="ts">
    import {ref, watch, onMounted} from 'vue';
    import {createTask, updateTask, type  Task, type CreateTask, type UpdateTask } from '@/services/taskService';

    //props and emits
    // define props interface to accept task prop (optional)
    interface Props {
        task?: Task| null;
    }

    // initialize props with default value of null
    const props = withDefaults(defineProps<Props>(), {
        task: null,
    });

    // Emit event when task is successfully saved
    const emit= defineEmits<{
        'task-saved' : [task: Task];
    }>()

    // Reactive state
    // form data - holds the current values of all fields
    const formData = ref({
        title: '',
        description: '',
        isCompleted: false,    })

    // loading state
    const isLoading = ref(false);

    // error message - displays validation or API errors
    const errorMessage = ref<string | null>(null);

    // success msg - shows confirmation after successful save
    const successMessage = ref<string | null>(null);

    // Determines if we'rein edit mode (task prop provided) or create mode
    const isEditMode = ref(false);


    // functions

    // initializes the form with task data if editing 
    //  called when component mounts or task prop changes
    function initializeForm() {
        if (props.task) {
            // edit mode: 
            isEditMode.value = true;
            formData.value = {
                title: props.task.title,
                description: props.task.description || '',
                isCompleted: props.task.isCompleted,
            };
        } else {
            // create  mode
            isEditMode.value= false;
            formData.value = {
                title: '',
                description: '',
                isCompleted: false,
            };

        }

        // clear any previous messages
        errorMessage.value = null;
        successMessage.value = null;
    }

    // validate the form data before submission
    // @returns true if Valid , false otherwise
    function validateForm(): boolean{
        // clear previous error messages
        errorMessage.value = null;

        // title is required
        if(!formData.value.title.trim()) {
            errorMessage.value = 'Title is required';
            return false;
        }

        return true;
    }

    // Handles the submission of the form
    // creates a new tasks or update an existing one based on mode
    async function handleSubmit() {
        // validate the form before submition
        if(!validateForm){
            return;
        }
        isLoading.value = true;
        errorMessage.value= null;
        successMessage.value = null;

        try{
            let savedTask: Task;
            
            if (isEditMode.value && props.task) {
                const updateData : UpdateTask = {
                    title: formData.value.title || null,
                    description: formData.value.description || null,
                    isCompleted: formData.value.isCompleted,
                }

                savedTask = await updateTask(props.task.id, updateData)
                successMessage.value = 'Task updated successfully!'
            } else {
                const createData: CreateTask = {
                    title = formData.value.title || null,
                    description = formData.value.description || null,
                };
            }
            
        }
    }

</script>

<template>

</template>

<style scoped>

</style>