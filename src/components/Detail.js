import { ref } from 'vue';
export function useDetail() {
    // 可能有些複雜的邏輯在此
    const detailsVisiable = ref(true)
    function toggleCourseDetail() {
        detailsVisiable.value = !detailsVisiable.value
    }
    return { detailsVisiable, toggleCourseDetail }
}