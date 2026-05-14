const base = {
    get() {
        return {
            url : "http://localhost:8080/dongman/",
            name: "dongman",
            // 退出到首页链接
            indexUrl: 'http://localhost:8080/dongman/front/dist/index.html'
        };
    },
    getProjectName(){
        return {
            projectName: "动漫交流平台"
        } 
    }
}
export default base
