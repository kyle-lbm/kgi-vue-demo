<template>
    <div>
        <CourseHeader></CourseHeader>
        <h2>{{ id }}-目前是否開課-{{ current }}-{{ isCurrent }}</h2>
        <button @click="toggleCourseDetail">show detail</button>
        <button @click="toggleCurrent">試著變更current</button>
        <ul v-if="detailsVisiable">
            <li>{{ name }}</li>
            <li>{{ duration }}</li>
        </ul>
    </div>
</template>

<script>
import CourseHeader from './CourseHeader.vue';

export default {
    components: { CourseHeader },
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
    data() {
        return {
            detailsVisiable: true,
            isCurrent: this.current
        }
    },
    methods: {
        toggleCourseDetail() {
            this.detailsVisiable = !this.detailsVisiable
            //console.log("print props id:",this.id)
        },
        toggleCurrent() {
            console.log("current value:", this.current)
            //this.isCurrent = !this.isCurrent
            this.$emit('toggle-current', this.id)
            // this.$emit('toggle-current')
        }
    }
}
</script>

<style lang="scss" scoped></style>