<template>
    <div>
        <h2>Composition Course:{{ id }}</h2>
        <button @click="toggleCourseDetail">show detail</button>
        <ul v-if="detailsVisiable">
            <li>{{ name }}</li>
            <li>{{ duration }}</li>
        </ul>
    </div>
</template>

<script>
import { ref } from 'vue';

export default {
    props: ["id", "name", "duration"],
    setup() {
        const detailsVisiable = ref(true)
        function toggleCourseDetail() {
            detailsVisiable.value = !detailsVisiable.value
        }
        return {
            detailsVisiable: detailsVisiable,
            toggleCourseDetail: toggleCourseDetail
        }
    }
}
</script>

<style lang="scss" scoped></style>