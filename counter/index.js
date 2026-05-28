const {createApp, ref} = Vue

Vue.createApp({
	data() {
        const title = ref('My clicker VRO!')
		const description = ref('A simple clicker app built with Vue.js')
		const count = ref(0)
		return { title, description, count }
	}
}).mount('#app')