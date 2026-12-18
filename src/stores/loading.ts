import {defineStore} from "pinia";
 
export const loadingStore = defineStore('loading',  {
  
  state: (): loadingState => {
    return {
        loading: localStorage.loading || false
    }
  },
  getters:{
    getLoading: (state) => {
        return state.loading
    }
        //用来监视或者说是计算状态的变化的，有缓存的功能。
  },
  actions:{
    async  showLoading() {
        localStorage.setItem('loading', true)
        this.loading = true
    },
    async  hideLoading() {
        localStorage.setItem('loading', false)
        this.loading = false
    }
        //对state里数据变化的业务逻辑，需求不同，编写逻辑不同。就是修改state全局状态数据的。
        //注意:函数没有context上下文对象
        //没有commit、没有mutations去修改数据
  }
})
// export default loadingStore

                        