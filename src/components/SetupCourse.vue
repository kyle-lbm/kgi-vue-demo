<template>
    <div>
        <h3>composition setup的course:{{ id }}</h3>
        <button @click="toggleCourseDetail">show detail</button>
        <ul v-if="detailsVisiable">
            <li>{{ name }}</li>
            <li>{{ duration }}</li>
        </ul>
    </div>
</template>

<script setup>
import { ref,defineProps } from 'vue';
defineProps(["id", "name", "duration"])
// props definition
//const props = defineProps(["id", "name", "duration"])
//console.log("props=",props)
// toggle detail
const detailsVisiable = ref(true)
function toggleCourseDetail() {
    detailsVisiable.value = !detailsVisiable.value
}
//...
//...
//...

</script>

<style lang="scss" scoped></style>