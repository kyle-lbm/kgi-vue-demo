<template>
    <div>
        <h1>my first cli program</h1>
        <h2>courses</h2>
        <ul>
            <CourseIntro v-for="course in courses" :key="course.id" :id="course.id" :name="course.name"
                :duration="course.duration" :current="course.current"></CourseIntro>
        </ul>
        <h2>composition course</h2>
        <composition-course v-for="course in courses" :key="course.id" :id="course.id" :name="course.name"
            :duration="course.duration" :current="course.current"></composition-course>
        <h2>setup course</h2>
        <setup-course v-for="course in courses" :key="course.id" :id="course.id" :name="course.name"
            :duration="course.duration" :current="course.current"></setup-course>
    </div>
</template>

<script>
import CompositionCourse from './components/CompositionCourse.vue';
import CourseIntro from './components/CourseIntro.vue';
import SetupCourse from './components/SetupCourse.vue';

export default {
    beforeCreate() {
        console.log("App.vue似乎尚未初始化")
        console.log("reactive array can be accessed:", this.courses)
    },
    created() {
        console.log("App.vue初始化了")
        console.log("reactive array:", this.courses)

    },
    beforeMount() {
        console.log("元件即將被掛載")
        console.log("reactive array:", this.courses)
    },
    mounted() {
        console.log("元件已被掛載")
        console.log("reactive array:", this.courses)
                this.emitter.on("toggle-current", idx => {
            console.log(`${idx} will change status`)
            const course = this.courses.find(course => course.id === idx)
            course.current = !course.current
        })
    },
    components: { CourseIntro, CompositionCourse, SetupCourse },
    data() {
        return {
            courses: [{ id: 'poop', name: 'python oop', duration: 35, current: true },
            { id: 'bdpy', name: 'python and big data', duration: 35, current: false }
            ]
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