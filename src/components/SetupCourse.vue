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
import { useDetail } from './Detail'
import { useEmitter } from './useEmitter';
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
const emitter = useEmitter()
console.log("emitter=", emitter)
function toggleCurrent() {
    console.log("current value:", props.current)
    //isCurrent.value = !isCurrent.value
    emitter.emit('toggle-current',props.id)
}

console.log("setup完要客制化的部份在這")
emitter.on('alarm',()=>{
    console.log(`[${props.id}]alarm triggered`)
})
</script>

<style lang="scss" scoped></style>