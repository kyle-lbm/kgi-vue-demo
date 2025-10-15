<template>
    <div>
        <h1>my first cli program</h1>
        <h2>courses</h2>
        <ul>
            <CourseIntro
            id="poop" name="python OOP" 
            :duration=50 
            :current=true></CourseIntro>
            
            <course-intro
            id="bdpy" name="python and big data" 
            :duration=35 
            :current=false></course-intro>
        </ul>
        <h2>composition course</h2>
        <composition-course
        id="vue"
        name="vue front end and pinia"
        duration="70"
        current="true"
        ></composition-course>
        <h2>setup course</h2>
        <setup-course
        id="kgi-2025"
        name="spring boot & vue"
        duration="140"
        current="false"
        ></setup-course>
    </div>
</template>

<script>
import CompositionCourse from './components/CompositionCourse.vue';
import CourseIntro from './components/CourseIntro.vue';
import SetupCourse from './components/SetupCourse.vue';

export default {
    components: { CourseIntro,CompositionCourse,SetupCourse },
    data() {
        return {
            courses: [{ id: 'poop', name: 'python oop', duration: 35 }]
        }
    },
    methods: {}

}
</script>

<style>
#app ul {
    margin: 0;
    padding: 0;
    list-style: none;
}

#app li {
    box-shadow: 0 4px 8px rgba(0, 0, 128, 0.26);
    margin: 1rem auto;
    border-radius: center;
    text-align: center;
    width:50%;
    max-width: 40rem;
}
#app button {
    font: inherit;
    cursor: pointer;
    border: 1px solid #FF0077;
    background-color: #FFC0EE;
    color: darkgreen;
}
</style>