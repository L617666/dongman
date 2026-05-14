<template>
<div>
	<div class="container front-login-page" :style='{"minHeight":"100vh","alignItems":"center","background":"url(http://codegen.caihongy.cn/20231014/825464b6febd4bf2946d4b4b656195e3.jpg)","display":"flex","width":"100%","backgroundSize":"cover","backgroundPosition":"center center","backgroundRepeat":"no-repeat","justifyContent":"center"}'>
		<div class="front-login-visual">
			<div class="front-login-badge">ACG COMMUNITY</div>
			<div class="front-login-heading">动漫交流平台</div>
			<div class="front-login-subtitle">发现作品、订阅更新、分享你的动漫热爱</div>
		</div>
		<el-form class="front-login-card" ref="loginForm" :model="loginForm" :style='{"minHeight":"600px","padding":"80px 40px 30px 0","boxShadow":"0px 26px 26px -30px #999","margin":"100px auto","borderRadius":"12px","alignItems":"center","flexWrap":"wrap","background":"radial-gradient(circle, rgba(245,245,245,1) 0%, rgba(255,255,255,1) 50%, rgba(245,245,245,1) 100%)","display":"flex","width":"35vw","position":"relative","height":"auto"}' :rules="rules">
			<div v-if="false" :style='{"width":"100%","margin":"0 0 10px 0","lineHeight":"44px","fontSize":"18px","color":"#333","textAlign":"center"}'>USER / LOGIN</div>
			<div v-if="true" :style='{"margin":"0 auto 10px","color":"#333","top":"-100px","textAlign":"center","width":"100%","letterSpacing":"2px","lineHeight":"44px","fontSize":"36px","position":"absolute","fontWeight":"500"}'>动漫交流平台</div>
			<el-form-item v-if="loginType==1" class="list-item" :style='{"width":"80%","margin":"0 auto 30px"}' prop="username">
				<div v-if="true" :style='{"color":"#333","textAlign":"right","background":"none","display":"inline-block","width":"auto","lineHeight":"36px","fontSize":"14px","minWidth":"80px"}'>账号：</div>
				<input :style='{"padding":"0 10px","borderColor":"#ddd","color":"#666","borderRadius":"4px","borderWidth":"1px","width":"calc(100% - 80px)","fontSize":"14px","borderStyle":"solid","height":"40px"}' v-model="loginForm.username" placeholder="请输入账户">
			</el-form-item>
			<el-form-item v-if="loginType==1" class="list-item" :style='{"width":"80%","margin":"0 auto 30px"}' prop="password">
				<div v-if="true" :style='{"color":"#333","textAlign":"right","background":"none","display":"inline-block","width":"auto","lineHeight":"36px","fontSize":"14px","minWidth":"80px"}'>密码：</div>
				<input :style='{"padding":"0 10px","borderColor":"#ddd","color":"#666","borderRadius":"4px","borderWidth":"1px","width":"calc(100% - 80px)","fontSize":"14px","borderStyle":"solid","height":"40px"}' v-model="loginForm.password" placeholder="请输入密码" type="password">
			</el-form-item>

			<el-form-item v-if="roles.length>1" class="list-type" :style='{"width":"80%","margin":"20px auto"}' prop="role">
				<el-radio v-model="loginForm.tableName" :label="item.tableName" v-for="(item, index) in roles" :key="index" @change.native="getCurrentRow(item)">{{item.roleName}}</el-radio>
			</el-form-item>

			
			<el-form-item :style='{"width":"80%","margin":"20px auto"}'>
				<el-button v-if="loginType==1" :style='{"border":"0","cursor":"pointer","padding":"0 24px","boxShadow":"0px 0px 0px #075c06","margin":"0 0 0 80px","color":"#fff","display":"inline-block","letterSpacing":"4px","outline":"none","borderRadius":"4px","background":"#ff3d00","width":"calc(100% - 80px)","fontSize":"16px","height":"44px"}' @click="submitForm('loginForm')">登录</el-button>
				<el-button v-if="loginType==1" :style='{"border":"0","cursor":"pointer","padding":"0 24px","boxShadow":"0px 0px 0px #075c06","margin":"0 5px","color":"#333","textAlign":"right","display":"none","letterSpacing":"4px","outline":"none","borderRadius":"4px","background":"none","width":"auto","fontSize":"14px","height":"40px"}' @click="resetForm('loginForm')">重置</el-button>
			</el-form-item>
			<div class="front-login-actions" :style='{"width":"80%","padding":"0 0 0 80px","margin":"20px auto","background":"none"}'>
			<router-link class="front-register-link" :style='{"cursor":"pointer","border":"1px solid #ffffff50","padding":"0px","margin":"0 5px 0 0","color":"#333","borderRadius":"0px","background":"none","fontSize":"14px","textDecoration":"none"}' :to="{path: '/register', query: {role: 'yonghu',pageFlag:'register'}}">立即注册</router-link>
			<router-link class="front-forgot-link" :style='{"cursor":"pointer","margin":"0px 0 0","color":"#666","textAlign":"right","background":"none","display":"block","width":"100%","fontSize":"14px","textDecoration":"none"}' :to="{path: '/register', query: {pageFlag:'security1'}}">忘记密码?</router-link>
			</div>
			<div class="idea1" :style='{"top":"-19px","left":"0","background":"url() no-repeat center top","display":"none","width":"40vw","position":"absolute","height":"66px"}'></div>
			<div class="idea2" :style='{"width":"100%","background":"blue","display":"none","height":"40px"}'></div>
		</el-form>
    </div>
</div>
</template>

<script>
import menu from '@/config/menu'
export default {
	//数据集合
	data() {
		return {
            baseUrl: this.$config.baseUrl,
            loginType: 1,
			roleMenus: [],
			loginForm: {
				username: '',
				password: '',
				tableName: '',
				code: '',
			},
			role: '',
            roles: [],
			rules: {
				username: [
					{ required: true, message: '请输入账户', trigger: 'blur' }
				],
				password: [
					{ required: true, message: '请输入密码', trigger: 'blur' }
				]
			},
			codes: [{
				num: 1,
				color: '#000',
				rotate: '10deg',
				size: '16px'
			}, {
				num: 2,
				color: '#000',
				rotate: '10deg',
				size: '16px'
			}, {
				num: 3,
				color: '#000',
				rotate: '10deg',
				size: '16px'
			}, {
				num: 4,
				color: '#000',
				rotate: '10deg',
				size: '16px'
			}],
			flag: false,
			verifyCheck2: false,
		}
	},
  components: {
  },
	created() {
		this.roleMenus = menu.list()
		for(let item in this.roleMenus) {
		    if(this.roleMenus[item].hasFrontLogin=='是') {
		        this.roles.push(this.roleMenus[item]);
		    }
		}
		
	},
	mounted() {
	},
    //方法集合
    methods: {
		randomString() {
			var len = 4;
			var chars = [
			  'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k',
			  'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v',
			  'w', 'x', 'y', 'z', 'A', 'B', 'C', 'D', 'E', 'F', 'G',
			  'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R',
			  'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', '0', '1', '2',
			  '3', '4', '5', '6', '7', '8', '9'
			]
			var colors = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'a', 'b', 'c', 'd', 'e', 'f']
			var sizes = ['14', '15', '16', '17', '18']
			
			var output = []
			for (var i = 0; i < len; i++) {
			  // 随机验证码
			  var key = Math.floor(Math.random() * chars.length)
			  this.codes[i].num = chars[key]
			  // 随机验证码颜色
			  var code = '#'
			  for (var j = 0; j < 6; j++) {
			    var key = Math.floor(Math.random() * colors.length)
			    code += colors[key]
			  }
			  this.codes[i].color = code
			  // 随机验证码方向
			  var rotate = Math.floor(Math.random() * 45)
			  var plus = Math.floor(Math.random() * 2)
			  if (plus == 1) rotate = '-' + rotate
			  this.codes[i].rotate = 'rotate(' + rotate + 'deg)'
			  // 随机验证码字体大小
			  var size = Math.floor(Math.random() * sizes.length)
			  this.codes[i].size = sizes[size] + 'px'
			}
		},
      getCurrentRow(row) {
        this.role = row.roleName;
      },
      submitForm(formName) {
        if (this.roles.length!=1) {
            if (!this.role) {
                this.$message.error("请选择登录用户类型");
                return false;
            }
        } else {
            this.role = this.roles[0].roleName;
            this.loginForm.tableName = this.roles[0].tableName;
        }

		this.loginPost(formName)
      },
      resetForm(formName) {
        this.$refs[formName].resetFields();
      },
	  loginPost(formName) {
		this.$refs[formName].validate((valid) => {
		  if (valid) {
		    this.$http.get(`${this.loginForm.tableName}/login`, {params: this.loginForm}).then(res => {
		      if (res.data.code === 0) {
		        localStorage.setItem('Token', res.data.token);
		        localStorage.setItem('UserTableName', this.loginForm.tableName);
		        localStorage.setItem('username', this.loginForm.username);
		        localStorage.setItem('adminName', this.loginForm.username);
		        localStorage.setItem('sessionTable', this.loginForm.tableName);
		        localStorage.setItem('role', this.role);
		        localStorage.setItem('keyPath', 0);
		        this.$router.push('/');
		        this.$message({
		          message: '登录成功',
		          type: 'success',
		          duration: 1500,
		        });
		      } else {
		        this.$message.error(res.data.msg);
		      }
		    });
		  } else {
		    return false;
		  }
		});
	  },
    }
  }
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
	.container {
		position: relative;
		background: url(http://codegen.caihongy.cn/20231014/825464b6febd4bf2946d4b4b656195e3.jpg);
		
		.el-form-item {
		  & ::v-deep  .el-form-item__content {
		    width: 100%;
		  }
		}
		
		.list-item ::v-deep  .el-form-item__content {
			display: flex;
			width: auto;
		}

		.list-code ::v-deep  .el-form-item__content {
			display: flex;
			width: 100%;
			justify-content: space-between;
		}

		.list-type ::v-deep  .el-form-item__content {
			padding: 0 0 0 80px;
			margin: 0;
			display: block;
		}

		.list-btn ::v-deep  .el-form-item__content {
			display: flex;
			flex-wrap: wrap;
			text-align: center;
		}
		
		.list-item ::v-deep  .el-input .el-input__inner {
			border-radius: 4px;
			padding: 0 10px;
			color: #666;
			width: calc(100% - 80px);
			font-size: 14px;
			border-color: #ddd;
			border-width: 1px;
			border-style: solid;
			height: 40px;
		}
		
		.list-code ::v-deep  .el-input .el-input__inner {
			padding: 0 10px;
			color: #666;
			display: inline-block;
			vertical-align: middle;
			font-size: 14px;
			border-color: #ddd;
			border-radius: 4px;
			outline: none;
			flex: 1;
			width: calc(100% - 110px);
			border-width: 1px;
			border-style: solid;
			height: 40px;
		}

		.list-type ::v-deep  .el-radio__input .el-radio__inner {
			background: rgba(53, 53, 53, 0);
			border-color: #666666;
		}
		.list-type ::v-deep  .el-radio__input.is-checked .el-radio__inner {
			background: #25b464;
			border-color: #25b464;
		}
		.list-type ::v-deep  .el-radio__label {
			color: #666666;
			font-size: 14px;
		}
		.list-type ::v-deep  .el-radio__input.is-checked+.el-radio__label {
			color: #25b464;
			font-size: 14px;
		}

		&.front-login-page {
			padding: 48px 7vw;
			overflow: hidden;
			gap: min(7vw, 84px);
			background: #faf9f8 !important;
			justify-content: center !important;
		}

		&.front-login-page::before {
			content: "";
			position: absolute;
			inset: 0;
			background:
				linear-gradient(115deg, rgba(250, 249, 248, 0.96) 0%, rgba(250, 249, 248, 0.9) 48%, rgba(219, 234, 254, 0.82) 100%),
				url(http://codegen.caihongy.cn/20231014/825464b6febd4bf2946d4b4b656195e3.jpg) center / cover no-repeat;
			z-index: 0;
		}

		.front-login-visual {
			position: relative;
			z-index: 1;
			width: min(46vw, 560px);
			min-height: 430px;
			padding: 56px;
			border: 1px solid rgba(255, 255, 255, 0.78);
			border-radius: 16px;
			background: rgba(255, 255, 255, 0.56);
			box-shadow: 0 24px 70px rgba(15, 23, 42, 0.12);
			backdrop-filter: blur(18px);
			display: flex;
			flex-direction: column;
			justify-content: center;
		}

		.front-login-visual::after {
			content: "";
			position: absolute;
			right: 36px;
			bottom: 34px;
			width: 132px;
			height: 132px;
			border-radius: 16px;
			background:
				linear-gradient(135deg, rgba(59, 130, 246, 0.9), rgba(37, 99, 235, 0.92)),
				url(http://codegen.caihongy.cn/20231014/825464b6febd4bf2946d4b4b656195e3.jpg) center / cover no-repeat;
			box-shadow: 0 18px 40px rgba(37, 99, 235, 0.25);
		}

		.front-login-badge {
			width: fit-content;
			margin-bottom: 22px;
			padding: 8px 16px;
			border: 1px solid #bfdbfe;
			border-radius: 999px;
			color: #2563eb;
			background: #eff6ff;
			font-size: 13px;
			font-weight: 800;
			letter-spacing: 0;
		}

		.front-login-heading {
			max-width: 420px;
			color: #0f172a;
			font-size: 44px;
			line-height: 1.15;
			font-weight: 900;
			letter-spacing: 0;
		}

		.front-login-subtitle {
			max-width: 390px;
			margin-top: 18px;
			color: #475569;
			font-size: 17px;
			line-height: 1.8;
		}

		.front-login-card {
			position: relative !important;
			z-index: 1;
			width: min(430px, 100%) !important;
			min-height: auto !important;
			margin: 0 !important;
			padding: 44px 40px 34px !important;
			border: 1px solid rgba(226, 232, 240, 0.9) !important;
			border-radius: 16px !important;
			background: rgba(255, 255, 255, 0.94) !important;
			box-shadow: 0 28px 70px rgba(15, 23, 42, 0.16) !important;
			backdrop-filter: blur(16px);
			display: block !important;
		}

		.front-login-card > div[style*="fontSize\":\"36px"] {
			position: static !important;
			margin: 0 0 34px !important;
			color: #0f172a !important;
			font-size: 28px !important;
			line-height: 1.25 !important;
			font-weight: 900 !important;
			letter-spacing: 0 !important;
			text-align: left !important;
		}

		.front-login-card .list-item {
			width: 100% !important;
			margin: 0 0 18px !important;
		}

		.front-login-card .list-item ::v-deep .el-form-item__content {
			display: block !important;
		}

		.front-login-card .list-item div {
			display: block !important;
			min-width: 0 !important;
			width: 100% !important;
			margin-bottom: 8px;
			color: #334155 !important;
			line-height: 22px !important;
			text-align: left !important;
			font-weight: 700;
		}

		.front-login-card input {
			width: 100% !important;
			height: 46px !important;
			padding: 0 16px !important;
			border: 1px solid #d1d5db !important;
			border-radius: 12px !important;
			background: #fff !important;
			color: #111827 !important;
			font-size: 15px !important;
			outline: none;
			transition: border-color 0.2s ease, box-shadow 0.2s ease;
		}

		.front-login-card input:focus {
			border-color: #3b82f6 !important;
			box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.16);
		}

		.front-login-card .list-type {
			width: 100% !important;
			margin: 8px 0 22px !important;
			padding: 12px 14px;
			border-radius: 14px;
			background: #f8fafc;
		}

		.front-login-card .list-type ::v-deep .el-form-item__content {
			padding: 0 !important;
		}

		.front-login-card .list-type ::v-deep .el-radio {
			margin: 6px 18px 6px 0;
		}

		.front-login-card .list-type ::v-deep .el-radio__input .el-radio__inner {
			border-color: #93c5fd;
			background: #fff;
		}

		.front-login-card .list-type ::v-deep .el-radio__input.is-checked .el-radio__inner {
			background: #3b82f6;
			border-color: #3b82f6;
		}

		.front-login-card .list-type ::v-deep .el-radio__label,
		.front-login-card .list-type ::v-deep .el-radio__input.is-checked + .el-radio__label {
			color: #334155;
			font-size: 14px;
			font-weight: 700;
		}

		.front-login-card .el-form-item:last-of-type {
			width: 100% !important;
			margin: 8px 0 0 !important;
		}

		.front-login-card .el-button {
			width: 100% !important;
			height: 46px !important;
			margin: 0 !important;
			border: 0 !important;
			border-radius: 30px !important;
			background: linear-gradient(135deg, #3b82f6, #2563eb) !important;
			box-shadow: 0 16px 30px rgba(37, 99, 235, 0.24) !important;
			color: #fff !important;
			font-size: 16px !important;
			font-weight: 800 !important;
			letter-spacing: 0 !important;
			transition: transform 0.2s ease, filter 0.2s ease;
		}

		.front-login-card .el-button:hover {
			filter: brightness(1.08);
			transform: translateY(-1px);
		}

		.front-login-card .front-login-actions {
			width: 100% !important;
			padding: 0 !important;
			margin: 22px 0 0 !important;
			display: flex;
			justify-content: space-between;
			align-items: center;
			gap: 12px;
		}

		.front-login-card a {
			color: #2563eb !important;
			font-size: 14px !important;
			font-weight: 700;
			text-decoration: none !important;
		}

		.front-login-card a:hover {
			color: #1d4ed8 !important;
		}

		.front-login-card .front-register-link {
			display: inline-flex !important;
			align-items: center;
			justify-content: center;
			min-width: 116px;
			height: 38px;
			padding: 0 18px !important;
			border: 1px solid #bfdbfe !important;
			border-radius: 30px !important;
			background: #eff6ff !important;
			color: #2563eb !important;
			box-shadow: 0 10px 20px rgba(37, 99, 235, 0.12);
		}

		.front-login-card .front-register-link:hover {
			background: linear-gradient(135deg, #3b82f6, #2563eb) !important;
			color: #fff !important;
		}

		.front-login-card .front-forgot-link {
			width: auto !important;
			color: #64748b !important;
			text-align: right !important;
		}

		@media (max-width: 980px) {
			&.front-login-page {
				padding: 32px 20px;
				flex-direction: column;
				gap: 24px;
			}

			.front-login-visual {
				width: min(100%, 430px);
				min-height: auto;
				padding: 30px;
			}

			.front-login-visual::after {
				display: none;
			}

			.front-login-heading {
				font-size: 32px;
			}
		}
	}

</style>
