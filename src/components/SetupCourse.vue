<template>
    <div>
        <CourseHeader></CourseHeader>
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
import { ref, defineProps, defineEmits } from 'vue';
import { useDetail } from './Detail'
import CourseHeader from './CourseHeader.vue';
const emit = defineEmits({
    'toggle-current': function (id) {
        if (id) {
            return true
        } else {
            console.error("id is missing")
            return false
        }
    }
})
const props = defineProps({
    id: { type: String, required: true }, name: { type: String, required: true },
    duration: {
        type: Number, required: true,
        validator: function (v) {
            return v >= 7
        }
    },
    current: { type: Boolean, required: false, default: false }
})


const { detailsVisiable, toggleCourseDetail } = useDetail()
const isCurrent = ref(props.current)
function toggleCurrent() {
    console.log("current value:", props.current)
    //isCurrent.value = !isCurrent.value
    emit('toggle-current', props.id)
}


</script>

<style lang="scss" scoped></style>