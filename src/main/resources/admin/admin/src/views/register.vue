<template>
	<div>
		<div class="container admin-register-page" :style='{"minHeight":"100vh","alignItems":"center","background":"url(/dongman/upload/donghua/banner-kehuan.jpg)","display":"flex","width":"100%","backgroundSize":"cover","backgroundPosition":"center center","backgroundRepeat":"no-repeat","justifyContent":"center"}'>
			<div class="admin-register-side">
				<div class="admin-register-mark">ADMIN</div>
				<div class="admin-register-title">创建平台账号</div>
				<div class="admin-register-desc">完善用户资料后即可进入动漫交流平台，参与订阅、收藏与社区互动。</div>
			</div>
			<el-form v-if="pageFlag=='register'" :style='{"padding":"20px","boxShadow":"0 1px 6px rgba(64, 158, 255, .8)","backdrop-filter":"blur(6px)","margin":"50px 0","borderRadius":"10px","background":"rgba(255, 255, 255, 0.3)","width":"600px","height":"auto"}' ref="rgsForm" class="rgs-form admin-register-card" :model="ruleForm" :rules="rules">
				<div v-if="true" :style='{"width":"100%","margin":"0 0 10px 0","lineHeight":"64px","fontSize":"30px","color":"#111","textAlign":"center"}' class="title">动漫交流平台注册</div>
				<el-form-item :style='{"width":"80%","padding":"0","margin":"0 auto 15px","height":"auto"}' class="list-item" v-if="tableName=='yonghu'">
					<div v-if="false" :style='{"width":"64px","lineHeight":"44px","fontSize":"14px","position":"relative","color":"rgba(64, 158, 255, 1)"}' class="lable" :class="changeRules('yonghuming')?'required':''">用户名：</div>
					<el-input  v-model="ruleForm.yonghuming"  autocomplete="off" placeholder="用户名"  type="text"  />
				</el-form-item>
				<el-form-item :style='{"width":"80%","padding":"0","margin":"0 auto 15px","height":"auto"}' class="list-item" v-if="tableName=='yonghu'">
					<div v-if="false" :style='{"width":"64px","lineHeight":"44px","fontSize":"14px","position":"relative","color":"rgba(64, 158, 255, 1)"}' class="lable" :class="changeRules('mima')?'required':''">密码：</div>
					<el-input  v-model="ruleForm.mima"  autocomplete="off" placeholder="密码"  type="password"  />
				</el-form-item>
				<el-form-item :style='{"width":"80%","padding":"0","margin":"0 auto 15px","height":"auto"}' class="list-item" v-if="tableName=='yonghu'">
					<div v-if="false" :style='{"width":"64px","lineHeight":"44px","fontSize":"14px","position":"relative","color":"rgba(64, 158, 255, 1)"}' class="lable" :class="changeRules('mima')?'required':''">确认密码：</div>
					<el-input  v-model="ruleForm.mima2" autocomplete="off" placeholder="确认密码" type="password" />
				</el-form-item>
				<el-form-item :style='{"width":"80%","padding":"0","margin":"0 auto 15px","height":"auto"}' class="list-item" v-if="tableName=='yonghu'">
					<div v-if="false" :style='{"width":"64px","lineHeight":"44px","fontSize":"14px","position":"relative","color":"rgba(64, 158, 255, 1)"}' class="lable" :class="changeRules('xingming')?'required':''">姓名：</div>
					<el-input  v-model="ruleForm.xingming"  autocomplete="off" placeholder="姓名"  type="text"  />
				</el-form-item>
				<el-form-item :style='{"width":"80%","padding":"0","margin":"0 auto 15px","height":"auto"}' class="list-item" v-if="tableName=='yonghu'">
					<div v-if="false" :style='{"width":"64px","lineHeight":"44px","fontSize":"14px","position":"relative","color":"rgba(64, 158, 255, 1)"}' class="lable" :class="changeRules('xingbie')?'required':''">性别：</div>
                    <el-select v-model="ruleForm.xingbie" placeholder="请选择性别" >
                        <el-option
                            v-for="(item,index) in yonghuxingbieOptions"
                            v-bind:key="index"
                            :label="item"
                            :value="item">
                        </el-option>
                    </el-select>
				</el-form-item>
				<el-form-item :style='{"width":"80%","padding":"0","margin":"0 auto 15px","height":"auto"}' class="list-item" v-if="tableName=='yonghu'">
					<div v-if="false" :style='{"width":"64px","lineHeight":"44px","fontSize":"14px","position":"relative","color":"rgba(64, 158, 255, 1)"}' class="lable" :class="changeRules('touxiang')?'required':''">头像：</div>
                    <file-upload
                        tip="点击上传头像"
                        action="file/upload"
                        :limit="3"
                        :multiple="true"
                        :fileUrls="ruleForm.touxiang?ruleForm.touxiang:''"
                        @change="yonghutouxiangUploadChange"
                    ></file-upload>
				</el-form-item>
				<el-form-item :style='{"width":"80%","padding":"0","margin":"0 auto 15px","height":"auto"}' class="list-item" v-if="tableName=='yonghu'">
					<div v-if="false" :style='{"width":"64px","lineHeight":"44px","fontSize":"14px","position":"relative","color":"rgba(64, 158, 255, 1)"}' class="lable" :class="changeRules('shouji')?'required':''">手机：</div>
					<el-input  v-model="ruleForm.shouji"  autocomplete="off" placeholder="手机"  type="text"  />
				</el-form-item>
				<el-form-item :style='{"width":"80%","padding":"0","margin":"0 auto 15px","height":"auto"}' class="list-item" v-if="tableName=='yonghu'">
					<div v-if="false" :style='{"width":"64px","lineHeight":"44px","fontSize":"14px","position":"relative","color":"rgba(64, 158, 255, 1)"}' class="lable" :class="changeRules('pquestion')?'required':''">密保问题：</div>
					<el-input  v-model="ruleForm.pquestion"  autocomplete="off" placeholder="密保问题"  type="text"  />
				</el-form-item>
				<el-form-item :style='{"width":"80%","padding":"0","margin":"0 auto 15px","height":"auto"}' class="list-item" v-if="tableName=='yonghu'">
					<div v-if="false" :style='{"width":"64px","lineHeight":"44px","fontSize":"14px","position":"relative","color":"rgba(64, 158, 255, 1)"}' class="lable" :class="changeRules('panswer')?'required':''">密保答案：</div>
					<el-input  v-model="ruleForm.panswer"  autocomplete="off" placeholder="密保答案"  type="text"  />
				</el-form-item>
				<button :style='{"border":"0","cursor":"pointer","padding":"0 10px","margin":"20px auto 5px","outline":"none","color":"#fff","borderRadius":"8px","background":"#385d86","display":"block","width":"80%","fontSize":"16px","height":"44px"}' type="button" class="r-btn" @click="login()">注册</button>
				<div :style='{"cursor":"pointer","padding":"0 10%","margin":"20px 0 0","color":"#ccc","textAlign":"center","display":"block","lineHeight":"2","fontSize":"16px","textDecoration":"underline"}' class="r-login" @click="close()">已有账号，直接登录</div>
			</el-form>
			
		</div>
	</div>
</template>

<script>
export default {
	data() {
		return {
			ruleForm: {
			},
			forgetForm: {},
            pageFlag : '',
			tableName:"",
			rules: {},
            yonghuxingbieOptions: [],
		};
	},
	mounted(){
		this.pageFlag = this.$route.query.pageFlag
		if(this.$route.query.pageFlag=='register'){
			
			let table = this.$storage.get("loginTable");
			this.tableName = table;
			if(this.tableName=='yonghu'){
				this.ruleForm = {
					yonghuming: '',
					mima: '',
					xingming: '',
					xingbie: '',
					touxiang: '',
					shouji: '',
					pquestion: '',
					panswer: '',
					status: '',
				}
			}
			if ('yonghu' == this.tableName) {
				this.rules.yonghuming = [{ required: true, message: '请输入用户名', trigger: 'blur' }]
			}
			if ('yonghu' == this.tableName) {
				this.rules.mima = [{ required: true, message: '请输入密码', trigger: 'blur' }]
			}
			if ('yonghu' == this.tableName) {
				this.rules.xingming = [{ required: true, message: '请输入姓名', trigger: 'blur' }]
			}
			this.yonghuxingbieOptions = "男,女".split(',')
		}
	},
	created() {
	},
	destroyed() {
		  	},
	methods: {
		changeRules(name){
			if(this.rules[name]){
				return true
			}
			return false
		},
		// 获取uuid
		getUUID () {
			return new Date().getTime();
		},
		close(){
			this.$router.push({ path: "/login" });
		},
        yonghutouxiangUploadChange(fileUrls) {
            this.ruleForm.touxiang = fileUrls;
        },

        // 多级联动参数


		// 注册
		login() {
			var url=this.tableName+"/register";
					if((!this.ruleForm.yonghuming) && `yonghu` == this.tableName){
						this.$message.error(`用户名不能为空`);
						return
					}
					if((!this.ruleForm.mima) && `yonghu` == this.tableName){
						this.$message.error(`密码不能为空`);
						return
					}
					if((this.ruleForm.mima!=this.ruleForm.mima2) && `yonghu` == this.tableName){
						this.$message.error(`两次密码输入不一致`);
						return
					}
					if((!this.ruleForm.xingming) && `yonghu` == this.tableName){
						this.$message.error(`姓名不能为空`);
						return
					}
            if(this.ruleForm.touxiang!=null) {
                this.ruleForm.touxiang = this.ruleForm.touxiang.replace(new RegExp(this.$base.url,"g"),"");
            }
					if(`yonghu` == this.tableName && this.ruleForm.shouji &&(!this.$validate.isMobile(this.ruleForm.shouji))){
						this.$message.error(`手机应输入手机格式`);
						return
					}
			this.$http({
				url: url,
				method: "post",
				data:this.ruleForm
			}).then(({ data }) => {
				if (data && data.code === 0) {
					this.$message({
						message: "注册成功",
						type: "success",
						duration: 1500,
						onClose: () => {
							this.$router.replace({ path: "/login" });
						}
					});
				} else {
					this.$message.error(data.msg);
				}
			});
		}
	}
};
</script>

<style lang="scss" scoped>
	.container {
	  position: relative;
	  background: url(/dongman/upload/donghua/banner-kehuan.jpg);

		.el-date-editor.el-input {
		  width: 100%;
		}
		
		.rgs-form .el-input ::v-deep  .el-input__inner {
						border: 1;
						border-radius: 8px;
						padding: 0 10px;
						outline: none;
						color: #000;
						background: transparent;
						width: 100%;
						font-size: 14px;
						height: 44px;
					}
		
		.rgs-form .el-select ::v-deep  .el-input__inner {
						border: 1;
						border-radius: 8px;
						padding: 0 10px;
						outline: none;
						color: #000;
						background: transparent;
						width: 288px;
						font-size: 14px;
						height: 44px;
					}
		
		.rgs-form .el-date-editor ::v-deep  .el-input__inner {
						border: 1;
						border-radius: 8px;
						padding: 0 10px 0 30px;
						outline: none;
						color: #000;
						background: transparent;
						width: 288px;
						font-size: 14px;
						height: 44px;
					}
		
		.rgs-form .el-date-editor ::v-deep  .el-input__inner {
						border: 1;
						border-radius: 8px;
						padding: 0 10px 0 30px;
						outline: none;
						color: #000;
						background: transparent;
						width: 288px;
						font-size: 14px;
						height: 44px;
					}
		
		.rgs-form ::v-deep  .el-upload--picture-card {
			background: transparent;
			border: 0;
			border-radius: 0;
			width: auto;
			height: auto;
			line-height: initial;
			vertical-align: middle;
		}
		
		.rgs-form ::v-deep  .upload .upload-img {
		  		  border: 1px dashed #385d86;
		  		  cursor: pointer;
		  		  border-radius: 8px;
		  		  color: #385d86;
		  		  width: 160px;
		  		  font-size: 32px;
		  		  line-height: 160px;
		  		  text-align: center;
		  		  height: 160px;
		  		}
		
		.rgs-form ::v-deep  .el-upload-list .el-upload-list__item {
		  		  border: 1px dashed #385d86;
		  		  cursor: pointer;
		  		  border-radius: 8px;
		  		  color: #385d86;
		  		  width: 160px;
		  		  font-size: 32px;
		  		  line-height: 160px;
		  		  text-align: center;
		  		  height: 160px;
		  		}
		
		.rgs-form ::v-deep  .el-upload .el-icon-plus {
		  		  border: 1px dashed #385d86;
		  		  cursor: pointer;
		  		  border-radius: 8px;
		  		  color: #385d86;
		  		  width: 160px;
		  		  font-size: 32px;
		  		  line-height: 160px;
		  		  text-align: center;
		  		  height: 160px;
		  		}

		&.admin-register-page {
			padding: 48px 7vw;
			overflow: hidden;
			gap: min(7vw, 92px);
			justify-content: center !important;
			background: #f1f5f9 !important;
		}

		&.admin-register-page::before {
			content: "";
			position: absolute;
			inset: 0;
			background:
				linear-gradient(110deg, #1e293b 0%, #1e293b 43%, rgba(241, 245, 249, 0.96) 43%, rgba(241, 245, 249, 0.96) 100%),
				url(/dongman/upload/donghua/banner-kehuan.jpg) center / cover no-repeat;
			z-index: 0;
		}

		.admin-register-side {
			position: relative;
			z-index: 1;
			width: min(42vw, 520px);
			color: #fff;
		}

		.admin-register-side::before {
			content: "";
			display: block;
			width: 76px;
			height: 76px;
			margin-bottom: 28px;
			border-radius: 20px;
			background: linear-gradient(135deg, #38bdf8, #2563eb);
			box-shadow: 0 22px 50px rgba(37, 99, 235, 0.36);
		}

		.admin-register-mark {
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

		.admin-register-title {
			max-width: 430px;
			font-size: 44px;
			line-height: 1.15;
			font-weight: 900;
			letter-spacing: 0;
		}

		.admin-register-desc {
			max-width: 420px;
			margin-top: 18px;
			color: #cbd5e1;
			font-size: 17px;
			line-height: 1.8;
		}

		.admin-register-card {
			position: relative !important;
			z-index: 1;
			width: min(460px, 100%) !important;
			max-height: calc(100vh - 96px);
			margin: 0 !important;
			padding: 42px 38px 34px !important;
			overflow-y: auto;
			border: 1px solid #e2e8f0 !important;
			border-radius: 16px !important;
			background: #fff !important;
			box-shadow: 0 28px 70px rgba(15, 23, 42, 0.18) !important;
			backdrop-filter: none !important;
		}

		.admin-register-card .title {
			margin: 0 0 30px !important;
			color: #0f172a !important;
			text-align: left !important;
			font-size: 28px !important;
			line-height: 1.25 !important;
			font-weight: 900 !important;
		}

		.admin-register-card .list-item {
			width: 100% !important;
			margin: 0 0 16px !important;
			padding: 0 !important;
		}

		.admin-register-card ::v-deep .el-form-item__content {
			display: block;
			width: 100%;
		}

		.admin-register-card .el-input,
		.admin-register-card .el-select {
			width: 100% !important;
		}

		.admin-register-card .el-input ::v-deep .el-input__inner,
		.admin-register-card .el-select ::v-deep .el-input__inner,
		.admin-register-card .el-date-editor ::v-deep .el-input__inner {
			width: 100% !important;
			min-width: 0 !important;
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

		.admin-register-card .el-input ::v-deep .el-input__inner:focus,
		.admin-register-card .el-select ::v-deep .el-input__inner:focus {
			border-color: #3b82f6 !important;
			box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.15);
		}

		.admin-register-card ::v-deep .upload .upload-img,
		.admin-register-card ::v-deep .el-upload-list .el-upload-list__item,
		.admin-register-card ::v-deep .el-upload .el-icon-plus {
			width: 124px !important;
			height: 78px !important;
			border: 1px dashed #93c5fd !important;
			border-radius: 12px !important;
			background: #f8fafc !important;
			color: #3b82f6 !important;
			font-size: 28px !important;
			line-height: 78px !important;
		}

		.admin-register-card .r-btn {
			width: 100% !important;
			height: 46px !important;
			margin: 22px 0 0 !important;
			border: 0 !important;
			border-radius: 30px !important;
			background: linear-gradient(135deg, #3b82f6, #2563eb) !important;
			box-shadow: 0 16px 30px rgba(37, 99, 235, 0.24) !important;
			color: #fff !important;
			font-size: 16px !important;
			font-weight: 800 !important;
			transition: transform 0.2s ease, filter 0.2s ease;
		}

		.admin-register-card .r-btn:hover {
			filter: brightness(1.08);
			transform: translateY(-1px);
		}

		.admin-register-card .r-login {
			width: auto !important;
			margin: 18px 0 0 !important;
			padding: 0 !important;
			color: #2563eb !important;
			text-align: left !important;
			font-size: 14px !important;
			font-weight: 700;
			text-decoration: none !important;
		}

		.admin-register-card .r-login:hover {
			color: #1d4ed8 !important;
		}

		@media (max-width: 940px) {
			&.admin-register-page {
				padding: 32px 20px;
				flex-direction: column;
				gap: 24px;
			}

			&.admin-register-page::before {
				background: linear-gradient(180deg, #1e293b 0%, #1e293b 38%, #f1f5f9 38%, #f1f5f9 100%);
			}

			.admin-register-side {
				width: min(100%, 420px);
			}

			.admin-register-side::before {
				width: 56px;
				height: 56px;
				margin-bottom: 18px;
				border-radius: 16px;
			}

			.admin-register-title {
				font-size: 32px;
			}

			.admin-register-card {
				max-height: none;
				overflow: visible;
			}
		}
	}
	.required {
		position: relative;
	}
	.required::after{
				color: red;
				left: -10px;
				position: absolute;
				content: "*";
			}
	.editor>.avatar-uploader {
		line-height: 0;
		height: 0;
	}
</style>
