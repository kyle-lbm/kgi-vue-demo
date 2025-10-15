<template>
    <div>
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

export default {
    props: {
        id: { type: String, required: true }, name: { type: String, required: true },
        duration: {
            type: String, required: true,
            validator: function (v) {
                return parseInt(v) > 7
            }
        },
        current: { type: String, required: false, default: "false" }
    },
    setup(props) {
        const detailsVisiable = ref(true)
        const isCurrent = ref(props.current)
        function toggleCourseDetail() {
            detailsVisiable.value = !detailsVisiable.value
        }
        function toggleCurrent() {
            console.log("current value:", props.current)
            isCurrent.value = !isCurrent.value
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