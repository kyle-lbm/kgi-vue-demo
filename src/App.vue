<template>
    <div>
        <h1>my first cli program</h1>
        <NewCourse></NewCourse>
        <h2>courses</h2>
        <ul>
            <CourseIntro v-for="course in courses" :key="course.id" :id="course.id" :name="course.name"
                :duration="course.duration" :current="course.current" @toggle-current="toggleCurrentStatus">
            </CourseIntro>
        </ul>
        <h2>composition course</h2>
        <composition-course v-for="course in courses" :key="course.id" :id="course.id" :name="course.name"
            :duration="course.duration" :current="course.current"
            @toggle-current="toggleCurrentStatus"></composition-course>
        <h2>setup course</h2>
        <setup-course v-for="course in courses" :key="course.id" :id="course.id" :name="course.name"
            :duration="course.duration" :current="course.current" @toggle-current="toggleCurrentStatus"></setup-course>
    </div>
</template>

<script>
import CompositionCourse from './components/CompositionCourse.vue';
import CourseIntro from './components/CourseIntro.vue';
import NewCourse from './components/NewCourse.vue';
import SetupCourse from './components/SetupCourse.vue';

export default {
    components: { CourseIntro, CompositionCourse, SetupCourse, NewCourse },
    data() {
        return {
            courses: [{ id: 'poop', name: 'python oop', duration: 35, current: true },
            { id: 'bdpy', name: 'python and big data', duration: 35, current: false }
            ]
        }
    },
    methods: {
        toggleCurrentStatus(id) {
            const course = this.courses.find(course => course.id === id)
            course.current = !course.current
            console.log(`now, ${id} has chaned status to:${course.current}`)
        }
    }

}
</script>

<style>
#app ul {
    margin: 0;
    padding: 0;
    list-style: none;
}

li,form {
    box-shadow: 0 4px 8px rgba(0, 0, 128, 0.26);
    margin: 1rem auto;
    border-radius: center;
    text-align: center;
    width: 50%;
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