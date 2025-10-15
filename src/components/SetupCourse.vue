<template>
    <div>
        <h3>composition setup的course:{{ id }}-目前是否開課-{{ current }}-{{ isCurrent }}</h3>
        <button @click="toggleCourseDetail">show detail</button>
        <button @click="toggleCurrent">show current</button>
        <ul v-if="detailsVisiable">
            <li>{{ name }}</li>
            <li>{{ duration }}</li>
        </ul>
    </div>
</template>

<script setup>
import { ref, defineProps } from 'vue';
const props = defineProps({
    id: { type: String, required: true }, name: { type: String, required: true },
    duration: {
        type: String, required: true,
        validator: function (v) {
            return parseInt(v) > 7
        }
    },
    current: { type: String, required: false, default: "false" }
})

const detailsVisiable = ref(true)
const isCurrent = ref(props.current)
function toggleCourseDetail() {
    detailsVisiable.value = !detailsVisiable.value
}
function toggleCurrent() {
    console.log("current value:", props.current)
    isCurrent.value = !isCurrent.value
}


</script>

<style lang="scss" scoped></style>