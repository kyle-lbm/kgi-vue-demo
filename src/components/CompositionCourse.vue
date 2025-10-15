<template>
    <div>
        <h2>Composition Course:{{ id }}-目前是否開課-{{ current }}-{{ isCurrent }}</h2>
        <button @click="toggleCourseDetail">show detail</button>
        <button @click="toggleCurrent">show current</button>
        <button @click="tiggerAlarm" style="background-color: red;">alarm</button>
        <ul v-if="detailsVisiable">
            <li>{{ name }}</li>
            <li>{{ duration }}</li>
        </ul>
    </div>
</template>

<script>
import { ref } from 'vue';
import { useDetail } from './Detail';
import { useEmitter } from './useEmitter';

export default {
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
    setup(props) {
        const {detailsVisiable, toggleCourseDetail} = useDetail()
        const emitter = useEmitter()
        console.log("emitter是:",emitter)
        const isCurrent = ref(props.current)
        function toggleCurrent() {
            console.log("current value:", props.current)
            //isCurrent.value = !isCurrent.value
            emitter.emit('toggle-current',props.id)
        }
        function tiggerAlarm() {
            emitter.emit('alarm')
        }
        console.log("CompositionCourse始果要初始化可以寫在這裡")
        return {
            detailsVisiable: detailsVisiable,
            toggleCourseDetail: toggleCourseDetail,
            toggleCurrent: toggleCurrent,
            isCurrent: isCurrent,
            tiggerAlarm:tiggerAlarm
        }
    }
}
</script>

<style lang="scss" scoped></style>