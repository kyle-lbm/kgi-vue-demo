<template>
    <div>
        <h2>{{ course.id }}</h2>
        <button @click="toggleCourseDetail">show detail</button>
        <ul v-if="detailsVisiable">
            <li>{{ course.name }}</li>
            <li>{{ course.duration }}</li>
        </ul>
    </div>
</template>

<script>
export default {
    data() {
        return {
            detailsVisiable: true,
            course: { id: 'poop', name: 'python oop', duration: 35 }
        }
    },
    methods: {
        toggleCourseDetail() {
            this.detailsVisiable = !this.detailsVisiable
        }
    }
}
</script>

<style lang="scss" scoped></style>