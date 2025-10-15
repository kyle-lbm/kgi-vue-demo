<template>
    <div>
        <CourseHeader></CourseHeader>
        <h2>Composition Course:{{ id }}-目前是否開課-{{ current }}-{{ isCurrent }}</h2>
        <button @click="toggleCourseDetail">show detail</button>
        <button @click="toggleCurrent">show current</button>
        <ul v-if="detailsVisiable">
            <li>{{ name }}</li>
            <li>{{ duration }}</li>
        </ul>
    </div>
</template>

<script>
import { ref } from 'vue';
import { useDetail } from './Detail';
import CourseHeader from './CourseHeader.vue';

export default {
    components:{CourseHeader},
    emits: {
        'toggle-current': function (id) {
            if (id) {
                return true
            } else {
                console.error("id is missing")
                return false
            }
        }
    },
    props: {
        id: { type: String, required: true }, name: { type: String, required: true },
        duration: {
            type: Number, required: true,
            validator: function (v) {
                return v >= 7
            }
        },
        current: { type: Boolean, required: false, default: false }
    },
    setup(props, { emit }) {
        const { detailsVisiable, toggleCourseDetail } = useDetail()
        const isCurrent = ref(props.current)
        function toggleCurrent() {
            console.log("current value:", props.current)
            //isCurrent.value = !isCurrent.value
            console.log("emit object is:", emit)
            emit('toggle-current', props.id)
        }
        return {
            detailsVisiable: detailsVisiable,
            toggleCourseDetail: toggleCourseDetail,
            toggleCurrent: toggleCurrent,
            isCurrent: isCurrent
        }
    }
}
</script>

<style lang="scss" scoped></style>