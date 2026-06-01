export const useAppStore = defineStore('app', {
  state: () => {
    return {
      drawer: true,
      drawerImage: localStorage.getItem('drawer-image') || '',
      drawerImageShow: localStorage.getItem('drawer-image-show') !== 'false',
    }
  },
  actions: {
    setDrawerImage(image: string) {
      this.drawerImage = image
      localStorage.setItem('drawer-image', image)
    },
    setDrawerImageShow(show: boolean) {
      this.drawerImageShow = show
      localStorage.setItem('drawer-image-show', String(show))
    },
  },
})
