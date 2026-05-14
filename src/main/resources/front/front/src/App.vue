<template>
  <router-view></router-view>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
  * {
	  box-sizing: border-box;
  }
  html, body{
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
  }
  [v-cloak]{
    display:none
  }
  .el-tabs__item {
    font-size: 18px;
  }
  .el-loading-spinner .el-loading-text {
    color: #4169E1;
  }
  .el-loading-spinner .path {
    stroke: #4169E1;
  }
  .el-breadcrumb {
    line-height: 60px;
    font-size: 18px;
  }

  .ql-editor {
    /*height: 500px;*/
  }
  .ql-snow .ql-tooltip[data-mode="link"]::before {
    content: "请输入链接地址:";
  }
  .ql-snow .ql-tooltip.ql-editing a.ql-action::after {
    border-right: 0px;
    content: "保存";
    padding-right: 0px;
  }
  .ql-snow .ql-tooltip[data-mode="video"]::before {
    content: "请输入视频地址:";
  }
  .ql-snow .ql-picker.ql-size .ql-picker-label::before,
  .ql-snow .ql-picker.ql-size .ql-picker-item::before {
    content: "14px";
  }
  .ql-snow .ql-picker.ql-size .ql-picker-label[data-value="small"]::before,
  .ql-snow .ql-picker.ql-size .ql-picker-item[data-value="small"]::before {
    content: "10px";
  }
  .ql-snow .ql-picker.ql-size .ql-picker-label[data-value="large"]::before,
  .ql-snow .ql-picker.ql-size .ql-picker-item[data-value="large"]::before {
    content: "18px";
  }
  .ql-snow .ql-picker.ql-size .ql-picker-label[data-value="huge"]::before,
  .ql-snow .ql-picker.ql-size .ql-picker-item[data-value="huge"]::before {
    content: "32px";
  }
  .ql-snow .ql-picker.ql-header .ql-picker-label::before,
  .ql-snow .ql-picker.ql-header .ql-picker-item::before {
    content: "文本";
  }
  .ql-snow .ql-picker.ql-header .ql-picker-label[data-value="1"]::before,
  .ql-snow .ql-picker.ql-header .ql-picker-item[data-value="1"]::before {
    content: "标题1";
  }
  .ql-snow .ql-picker.ql-header .ql-picker-label[data-value="2"]::before,
  .ql-snow .ql-picker.ql-header .ql-picker-item[data-value="2"]::before {
    content: "标题2";
  }
  .ql-snow .ql-picker.ql-header .ql-picker-label[data-value="3"]::before,
  .ql-snow .ql-picker.ql-header .ql-picker-item[data-value="3"]::before {
    content: "标题3";
  }
  .ql-snow .ql-picker.ql-header .ql-picker-label[data-value="4"]::before,
  .ql-snow .ql-picker.ql-header .ql-picker-item[data-value="4"]::before {
    content: "标题4";
  }
  .ql-snow .ql-picker.ql-header .ql-picker-label[data-value="5"]::before,
  .ql-snow .ql-picker.ql-header .ql-picker-item[data-value="5"]::before {
    content: "标题5";
  }
  .ql-snow .ql-picker.ql-header .ql-picker-label[data-value="6"]::before,
  .ql-snow .ql-picker.ql-header .ql-picker-item[data-value="6"]::before {
    content: "标题6";
  }
  .ql-snow .ql-picker.ql-font .ql-picker-label::before,
  .ql-snow .ql-picker.ql-font .ql-picker-item::before {
    content: "标准字体";
  }
  .ql-snow .ql-picker.ql-font .ql-picker-label[data-value="serif"]::before,
  .ql-snow .ql-picker.ql-font .ql-picker-item[data-value="serif"]::before {
    content: "衬线字体";
  }
  .ql-snow .ql-picker.ql-font .ql-picker-label[data-value="monospace"]::before,
  .ql-snow .ql-picker.ql-font .ql-picker-item[data-value="monospace"]::before {
    content: "等宽字体";
  }
  :root {
    --front-bg: #faf9f8;
    --front-card: #ffffff;
    --front-text: #1f2937;
    --front-muted: #64748b;
    --front-line: #e5e7eb;
    --front-blue: #3b82f6;
    --front-blue-dark: #2563eb;
    --front-shadow: 0 18px 45px rgba(15, 23, 42, 0.08);
    --front-shadow-hover: 0 24px 55px rgba(37, 99, 235, 0.16);
  }

  body {
    background: var(--front-bg) !important;
    color: var(--front-text);
    font-family: "Microsoft YaHei", "PingFang SC", Arial, sans-serif;
    letter-spacing: 0;
  }

  .main-containers,
  .main-containers .body-containers {
    background: var(--front-bg) !important;
    color: var(--front-text) !important;
  }

  .main-containers .body-containers {
    padding-top: 96px !important;
  }

  .main-containers .top-container {
    height: 76px !important;
    padding: 0 5vw !important;
    margin: 0 !important;
    background: rgba(255, 255, 255, 0.94) !important;
    border-bottom: 1px solid rgba(226, 232, 240, 0.9) !important;
    box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08) !important;
    backdrop-filter: blur(14px);
  }

  .main-containers .top-container > div:first-child span {
    color: #0f172a !important;
    font-size: 25px !important;
    font-weight: 800 !important;
    text-shadow: none !important;
    letter-spacing: 0 !important;
  }

  .main-containers .top-container > div:last-child {
    gap: 12px !important;
    color: #334155 !important;
  }

  .main-containers .top-container img {
    border: 2px solid #dbeafe !important;
    box-shadow: 0 8px 20px rgba(37, 99, 235, 0.16);
  }

  .main-containers .menu-preview {
    position: fixed !important;
    top: 0 !important;
    left: 27vw !important;
    right: 27vw !important;
    z-index: 1005 !important;
    width: auto !important;
    height: 76px !important;
    margin: 0 !important;
    display: flex !important;
    align-items: center !important;
    background: transparent !important;
    pointer-events: none;
  }

  .main-containers .menu-preview .el-menu-horizontal-demo {
    width: 100% !important;
    height: 46px !important;
    padding: 4px !important;
    margin: 0 !important;
    overflow-x: auto;
    overflow-y: hidden;
    border: 1px solid rgba(226, 232, 240, 0.9) !important;
    border-radius: 30px !important;
    background: rgba(248, 250, 252, 0.78) !important;
    box-shadow: none !important;
    justify-content: center !important;
    pointer-events: auto;
    scrollbar-width: none;
  }

  .main-containers .menu-preview .el-menu-horizontal-demo::-webkit-scrollbar {
    display: none;
  }

  .main-containers .menu-preview .el-menu-horizontal-demo .el-menu-item {
    min-width: max-content;
    height: 36px !important;
    line-height: 36px !important;
    margin: 0 2px !important;
    padding: 0 18px !important;
    color: #475569 !important;
    border: 0 !important;
    border-radius: 24px !important;
    background: transparent !important;
    transition: color 0.25s ease, background 0.25s ease, transform 0.25s ease !important;
  }

  .main-containers .menu-preview .el-menu-horizontal-demo .el-menu-item span {
    color: inherit !important;
    font-size: 15px !important;
    font-weight: 600 !important;
  }

  .main-containers .menu-preview .el-menu-horizontal-demo .el-menu-item:hover,
  .main-containers .menu-preview .el-menu-horizontal-demo .el-menu-item.is-active {
    color: #fff !important;
    background: linear-gradient(135deg, var(--front-blue), var(--front-blue-dark)) !important;
    transform: translateY(-1px) !important;
    box-shadow: 0 10px 20px rgba(37, 99, 235, 0.22);
  }

  .main-containers .swiper3 {
    padding: 0 5vw !important;
    margin: 0 auto 34px !important;
  }

  .main-containers .swiper3 .swiper-container {
    border-radius: 16px !important;
    box-shadow: var(--front-shadow) !important;
    background: #0f172a !important;
  }

  .main-containers .swiper3 .el-image {
    height: 420px !important;
  }

  .front-content-shell {
    width: min(1180px, calc(100% - 40px)) !important;
    margin: 0 auto 46px !important;
    padding: 0 !important;
    background: transparent !important;
    border-radius: 16px !important;
    box-shadow: none !important;
  }

  .front-content-shell .home-preview,
  .front-content-shell .list-preview {
    background: transparent !important;
    padding-left: 0 !important;
    padding-right: 0 !important;
  }

  .front-content-shell #about,
  .front-content-shell #system,
  .front-content-shell .news,
  .front-content-shell .recommend,
  .front-content-shell .hot,
  .front-content-shell .category-3,
  .front-content-shell .list-form-pv,
  .front-content-shell .breadcrumb-preview {
    border-radius: 16px !important;
    background: var(--front-card) !important;
    box-shadow: var(--front-shadow) !important;
    border: 1px solid rgba(226, 232, 240, 0.88) !important;
  }

  .front-content-shell .news,
  .front-content-shell .recommend,
  .front-content-shell #about,
  .front-content-shell #system {
    overflow: hidden;
  }

  .front-content-shell .title,
  .front-content-shell .item-info,
  .front-content-shell .desc,
  .front-content-shell .time,
  .front-content-shell .collect {
    letter-spacing: 0 !important;
  }

  .front-content-shell .title > span,
  .front-content-shell #about > div:first-child,
  .front-content-shell #system > div:first-child {
    color: #1d4ed8 !important;
    border-color: #93c5fd !important;
    background: transparent !important;
  }

  .front-content-shell .list-item,
  .front-content-shell .animation-box,
  .front-content-shell .news .item,
  .front-content-shell .hot [style*="cursor"] {
    border-radius: 16px !important;
    background: #fff !important;
    box-shadow: 0 12px 28px rgba(15, 23, 42, 0.07) !important;
    border: 1px solid rgba(226, 232, 240, 0.9) !important;
    overflow: hidden;
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease !important;
  }

  .front-content-shell .list-item:hover,
  .front-content-shell .animation-box:hover,
  .front-content-shell .news .item:hover,
  .front-content-shell .hot [style*="cursor"]:hover {
    transform: translateY(-5px) !important;
    box-shadow: var(--front-shadow-hover) !important;
    border-color: #bfdbfe !important;
  }

  .front-content-shell img,
  .front-content-shell .el-image img {
    border-radius: 14px;
  }

  .main-containers .el-button {
    min-height: 36px;
    border-radius: 30px !important;
    font-weight: 600 !important;
    letter-spacing: 0 !important;
    transition: transform 0.2s ease, filter 0.2s ease, box-shadow 0.2s ease !important;
  }

  .main-containers .el-button--primary,
  .main-containers .el-button--success,
  .main-containers .search,
  .main-containers .add {
    color: #fff !important;
    border-color: transparent !important;
    background: linear-gradient(135deg, var(--front-blue), var(--front-blue-dark)) !important;
    box-shadow: 0 12px 24px rgba(37, 99, 235, 0.2) !important;
  }

  .main-containers .el-button--primary:hover,
  .main-containers .el-button--success:hover,
  .main-containers .search:hover,
  .main-containers .add:hover {
    filter: brightness(1.08);
    transform: translateY(-1px);
  }

  .main-containers .el-button--danger {
    color: #dc2626 !important;
    border: 1px solid #fecaca !important;
    background: #fff5f5 !important;
    box-shadow: none !important;
  }

  .main-containers .el-input__inner,
  .main-containers .el-textarea__inner,
  .main-containers .el-select .el-input__inner {
    height: 42px !important;
    border-radius: 12px !important;
    border: 1px solid #d1d5db !important;
    background: #fff !important;
    color: #1f2937 !important;
    box-shadow: none !important;
  }

  .main-containers .el-input__inner:focus,
  .main-containers .el-textarea__inner:focus,
  .main-containers .el-select .el-input.is-focus .el-input__inner {
    border-color: var(--front-blue) !important;
    box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.16) !important;
  }

  .main-containers .el-pagination.is-background .el-pager li:not(.disabled).active {
    background: linear-gradient(135deg, var(--front-blue), var(--front-blue-dark)) !important;
  }

  .main-containers .bottom-preview > div {
    min-height: 140px !important;
    padding: 38px 7vw !important;
    background: #2f343b !important;
    border-top: 0 !important;
    color: #f8fafc !important;
  }

  .el-message {
    left: auto !important;
    right: 24px !important;
    transform: none !important;
    border-radius: 14px !important;
    box-shadow: 0 16px 36px rgba(15, 23, 42, 0.18) !important;
  }

  @media (max-width: 1100px) {
    .main-containers .body-containers {
      padding-top: 148px !important;
    }

    .main-containers .top-container {
      height: 72px !important;
      padding: 0 20px !important;
    }

    .main-containers .menu-preview {
      top: 72px !important;
      left: 20px !important;
      right: 20px !important;
      height: 58px !important;
    }

    .main-containers .swiper3 {
      padding: 0 20px !important;
    }

    .main-containers .swiper3 .el-image {
      height: 300px !important;
    }
  }

  @media (max-width: 760px) {
    .main-containers .top-container {
      gap: 10px;
    }

    .main-containers .top-container > div:first-child span {
      font-size: 20px !important;
    }

    .front-content-shell {
      width: calc(100% - 24px) !important;
    }

    .main-containers .swiper3 {
      padding: 0 12px !important;
    }
  }
</style>
