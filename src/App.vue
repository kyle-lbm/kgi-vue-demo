<template>
    <div>
        <h1>my first cli program</h1>
        <h2>courses</h2>
        <ul>
            
            <hr/>
            <course-intro></course-intro>
            <course-intro></course-intro>
        </ul>
    </div>
</template>

<script>
export default {
    data() {
        return {
            courses: [{ id: 'poop', name: 'python oop', duration: 35 }]
        }
    },
    methods: {}

}
</script>

<style lang="scss" scoped></style>