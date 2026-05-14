<template>
  <div>
    <div class="container admin-login-page" :style='{"minHeight":"100vh","alignItems":"center","background":"url(http://codegen.caihongy.cn/20231128/5a94f436dc0b45ac9c63ac27350c72e9.webp)","display":"flex","width":"100%","backgroundSize":"cover","backgroundPosition":" center","backgroundRepeat":"no-repeat","justifyContent":"center"}'>
      <div class="admin-login-side">
        <div class="admin-login-mark">ADMIN</div>
        <div class="admin-login-title">后台管理中心</div>
        <div class="admin-login-desc">管理内容、用户与更新通知，保持平台有序运行</div>
      </div>
      <el-form class="admin-login-card" :style='{"padding":"40px 20px 20px","boxShadow":"0 1px 6px rgba(64, 158, 255, .8)","backdrop-filter":"blur(6px)","margin":"0","borderRadius":"10px","background":"rgba(255, 255, 255, 0.2)","width":"400px","position":"absolute","right":"5vw","height":"auto"}'>
        <div v-if="true" :style='{"margin":"0 0 10px 0","color":"#000","textAlign":"center","width":"100%","lineHeight":"44px","fontSize":"20px","fontWeight":"700"}' class="title-container">动漫交流平台</div>
        <div v-if="loginType==1" class="list-item" :style='{"width":"80%","margin":"20px auto","alignItems":"center","display":"flex"}'>
          <div v-if="true" class="lable" :style='{"width":"80px","lineHeight":"44px","fontSize":"14px","color":"#000"}'>用户名：</div>
          <input :style='{"border":"1px solid ","padding":"0 10px","color":"rgba(44, 55, 66, 0.9)","borderRadius":"4px","background":"transparent","width":"100%","fontSize":"14px","height":"44px"}' placeholder="请输入用户名" name="username" type="text" v-model="rulesForm.username">
        </div>
        <div v-if="loginType==1" class="list-item" :style='{"width":"80%","margin":"20px auto","alignItems":"center","display":"flex"}'>
          <div v-if="true" class="lable" :style='{"width":"80px","lineHeight":"44px","fontSize":"14px","color":"#000"}'>密码：</div>
          <input :style='{"border":"1px solid ","padding":"0 10px","color":"rgba(44, 55, 66, 0.9)","borderRadius":"4px","background":"transparent","width":"100%","fontSize":"14px","height":"44px"}' placeholder="请输入密码" name="password" type="password" v-model="rulesForm.password">
        </div>

        <div :style='{"width":"80%","textAlign":"center","margin":"20px auto"}' v-if="roles.length>1" prop="loginInRole" class="list-type">
          <el-radio v-for="item in roles" v-bind:key="item.roleName" v-model="rulesForm.role" :label="item.roleName">{{item.roleName}}</el-radio>
        </div>

		
        <div :style='{"row-gap":"10px","padding":"0 10%","margin":"20px auto","alignItems":"center","columnGap":"10px","flexWrap":"wrap","display":"flex","width":"100%","justifyContent":"center"}'>
          <el-button v-if="loginType==1" :style='{"border":"0","cursor":"pointer","padding":"0 24px","margin":"0","outline":"none","color":"#fff","borderRadius":"4px","background":"#385d86","width":"100%","fontSize":"14px","height":"44px"}' type="primary" @click="login()" class="loginInBt">登录</el-button>
        </div>
      </el-form>

    </div>
  </div>
</template>
<script>

import menu from "@/utils/menu";
export default {
  data() {
    return {
		verifyCheck2: false,
		flag: false,
      baseUrl:this.$base.url,
      loginType: 1,
      rulesForm: {
        username: "",
        password: "",
        role: "",
      },
      menus: [],
      roles: [],
      tableName: "",
    };
  },
  mounted() {
    let menus = menu.list();
    this.menus = menus;

    for (let i = 0; i < this.menus.length; i++) {
      if (this.menus[i].hasBackLogin=='是') {
        this.roles.push(this.menus[i])
      }
    }

  },
  created() {

  },
  destroyed() {
	    },
  components: {
  },
  methods: {

    //注册
    register(tableName){
		this.$storage.set("loginTable", tableName);
		this.$router.push({path:'/register',query:{pageFlag:'register'}})
    },
    // 登陆
    login() {

		if (!this.rulesForm.username) {
			this.$message.error("请输入用户名");
			return;
		}
		if (!this.rulesForm.password) {
			this.$message.error("请输入密码");
			return;
		}
		if(this.roles.length>1) {
			if (!this.rulesForm.role) {
				this.$message.error("请选择角色");
				return;
			}

			let menus = this.menus;
			for (let i = 0; i < menus.length; i++) {
				if (menus[i].roleName == this.rulesForm.role) {
					this.tableName = menus[i].tableName;
				}
			}
		} else {
			this.tableName = this.roles[0].tableName;
			this.rulesForm.role = this.roles[0].roleName;
		}
		
		this.loginPost()
    },
	loginPost() {
		this.$http({
			url: `${this.tableName}/login?username=${this.rulesForm.username}&password=${this.rulesForm.password}`,
			method: "post"
		}).then(({ data }) => {
			if (data && data.code === 0) {
				this.$storage.set("Token", data.token);
				this.$storage.set("role", this.rulesForm.role);
				this.$storage.set("sessionTable", this.tableName);
				this.$storage.set("adminName", this.rulesForm.username);
				this.$router.replace({ path: "/" });
			} else {
				this.$message.error(data.msg);
			}
		});
	},
  }
}
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  position: relative;
  background-repeat: no-repeat;
  background-position: center center;
  background-size: cover;
      background: url(http://codegen.caihongy.cn/20231128/5a94f436dc0b45ac9c63ac27350c72e9.webp);
        
  .list-item ::v-deep  .el-input .el-input__inner {
		border: 1px solid ;
		border-radius: 4px;
		padding: 0 10px;
		color: rgba(44, 55, 66, 0.9);
		background: transparent;
		width: 100%;
		font-size: 14px;
		height: 44px;
	  }
  
  .list-item.select ::v-deep  .el-select .el-input__inner {
		border: 1px solid rgba(64, 158, 255, 1);
		padding: 0 10px;
		box-shadow: 0 0 6px rgba(64, 158, 255, .5);
		outline: 1px solid #efefef;
		color: rgba(64, 158, 255, 1);
		width: 288px;
		font-size: 14px;
		outline-offset: 4px;
		height: 44px;
	  }
  
  .list-code ::v-deep  .el-input .el-input__inner {
  	  	border: 1px solid rgba(44, 55, 66, 0.9);
  	  	border-radius: 4px 0 0 4px;
  	  	padding: 0 10px;
  	  	outline: none;
  	  	color: rgba(44, 55, 66, 0.9);
  	  	background: transparent;
  	  	width: calc(100% - 80px);
  	  	font-size: 14px;
  	  	height: 44px;
  	  }

  .list-type ::v-deep  .el-radio__input .el-radio__inner {
		background: rgba(53, 53, 53, 0);
		border-color: rgba(44, 55, 66, 0.9);
	  }
  .list-type ::v-deep  .el-radio__input.is-checked .el-radio__inner {
        background: #385d86;
        border-color: #385d86;
      }
  .list-type ::v-deep  .el-radio__label {
		color: rgba(44, 55, 66, 0.9);
		font-size: 14px;
	  }
  .list-type ::v-deep  .el-radio__input.is-checked+.el-radio__label {
        color: #385d86;
        font-size: 14px;
      }

  &.admin-login-page {
    padding: 48px 7vw;
    overflow: hidden;
    gap: min(7vw, 92px);
    justify-content: center !important;
    background: #f1f5f9 !important;
  }

  &.admin-login-page::before {
    content: "";
    position: absolute;
    inset: 0;
    background:
      linear-gradient(110deg, #1e293b 0%, #1e293b 43%, rgba(241, 245, 249, 0.96) 43%, rgba(241, 245, 249, 0.96) 100%),
      url(http://codegen.caihongy.cn/20231128/5a94f436dc0b45ac9c63ac27350c72e9.webp) center / cover no-repeat;
    z-index: 0;
  }

  .admin-login-side {
    position: relative;
    z-index: 1;
    width: min(42vw, 520px);
    color: #fff;
  }

  .admin-login-side::before {
    content: "";
    display: block;
    width: 76px;
    height: 76px;
    margin-bottom: 28px;
    border-radius: 20px;
    background: linear-gradient(135deg, #38bdf8, #2563eb);
    box-shadow: 0 22px 50px rgba(37, 99, 235, 0.36);
  }

  .admin-login-mark {
    width: fit-content;
    margin-bottom: 20px;
    padding: 8px 16px;
    border: 1px solid rgba(147, 197, 253, 0.45);
    border-radius: 999px;
    color: #bfdbfe;
    background: rgba(15, 23, 42, 0.28);
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 0;
  }

  .admin-login-title {
    max-width: 430px;
    font-size: 44px;
    line-height: 1.15;
    font-weight: 900;
    letter-spacing: 0;
  }

  .admin-login-desc {
    max-width: 420px;
    margin-top: 18px;
    color: #cbd5e1;
    font-size: 17px;
    line-height: 1.8;
  }

  .admin-login-card {
    position: relative !important;
    right: auto !important;
    z-index: 1;
    width: min(420px, 100%) !important;
    margin: 0 !important;
    padding: 42px 38px 34px !important;
    border: 1px solid #e2e8f0 !important;
    border-radius: 16px !important;
    background: #fff !important;
    box-shadow: 0 28px 70px rgba(15, 23, 42, 0.18) !important;
    backdrop-filter: none !important;
  }

  .admin-login-card .title-container {
    margin: 0 0 30px !important;
    color: #0f172a !important;
    text-align: left !important;
    font-size: 28px !important;
    line-height: 1.25 !important;
    font-weight: 900 !important;
  }

  .admin-login-card .list-item {
    width: 100% !important;
    margin: 0 0 18px !important;
    display: block !important;
  }

  .admin-login-card .list-item .lable {
    width: 100% !important;
    margin-bottom: 8px;
    color: #334155 !important;
    line-height: 22px !important;
    font-weight: 700;
  }

  .admin-login-card input {
    width: 100% !important;
    height: 46px !important;
    padding: 0 16px !important;
    border: 1px solid #cbd5e1 !important;
    border-radius: 12px !important;
    background: #fff !important;
    color: #0f172a !important;
    font-size: 15px !important;
    outline: none;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }

  .admin-login-card input:focus {
    border-color: #3b82f6 !important;
    box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.15);
  }

  .admin-login-card .list-type {
    width: 100% !important;
    margin: 8px 0 22px !important;
    padding: 12px 14px;
    border-radius: 14px;
    background: #f8fafc;
    text-align: left !important;
  }

  .admin-login-card .list-type ::v-deep .el-radio {
    margin: 6px 18px 6px 0;
  }

  .admin-login-card .list-type ::v-deep .el-radio__input .el-radio__inner {
    border-color: #93c5fd;
    background: #fff;
  }

  .admin-login-card .list-type ::v-deep .el-radio__input.is-checked .el-radio__inner {
    border-color: #3b82f6;
    background: #3b82f6;
  }

  .admin-login-card .list-type ::v-deep .el-radio__label,
  .admin-login-card .list-type ::v-deep .el-radio__input.is-checked + .el-radio__label {
    color: #334155;
    font-size: 14px;
    font-weight: 700;
  }

  .admin-login-card > div[style*="row-gap"] {
    width: 100% !important;
    margin: 24px 0 0 !important;
    padding: 0 !important;
  }

  .admin-login-card .loginInBt {
    width: 100% !important;
    height: 46px !important;
    border: 0 !important;
    border-radius: 30px !important;
    background: linear-gradient(135deg, #3b82f6, #2563eb) !important;
    box-shadow: 0 16px 30px rgba(37, 99, 235, 0.24) !important;
    color: #fff !important;
    font-size: 16px !important;
    font-weight: 800 !important;
    transition: transform 0.2s ease, filter 0.2s ease;
  }

  .admin-login-card .loginInBt:hover {
    filter: brightness(1.08);
    transform: translateY(-1px);
  }

  @media (max-width: 940px) {
    &.admin-login-page {
      padding: 32px 20px;
      flex-direction: column;
      gap: 24px;
    }

    &.admin-login-page::before {
      background: linear-gradient(180deg, #1e293b 0%, #1e293b 38%, #f1f5f9 38%, #f1f5f9 100%);
    }

    .admin-login-side {
      width: min(100%, 420px);
    }

    .admin-login-side::before {
      width: 56px;
      height: 56px;
      margin-bottom: 18px;
      border-radius: 16px;
    }

    .admin-login-title {
      font-size: 32px;
    }
  }
}

</style>
