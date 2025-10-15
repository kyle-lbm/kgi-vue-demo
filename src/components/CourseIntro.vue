<template>
    <div>
        <h2>{{ id }}</h2>
        <button @click="toggleCourseDetail">show detail</button>
        <ul v-if="detailsVisiable">
            <li>{{ name }}</li>
            <li>{{ duration }}</li>
        </ul>
    </div>
</template>

<script>
export default {
    props: ["id", "name", "duration"],
    data() {
        return {
            detailsVisiable: true,
        }
    },
    methods: {
        toggleCourseDetail() {
            this.detailsVisiable = !this.detailsVisiable
            //console.log("print props id:",this.id)
        }
    }
}
</script>

<style lang="scss" scoped></style>