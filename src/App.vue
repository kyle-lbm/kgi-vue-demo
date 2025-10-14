<template>
    <div>
        <h1>my first cli program</h1>
        <h2>courses</h2>
        <ul>
            <CourseIntro></CourseIntro>
            <hr />
            <course-intro></course-intro>
        </ul>
    </div>
</template>

<script>
import CourseIntro from './components/CourseIntro.vue';

export default {
    components: {CourseIntro },
    data() {
        return {
            courses: [{ id: 'poop', name: 'python oop', duration: 35 }]
        }
    },
    methods: {}

}
</script>

<style lang="scss" scoped></style>