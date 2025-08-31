// src/store/modules/courses.js
import CourseService from '@/services/course.service'

export const courses = {
  namespaced: true,
  state: {
    courses: [],
    currentCourse: null,
    courseProgress: {},
    loading: false,
    error: null
  },
  actions: {
    fetchAllCourses({ commit }) {
      commit('setLoading', true)
      return CourseService.getAllCourses().then(
        courses => {
          commit('setCourses', courses)
          commit('setLoading', false)
          return Promise.resolve(courses)
        },
        error => {
          commit('setLoading', false)
          commit('setError', error.toString())
          return Promise.reject(error)
        }
      )
    },
    fetchCourseById({ commit }, id) {
      commit('setLoading', true)
      return CourseService.getCourseById(id).then(
        course => {
          commit('setCurrentCourse', course)
          commit('setLoading', false)
          return Promise.resolve(course)
        },
        error => {
          commit('setLoading', false)
          commit('setError', error.toString())
          return Promise.reject(error)
        }
      )
    },
    fetchCourseProgress({ commit }, courseId) {
      return CourseService.getCourseProgress(courseId).then(
        progress => {
          commit('setCourseProgress', { courseId, progress })
          return Promise.resolve(progress)
        },
        error => {
          commit('setError', error.toString())
          return Promise.reject(error)
        }
      )
    },
    enrollCourse({ commit }, courseId) {
      return CourseService.enrollCourse(courseId).then(
        response => {
          commit('enrollCourseSuccess', courseId)
          return Promise.resolve(response)
        },
        error => {
          commit('setError', error.toString())
          return Promise.reject(error)
        }
      )
    },
    updateProgress({ commit }, { courseId, lessonId, completed }) {
      return CourseService.updateProgress(courseId, lessonId, completed).then(
        progress => {
          commit('updateProgressSuccess', { courseId, progress })
          return Promise.resolve(progress)
        },
        error => {
          commit('setError', error.toString())
          return Promise.reject(error)
        }
      )
    }
  },
  mutations: {
    setCourses(state, courses) {
      state.courses = courses
    },
    setCurrentCourse(state, course) {
      state.currentCourse = course
    },
    setCourseProgress(state, { courseId, progress }) {
      state.courseProgress = {
        ...state.courseProgress,
        [courseId]: progress
      }
    },
    enrollCourseSuccess(state, courseId) {
      if (state.currentCourse && state.currentCourse.id === courseId) {
        state.currentCourse.enrolled = true
      }
    },
    updateProgressSuccess(state, { courseId, progress }) {
      state.courseProgress = {
        ...state.courseProgress,
        [courseId]: progress
      }
    },
    setLoading(state, loading) {
      state.loading = loading
    },
    setError(state, error) {
      state.error = error
    }
  },
  getters: {
    allCourses: state => state.courses,
    currentCourse: state => state.currentCourse,
    courseProgress: state => courseId => state.courseProgress[courseId],
    isLoading: state => state.loading,
    error: state => state.error
  }
}
