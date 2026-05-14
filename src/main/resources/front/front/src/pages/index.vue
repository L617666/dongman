<template>
	<div class="main-containers">
		<div class="body-containers" :style='{"minHeight":"100vh","padding":"0","margin":"0","position":"relative","background":"#f5f7fa"}'>
		<!-- 顶部导航栏 -->
		<div class="top-container" :style='{"boxShadow":"0 2px 8px rgba(103, 119, 239, .3)","padding":"0 10%","margin":"0 0 20px","alignItems":"center","color":"#666","textAlign":"right","display":"flex","top":"0","left":"0","background":"#fff","width":"100%","fontSize":"14px","position":"fixed","zIndex":"1002","height":"70px","justifyContent":"space-between"}'>
			<!-- 网站标题 -->
			<div :style='{"display":"flex","alignItems":"center"}'>
			  <span :style='{"fontSize":"28px","color":"#6777ef","fontWeight":"bold","textShadow":"2px 2px 4px rgba(0,0,0,0.1)"}'>动漫交流平台</span>
			</div>
			
			<!-- 用户信息 -->
			<div :style='{"display":"flex","alignItems":"center","gap":"15px"}'>
				<img v-if="headportrait&&Token" :style='{"width":"40px","height":"40px","borderRadius":"50%","border":"2px solid #6777ef"}' :src="headportrait?baseUrl + headportrait:require('@/assets/avator.png')">
				<div v-if="Token" :style='{"color":"#333","fontSize":"16px","fontWeight":"500"}'>{{username}}</div>
				<el-button v-if="Token && notAdmin" @click="goMenu('/index/center')" type="primary" size="small" plain>
					个人中心
				</el-button>
				<el-button v-if="!Token" @click="toLogin()" type="primary" size="small">
					登录/注册
				</el-button>
				<el-button v-if="Token" @click="logout" type="danger" size="small" plain>
					退出
				</el-button>
			</div>
		</div>

		<!-- 导航菜单 -->
		<div class="menu-preview" :style='{"padding":"0","margin":"90px auto 30px","background":"none","width":"80%","height":"auto"}'>
			<el-menu class="el-menu-horizontal-demo" :style='{"border":"0","padding":"0 20px","margin":"0","background":"#6777ef","borderRadius":"8px","boxShadow":"0 4px 12px rgba(103, 119, 239, .3)","height":"60px","transition":"all 0.3s ease","display":"flex","justifyContent":"space-around"}' :default-active="activeMenu" :unique-opened="true" mode="horizontal" :router="true" @select="handleSelect">
				<el-menu-item class="home" index="/index/home" @click.native="goMenu('/index/home')" :style='{"flex":1,"textAlign":"center","transition":"all 0.3s ease","transform":"scale(1)",":hover":{"transform":"scale(1.05)","background":"rgba(255,255,255,0.2)"}}'>
					<span :style='{"fontSize":"16px","fontWeight":"500","transition":"all 0.3s ease"}'>首页</span>
				</el-menu-item>
				<el-menu-item class="item" v-for="(menu, index) in menuList" :index="menu.url" :key="index" @click.native="goMenu(menu.url)" :style='{"flex":1,"textAlign":"center","transition":"all 0.3s ease","transform":"scale(1)",":hover":{"transform":"scale(1.05)","background":"rgba(255,255,255,0.2)"}}'>
					<span :style='{"fontSize":"16px","fontWeight":"500","transition":"all 0.3s ease"}'>{{menu.name}}</span>
				</el-menu-item>
			</el-menu>
		</div>

		<!-- 轮播图 -->
		<div class="swiper3" :style='{"width":"100%","padding":"0 10%","margin":"0 auto 40px","height":"auto"}'>
		  <div class="swiper-container mySwiper3" :style='{"borderRadius":"12px","overflow":"hidden","boxShadow":"0 8px 24px rgba(0,0,0,0.15)","transition":"all 0.5s ease"}'>
		    <div class="swiper-wrapper">
		      <div class="swiper-slide" v-for="item in carouselList" :key="item.id" :style='{"transition":"all 0.5s ease","transform":"scale(1)",":hover":{"transform":"scale(1.02)"}}'>
		        <div :style='{"width":"100%","height":"auto"}'>
		          <el-image @click="carouselClick(item.url)" :style='{"objectFit":"contain","width":"100%","height":"400px","background":"#111827","transition":"all 0.5s ease"}' :src="baseUrl + item.value" fit="contain"></el-image>
		        </div>
		      </div>
		    </div>
		    <!-- Add Pagination -->
		    <div class="swiper-pagination" :style='{"width":"100%","left":"0","bottom":"20px"}'></div>
		    <!-- Add Arrows -->
		    <div class="swiper-button-next" :style='{"width":"40px","height":"40px","background":"rgba(0,0,0,0.3)","borderRadius":"50%","margin":"-20px 20px 0 0","transition":"all 0.3s ease",":hover":{"background":"rgba(0,0,0,0.6)"}}'>
		      <span class="icon iconfont icon-jiantou18" :style='{"width":"24px","fontSize":"24px","color":"#fff","height":"24px"}'></span>
		    </div>
		    <div class="swiper-button-prev" :style='{"width":"40px","height":"40px","background":"rgba(0,0,0,0.3)","borderRadius":"50%","margin":"-20px 0 0 20px","transition":"all 0.3s ease",":hover":{"background":"rgba(0,0,0,0.6)"}}'>
		      <span class="icon iconfont icon-jiantou39" :style='{"width":"24px","fontSize":"24px","color":"#fff","height":"24px"}'></span>
		    </div>
		  </div>
		</div>

		<!-- 主内容区 -->
		<div class="front-content-shell" :style='{"width":"80%","margin":"0 auto 50px","background":"#fff","borderRadius":"12px","padding":"30px","boxShadow":"0 2px 12px rgba(0,0,0,0.1)","animation":"fadeInUp 0.8s ease-out","opacity":"1"}'>
			<router-view></router-view>
		</div>

		<!-- 页脚 -->
		<div class="bottom-preview" :style='{"width":"100%","height":"auto","marginTop":"30px"}'>
			<div :style='{"minHeight":"150px","padding":"40px 7%","overflow":"hidden","color":"#fff","textAlign":"center","background":"#333","width":"100%","fontSize":"16px","height":"auto","borderTop":"4px solid #6777ef"}'>
				<div :style='{"marginBottom":"20px","fontSize":"20px","fontWeight":"bold"}'>动漫交流平台</div>
				<div :style='{"marginBottom":"15px","lineHeight":"1.6"}'>欢迎来到动漫交流平台，这里是动漫爱好者的聚集地</div>
				<div :style='{"fontSize":"14px","color":"#ccc"}'>© 2026 动漫交流平台 版权所有</div>
			</div>
		</div>
		</div>
	
	</div>
</template>

<script>
import Vue from 'vue'
import Swiper from "swiper";
import axios from 'axios'

export default {
    data() {
		return {
            activeIndex: '0',
			roleMenus: [{"backMenu":[{"child":[{"allButtons":["新增","查看","修改","删除","首页总数"],"appFrontIcon":"cuIcon-time","buttons":["新增","查看","修改","删除","首页总数"],"menu":"用户","menuJump":"列表","tableName":"yonghu"}],"menu":"用户管理"},{"child":[{"allButtons":["新增","查看","修改","删除"],"appFrontIcon":"cuIcon-similar","buttons":["新增","查看","修改","删除"],"menu":"动漫分类","menuJump":"列表","tableName":"dongmanfenlei"}],"menu":"动漫分类管理"},{"child":[{"allButtons":["新增","查看","修改","删除","动漫分类统计","查看评论","首页总数","首页统计","在线订阅"],"appFrontIcon":"cuIcon-time","buttons":["新增","查看","修改","删除","查看评论","首页总数","首页统计"],"menu":"动漫信息","menuJump":"列表","tableName":"dongmanxinxi"}],"menu":"动漫信息管理"},{"child":[{"allButtons":["新增","查看","修改","删除","审核","动漫订阅统计","首页总数","首页统计","更新通知"],"appFrontIcon":"cuIcon-medal","buttons":["查看","修改","删除","审核","更新通知","首页总数","首页统计"],"menu":"订阅信息","menuJump":"列表","tableName":"dingyuexinxi"}],"menu":"订阅信息管理"},{"child":[{"allButtons":["新增","查看","修改","删除"],"appFrontIcon":"cuIcon-keyboard","buttons":["查看","修改","删除"],"menu":"更新通知","menuJump":"列表","tableName":"gengxintongzhi"}],"menu":"更新通知管理"},{"child":[{"allButtons":["查看","修改","回复","删除"],"appFrontIcon":"cuIcon-message","buttons":["查看","修改","回复","删除"],"menu":"在线留言","tableName":"messages"}],"menu":"在线留言"},{"child":[{"allButtons":["新增","查看","修改","删除"],"appFrontIcon":"cuIcon-group","buttons":["查看","修改","删除"],"menu":"社区互动","tableName":"forum"}],"menu":"社区互动"},{"child":[{"allButtons":["查看","修改"],"appFrontIcon":"cuIcon-send","buttons":["查看","修改"],"menu":"关于我们","tableName":"aboutus"},{"allButtons":["新增","查看","修改","删除"],"appFrontIcon":"cuIcon-present","buttons":["查看","修改"],"menu":"轮播图管理","tableName":"config"},{"allButtons":["查看","修改"],"appFrontIcon":"cuIcon-full","buttons":["查看","修改"],"menu":"系统简介","tableName":"systemintro"},{"allButtons":["新增","查看","修改","删除"],"appFrontIcon":"cuIcon-news","buttons":["新增","查看","修改","删除"],"menu":"公告信息","tableName":"news"},{"allButtons":["新增","查看","修改","删除"],"appFrontIcon":"cuIcon-news","buttons":["新增","查看","修改","删除"],"menu":"公告信息分类","tableName":"newstype"}],"menu":"系统管理"}],"frontMenu":[{"child":[{"allButtons":["新增","查看","修改","删除","动漫分类统计","查看评论","首页总数","首页统计","在线订阅"],"appFrontIcon":"cuIcon-rank","buttons":["查看","在线订阅"],"menu":"动漫信息列表","menuJump":"列表","tableName":"dongmanxinxi"}],"menu":"动漫信息模块"}],"hasBackLogin":"是","hasBackRegister":"否","hasFrontLogin":"否","hasFrontRegister":"否","roleName":"管理员","tableName":"users"},{"backMenu":[{"child":[{"allButtons":["新增","查看","修改","删除","审核","动漫订阅统计","首页总数","首页统计","更新通知"],"appFrontIcon":"cuIcon-medal","buttons":["查看"],"menu":"订阅信息","menuJump":"列表","tableName":"dingyuexinxi"}],"menu":"订阅信息管理"},{"child":[{"allButtons":["新增","查看","修改","删除"],"appFrontIcon":"cuIcon-keyboard","buttons":["查看"],"menu":"更新通知","menuJump":"列表","tableName":"gengxintongzhi"}],"menu":"更新通知管理"}],"frontMenu":[{"child":[{"allButtons":["新增","查看","修改","删除","动漫分类统计","查看评论","首页总数","首页统计","在线订阅"],"appFrontIcon":"cuIcon-rank","buttons":["查看","在线订阅"],"menu":"动漫信息列表","menuJump":"列表","tableName":"dongmanxinxi"}],"menu":"动漫信息模块"}],"hasBackLogin":"否","hasBackRegister":"否","hasFrontLogin":"是","hasFrontRegister":"是","roleName":"用户","tableName":"yonghu"}],
			baseUrl: '',
			carouselList: [],
			menuList: [],
			form: {
				ask: '',
				userid: localStorage.getItem('userid')
			},
			headportrait: localStorage.getItem('headportrait')?localStorage.getItem('headportrait'):'',
			Token: localStorage.getItem('Token'),
            username: localStorage.getItem('username'),
            notAdmin: localStorage.getItem('sessionTable')!='"users"',
			timer: '',
			iconArr: [
				'el-icon-star-off',
				'el-icon-goods',
				'el-icon-warning',
				'el-icon-question',
				'el-icon-info',
				'el-icon-help',
				'el-icon-picture-outline-round',
				'el-icon-camera-solid',
				'el-icon-video-camera-solid',
				'el-icon-video-camera',
				'el-icon-bell',
				'el-icon-s-cooperation',
				'el-icon-s-order',
				'el-icon-s-platform',
				'el-icon-s-operation',
				'el-icon-s-promotion',
				'el-icon-s-release',
				'el-icon-s-ticket',
				'el-icon-s-management',
				'el-icon-s-open',
				'el-icon-s-shop',
				'el-icon-s-marketing',
				'el-icon-s-flag',
				'el-icon-s-comment',
				'el-icon-s-finance',
				'el-icon-s-claim',
				'el-icon-s-opportunity',
				'el-icon-s-data',
				'el-icon-s-check'
			],
			bottomContent: '',
		}
    },
    created() {
		this.baseUrl = this.$config.baseUrl;
		this.menuList = this.$config.indexNav;
		this.getCarousel();
        if(localStorage.getItem('Token') && localStorage.getItem('Token')!=null) {
			this.getSession()
        }
    },
    mounted() {
        this.activeIndex = localStorage.getItem('keyPath') || '0';


		// banner
		setTimeout(()=>{
			if (this.carouselList && this.carouselList.length > 0) {
				const swiper = new Swiper(".mySwiper3", {
					navigation: {
						nextEl: ".swiper-button-next",
						prevEl: ".swiper-button-prev"
					},
					pagination: {
						el: ".swiper-pagination",
						clickable: true
					},
					autoplay: {
						delay: 2500,
						disableOnInteraction: false
					},
					effect: "fade",
					speed: 1000
				});
				console.log('轮播图初始化成功:', swiper);
				console.log('轮播图数据:', this.carouselList);
			} else {
				console.log('轮播图数据为空，无法初始化');
			}
		}, 2000)

    },
    computed: {
		activeMenu() {
			const route = this.$route
			const {
				meta,
				path
			} = route
			// if st path, the sidebar will highlight the path you sete
			if (meta.activeMenu) {
				return meta.activeMenu
			}
			return path
		},
    },
    watch: {
        $route(newValue) {
            let that = this
            let url = window.location.href
            let arr = url.split('#')
            for (let x in this.menuList) {
                if (newValue.path == this.menuList[x].url) {
                    this.activeIndex = x
                }
            }
            this.Token = localStorage.getItem('Token')
            // window.scrollTo( 0, 100 )
        },
		headportrait(){
			this.$forceUpdate()
		},
    },
    methods: {

		getSession() {
			this.$http.get(`${localStorage.getItem('UserTableName')}/session`, {emulateJSON: true}).then(res => {
				if (res.data.code == 0) {
					localStorage.setItem('sessionForm',JSON.stringify(res.data.data))
					localStorage.setItem('userid', res.data.data.id);
					if(res.data.data.vip) {
						localStorage.setItem('vip', res.data.data.vip);
					}
					if(res.data.data.touxiang) {
						this.headportrait = res.data.data.touxiang
						localStorage.setItem('headportrait', res.data.data.touxiang);
					} else if(res.data.data.headportrait) {
						this.headportrait = res.data.data.headportrait
						localStorage.setItem('headportrait', res.data.data.headportrait);
					}
				}
			});
		},
        handleSelect(keyPath) {
            if (keyPath) {
                localStorage.setItem('keyPath', keyPath)
            }
        },
		toLogin() {
		  this.$router.push('/login');
		},
        logout() {
            localStorage.clear();
            Vue.http.headers.common['Token'] = "";
            this.$router.push('/index/home');
            this.activeIndex = '0'
            localStorage.setItem('keyPath', this.activeIndex)
            this.Token = ''
            this.$forceUpdate()
            this.$message({
                message: '登出成功',
                type: 'success',
                duration: 1000,
            });
        },
		getCarousel() {
			this.$http.get('config/list', {params: { page: 1, limit: 3 }}).then(res => {
				if (res.data.code == 0) {
					this.carouselList = res.data.data.list;
				}
			});
		},
		// 轮播图跳转
		carouselClick(url) {
			if (url) {
				if (url.indexOf('https') != -1) {
					window.open(url)
				} else {
					this.$router.push(url)
				}
			}
		},
		goBackend() {
			window.open(`${this.$config.baseUrl}admin/dist/index.html`, "_blank");
		},
		goMenu(path) {
            this.$router.push(path);
		},
    }
}
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
	.menu-preview {
	  .el-scrollbar {
	    height: 100%;
	  
	    & ::v-deep  .scrollbar-wrapper-vertical {
	      overflow-x: hidden;
	    }
	  
	    & ::v-deep  .scrollbar-wrapper-horizontal {
	      overflow-y: hidden;
	  
	      .el-scrollbar__view {
	        white-space: nowrap;
	      }
	    }
	  }
	}
	
	
	.menu-preview .el-menu-horizontal-demo .el-menu-item.home {
				cursor: pointer;
				padding: 0;
				margin: 0;
				color: #fff;
				white-space: pre-wrap;
				background: none;
				display: flex;
				font-size: 18px;
				line-height: 50px;
				position: relative;
				list-style: none;
				height: 50px;
			}
	
	.menu-preview .el-menu-horizontal-demo .el-menu-item.home:hover {
				color: #fff;
				background: #000;
				border-color: #f95927;
				border-width: 0 0 0px;
				border-style: solid;
			}
	
	.menu-preview .el-menu-horizontal-demo .el-menu-item.home.is-active {
				color: #fff;
				background: #ff3d00;
				border-color: #f95927;
				border-width: 0 0 0px;
				border-style: solid;
			}
	
	.menu-preview .el-menu-horizontal-demo .el-menu-item.user {
				cursor: pointer;
				border: 0;
				padding: 0 20px;
				color: #333;
				white-space: nowrap;
				display: none;
				font-size: 16px;
				line-height: 30px;
				background: none;
				align-items: center;
				position: relative;
				list-style: none;
				height: 30px;
				order: 3;
			}
	
	.menu-preview .el-menu-horizontal-demo .el-menu-item.user:hover {
				color: #f95927;
				border-color: #f95927;
				border-width: 0 0 2px;
				border-style: solid;
			}
	
	.menu-preview .el-menu-horizontal-demo .el-menu-item.user.is-active {
				color: #f95927;
				border-color: #f95927;
				border-width: 0 0 2px;
				border-style: solid;
			}
	
	.menu-preview .el-menu-horizontal-demo .el-menu-item.service {
				cursor: pointer;
				border: 0;
				padding: 0;
				color: #fff;
				white-space: nowrap;
				display: flex;
				font-size: 18px;
				line-height: 50px;
				background: none;
				align-items: center;
				position: relative;
				list-style: none;
				height: 50px;
				order: 4;
			}
	
	.menu-preview .el-menu-horizontal-demo .el-menu-item.service:hover {
				color: #fff;
				background: #000;
				border-color: #f95927;
				border-width: 0 0 0px;
				border-style: solid;
			}
	
	.menu-preview .el-menu-horizontal-demo .el-menu-item.service.is-active {
				color: #fff;
				background: #ff3d00;
				border-color: #f95927;
				border-width: 0 0 0px;
				border-style: solid;
			}
	
	.menu-preview .el-menu-horizontal-demo .el-menu-item.shop {
				cursor: pointer;
				border: 0;
				padding: 0 20px;
				color: #fff;
				white-space: nowrap;
				display: none;
				font-size: 16px;
				line-height: 30px;
				background: none;
				align-items: center;
				list-style: none;
				height: 30px;
				order: 5;
			}
	
	.menu-preview .el-menu-horizontal-demo .el-menu-item.shop:hover {
				color: #fff;
				border-color: #f95927;
				border-width: 0 0 0px;
				border-style: solid;
			}
	
	.menu-preview .el-menu-horizontal-demo .el-menu-item.shop.is-active {
				color: #fff;
				border-color: #f95927;
				border-width: 0 0 0px;
				border-style: solid;
			}
	
	.menu-preview .el-menu-horizontal-demo .el-menu-item.back {
				cursor: pointer;
				border: 0;
				padding: 0 20px;
				color: #333;
				white-space: nowrap;
				display: none;
				font-size: 16px;
				line-height: 30px;
				background: none;
				align-items: center;
				position: relative;
				list-style: none;
				height: 30px;
				order: 6;
			}
	
	.menu-preview .el-menu-horizontal-demo .el-menu-item.back:hover {
				color: #f95927;
				border-color: #f95927;
				border-width: 0 0 2px;
				border-style: solid;
			}
	
	.menu-preview .el-menu-horizontal-demo .el-menu-item.back.is-active {
				color: #f95927;
				border-color: #f95927;
				border-width: 0 0 2px;
				border-style: solid;
			}
	
	.menu-preview .el-menu-horizontal-demo .el-menu-item.item {
				cursor: pointer;
				padding: 0;
				margin: 0;
				color: #fff;
				white-space: nowrap;
				display: flex;
				font-size: 18px;
				border-color: #ddd;
				line-height: 50px;
				background: none;
				justify-content: center;
				border-width: 0 0px 0 0;
				align-items: center;
				position: relative;
				border-style: solid;
				list-style: none;
				text-align: center;
				height: 50px;
			}
	
	.menu-preview .el-menu-horizontal-demo .el-menu-item.item:hover {
				color: #fff;
				background: #000;
				border-color: #f95927;
				border-width: 0 0 0px;
				border-style: solid;
			}
	
	.menu-preview .el-menu-horizontal-demo .el-menu-item.item.is-active {
				color: #fff;
				background: #ff3d00;
				border-color: #f95927;
				border-width: 0 0 0px;
				border-style: solid;
			}
	
	.banner-preview {
	  .el-carousel ::v-deep  .el-carousel__indicator button {
	    width: 0;
	    height: 0;
	    display: none;
	  }
	}
	
	.banner-preview .el-carousel ::v-deep  .el-carousel__container .el-carousel__arrow--left {
		width: 36px;
		font-size: 12px;
		height: 36px;
	}
	
	.banner-preview .el-carousel ::v-deep  .el-carousel__container .el-carousel__arrow--left:hover {
		background: red;
	}
	
	.banner-preview .el-carousel ::v-deep  .el-carousel__container .el-carousel__arrow--right {
		width: 36px;
		font-size: 12px;
		height: 36px;
	}
	
	.banner-preview .el-carousel ::v-deep  .el-carousel__container .el-carousel__arrow--right:hover {
		background: red;
	}

	.banner-preview .el-carousel ::v-deep  .el-carousel__indicators {
		padding: 0;
		margin: 0;
		z-index: 2;
		position: absolute;
		list-style: none;
	}
	
	.banner-preview .el-carousel ::v-deep  .el-carousel__indicators li {
		padding: 0;
		margin: 0 4px;
		background: #fff;
		display: inline-block;
		width: 12px;
		opacity: 0.4;
		transition: 0.3s;
		height: 12px;
	}
	
	.banner-preview .el-carousel ::v-deep  .el-carousel__indicators li:hover {
		padding: 0;
		margin: 0 4px;
		background: #fff;
		display: inline-block;
		width: 24px;
		opacity: 0.7;
		height: 12px;
	}
	
	.banner-preview .el-carousel ::v-deep  .el-carousel__indicators li.is-active {
		padding: 0;
		margin: 0 4px;
		background: #fff;
		display: inline-block;
		width: 24px;
		opacity: 1;
		height: 12px;
	}

    .chat-content {
        padding-bottom: 20px;
        width: 100%;
        margin-bottom: 10px;
        max-height: 300px;
        height: 300px;
        overflow-y: scroll;
        border: 1px solid #eeeeee;
        background: #fff;

        .left-content {
            float: left;
            margin-bottom: 10px;
            padding: 10px;
            max-width: 80%;
        }

        .right-content {
            float: right;
            margin-bottom: 10px;
            padding: 10px;
            max-width: 80%;
        }
    }

    .clear-float {
        clear: both;
    }


	.swiper3 .swiper-button-prev:after {
      display:none;
    }
    .swiper3 .swiper-button-next:after {
      display:none;
    }
	.main-containers .swiper3 .swiper-pagination ::v-deep  span.swiper-pagination-bullet {
				border-radius: 100%;
				margin: 0 4px;
				background: #000;
				display: inline-block;
				width: 14px;
				opacity: .2;
				height: 14px;
			}
	
	.main-containers .swiper3 .swiper-pagination ::v-deep  span.swiper-pagination-bullet:hover {
				background: #e70012;
				opacity: 1;
			}
	
	.main-containers .swiper3 .swiper-pagination ::v-deep  span.swiper-pagination-bullet.swiper-pagination-bullet-active {
				background: #e70012;
				opacity: 1;
			}
	
	// -------- search --------
	.main-containers .search .select ::v-deep  .el-input__inner {
				border-radius: 20px 0 0 20px;
				padding: 0 30px 0 10px;
				color: #666;
				width: 150px;
				font-size: 14px;
				border-color: #ddd;
				border-width: 1px 0 1px 1px;
				border-style: solid;
				height: 40px;
			}
	
	.main-containers .search .input ::v-deep  .el-input__inner {
				border: 1px solid #ddd;
				border-radius: 0px;
				padding: 0 10px;
				color: #666;
				width: 250px;
				font-size: 14px;
				height: 40px;
			}
	// -------- search --------
	
	.main-containers .btn-service {
				border: 0;
				padding: 0 8px;
				margin: 0 10px;
				color: #fff;
				background: none;
				display: none;
				width: auto;
				font-size: 14px;
				line-height: 30px;
				height: 30px;
			}
	
	.main-containers .btn-service:hover {
			}
	
	.main-containers .btn-shop {
				border: 0;
				padding: 0 8px;
				margin: 0 10px;
				color: inherit;
				background: none;
				width: auto;
				font-size: 14px;
				line-height: 30px;
				height: 30px;
			}
	
	.main-containers .btn-shop:hover {
		}

	/* 动画定义 */
	@keyframes fadeInUp {
		from {
			opacity: 0;
			transform: translateY(30px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}
</style>
