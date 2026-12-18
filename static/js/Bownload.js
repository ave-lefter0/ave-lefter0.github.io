(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["Bownload"],{

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download.vue?vue&type=script&lang=js":
/*!******************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/download.vue?vue&type=script&lang=js ***!
  \******************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.array.includes.js */ "./node_modules/core-js/modules/es.array.includes.js");
/* harmony import */ var core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var callapp_lib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! callapp-lib */ "./node_modules/callapp-lib/dist/index.umd.js");
/* harmony import */ var callapp_lib__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(callapp_lib__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _api_tracking__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/api/tracking */ "./src/api/tracking.js");
/* harmony import */ var _utils_upgradeTrack__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/utils/upgradeTrack */ "./src/utils/upgradeTrack.js");
/* harmony import */ var _api_download__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/api/download */ "./src/api/download.js");
/* harmony import */ var _download_androidGuide_vue__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./download/androidGuide.vue */ "./src/views/download/androidGuide.vue");
/* harmony import */ var _download_iosGuide_vue__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./download/iosGuide.vue */ "./src/views/download/iosGuide.vue");
/* harmony import */ var _download_tutorial__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./download/tutorial */ "./src/views/download/tutorial.js");








function detectPlatform() {
  const userAgent = navigator.userAgent;
  const flags = {
    isIos_in: false,
    isAndroid_in: false,
    isIos: false,
    isAndroid: false
  };
  if (userAgent.includes('Ave.ai')) {
    if (userAgent.includes('OSType')) {
      flags.isIos_in = true;
    } else {
      flags.isAndroid_in = true;
    }
  } else if (/android/i.test(userAgent)) {
    flags.isAndroid = true;
  } else if (/iphone|ipad|ipod/i.test(userAgent)) {
    flags.isIos = true;
  }
  return flags;
}
/* harmony default export */ __webpack_exports__["default"] = ({
  components: {
    AndroidGuide: _download_androidGuide_vue__WEBPACK_IMPORTED_MODULE_5__["default"],
    IosGuide: _download_iosGuide_vue__WEBPACK_IMPORTED_MODULE_6__["default"]
  },
  data() {
    return {
      // 首次渲染前就确定平台，避免 iOS / PC 先挂载一次 AndroidGuide（触发安装包请求和机型识别）
      ...detectPlatform(),
      show: true,
      loading: false,
      iosAppStore: 'https://apps.apple.com/app/id6758416913',
      iosAppStoreUS: 'https://apps.apple.com/us/app/chainpulse/id6758416913?l=zh-Hans-CN',
      googlePlayLink: 'https://play.google.com/store/apps/details?id=ai.ave.platform',
      androidDownloadLink: _api_download__WEBPACK_IMPORTED_MODULE_4__["DEFAULT_ANDROID_DOWNLOAD_LINK"],
      // androidDownloadLink 对应的版本号，两个要一起改
      androidVersion: _api_download__WEBPACK_IMPORTED_MODULE_4__["DEFAULT_ANDROID_VERSION"],
      androidPackageName: _api_download__WEBPACK_IMPORTED_MODULE_4__["ANDROID_PACKAGE_NAME"],
      showBackTop: false
    };
  },
  computed: {
    domain() {
      return this.$store.state.s3BaseUrl;
    },
    showOpenHeader() {
      return (this.isIos || this.isAndroid) && this.show;
    },
    isIosDevice() {
      return this.isIos || this.isIos_in;
    },
    isAndroidDevice() {
      return this.isAndroid || this.isAndroid_in;
    },
    t() {
      return Object(_download_tutorial__WEBPACK_IMPORTED_MODULE_7__["getTutorial"])(this.$i18n.locale);
    }
  },
  mounted() {
    this.init();
    this.fetchAndroidVersion();
    this.$el.addEventListener('scroll', this.onScroll, {
      passive: true
    });
  },
  activated() {
    // 页面被 keep-alive 缓存，监听需随激活/失活增删，避免离开后在其它页面触发 reload
    document.addEventListener('visibilitychange', this.onVisibilityChange);
    // 从备用安装包页「安装教程」跳回时定位到安装指南
    if (this.$route.hash === '#guide') {
      this.$nextTick(() => this.scrollToGuide());
    }
  },
  deactivated() {
    document.removeEventListener('visibilitychange', this.onVisibilityChange);
  },
  beforeUnmount() {
    var _this$$el, _this$$el$removeEvent;
    document.removeEventListener('visibilitychange', this.onVisibilityChange);
    (_this$$el = this.$el) === null || _this$$el === void 0 || (_this$$el$removeEvent = _this$$el.removeEventListener) === null || _this$$el$removeEvent === void 0 || _this$$el$removeEvent.call(_this$$el, 'scroll', this.onScroll);
  },
  methods: {
    fetchAndroidVersion() {
      return Object(_api_download__WEBPACK_IMPORTED_MODULE_4__["getAndroidVersion"])().then(data => {
        if (data !== null && data !== void 0 && data.download_link) {
          this.androidDownloadLink = data.download_link;
          this.androidVersion = data.version || '';
        }
      }).catch(err => {
        console.error('Failed to fetch android version', err);
      });
    },
    scrollToGuide() {
      const el = this.$refs.guide;
      if (!el) return;
      // 页面在 .download 容器内滚动，需扣除顶部固定的导航栏高度
      const top = el.offsetTop - 60;
      this.$el.scrollTo({
        top,
        behavior: 'smooth'
      });
    },
    // 在 app 中打开且注入了 pageBack 时，交给 app 处理返回；否则走 H5 返回
    onBack() {
      var _window, _window2;
      if (typeof ((_window = window) === null || _window === void 0 || (_window = _window.main) === null || _window === void 0 ? void 0 : _window.pageBack) === 'function') {
        window.main.pageBack();
        return;
      }
      if (typeof ((_window2 = window) === null || _window2 === void 0 ? void 0 : _window2.pageBack) === 'function') {
        window.pageBack();
        return;
      }
      this.$f.goBack();
    },
    onScroll() {
      // 滚动超过一屏后显示返回顶部
      this.showBackTop = this.$el.scrollTop > this.$el.clientHeight;
    },
    backToTop() {
      this.$el.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    },
    onVisibilityChange() {
      // 用户离开了当前页面
      if (document.visibilityState === 'hidden') {
        if (new RegExp('iPhone|iPad|iPod', 'i').test(navigator.userAgent)) {
          location.reload();
        }
      }
    },
    init() {
      Object(_api_tracking__WEBPACK_IMPORTED_MODULE_2__["trackRef"])({
        category: 'view',
        extra: 'share'
      });
    },
    open() {
      Promise.all([this.track().catch(() => {}),
      // 拉起 App 后 iOS 会刷新本页（见 onVisibilityChange），所以也要等神策发出
      Object(_utils_upgradeTrack__WEBPACK_IMPORTED_MODULE_3__["trackUpgradeClick"])('open_app')]).finally(() => {
        const option = {
          scheme: {
            protocol: 'ave'
          },
          appstore: this.iosAppStoreUS,
          yingyongbao: this.androidDownloadLink,
          fallback: new RegExp('iPhone|iPad|iPod', 'i').test(navigator.userAgent) ? this.iosAppStoreUS : this.androidDownloadLink,
          timeout: 2000
        };
        const lib = new callapp_lib__WEBPACK_IMPORTED_MODULE_1___default.a(option);
        lib.open({
          path: ''
        });
      });
    },
    track() {
      const extra = this.isAndroid ? 'Android apk' : 'IOS AppStore';
      return Object(_api_tracking__WEBPACK_IMPORTED_MODULE_2__["trackRef"])({
        category: 'download',
        extra: extra
      });
    },
    // apk 是安装包的包名和版本号，只有直接下载 APK 时才有；应用商店装到的版本 H5 不知道，不报
    trackUrl(url, extra, button, apk) {
      return Promise.all([
      // 失败也不能提前结束，否则不等神策就跳走了
      Object(_api_tracking__WEBPACK_IMPORTED_MODULE_2__["trackRef"])({
        category: 'download',
        extra: extra
      }).catch(() => {}), Object(_utils_upgradeTrack__WEBPACK_IMPORTED_MODULE_3__["trackUpgradeClick"])(button, apk)]).finally(() => {
        location.href = url;
      });
    },
    trackBackupEntry() {
      Object(_utils_upgradeTrack__WEBPACK_IMPORTED_MODULE_3__["trackUpgradeClick"])('backup_entry');
    }
  }
});

/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/androidGuide.vue?vue&type=script&lang=js":
/*!*******************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/download/androidGuide.vue?vue&type=script&lang=js ***!
  \*******************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.array.includes.js */ "./node_modules/core-js/modules/es.array.includes.js");
/* harmony import */ var core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! core-js/modules/esnext.iterator.constructor.js */ "./node_modules/core-js/modules/esnext.iterator.constructor.js");
/* harmony import */ var core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var core_js_modules_esnext_iterator_filter_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! core-js/modules/esnext.iterator.filter.js */ "./node_modules/core-js/modules/esnext.iterator.filter.js");
/* harmony import */ var core_js_modules_esnext_iterator_filter_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_esnext_iterator_filter_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _mixin_androidPackages__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/mixin/androidPackages */ "./src/mixin/androidPackages.js");
/* harmony import */ var _utils_deviceBrand__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/utils/deviceBrand */ "./src/utils/deviceBrand.js");
/* harmony import */ var _guideContent_vue__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./guideContent.vue */ "./src/views/download/guideContent.vue");
/* harmony import */ var _packageSheet_vue__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./packageSheet.vue */ "./src/views/download/packageSheet.vue");
/* harmony import */ var _brandGuide__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./brandGuide */ "./src/views/download/brandGuide.js");








/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'AndroidGuide',
  components: {
    GuideContent: _guideContent_vue__WEBPACK_IMPORTED_MODULE_5__["default"],
    PackageSheet: _packageSheet_vue__WEBPACK_IMPORTED_MODULE_6__["default"]
  },
  mixins: [_mixin_androidPackages__WEBPACK_IMPORTED_MODULE_3__["default"]],
  props: {
    t: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      brandKeys: _brandGuide__WEBPACK_IMPORTED_MODULE_7__["BRAND_KEYS"],
      expanded: true,
      device: null,
      brand: 'other',
      tab: '',
      // 用户手动切换后不再被异步识别结果覆盖
      manual: false,
      showSheet: false,
      openQa: []
    };
  },
  computed: {
    // 品牌教程文案
    bt() {
      return Object(_brandGuide__WEBPACK_IMPORTED_MODULE_7__["getBrandGuide"])(this.$i18n.locale);
    },
    brandInfo() {
      return this.bt.brands[this.brand] || this.bt.brands.other;
    },
    guide() {
      return Object(_brandGuide__WEBPACK_IMPORTED_MODULE_7__["resolveGuide"])(this.bt, this.brand, this.tab);
    },
    detectedLabel() {
      return this.device ? Object(_brandGuide__WEBPACK_IMPORTED_MODULE_7__["deviceLabel"])(this.bt, this.device) : '';
    }
  },
  created() {
    const device = Object(_utils_deviceBrand__WEBPACK_IMPORTED_MODULE_4__["getDeviceBrandSync"])();
    this.applyDevice(device);
    // UA 识别不出时再用 Client Hints 取型号
    Object(_utils_deviceBrand__WEBPACK_IMPORTED_MODULE_4__["getDeviceBrand"])(device).then(this.applyDevice).catch(() => {});
  },
  methods: {
    applyDevice(device) {
      this.device = device !== null && device !== void 0 && device.brand && device.brand !== 'other' ? device : null;
      if (this.manual) return;
      const {
        brand,
        tab
      } = Object(_brandGuide__WEBPACK_IMPORTED_MODULE_7__["defaultSelection"])(device);
      this.brand = brand;
      this.tab = tab;
    },
    selectBrand(key) {
      this.manual = true;
      this.expanded = true;
      if (key === this.brand) return;
      this.brand = key;
      this.tab = key === 'huawei' ? Object(_brandGuide__WEBPACK_IMPORTED_MODULE_7__["defaultSelection"])(this.device || {
        brand: key
      }).tab : '';
    },
    switchTab(tab) {
      this.manual = true;
      this.tab = tab;
    },
    isDone(item) {
      return this.isInstalled(item) || this.isDownloaded(item);
    },
    toggleQa(key) {
      this.openQa = this.openQa.includes(key) ? this.openQa.filter(k => k !== key) : [...this.openQa, key];
    }
  }
});

/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/brandPicker.vue?vue&type=script&lang=js":
/*!******************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/download/brandPicker.vue?vue&type=script&lang=js ***!
  \******************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _brandGuide__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./brandGuide */ "./src/views/download/brandGuide.js");


// 弹层中的顺序与设计稿一致
// 三星教程待补充，暂时注释
const PICKER_ORDER = ['huawei', 'xiaomi', 'oppo', 'vivo', /* 'samsung', */'other'];
/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'BrandPicker',
  props: {
    show: {
      type: Boolean,
      default: false
    },
    t: {
      type: Object,
      required: true
    },
    modelValue: {
      type: String,
      default: ''
    },
    // 自动识别结果文案，未识别时为空
    detectedLabel: {
      type: String,
      default: ''
    }
  },
  emits: ['update:show', 'update:modelValue'],
  data() {
    return {
      brandKeys: PICKER_ORDER,
      logos: _brandGuide__WEBPACK_IMPORTED_MODULE_0__["BRAND_LOGOS"]
    };
  },
  methods: {
    select(key) {
      this.$emit('update:modelValue', key);
      this.$emit('update:show', false);
    }
  }
});

/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/guideContent.vue?vue&type=script&lang=js":
/*!*******************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/download/guideContent.vue?vue&type=script&lang=js ***!
  \*******************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.array.includes.js */ "./node_modules/core-js/modules/es.array.includes.js");
/* harmony import */ var core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! core-js/modules/esnext.iterator.constructor.js */ "./node_modules/core-js/modules/esnext.iterator.constructor.js");
/* harmony import */ var core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var core_js_modules_esnext_iterator_filter_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! core-js/modules/esnext.iterator.filter.js */ "./node_modules/core-js/modules/esnext.iterator.filter.js");
/* harmony import */ var core_js_modules_esnext_iterator_filter_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_esnext_iterator_filter_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var core_js_modules_esnext_iterator_some_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! core-js/modules/esnext.iterator.some.js */ "./node_modules/core-js/modules/esnext.iterator.some.js");
/* harmony import */ var core_js_modules_esnext_iterator_some_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_esnext_iterator_some_js__WEBPACK_IMPORTED_MODULE_3__);




/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'GuideContent',
  props: {
    t: {
      type: Object,
      required: true
    },
    guide: {
      type: Object,
      required: true
    },
    brandName: {
      type: String,
      default: ''
    },
    // light：App 内安装帮助页；dark：H5 下载页
    theme: {
      type: String,
      default: 'light'
    },
    // 步骤截图是否默认展开
    defaultExpanded: {
      type: Boolean,
      default: false
    }
  },
  emits: ['packages', 'switch-tab'],
  data() {
    return {
      // 与默认展开状态相反的步骤下标
      toggled: [],
      // 横图（一张图里含多张截图）通栏展示，竖图两张一排
      wideImages: []
    };
  },
  watch: {
    guide() {
      this.toggled = [];
    }
  },
  methods: {
    // 多段「说明 + 截图」用 sections，否则把 desc / images 当作一段
    sectionsOf(step) {
      return step.sections || [{
        desc: step.desc,
        images: step.images
      }];
    },
    hasImages(step) {
      return this.sectionsOf(step).some(s => {
        var _s$images;
        return (_s$images = s.images) === null || _s$images === void 0 ? void 0 : _s$images.length;
      });
    },
    isOpen(i) {
      return this.defaultExpanded !== this.toggled.includes(i);
    },
    toggle(i) {
      this.toggled = this.toggled.includes(i) ? this.toggled.filter(k => k !== i) : [...this.toggled, i];
    },
    onImageLoad(e, src) {
      const {
        naturalWidth: w,
        naturalHeight: h
      } = e.target;
      if (w && h && w / h > 0.75 && !this.wideImages.includes(src)) {
        this.wideImages = [...this.wideImages, src];
      }
    }
  }
});

/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/iosGuide.vue?vue&type=script&lang=js":
/*!***************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/download/iosGuide.vue?vue&type=script&lang=js ***!
  \***************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'IosGuide',
  props: {
    t: {
      type: Object,
      required: true
    }
  }
});

/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/packageSheet.vue?vue&type=script&lang=js":
/*!*******************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/download/packageSheet.vue?vue&type=script&lang=js ***!
  \*******************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'PackageSheet',
  props: {
    show: {
      type: Boolean,
      default: false
    },
    t: {
      type: Object,
      required: true
    },
    theme: {
      type: String,
      default: 'light'
    },
    mainPackages: {
      type: Array,
      default: () => []
    },
    backupPackages: {
      type: Array,
      default: () => []
    },
    recommendId: {
      type: String,
      default: ''
    },
    loading: {
      type: Boolean,
      default: false
    },
    // 当前为鸿蒙6 及以上教程时，原安装包标注不可用
    harmony6: {
      type: Boolean,
      default: false
    },
    // 由页面的 androidPackages mixin 提供，保证状态与页面一致
    btnText: {
      type: Function,
      required: true
    },
    isDone: {
      type: Function,
      required: true
    }
  },
  emits: ['update:show', 'download']
});

/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/downloadPackages.vue?vue&type=script&lang=js":
/*!**************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/downloadPackages.vue?vue&type=script&lang=js ***!
  \**************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _api_download__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/api/download */ "./src/api/download.js");
/* harmony import */ var _mixin_androidPackages__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/mixin/androidPackages */ "./src/mixin/androidPackages.js");


/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'DownloadPackages',
  mixins: [_mixin_androidPackages__WEBPACK_IMPORTED_MODULE_1__["default"]],
  data() {
    return {
      androidDownloadLink: _api_download__WEBPACK_IMPORTED_MODULE_0__["DEFAULT_ANDROID_DOWNLOAD_LINK"]
    };
  },
  computed: {
    groups() {
      return [{
        key: 'main',
        title: 'dlInstallPackage',
        list: this.mainPackages
      }, {
        key: 'backup',
        title: 'dlBackupPackages',
        list: this.backupPackages
      }];
    }
  },
  mounted() {
    Object(_api_download__WEBPACK_IMPORTED_MODULE_0__["getAndroidVersion"])().then(data => {
      if (data !== null && data !== void 0 && data.download_link) {
        this.androidDownloadLink = data.download_link;
      }
    }).catch(err => {
      console.error('Failed to fetch android version', err);
    });
  },
  methods: {
    // App 内打开安装帮助页（按机型显示教程）；浏览器中跳到下载页的安装指南（下载页 activated 时根据 #guide 定位）
    goGuide() {
      var _window;
      const route = typeof ((_window = window) === null || _window === void 0 || (_window = _window.main) === null || _window === void 0 ? void 0 : _window.getDeviceInfo) === 'function' ? {
        name: 'InstallHelp'
      } : {
        name: 'Download',
        hash: '#guide'
      };
      this.$router.push(route).catch(err => {
        console.error('goGuide failed', err);
      });
    },
    // 在 app 中打开且注入了 pageBack 时，交给 app 处理返回；否则走 H5 返回
    onBack() {
      var _window2, _window3;
      if (typeof ((_window2 = window) === null || _window2 === void 0 || (_window2 = _window2.main) === null || _window2 === void 0 ? void 0 : _window2.pageBack) === 'function') {
        window.main.pageBack();
        return;
      }
      if (typeof ((_window3 = window) === null || _window3 === void 0 ? void 0 : _window3.pageBack) === 'function') {
        window.pageBack();
        return;
      }
      this.$f.goBack();
    }
  }
});

/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/installHelp.vue?vue&type=script&lang=js":
/*!*********************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/installHelp.vue?vue&type=script&lang=js ***!
  \*********************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.array.includes.js */ "./node_modules/core-js/modules/es.array.includes.js");
/* harmony import */ var core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _mixin_androidPackages__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/mixin/androidPackages */ "./src/mixin/androidPackages.js");
/* harmony import */ var _utils_deviceBrand__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/utils/deviceBrand */ "./src/utils/deviceBrand.js");
/* harmony import */ var _download_guideContent_vue__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./download/guideContent.vue */ "./src/views/download/guideContent.vue");
/* harmony import */ var _download_packageSheet_vue__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./download/packageSheet.vue */ "./src/views/download/packageSheet.vue");
/* harmony import */ var _download_brandPicker_vue__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./download/brandPicker.vue */ "./src/views/download/brandPicker.vue");
/* harmony import */ var _download_brandGuide__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./download/brandGuide */ "./src/views/download/brandGuide.js");








// 安装帮助页（App 内「查看全部以及解决办法」进入）：按机型展示安装教程
// 支持 ?brand=xiaomi&tab=harmony4 指定品牌 / 华为子 tab
/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'InstallHelp',
  components: {
    GuideContent: _download_guideContent_vue__WEBPACK_IMPORTED_MODULE_3__["default"],
    PackageSheet: _download_packageSheet_vue__WEBPACK_IMPORTED_MODULE_4__["default"],
    BrandPicker: _download_brandPicker_vue__WEBPACK_IMPORTED_MODULE_5__["default"]
  },
  mixins: [_mixin_androidPackages__WEBPACK_IMPORTED_MODULE_1__["default"]],
  data() {
    return {
      logos: _download_brandGuide__WEBPACK_IMPORTED_MODULE_6__["BRAND_LOGOS"],
      tabIcons: _download_brandGuide__WEBPACK_IMPORTED_MODULE_6__["TAB_ICONS"],
      device: null,
      brand: 'other',
      tab: '',
      // 用户手动切换后不再被异步识别结果覆盖
      manual: false,
      showSheet: false,
      showPicker: false
    };
  },
  computed: {
    t() {
      return Object(_download_brandGuide__WEBPACK_IMPORTED_MODULE_6__["getBrandGuide"])(this.$i18n.locale);
    },
    brandInfo() {
      return this.t.brands[this.brand] || this.t.brands.other;
    },
    guide() {
      return Object(_download_brandGuide__WEBPACK_IMPORTED_MODULE_6__["resolveGuide"])(this.t, this.brand, this.tab);
    },
    isHarmony6() {
      return this.brand === 'huawei' && this.guide.key === 'harmony6';
    },
    detectedLabel() {
      return this.device ? Object(_download_brandGuide__WEBPACK_IMPORTED_MODULE_6__["deviceLabel"])(this.t, this.device) : '';
    }
  },
  created() {
    this.initSelection();
  },
  activated() {
    // 页面被 keep-alive 缓存：再次进入时按新的 query 重新初始化（首次进入已在 created 处理）
    if (this.activatedOnce) this.initSelection();
    this.activatedOnce = true;
  },
  methods: {
    initSelection() {
      const {
        brand,
        tab
      } = this.$route.query;
      this.manual = _download_brandGuide__WEBPACK_IMPORTED_MODULE_6__["BRAND_KEYS"].includes(brand);
      if (this.manual) {
        this.brand = brand;
        this.tab = tab || '';
      }
      const device = Object(_utils_deviceBrand__WEBPACK_IMPORTED_MODULE_2__["getDeviceBrandSync"])();
      this.applyDevice(device);
      // UA 识别不出时再用 Client Hints 取型号
      Object(_utils_deviceBrand__WEBPACK_IMPORTED_MODULE_2__["getDeviceBrand"])(device).then(this.applyDevice).catch(() => {});
      this.scrollTop();
    },
    applyDevice(device) {
      // 识别为 other 时不展示「已自动识别」
      this.device = device !== null && device !== void 0 && device.brand && device.brand !== 'other' ? device : null;
      if (this.manual) return;
      const {
        brand,
        tab
      } = Object(_download_brandGuide__WEBPACK_IMPORTED_MODULE_6__["defaultSelection"])(device);
      this.brand = brand;
      this.tab = tab;
    },
    selectBrand(brand) {
      this.manual = true;
      if (brand === this.brand) return;
      this.brand = brand;
      this.tab = brand === 'huawei' ? Object(_download_brandGuide__WEBPACK_IMPORTED_MODULE_6__["defaultSelection"])(this.device || {
        brand
      }).tab : '';
      this.scrollTop();
    },
    switchTab(tab) {
      this.manual = true;
      this.tab = tab;
      this.scrollTop();
    },
    scrollTop() {
      var _this$$el, _this$$el$scrollTo;
      (_this$$el = this.$el) === null || _this$$el === void 0 || (_this$$el$scrollTo = _this$$el.scrollTo) === null || _this$$el$scrollTo === void 0 || _this$$el$scrollTo.call(_this$$el, {
        top: 0
      });
    },
    isDone(item) {
      return this.isInstalled(item) || this.isDownloaded(item);
    },
    // H5 内有上一页（如从备用安装包页进入）时先返回上一页；
    // 否则在 app 中打开且注入了 pageBack 时交给 app 处理（会关闭 WebView），再否则走 H5 返回
    onBack() {
      var _window$history$state, _window, _window2;
      if ((_window$history$state = window.history.state) !== null && _window$history$state !== void 0 && _window$history$state.back) {
        this.$router.back();
        return;
      }
      if (typeof ((_window = window) === null || _window === void 0 || (_window = _window.main) === null || _window === void 0 ? void 0 : _window.pageBack) === 'function') {
        window.main.pageBack();
        return;
      }
      if (typeof ((_window2 = window) === null || _window2 === void 0 ? void 0 : _window2.pageBack) === 'function') {
        window.pageBack();
        return;
      }
      this.$f.goBack();
    }
  }
});

/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader-v16/dist/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download.vue?vue&type=template&id=6c4282a2&scoped=true":
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/download.vue?vue&type=template&id=6c4282a2&scoped=true ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.runtime.esm-bundler.js");
/* harmony import */ var _assets_images_ave_white_png__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/assets/images/ave-white.png */ "./src/assets/images/ave-white.png");
/* harmony import */ var _assets_images_ave_white_png__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_assets_images_ave_white_png__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _assets_images_download_hero_bg_jpg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/assets/images/download/hero-bg.jpg */ "./src/assets/images/download/hero-bg.jpg");
/* harmony import */ var _assets_images_download_hero_bg_jpg__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_assets_images_download_hero_bg_jpg__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _assets_images_download_hero_light_png__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/assets/images/download/hero-light.png */ "./src/assets/images/download/hero-light.png");
/* harmony import */ var _assets_images_download_hero_light_png__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_assets_images_download_hero_light_png__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _assets_images_download_hero_phone_jpg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/assets/images/download/hero-phone.jpg */ "./src/assets/images/download/hero-phone.jpg");
/* harmony import */ var _assets_images_download_hero_phone_jpg__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_assets_images_download_hero_phone_jpg__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _assets_images_download_icon_apple_svg__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/assets/images/download/icon-apple.svg */ "./src/assets/images/download/icon-apple.svg");
/* harmony import */ var _assets_images_download_icon_apple_svg__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_assets_images_download_icon_apple_svg__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _assets_images_download_icon_google_play_svg__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/assets/images/download/icon-google-play.svg */ "./src/assets/images/download/icon-google-play.svg");
/* harmony import */ var _assets_images_download_icon_google_play_svg__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_assets_images_download_icon_google_play_svg__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _assets_images_download_icon_android_svg__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/assets/images/download/icon-android.svg */ "./src/assets/images/download/icon-android.svg");
/* harmony import */ var _assets_images_download_icon_android_svg__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(_assets_images_download_icon_android_svg__WEBPACK_IMPORTED_MODULE_7__);








const _withScopeId = n => (Object(vue__WEBPACK_IMPORTED_MODULE_0__["pushScopeId"])("data-v-6c4282a2"), n = n(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["popScopeId"])(), n);
const _hoisted_1 = {
  class: "download"
};
const _hoisted_2 = {
  key: 1,
  class: "header"
};
const _hoisted_3 = /*#__PURE__*/_withScopeId(() => /*#__PURE__*/Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("img", {
  src: _assets_images_ave_white_png__WEBPACK_IMPORTED_MODULE_1___default.a,
  alt: ""
}, null, -1 /* HOISTED */));
const _hoisted_4 = {
  class: "flex"
};
const _hoisted_5 = /*#__PURE__*/Object(vue__WEBPACK_IMPORTED_MODULE_0__["createTextVNode"])("    ");
const _hoisted_6 = /*#__PURE__*/Object(vue__WEBPACK_IMPORTED_MODULE_0__["createStaticVNode"])("<div class=\"hero\" data-v-6c4282a2><div class=\"hero-clip\" data-v-6c4282a2><img class=\"hero-bg\" src=\"" + _assets_images_download_hero_bg_jpg__WEBPACK_IMPORTED_MODULE_2___default.a + "\" alt=\"\" data-v-6c4282a2><div class=\"hero-light\" data-v-6c4282a2><img src=\"" + _assets_images_download_hero_light_png__WEBPACK_IMPORTED_MODULE_3___default.a + "\" alt=\"\" data-v-6c4282a2></div></div><div class=\"hero-phone\" data-v-6c4282a2><img src=\"" + _assets_images_download_hero_phone_jpg__WEBPACK_IMPORTED_MODULE_4___default.a + "\" alt=\"\" data-v-6c4282a2></div></div>", 1);
const _hoisted_7 = {
  class: "title"
};
const _hoisted_8 = {
  class: "tagline"
};
const _hoisted_9 = {
  class: "actions"
};
const _hoisted_10 = /*#__PURE__*/_withScopeId(() => /*#__PURE__*/Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("img", {
  class: "btn-icon",
  src: _assets_images_download_icon_apple_svg__WEBPACK_IMPORTED_MODULE_5___default.a,
  alt: ""
}, null, -1 /* HOISTED */));
const _hoisted_11 = /*#__PURE__*/_withScopeId(() => /*#__PURE__*/Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("span", null, "App Store", -1 /* HOISTED */));
const _hoisted_12 = [_hoisted_10, _hoisted_11];
const _hoisted_13 = /*#__PURE__*/_withScopeId(() => /*#__PURE__*/Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("img", {
  class: "btn-icon",
  src: _assets_images_download_icon_google_play_svg__WEBPACK_IMPORTED_MODULE_6___default.a,
  alt: ""
}, null, -1 /* HOISTED */));
const _hoisted_14 = /*#__PURE__*/_withScopeId(() => /*#__PURE__*/Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("span", null, "Google Play", -1 /* HOISTED */));
const _hoisted_15 = [_hoisted_13, _hoisted_14];
const _hoisted_16 = /*#__PURE__*/_withScopeId(() => /*#__PURE__*/Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("img", {
  class: "btn-icon",
  src: _assets_images_download_icon_android_svg__WEBPACK_IMPORTED_MODULE_7___default.a,
  alt: ""
}, null, -1 /* HOISTED */));
const _hoisted_17 = /*#__PURE__*/_withScopeId(() => /*#__PURE__*/Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("span", null, "Android APK", -1 /* HOISTED */));
const _hoisted_18 = [_hoisted_16, _hoisted_17];
const _hoisted_19 = {
  key: 0,
  class: "guide-link ios"
};
const _hoisted_20 = {
  class: "problem-tip"
};
const _hoisted_21 = {
  class: "guide-link android"
};
const _hoisted_22 = /*#__PURE__*/_withScopeId(() => /*#__PURE__*/Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("img", {
  class: "backup-icon",
  src: _assets_images_download_icon_android_svg__WEBPACK_IMPORTED_MODULE_7___default.a,
  alt: ""
}, null, -1 /* HOISTED */));
function render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_nav_bar = Object(vue__WEBPACK_IMPORTED_MODULE_0__["resolveComponent"])("van-nav-bar");
  const _component_router_link = Object(vue__WEBPACK_IMPORTED_MODULE_0__["resolveComponent"])("router-link");
  const _component_van_button = Object(vue__WEBPACK_IMPORTED_MODULE_0__["resolveComponent"])("van-button");
  const _component_van_icon = Object(vue__WEBPACK_IMPORTED_MODULE_0__["resolveComponent"])("van-icon");
  const _component_ios_guide = Object(vue__WEBPACK_IMPORTED_MODULE_0__["resolveComponent"])("ios-guide");
  const _component_android_guide = Object(vue__WEBPACK_IMPORTED_MODULE_0__["resolveComponent"])("android-guide");
  return Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])("div", _hoisted_1, [_ctx.isIos_in || _ctx.isAndroid_in || !$data.show ? (Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createBlock"])(_component_van_nav_bar, {
    key: 0,
    title: _ctx.$t('dlAveApp'),
    "left-text": "",
    "left-arrow": "",
    onClickLeft: $options.onBack,
    fixed: "",
    placeholder: "",
    "safe-area-inset-top": "",
    "z-index": "2"
  }, null, 8 /* PROPS */, ["title", "onClickLeft"])) : Object(vue__WEBPACK_IMPORTED_MODULE_0__["createCommentVNode"])("v-if", true), $options.showOpenHeader ? (Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])("div", _hoisted_2, [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createVNode"])(_component_router_link, {
    to: "/"
  }, {
    default: Object(vue__WEBPACK_IMPORTED_MODULE_0__["withCtx"])(() => [_hoisted_3]),
    _: 1 /* STABLE */
  }), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("div", _hoisted_4, [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createVNode"])(_component_van_button, {
    class: "open",
    type: "primary",
    round: "",
    size: "mini",
    onClick: $options.open,
    loading: $data.loading
  }, {
    default: Object(vue__WEBPACK_IMPORTED_MODULE_0__["withCtx"])(() => [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createTextVNode"])(Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])(_ctx.$t('open1')), 1 /* TEXT */)]),
    _: 1 /* STABLE */
  }, 8 /* PROPS */, ["onClick", "loading"]), _hoisted_5, Object(vue__WEBPACK_IMPORTED_MODULE_0__["createVNode"])(_component_van_icon, {
    name: "cross",
    size: "16",
    color: "#fff",
    onClick: _cache[0] || (_cache[0] = $event => $data.show = false)
  })])])) : Object(vue__WEBPACK_IMPORTED_MODULE_0__["createCommentVNode"])("v-if", true), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("div", {
    class: Object(vue__WEBPACK_IMPORTED_MODULE_0__["normalizeClass"])(["content", {
      'has-header': $options.showOpenHeader
    }])
  }, [_hoisted_6, Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("h1", _hoisted_7, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])($options.t.title), 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("p", _hoisted_8, [(Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(true), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, Object(vue__WEBPACK_IMPORTED_MODULE_0__["renderList"])($options.t.tagline, text => {
    return Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])("span", {
      key: text
    }, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])(text), 1 /* TEXT */);
  }), 128 /* KEYED_FRAGMENT */))]), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("div", _hoisted_9, [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createCommentVNode"])(" iOS：单个 App Store 入口，不带地区，由 App Store 自动跳到当前 Apple ID 所在地区；PC 等未知设备同时展示 iOS 与安卓入口 "), !$options.isAndroidDevice ? (Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])("div", {
    key: 0,
    class: "btn",
    onClick: _cache[1] || (_cache[1] = Object(vue__WEBPACK_IMPORTED_MODULE_0__["withModifiers"])($event => $options.trackUrl($data.iosAppStore, 'IOS AppStore', 'app_store'), ["stop"]))
  }, _hoisted_12)) : Object(vue__WEBPACK_IMPORTED_MODULE_0__["createCommentVNode"])("v-if", true), !$options.isIosDevice ? (Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_0__["Fragment"], {
    key: 1
  }, [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("div", {
    class: "btn",
    onClick: _cache[2] || (_cache[2] = Object(vue__WEBPACK_IMPORTED_MODULE_0__["withModifiers"])($event => $options.trackUrl($data.googlePlayLink, 'Android googlePlay', 'google_play'), ["stop"]))
  }, _hoisted_15), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("div", {
    class: "btn",
    onClick: _cache[3] || (_cache[3] = Object(vue__WEBPACK_IMPORTED_MODULE_0__["withModifiers"])($event => $options.trackUrl($data.androidDownloadLink, 'Android apk', 'apk', {
      packageId: $data.androidPackageName,
      version: $data.androidVersion
    }), ["stop"]))
  }, _hoisted_18)], 64 /* STABLE_FRAGMENT */)) : Object(vue__WEBPACK_IMPORTED_MODULE_0__["createCommentVNode"])("v-if", true)]), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createCommentVNode"])(" iOS：居中的「安装指南」；安卓：左侧「↓安装指南」+ 右侧「备用安装包」 "), $options.isIosDevice ? (Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])("div", _hoisted_19, [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("a", {
    onClick: _cache[4] || (_cache[4] = (...args) => $options.scrollToGuide && $options.scrollToGuide(...args))
  }, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])($options.t.guide), 1 /* TEXT */)])) : (Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_0__["Fragment"], {
    key: 1
  }, [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("p", _hoisted_20, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])($options.t.problemTip), 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("div", _hoisted_21, [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("a", {
    onClick: _cache[5] || (_cache[5] = (...args) => $options.scrollToGuide && $options.scrollToGuide(...args))
  }, "↓" + Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])($options.t.guide), 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createVNode"])(_component_router_link, {
    class: "backup-btn",
    to: {
      name: 'DownloadPackages'
    },
    onClick: $options.trackBackupEntry
  }, {
    default: Object(vue__WEBPACK_IMPORTED_MODULE_0__["withCtx"])(() => [_hoisted_22, Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("span", null, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])($options.t.backupPackages), 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createVNode"])(_component_van_icon, {
      name: "arrow",
      class: "backup-arrow"
    })]),
    _: 1 /* STABLE */
  }, 8 /* PROPS */, ["onClick"])])], 64 /* STABLE_FRAGMENT */)), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("div", {
    class: Object(vue__WEBPACK_IMPORTED_MODULE_0__["normalizeClass"])(["guide", {
      ios: $options.isIosDevice
    }]),
    ref: "guide"
  }, [$options.isIosDevice ? (Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createBlock"])(_component_ios_guide, {
    key: 0,
    t: $options.t
  }, null, 8 /* PROPS */, ["t"])) : (Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createBlock"])(_component_android_guide, {
    key: 1,
    t: $options.t
  }, null, 8 /* PROPS */, ["t"]))], 2 /* CLASS */)], 2 /* CLASS */), Object(vue__WEBPACK_IMPORTED_MODULE_0__["withDirectives"])(Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("div", {
    class: "back-top",
    onClick: _cache[6] || (_cache[6] = (...args) => $options.backToTop && $options.backToTop(...args))
  }, [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createVNode"])(_component_van_icon, {
    name: "arrow-up"
  })], 512 /* NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__["vShow"], $data.showBackTop]])]);
}

/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader-v16/dist/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/androidGuide.vue?vue&type=template&id=1d09984a&scoped=true":
/*!**************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/download/androidGuide.vue?vue&type=template&id=1d09984a&scoped=true ***!
  \**************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony import */ var core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.array.includes.js */ "./node_modules/core-js/modules/es.array.includes.js");
/* harmony import */ var core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.runtime.esm-bundler.js");
/* harmony import */ var _assets_images_download_icon_telegram_svg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/assets/images/download/icon-telegram.svg */ "./src/assets/images/download/icon-telegram.svg");
/* harmony import */ var _assets_images_download_icon_telegram_svg__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_assets_images_download_icon_telegram_svg__WEBPACK_IMPORTED_MODULE_2__);



const _withScopeId = n => (Object(vue__WEBPACK_IMPORTED_MODULE_1__["pushScopeId"])("data-v-1d09984a"), n = n(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["popScopeId"])(), n);
const _hoisted_1 = {
  class: "android-guide"
};
const _hoisted_2 = {
  class: "section"
};
const _hoisted_3 = {
  class: "section-title"
};
const _hoisted_4 = {
  class: "tips"
};
const _hoisted_5 = {
  class: "brand-bar"
};
const _hoisted_6 = {
  class: "brand-tabs"
};
const _hoisted_7 = ["onClick"];
const _hoisted_8 = {
  key: 0,
  class: "brand-content"
};
const _hoisted_9 = {
  key: 0,
  class: "sub-tabs"
};
const _hoisted_10 = ["onClick"];
const _hoisted_11 = {
  class: "section"
};
const _hoisted_12 = {
  class: "section-title"
};
const _hoisted_13 = ["onClick"];
const _hoisted_14 = /*#__PURE__*/_withScopeId(() => /*#__PURE__*/Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("span", {
  class: "qa-mark"
}, "Q", -1 /* HOISTED */));
const _hoisted_15 = {
  class: "qa-q"
};
const _hoisted_16 = {
  key: 0,
  class: "qa-body"
};
const _hoisted_17 = {
  class: "qa-answer"
};
const _hoisted_18 = /*#__PURE__*/_withScopeId(() => /*#__PURE__*/Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("span", {
  class: "qa-mark"
}, "A", -1 /* HOISTED */));
const _hoisted_19 = ["src"];
const _hoisted_20 = {
  class: "section"
};
const _hoisted_21 = {
  class: "section-title"
};
const _hoisted_22 = {
  class: "tips"
};
const _hoisted_23 = {
  class: "section"
};
const _hoisted_24 = {
  class: "section-title"
};
const _hoisted_25 = {
  class: "tips"
};
const _hoisted_26 = /*#__PURE__*/_withScopeId(() => /*#__PURE__*/Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("img", {
  class: "help-icon",
  src: _assets_images_download_icon_telegram_svg__WEBPACK_IMPORTED_MODULE_2___default.a,
  alt: ""
}, null, -1 /* HOISTED */));
function render(_ctx, _cache, $props, $setup, $data, $options) {
  var _ctx$recommendPackage;
  const _component_van_icon = Object(vue__WEBPACK_IMPORTED_MODULE_1__["resolveComponent"])("van-icon");
  const _component_guide_content = Object(vue__WEBPACK_IMPORTED_MODULE_1__["resolveComponent"])("guide-content");
  const _component_package_sheet = Object(vue__WEBPACK_IMPORTED_MODULE_1__["resolveComponent"])("package-sheet");
  return Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("div", _hoisted_1, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createCommentVNode"])(" 安装时遇到问题：按识别到的机型默认选中品牌，可手动切换 "), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("section", _hoisted_2, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("h3", _hoisted_3, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])($props.t.android.problemTitle), 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("ul", _hoisted_4, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("li", null, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])($options.detectedLabel ? $options.bt.recognized($options.detectedLabel) : $options.bt.unrecognized), 1 /* TEXT */)]), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("div", _hoisted_5, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("div", _hoisted_6, [(Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(true), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_1__["Fragment"], null, Object(vue__WEBPACK_IMPORTED_MODULE_1__["renderList"])($data.brandKeys, key => {
    return Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("span", {
      key: key,
      class: Object(vue__WEBPACK_IMPORTED_MODULE_1__["normalizeClass"])(["brand-tab", {
        active: key === $data.brand
      }]),
      onClick: $event => $options.selectBrand(key)
    }, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])($options.bt.brands[key].name), 11 /* TEXT, CLASS, PROPS */, _hoisted_7);
  }), 128 /* KEYED_FRAGMENT */))]), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("span", {
    class: "toggle",
    onClick: _cache[0] || (_cache[0] = $event => $data.expanded = !$data.expanded)
  }, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createTextVNode"])(Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])($data.expanded ? $props.t.android.collapse : $props.t.android.expand) + " ", 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createVNode"])(_component_van_icon, {
    name: $data.expanded ? 'arrow-up' : 'arrow-down'
  }, null, 8 /* PROPS */, ["name"])])]), $data.expanded ? (Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("div", _hoisted_8, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createCommentVNode"])(" 华为按系统分 tab "), $options.brandInfo.tabs ? (Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("div", _hoisted_9, [(Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(true), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_1__["Fragment"], null, Object(vue__WEBPACK_IMPORTED_MODULE_1__["renderList"])($options.brandInfo.tabs, item => {
    return Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("span", {
      key: item.key,
      class: Object(vue__WEBPACK_IMPORTED_MODULE_1__["normalizeClass"])(["sub-tab", {
        active: item.key === $options.guide.key
      }]),
      onClick: $event => $options.switchTab(item.key)
    }, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])(item.name), 11 /* TEXT, CLASS, PROPS */, _hoisted_10);
  }), 128 /* KEYED_FRAGMENT */))])) : Object(vue__WEBPACK_IMPORTED_MODULE_1__["createCommentVNode"])("v-if", true), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createVNode"])(_component_guide_content, {
    t: $options.bt,
    guide: $options.guide,
    "brand-name": $options.brandInfo.name,
    theme: "dark",
    "default-expanded": "",
    onPackages: _cache[1] || (_cache[1] = $event => $data.showSheet = true),
    onSwitchTab: $options.switchTab
  }, null, 8 /* PROPS */, ["t", "guide", "brand-name", "onSwitchTab"])])) : Object(vue__WEBPACK_IMPORTED_MODULE_1__["createCommentVNode"])("v-if", true)]), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createCommentVNode"])(" 常见问题 Q&A：默认折叠 "), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("section", _hoisted_11, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("h3", _hoisted_12, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])($props.t.android.qaTitle), 1 /* TEXT */), (Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(true), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_1__["Fragment"], null, Object(vue__WEBPACK_IMPORTED_MODULE_1__["renderList"])($props.t.android.qa, item => {
    return Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("div", {
      class: "qa",
      key: item.key
    }, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("div", {
      class: "qa-header",
      onClick: $event => $options.toggleQa(item.key)
    }, [_hoisted_14, Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("span", _hoisted_15, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])(item.q), 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createVNode"])(_component_van_icon, {
      class: "qa-arrow",
      name: $data.openQa.includes(item.key) ? 'arrow-up' : 'arrow-down'
    }, null, 8 /* PROPS */, ["name"])], 8 /* PROPS */, _hoisted_13), $data.openQa.includes(item.key) ? (Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("div", _hoisted_16, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("div", _hoisted_17, [_hoisted_18, Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("span", null, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])(item.a), 1 /* TEXT */)]), (Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(true), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_1__["Fragment"], null, Object(vue__WEBPACK_IMPORTED_MODULE_1__["renderList"])($props.t.qaImages[item.key] || [], (src, i) => {
      return Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("img", {
        key: i,
        class: "qa-shot",
        src: src,
        alt: ""
      }, null, 8 /* PROPS */, _hoisted_19);
    }), 128 /* KEYED_FRAGMENT */))])) : Object(vue__WEBPACK_IMPORTED_MODULE_1__["createCommentVNode"])("v-if", true)]);
  }), 128 /* KEYED_FRAGMENT */))]), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createCommentVNode"])(" 如何更新 "), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("section", _hoisted_20, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("h3", _hoisted_21, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])($props.t.android.updateTitle), 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("ul", _hoisted_22, [(Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(true), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_1__["Fragment"], null, Object(vue__WEBPACK_IMPORTED_MODULE_1__["renderList"])($props.t.android.updateTips, (tip, i) => {
    return Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("li", {
      key: i,
      class: Object(vue__WEBPACK_IMPORTED_MODULE_1__["normalizeClass"])({
        warn: tip.warn
      })
    }, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])(tip.text || tip), 3 /* TEXT, CLASS */);
  }), 128 /* KEYED_FRAGMENT */))])]), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createCommentVNode"])(" 遇到问题 "), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("section", _hoisted_23, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("h3", _hoisted_24, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])($props.t.android.helpTitle), 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("ul", _hoisted_25, [(Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(true), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_1__["Fragment"], null, Object(vue__WEBPACK_IMPORTED_MODULE_1__["renderList"])($props.t.android.helpTips, (tip, i) => {
    return Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("li", {
      key: i
    }, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])(tip), 1 /* TEXT */);
  }), 128 /* KEYED_FRAGMENT */))]), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("div", {
    class: "help-btn",
    onClick: _cache[2] || (_cache[2] = $event => _ctx.$f.openBrowser($props.t.telegram))
  }, [_hoisted_26, Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("span", null, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])($props.t.android.helpButton), 1 /* TEXT */)])]), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createVNode"])(_component_package_sheet, {
    show: $data.showSheet,
    "onUpdate:show": _cache[3] || (_cache[3] = $event => $data.showSheet = $event),
    t: $options.bt,
    theme: "dark",
    "main-packages": _ctx.mainPackages,
    "backup-packages": _ctx.backupPackages,
    "recommend-id": ((_ctx$recommendPackage = _ctx.recommendPackage) === null || _ctx$recommendPackage === void 0 ? void 0 : _ctx$recommendPackage.id) || '',
    loading: _ctx.packagesLoading,
    harmony6: $data.brand === 'huawei' && $options.guide.key === 'harmony6',
    "btn-text": _ctx.btnText,
    "is-done": $options.isDone,
    onDownload: _cache[4] || (_cache[4] = $event => _ctx.handleDownload($event, true))
  }, null, 8 /* PROPS */, ["show", "t", "main-packages", "backup-packages", "recommend-id", "loading", "harmony6", "btn-text", "is-done"])]);
}

/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader-v16/dist/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/brandPicker.vue?vue&type=template&id=b01187f0":
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/download/brandPicker.vue?vue&type=template&id=b01187f0 ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.runtime.esm-bundler.js");

const _hoisted_1 = {
  class: "picker-header"
};
const _hoisted_2 = {
  class: "picker-title"
};
const _hoisted_3 = {
  class: "picker-sub"
};
const _hoisted_4 = {
  class: "picker-grid"
};
const _hoisted_5 = ["onClick"];
const _hoisted_6 = ["src"];
const _hoisted_7 = {
  class: "picker-foot"
};
function render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_icon = Object(vue__WEBPACK_IMPORTED_MODULE_0__["resolveComponent"])("van-icon");
  const _component_van_popup = Object(vue__WEBPACK_IMPORTED_MODULE_0__["resolveComponent"])("van-popup");
  return Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createBlock"])(_component_van_popup, {
    show: $props.show,
    position: "bottom",
    round: "",
    teleport: "body",
    class: "brand-picker",
    "safe-area-inset-bottom": "",
    "onUpdate:show": _cache[1] || (_cache[1] = $event => _ctx.$emit('update:show', $event))
  }, {
    default: Object(vue__WEBPACK_IMPORTED_MODULE_0__["withCtx"])(() => [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("div", _hoisted_1, [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("span", _hoisted_2, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])($props.t.pickerTitle), 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createVNode"])(_component_van_icon, {
      name: "cross",
      class: "picker-close",
      onClick: _cache[0] || (_cache[0] = $event => _ctx.$emit('update:show', false))
    })]), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("p", _hoisted_3, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])($props.detectedLabel ? $props.t.pickerAuto($props.detectedLabel) : $props.t.pickerUnknown), 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("div", _hoisted_4, [(Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(true), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, Object(vue__WEBPACK_IMPORTED_MODULE_0__["renderList"])($data.brandKeys, key => {
      return Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])("div", {
        key: key,
        class: Object(vue__WEBPACK_IMPORTED_MODULE_0__["normalizeClass"])(["picker-item", {
          active: key === $props.modelValue
        }]),
        onClick: $event => $options.select(key)
      }, [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("img", {
        src: $data.logos[key],
        alt: ""
      }, null, 8 /* PROPS */, _hoisted_6), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("span", null, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])($props.t.brands[key].pickerName || $props.t.brands[key].name), 1 /* TEXT */)], 10 /* CLASS, PROPS */, _hoisted_5);
    }), 128 /* KEYED_FRAGMENT */))]), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("p", _hoisted_7, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])($props.t.pickerFoot), 1 /* TEXT */)]),
    _: 1 /* STABLE */
  }, 8 /* PROPS */, ["show"]);
}

/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader-v16/dist/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/guideContent.vue?vue&type=template&id=828a674c&scoped=true":
/*!**************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/download/guideContent.vue?vue&type=template&id=828a674c&scoped=true ***!
  \**************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony import */ var core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.array.includes.js */ "./node_modules/core-js/modules/es.array.includes.js");
/* harmony import */ var core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.runtime.esm-bundler.js");


const _withScopeId = n => (Object(vue__WEBPACK_IMPORTED_MODULE_1__["pushScopeId"])("data-v-828a674c"), n = n(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["popScopeId"])(), n);
const _hoisted_1 = {
  key: 0,
  class: "video"
};
const _hoisted_2 = ["src"];
const _hoisted_3 = {
  key: 0,
  class: "video-title"
};
const _hoisted_4 = {
  key: 1,
  class: "prepare"
};
const _hoisted_5 = {
  class: "prepare-label"
};
const _hoisted_6 = {
  key: 2,
  class: "step"
};
const _hoisted_7 = {
  class: "step-header"
};
const _hoisted_8 = /*#__PURE__*/_withScopeId(() => /*#__PURE__*/Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("span", {
  class: "step-index"
}, "1", -1 /* HOISTED */));
const _hoisted_9 = {
  class: "step-title"
};
const _hoisted_10 = {
  class: "step-desc"
};
const _hoisted_11 = {
  class: "shots"
};
const _hoisted_12 = ["onClick"];
const _hoisted_13 = {
  class: "step-index"
};
const _hoisted_14 = {
  class: "step-title"
};
const _hoisted_15 = {
  key: 0,
  class: "step-desc"
};
const _hoisted_16 = {
  class: "action-icon"
};
const _hoisted_17 = {
  key: 2,
  class: "shots"
};
const _hoisted_18 = ["src", "onLoad"];
const _hoisted_19 = {
  key: 3,
  class: "faq"
};
const _hoisted_20 = {
  class: "faq-title"
};
const _hoisted_21 = {
  class: "faq-q"
};
const _hoisted_22 = {
  class: "step-desc"
};
const _hoisted_23 = {
  key: 4,
  class: "footer-tip"
};
function render(_ctx, _cache, $props, $setup, $data, $options) {
  var _$props$guide$prepare;
  const _component_van_icon = Object(vue__WEBPACK_IMPORTED_MODULE_1__["resolveComponent"])("van-icon");
  return Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("div", {
    class: Object(vue__WEBPACK_IMPORTED_MODULE_1__["normalizeClass"])(["guide-content", $props.theme])
  }, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createCommentVNode"])(" 视频位：配置了 video 才展示 "), $props.guide.video ? (Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("div", _hoisted_1, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("video", {
    src: $props.guide.video,
    controls: "",
    playsinline: "",
    preload: "metadata"
  }, null, 8 /* PROPS */, _hoisted_2), $props.guide.videoTitle ? (Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("div", _hoisted_3, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])($props.guide.videoTitle), 1 /* TEXT */)) : Object(vue__WEBPACK_IMPORTED_MODULE_1__["createCommentVNode"])("v-if", true)])) : Object(vue__WEBPACK_IMPORTED_MODULE_1__["createCommentVNode"])("v-if", true), (_$props$guide$prepare = $props.guide.prepare) !== null && _$props$guide$prepare !== void 0 && _$props$guide$prepare.length ? (Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("div", _hoisted_4, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("span", _hoisted_5, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])($props.t.prepare), 1 /* TEXT */), (Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(true), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_1__["Fragment"], null, Object(vue__WEBPACK_IMPORTED_MODULE_1__["renderList"])($props.guide.prepare, item => {
    return Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("span", {
      class: "tag orange",
      key: item
    }, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])(item), 1 /* TEXT */);
  }), 128 /* KEYED_FRAGMENT */))])) : Object(vue__WEBPACK_IMPORTED_MODULE_1__["createCommentVNode"])("v-if", true), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createCommentVNode"])(" 图文待补充 "), $props.guide.pending ? (Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("div", _hoisted_6, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("div", _hoisted_7, [_hoisted_8, Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("span", _hoisted_9, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])($props.t.pendingTitle), 1 /* TEXT */)]), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("p", _hoisted_10, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])($props.t.pendingDesc($props.brandName)), 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("div", _hoisted_11, [(Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_1__["Fragment"], null, Object(vue__WEBPACK_IMPORTED_MODULE_1__["renderList"])(2, i => {
    return Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("div", {
      class: "shot-placeholder",
      key: i
    }, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])($props.t.pendingShot($props.brandName)), 1 /* TEXT */);
  }), 64 /* STABLE_FRAGMENT */))])])) : Object(vue__WEBPACK_IMPORTED_MODULE_1__["createCommentVNode"])("v-if", true), (Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(true), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_1__["Fragment"], null, Object(vue__WEBPACK_IMPORTED_MODULE_1__["renderList"])($props.guide.steps || [], (step, i) => {
    return Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("div", {
      class: "step",
      key: step.title
    }, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("div", {
      class: "step-header",
      onClick: $event => $options.toggle(i)
    }, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("span", _hoisted_13, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])(i + 1), 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("span", _hoisted_14, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])(step.title), 1 /* TEXT */), $options.hasImages(step) ? (Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createBlock"])(_component_van_icon, {
      key: 0,
      class: "step-arrow",
      name: $options.isOpen(i) ? 'arrow-up' : 'arrow-down'
    }, null, 8 /* PROPS */, ["name"])) : Object(vue__WEBPACK_IMPORTED_MODULE_1__["createCommentVNode"])("v-if", true)], 8 /* PROPS */, _hoisted_12), step.tag ? (Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("span", {
      key: 0,
      class: Object(vue__WEBPACK_IMPORTED_MODULE_1__["normalizeClass"])(["tag", step.tag.type])
    }, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])(step.tag.text), 3 /* TEXT, CLASS */)) : Object(vue__WEBPACK_IMPORTED_MODULE_1__["createCommentVNode"])("v-if", true), (Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(true), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_1__["Fragment"], null, Object(vue__WEBPACK_IMPORTED_MODULE_1__["renderList"])($options.sectionsOf(step), (section, k) => {
      var _section$images;
      return Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_1__["Fragment"], {
        key: k
      }, [section.desc ? (Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("p", _hoisted_15, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])(section.desc), 1 /* TEXT */)) : Object(vue__WEBPACK_IMPORTED_MODULE_1__["createCommentVNode"])("v-if", true), k === 0 && step.action === 'packages' ? (Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("div", {
        key: 1,
        class: "action-btn",
        onClick: _cache[0] || (_cache[0] = $event => _ctx.$emit('packages'))
      }, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("span", _hoisted_16, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createVNode"])(_component_van_icon, {
        name: "down"
      })]), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("span", null, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])($props.t.otherPackagesBtn), 1 /* TEXT */)])) : Object(vue__WEBPACK_IMPORTED_MODULE_1__["createCommentVNode"])("v-if", true), $options.isOpen(i) && (_section$images = section.images) !== null && _section$images !== void 0 && _section$images.length ? (Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("div", _hoisted_17, [(Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(true), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_1__["Fragment"], null, Object(vue__WEBPACK_IMPORTED_MODULE_1__["renderList"])(section.images, (src, j) => {
        return Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("img", {
          key: j,
          src: src,
          class: Object(vue__WEBPACK_IMPORTED_MODULE_1__["normalizeClass"])({
            wide: $data.wideImages.includes(src)
          }),
          alt: "",
          onLoad: $event => $options.onImageLoad($event, src)
        }, null, 42 /* CLASS, PROPS, HYDRATE_EVENTS */, _hoisted_18);
      }), 128 /* KEYED_FRAGMENT */))])) : Object(vue__WEBPACK_IMPORTED_MODULE_1__["createCommentVNode"])("v-if", true)], 64 /* STABLE_FRAGMENT */);
    }), 128 /* KEYED_FRAGMENT */))]);
  }), 128 /* KEYED_FRAGMENT */)), $props.guide.faq ? (Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("div", _hoisted_19, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("h4", _hoisted_20, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])($props.guide.faq.title), 1 /* TEXT */), (Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(true), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_1__["Fragment"], null, Object(vue__WEBPACK_IMPORTED_MODULE_1__["renderList"])($props.guide.faq.items, item => {
    return Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("div", {
      class: "faq-item",
      key: item.title
    }, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("div", _hoisted_21, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])(item.title), 1 /* TEXT */), item.tag ? (Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("span", {
      key: 0,
      class: Object(vue__WEBPACK_IMPORTED_MODULE_1__["normalizeClass"])(["tag", item.tag.type])
    }, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])(item.tag.text), 3 /* TEXT, CLASS */)) : Object(vue__WEBPACK_IMPORTED_MODULE_1__["createCommentVNode"])("v-if", true), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("p", _hoisted_22, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])(item.desc), 1 /* TEXT */)]);
  }), 128 /* KEYED_FRAGMENT */))])) : Object(vue__WEBPACK_IMPORTED_MODULE_1__["createCommentVNode"])("v-if", true), $props.guide.footer ? (Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("div", _hoisted_23, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createTextVNode"])(Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])($props.guide.footer.text) + " ", 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("a", {
    onClick: _cache[1] || (_cache[1] = $event => _ctx.$emit('switch-tab', $props.guide.footer.tab))
  }, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])($props.guide.footer.link), 1 /* TEXT */)])) : Object(vue__WEBPACK_IMPORTED_MODULE_1__["createCommentVNode"])("v-if", true)], 2 /* CLASS */);
}

/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader-v16/dist/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/iosGuide.vue?vue&type=template&id=f6a7ba28&scoped=true":
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/download/iosGuide.vue?vue&type=template&id=f6a7ba28&scoped=true ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.runtime.esm-bundler.js");

const _withScopeId = n => (Object(vue__WEBPACK_IMPORTED_MODULE_0__["pushScopeId"])("data-v-f6a7ba28"), n = n(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["popScopeId"])(), n);
const _hoisted_1 = {
  class: "ios-guide"
};
const _hoisted_2 = {
  class: "title"
};
const _hoisted_3 = {
  class: "label"
};
const _hoisted_4 = {
  class: "desc"
};
const _hoisted_5 = ["src"];
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])("div", _hoisted_1, [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("h3", _hoisted_2, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])($props.t.ios.title), 1 /* TEXT */), (Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(true), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, Object(vue__WEBPACK_IMPORTED_MODULE_0__["renderList"])($props.t.ios.steps, step => {
    return Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])("div", {
      class: "step",
      key: step.label
    }, [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("span", _hoisted_3, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])(step.label), 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("p", _hoisted_4, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])(step.desc), 1 /* TEXT */), (Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(true), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, Object(vue__WEBPACK_IMPORTED_MODULE_0__["renderList"])(step.items, (item, i) => {
      return Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])("div", {
        class: "item",
        key: i
      }, [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("p", {
        class: Object(vue__WEBPACK_IMPORTED_MODULE_0__["normalizeClass"])(["item-text", {
          numbered: /^\d+\./.test(item.text)
        }])
      }, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])(item.text), 3 /* TEXT, CLASS */), (Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(true), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, Object(vue__WEBPACK_IMPORTED_MODULE_0__["renderList"])(item.image && $props.t.iosImages[item.image] || [], (src, j) => {
        return Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])("img", {
          key: j,
          class: "shot",
          src: src,
          alt: ""
        }, null, 8 /* PROPS */, _hoisted_5);
      }), 128 /* KEYED_FRAGMENT */))]);
    }), 128 /* KEYED_FRAGMENT */))]);
  }), 128 /* KEYED_FRAGMENT */))]);
}

/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader-v16/dist/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/packageSheet.vue?vue&type=template&id=d1071594":
/*!**************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/download/packageSheet.vue?vue&type=template&id=d1071594 ***!
  \**************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.runtime.esm-bundler.js");
/* harmony import */ var _assets_images_download_ave_logo_svg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/assets/images/download/ave-logo.svg */ "./src/assets/images/download/ave-logo.svg");
/* harmony import */ var _assets_images_download_ave_logo_svg__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_assets_images_download_ave_logo_svg__WEBPACK_IMPORTED_MODULE_1__);


const _hoisted_1 = {
  class: "sheet-header"
};
const _hoisted_2 = {
  class: "sheet-title"
};
const _hoisted_3 = {
  class: "sheet-body"
};
const _hoisted_4 = {
  class: "group-title"
};
const _hoisted_5 = {
  key: 0,
  class: "badge warn"
};
const _hoisted_6 = /*#__PURE__*/Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("img", {
  class: "logo",
  src: _assets_images_download_ave_logo_svg__WEBPACK_IMPORTED_MODULE_1___default.a,
  alt: ""
}, null, -1 /* HOISTED */);
const _hoisted_7 = {
  class: "info"
};
const _hoisted_8 = {
  class: "name"
};
const _hoisted_9 = /*#__PURE__*/Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("span", {
  class: "remark"
}, "Ave.ai apk", -1 /* HOISTED */);
const _hoisted_10 = ["onClick"];
const _hoisted_11 = {
  class: "group-title"
};
const _hoisted_12 = {
  class: "notice"
};
const _hoisted_13 = {
  class: "notice-title"
};
const _hoisted_14 = {
  key: 0,
  class: "badge"
};
const _hoisted_15 = /*#__PURE__*/Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("img", {
  class: "logo",
  src: _assets_images_download_ave_logo_svg__WEBPACK_IMPORTED_MODULE_1___default.a,
  alt: ""
}, null, -1 /* HOISTED */);
const _hoisted_16 = {
  class: "name"
};
const _hoisted_17 = ["onClick"];
function render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_icon = Object(vue__WEBPACK_IMPORTED_MODULE_0__["resolveComponent"])("van-icon");
  const _component_van_loading = Object(vue__WEBPACK_IMPORTED_MODULE_0__["resolveComponent"])("van-loading");
  const _component_van_popup = Object(vue__WEBPACK_IMPORTED_MODULE_0__["resolveComponent"])("van-popup");
  return Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createBlock"])(_component_van_popup, {
    show: $props.show,
    position: "bottom",
    round: "",
    teleport: "body",
    class: Object(vue__WEBPACK_IMPORTED_MODULE_0__["normalizeClass"])(["package-sheet", $props.theme]),
    "safe-area-inset-bottom": "",
    "onUpdate:show": _cache[1] || (_cache[1] = $event => _ctx.$emit('update:show', $event))
  }, {
    default: Object(vue__WEBPACK_IMPORTED_MODULE_0__["withCtx"])(() => [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("div", _hoisted_1, [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("span", _hoisted_2, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])($props.t.sheetTitle), 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("span", {
      class: "sheet-close",
      onClick: _cache[0] || (_cache[0] = $event => _ctx.$emit('update:show', false))
    }, [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createTextVNode"])(Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])($props.t.collapse), 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createVNode"])(_component_van_icon, {
      name: "arrow-down"
    })])]), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("div", _hoisted_3, [$props.mainPackages.length ? (Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_0__["Fragment"], {
      key: 0
    }, [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createCommentVNode"])(" 与 download/packages 统一：标题用「下载安装包」，名称下固定显示 Ave.ai apk "), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("div", _hoisted_4, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])(_ctx.$t('dlInstallPackage')), 1 /* TEXT */), (Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(true), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, Object(vue__WEBPACK_IMPORTED_MODULE_0__["renderList"])($props.mainPackages, item => {
      return Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])("div", {
        class: "item",
        key: item.id
      }, [$props.harmony6 ? (Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])("span", _hoisted_5, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])($props.t.harmony6Unavailable), 1 /* TEXT */)) : Object(vue__WEBPACK_IMPORTED_MODULE_0__["createCommentVNode"])("v-if", true), _hoisted_6, Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("div", _hoisted_7, [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("span", _hoisted_8, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])(item.name), 1 /* TEXT */), _hoisted_9]), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("div", {
        class: Object(vue__WEBPACK_IMPORTED_MODULE_0__["normalizeClass"])(["btn", {
          done: $props.isDone(item)
        }]),
        onClick: $event => _ctx.$emit('download', item)
      }, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])($props.btnText(item)), 11 /* TEXT, CLASS, PROPS */, _hoisted_10)]);
    }), 128 /* KEYED_FRAGMENT */))], 64 /* STABLE_FRAGMENT */)) : Object(vue__WEBPACK_IMPORTED_MODULE_0__["createCommentVNode"])("v-if", true), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("div", _hoisted_11, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])($props.t.backupPkg), 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("div", _hoisted_12, [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("div", _hoisted_13, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])($props.t.noticeTitle), 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("ul", null, [(Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(true), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, Object(vue__WEBPACK_IMPORTED_MODULE_0__["renderList"])($props.t.noticeTips, tip => {
      return Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])("li", {
        key: tip
      }, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])(tip), 1 /* TEXT */);
    }), 128 /* KEYED_FRAGMENT */))])]), $props.loading ? (Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createBlock"])(_component_van_loading, {
      key: 1,
      class: "loading",
      size: "20"
    })) : Object(vue__WEBPACK_IMPORTED_MODULE_0__["createCommentVNode"])("v-if", true), (Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(true), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, Object(vue__WEBPACK_IMPORTED_MODULE_0__["renderList"])($props.backupPackages, item => {
      return Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])("div", {
        class: "item",
        key: item.id
      }, [item.id === $props.recommendId ? (Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])("span", _hoisted_14, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])($props.t.recommend), 1 /* TEXT */)) : Object(vue__WEBPACK_IMPORTED_MODULE_0__["createCommentVNode"])("v-if", true), _hoisted_15, Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("span", _hoisted_16, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])(item.name), 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("div", {
        class: Object(vue__WEBPACK_IMPORTED_MODULE_0__["normalizeClass"])(["btn", {
          done: $props.isDone(item)
        }]),
        onClick: $event => _ctx.$emit('download', item)
      }, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])($props.btnText(item)), 11 /* TEXT, CLASS, PROPS */, _hoisted_17)]);
    }), 128 /* KEYED_FRAGMENT */))])]),
    _: 1 /* STABLE */
  }, 8 /* PROPS */, ["show", "class"]);
}

/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader-v16/dist/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/downloadPackages.vue?vue&type=template&id=10ed432f&scoped=true":
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/downloadPackages.vue?vue&type=template&id=10ed432f&scoped=true ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony import */ var core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.array.includes.js */ "./node_modules/core-js/modules/es.array.includes.js");
/* harmony import */ var core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.runtime.esm-bundler.js");
/* harmony import */ var _assets_images_download_banner_arrow_png__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/assets/images/download/banner-arrow.png */ "./src/assets/images/download/banner-arrow.png");
/* harmony import */ var _assets_images_download_banner_arrow_png__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_assets_images_download_banner_arrow_png__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _assets_images_download_banner_new_svg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/assets/images/download/banner-new.svg */ "./src/assets/images/download/banner-new.svg");
/* harmony import */ var _assets_images_download_banner_new_svg__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_assets_images_download_banner_new_svg__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _assets_images_download_banner_mascot_png__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/assets/images/download/banner-mascot.png */ "./src/assets/images/download/banner-mascot.png");
/* harmony import */ var _assets_images_download_banner_mascot_png__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_assets_images_download_banner_mascot_png__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _assets_images_download_ave_logo_svg__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/assets/images/download/ave-logo.svg */ "./src/assets/images/download/ave-logo.svg");
/* harmony import */ var _assets_images_download_ave_logo_svg__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_assets_images_download_ave_logo_svg__WEBPACK_IMPORTED_MODULE_5__);






const _withScopeId = n => (Object(vue__WEBPACK_IMPORTED_MODULE_1__["pushScopeId"])("data-v-10ed432f"), n = n(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["popScopeId"])(), n);
const _hoisted_1 = {
  class: "download-packages"
};
const _hoisted_2 = {
  class: "main"
};
const _hoisted_3 = /*#__PURE__*/_withScopeId(() => /*#__PURE__*/Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("div", {
  class: "banner"
}, [/*#__PURE__*/Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("img", {
  class: "banner-arrow",
  src: _assets_images_download_banner_arrow_png__WEBPACK_IMPORTED_MODULE_2___default.a,
  alt: ""
}), /*#__PURE__*/Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("img", {
  class: "banner-new",
  src: _assets_images_download_banner_new_svg__WEBPACK_IMPORTED_MODULE_3___default.a,
  alt: ""
})], -1 /* HOISTED */));
const _hoisted_4 = {
  class: "banner-inner"
};
const _hoisted_5 = {
  class: "tag"
};
const _hoisted_6 = /*#__PURE__*/_withScopeId(() => /*#__PURE__*/Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("img", {
  class: "mascot",
  src: _assets_images_download_banner_mascot_png__WEBPACK_IMPORTED_MODULE_4___default.a,
  alt: ""
}, null, -1 /* HOISTED */));
const _hoisted_7 = {
  class: "title"
};
const _hoisted_8 = {
  class: "slogan-row"
};
const _hoisted_9 = {
  class: "slogan"
};
const _hoisted_10 = {
  class: "highlight"
};
const _hoisted_11 = {
  class: "safe-tip"
};
const _hoisted_12 = {
  class: "tips"
};
const _hoisted_13 = {
  class: "tips-text"
};
const _hoisted_14 = {
  class: "list"
};
const _hoisted_15 = {
  key: 0,
  class: "group-title"
};
const _hoisted_16 = /*#__PURE__*/_withScopeId(() => /*#__PURE__*/Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("img", {
  class: "logo",
  src: _assets_images_download_ave_logo_svg__WEBPACK_IMPORTED_MODULE_5___default.a,
  alt: ""
}, null, -1 /* HOISTED */));
const _hoisted_17 = {
  class: "info"
};
const _hoisted_18 = {
  class: "name"
};
const _hoisted_19 = {
  key: 0,
  class: "remark"
};
const _hoisted_20 = ["onClick"];
function render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_nav_bar = Object(vue__WEBPACK_IMPORTED_MODULE_1__["resolveComponent"])("van-nav-bar");
  const _component_van_loading = Object(vue__WEBPACK_IMPORTED_MODULE_1__["resolveComponent"])("van-loading");
  return Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("div", _hoisted_1, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createVNode"])(_component_van_nav_bar, {
    title: _ctx.$t('dlBackupPackages'),
    "left-text": "",
    "left-arrow": "",
    onClickLeft: $options.onBack,
    fixed: "",
    placeholder: "",
    "safe-area-inset-top": "",
    "z-index": "2"
  }, null, 8 /* PROPS */, ["title", "onClickLeft"]), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("div", _hoisted_2, [_hoisted_3, Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("div", _hoisted_4, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("div", _hoisted_5, [_hoisted_6, Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("span", null, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])(_ctx.$t('dlMigrateTag')), 1 /* TEXT */)]), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("div", _hoisted_7, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])(_ctx.$t('dlCannotUpdate')), 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("div", _hoisted_8, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("span", _hoisted_9, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createTextVNode"])(Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])(_ctx.$t('dlTryOther')), 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("span", _hoisted_10, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])(_ctx.$t('dlOtherPkg')), 1 /* TEXT */)]), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("span", _hoisted_11, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])(_ctx.$t('dlSafeTip')), 1 /* TEXT */)])]), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("div", _hoisted_12, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("div", _hoisted_13, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("p", null, "1." + Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])(_ctx.$t('dlTipAirplane')), 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("p", null, "2." + Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])(_ctx.$t('dlTipMigrate')), 1 /* TEXT */)]), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("div", {
    class: "tips-link",
    onClick: _cache[0] || (_cache[0] = (...args) => $options.goGuide && $options.goGuide(...args))
  }, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])(_ctx.$t('dlInstallTutorial')), 1 /* TEXT */)]), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("div", _hoisted_14, [_ctx.packagesLoading ? (Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createBlock"])(_component_van_loading, {
    key: 0,
    class: "loading",
    size: "20"
  })) : Object(vue__WEBPACK_IMPORTED_MODULE_1__["createCommentVNode"])("v-if", true), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createCommentVNode"])(" app_type 为 0 的是主安装包，其余放到备用安装包 "), (Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(true), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_1__["Fragment"], null, Object(vue__WEBPACK_IMPORTED_MODULE_1__["renderList"])($options.groups, group => {
    return Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_1__["Fragment"], {
      key: group.key
    }, [group.list.length ? (Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("div", _hoisted_15, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])(_ctx.$t(group.title)), 1 /* TEXT */)) : Object(vue__WEBPACK_IMPORTED_MODULE_1__["createCommentVNode"])("v-if", true), (Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(true), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_1__["Fragment"], null, Object(vue__WEBPACK_IMPORTED_MODULE_1__["renderList"])(group.list, item => {
      return Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("div", {
        class: "item",
        key: item.id
      }, [_hoisted_16, Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("div", _hoisted_17, [Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("span", _hoisted_18, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])(item.name), 1 /* TEXT */), group.key === 'main' ? (Object(vue__WEBPACK_IMPORTED_MODULE_1__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementBlock"])("span", _hoisted_19, "Ave.ai apk")) : Object(vue__WEBPACK_IMPORTED_MODULE_1__["createCommentVNode"])("v-if", true)]), Object(vue__WEBPACK_IMPORTED_MODULE_1__["createElementVNode"])("div", {
        class: Object(vue__WEBPACK_IMPORTED_MODULE_1__["normalizeClass"])(["btn", {
          downloaded: _ctx.isInstalled(item) || _ctx.downloadedIds.includes(item.id)
        }]),
        onClick: Object(vue__WEBPACK_IMPORTED_MODULE_1__["withModifiers"])($event => _ctx.handleDownload(item), ["stop"])
      }, Object(vue__WEBPACK_IMPORTED_MODULE_1__["toDisplayString"])(_ctx.btnText(item)), 11 /* TEXT, CLASS, PROPS */, _hoisted_20)]);
    }), 128 /* KEYED_FRAGMENT */))], 64 /* STABLE_FRAGMENT */);
  }), 128 /* KEYED_FRAGMENT */))])])]);
}

/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader-v16/dist/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/installHelp.vue?vue&type=template&id=a1dd355c&scoped=true":
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/installHelp.vue?vue&type=template&id=a1dd355c&scoped=true ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.runtime.esm-bundler.js");
/* harmony import */ var _assets_images_download_banner_arrow_png__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/assets/images/download/banner-arrow.png */ "./src/assets/images/download/banner-arrow.png");
/* harmony import */ var _assets_images_download_banner_arrow_png__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_assets_images_download_banner_arrow_png__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _assets_images_download_ave_logo_svg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/assets/images/download/ave-logo.svg */ "./src/assets/images/download/ave-logo.svg");
/* harmony import */ var _assets_images_download_ave_logo_svg__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_assets_images_download_ave_logo_svg__WEBPACK_IMPORTED_MODULE_2__);



const _withScopeId = n => (Object(vue__WEBPACK_IMPORTED_MODULE_0__["pushScopeId"])("data-v-a1dd355c"), n = n(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["popScopeId"])(), n);
const _hoisted_1 = {
  class: "install-help"
};
const _hoisted_2 = {
  class: "hero"
};
const _hoisted_3 = /*#__PURE__*/_withScopeId(() => /*#__PURE__*/Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("img", {
  class: "hero-arrow",
  src: _assets_images_download_banner_arrow_png__WEBPACK_IMPORTED_MODULE_1___default.a,
  alt: ""
}, null, -1 /* HOISTED */));
const _hoisted_4 = ["src"];
const _hoisted_5 = {
  class: "brand-title"
};
const _hoisted_6 = {
  class: "brand-hint"
};
const _hoisted_7 = {
  key: 0,
  class: "tabs"
};
const _hoisted_8 = ["onClick"];
const _hoisted_9 = ["src"];
const _hoisted_10 = {
  class: "main"
};
const _hoisted_11 = {
  key: 1,
  class: "bottom-bar"
};
const _hoisted_12 = {
  class: "bottom-head"
};
const _hoisted_13 = {
  class: "bottom-title"
};
const _hoisted_14 = {
  key: 0,
  class: "bottom-item"
};
const _hoisted_15 = {
  class: "badge"
};
const _hoisted_16 = /*#__PURE__*/_withScopeId(() => /*#__PURE__*/Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("img", {
  class: "logo",
  src: _assets_images_download_ave_logo_svg__WEBPACK_IMPORTED_MODULE_2___default.a,
  alt: ""
}, null, -1 /* HOISTED */));
const _hoisted_17 = {
  class: "name"
};
function render(_ctx, _cache, $props, $setup, $data, $options) {
  var _ctx$recommendPackage;
  const _component_van_nav_bar = Object(vue__WEBPACK_IMPORTED_MODULE_0__["resolveComponent"])("van-nav-bar");
  const _component_guide_content = Object(vue__WEBPACK_IMPORTED_MODULE_0__["resolveComponent"])("guide-content");
  const _component_van_icon = Object(vue__WEBPACK_IMPORTED_MODULE_0__["resolveComponent"])("van-icon");
  const _component_van_loading = Object(vue__WEBPACK_IMPORTED_MODULE_0__["resolveComponent"])("van-loading");
  const _component_package_sheet = Object(vue__WEBPACK_IMPORTED_MODULE_0__["resolveComponent"])("package-sheet");
  const _component_brand_picker = Object(vue__WEBPACK_IMPORTED_MODULE_0__["resolveComponent"])("brand-picker");
  return Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])("div", _hoisted_1, [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createVNode"])(_component_van_nav_bar, {
    title: $options.t.pageTitle,
    "left-arrow": "",
    onClickLeft: $options.onBack,
    fixed: "",
    placeholder: "",
    "safe-area-inset-top": "",
    "z-index": "2"
  }, null, 8 /* PROPS */, ["title", "onClickLeft"]), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("div", _hoisted_2, [_hoisted_3, Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("img", {
    class: "brand-logo",
    src: $data.logos[$data.brand],
    alt: ""
  }, null, 8 /* PROPS */, _hoisted_4), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("div", _hoisted_5, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])($options.brandInfo.title), 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("div", _hoisted_6, [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createTextVNode"])(Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])($data.device && !$data.manual ? $options.t.detectedHint($options.brandInfo.name) : $options.t.showingHint($options.brandInfo.name)) + " ", 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("a", {
    class: "switch",
    onClick: _cache[0] || (_cache[0] = $event => $data.showPicker = true)
  }, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])($options.t.switchModel), 1 /* TEXT */)])]), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createCommentVNode"])(" 华为按系统分 tab "), $options.brandInfo.tabs ? (Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])("div", _hoisted_7, [(Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(true), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])(vue__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, Object(vue__WEBPACK_IMPORTED_MODULE_0__["renderList"])($options.brandInfo.tabs, item => {
    return Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])("div", {
      key: item.key,
      class: Object(vue__WEBPACK_IMPORTED_MODULE_0__["normalizeClass"])(["tab", {
        active: item.key === $options.guide.key
      }]),
      onClick: $event => $options.switchTab(item.key)
    }, [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("img", {
      class: "tab-icon",
      src: $data.tabIcons[item.key],
      alt: ""
    }, null, 8 /* PROPS */, _hoisted_9), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("span", null, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])(item.name), 1 /* TEXT */)], 10 /* CLASS, PROPS */, _hoisted_8);
  }), 128 /* KEYED_FRAGMENT */))])) : Object(vue__WEBPACK_IMPORTED_MODULE_0__["createCommentVNode"])("v-if", true), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("div", _hoisted_10, [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createVNode"])(_component_guide_content, {
    t: $options.t,
    guide: $options.guide,
    "brand-name": $options.brandInfo.name,
    theme: "light",
    "default-expanded": "",
    onPackages: _cache[1] || (_cache[1] = $event => $data.showSheet = true),
    onSwitchTab: $options.switchTab
  }, null, 8 /* PROPS */, ["t", "guide", "brand-name", "onSwitchTab"])]), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createCommentVNode"])(" 吸底：推荐安装包 "), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createCommentVNode"])(" 安装包接口失败（列表为空）时隐藏，避免只剩标题和空的「全部」 "), _ctx.packagesLoading || _ctx.packages.length ? (Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])("div", _hoisted_11, [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("div", _hoisted_12, [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("span", _hoisted_13, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])($options.t.stillFail), 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("a", {
    class: "bottom-all",
    onClick: _cache[2] || (_cache[2] = $event => $data.showSheet = true)
  }, [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createTextVNode"])(Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])($options.t.allPackages), 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createVNode"])(_component_van_icon, {
    name: "arrow-up"
  })])]), _ctx.recommendPackage ? (Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementBlock"])("div", _hoisted_14, [Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("span", _hoisted_15, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])($options.t.recommend), 1 /* TEXT */), _hoisted_16, Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("span", _hoisted_17, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])(_ctx.recommendPackage.name), 1 /* TEXT */), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createElementVNode"])("div", {
    class: Object(vue__WEBPACK_IMPORTED_MODULE_0__["normalizeClass"])(["btn", {
      done: $options.isDone(_ctx.recommendPackage)
    }]),
    onClick: _cache[3] || (_cache[3] = $event => _ctx.handleDownload(_ctx.recommendPackage))
  }, Object(vue__WEBPACK_IMPORTED_MODULE_0__["toDisplayString"])(_ctx.btnText(_ctx.recommendPackage)), 3 /* TEXT, CLASS */)])) : _ctx.packagesLoading ? (Object(vue__WEBPACK_IMPORTED_MODULE_0__["openBlock"])(), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createBlock"])(_component_van_loading, {
    key: 1,
    class: "loading",
    size: "20"
  })) : Object(vue__WEBPACK_IMPORTED_MODULE_0__["createCommentVNode"])("v-if", true)])) : Object(vue__WEBPACK_IMPORTED_MODULE_0__["createCommentVNode"])("v-if", true), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createVNode"])(_component_package_sheet, {
    show: $data.showSheet,
    "onUpdate:show": _cache[4] || (_cache[4] = $event => $data.showSheet = $event),
    t: $options.t,
    theme: "light",
    "main-packages": _ctx.mainPackages,
    "backup-packages": _ctx.backupPackages,
    "recommend-id": ((_ctx$recommendPackage = _ctx.recommendPackage) === null || _ctx$recommendPackage === void 0 ? void 0 : _ctx$recommendPackage.id) || '',
    loading: _ctx.packagesLoading,
    harmony6: $options.isHarmony6,
    "btn-text": _ctx.btnText,
    "is-done": $options.isDone,
    onDownload: _cache[5] || (_cache[5] = $event => _ctx.handleDownload($event, true))
  }, null, 8 /* PROPS */, ["show", "t", "main-packages", "backup-packages", "recommend-id", "loading", "harmony6", "btn-text", "is-done"]), Object(vue__WEBPACK_IMPORTED_MODULE_0__["createVNode"])(_component_brand_picker, {
    show: $data.showPicker,
    "onUpdate:show": _cache[6] || (_cache[6] = $event => $data.showPicker = $event),
    t: $options.t,
    "model-value": $data.brand,
    "detected-label": $options.detectedLabel,
    "onUpdate:modelValue": $options.selectBrand
  }, null, 8 /* PROPS */, ["show", "t", "model-value", "detected-label", "onUpdate:modelValue"])]);
}

/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download.vue?vue&type=style&index=0&id=6c4282a2&lang=scss&scoped=true":
/*!*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/download.vue?vue&type=style&index=0&id=6c4282a2&lang=scss&scoped=true ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
exports = ___CSS_LOADER_API_IMPORT___(false);
// Module
exports.push([module.i, ".download[data-v-6c4282a2] {\n  position: fixed;\n  inset: 0;\n  overflow-y: auto;\n  -webkit-overflow-scrolling: touch;\n  background: #000515;\n  color: #fff;\n  font-size: 0.28rem;\n}\n.content[data-v-6c4282a2] {\n  padding-bottom: calc(0.48rem + env(safe-area-inset-bottom));\n}\n.content.has-header[data-v-6c4282a2] {\n  padding-top: 1rem;\n}\n.hero[data-v-6c4282a2] {\n  position: relative;\n  height: 8.76rem;\n  overflow: hidden;\n}\n.hero .hero-clip[data-v-6c4282a2] {\n  position: absolute;\n  left: 0;\n  right: 0;\n  top: 0.24rem;\n  height: 7.88rem;\n  overflow: hidden;\n}\n.hero .hero-bg[data-v-6c4282a2] {\n  position: absolute;\n  left: 50%;\n  top: -2.32rem;\n  width: 13.46rem;\n  height: 10.34rem;\n  max-width: none;\n  transform: translateX(-50%);\n  object-fit: cover;\n}\n.hero .hero-light[data-v-6c4282a2] {\n  position: absolute;\n  left: 50%;\n  top: 5.42rem;\n  width: 9.04rem;\n  height: 2.46rem;\n  transform: translateX(-50%);\n}\n.hero .hero-light img[data-v-6c4282a2] {\n  position: absolute;\n  left: 50%;\n  top: 50%;\n  width: 2.46rem;\n  height: 9.04rem;\n  max-width: none;\n  transform: translate(-50%, -50%) rotate(90deg) scaleY(-1);\n}\n.hero .hero-phone[data-v-6c4282a2] {\n  position: absolute;\n  left: 50%;\n  top: 1rem;\n  width: 3rem;\n  height: 6.42rem;\n  padding: 0.04rem;\n  transform: translateX(-50%);\n  background: #21262f;\n  border-radius: 0.48rem;\n  overflow: hidden;\n}\n.hero .hero-phone img[data-v-6c4282a2] {\n  display: block;\n  width: 100%;\n  height: 100%;\n  border-radius: 0.44rem;\n  object-fit: cover;\n}\n.title[data-v-6c4282a2] {\n  position: relative;\n  margin: -1.18rem 0 0;\n  font-size: 0.48rem;\n  line-height: 0.58rem;\n  font-weight: 700;\n  text-align: center;\n  color: #fff;\n}\n.tagline[data-v-6c4282a2] {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 0.08rem 0.26rem;\n  margin: 0.24rem 0 0;\n  padding: 0 0.4rem;\n  font-size: 0.26rem;\n  line-height: 0.36rem;\n  color: #b6bac8;\n}\n.actions[data-v-6c4282a2] {\n  margin-top: 0.64rem;\n  padding: 0 0.4rem;\n}\n.actions .btn[data-v-6c4282a2] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.12rem;\n  min-height: 1rem;\n  padding: 0.22rem 0.42rem;\n  border-radius: 19.98rem;\n  background: #161926;\n  font-size: 0.28rem;\n  font-weight: 500;\n  color: #fff;\n  cursor: pointer;\n}\n.actions .btn[data-v-6c4282a2]:active {\n  opacity: 0.8;\n}\n.actions .btn + .btn[data-v-6c4282a2] {\n  margin-top: 0.24rem;\n}\n.actions .btn-icon[data-v-6c4282a2] {\n  flex-shrink: 0;\n  width: 0.56rem;\n  height: 0.56rem;\n  padding: 0.04rem;\n}\n.guide-link[data-v-6c4282a2] {\n  display: flex;\n  align-items: center;\n  font-size: 0.28rem;\n  line-height: 0.4rem;\n  font-weight: 500;\n}\n.guide-link a[data-v-6c4282a2] {\n  color: #fff;\n  cursor: pointer;\n}\n.guide-link.ios[data-v-6c4282a2] {\n  justify-content: center;\n  margin-top: 0.44rem;\n}\n.guide-link.ios a[data-v-6c4282a2] {\n  text-decoration: underline;\n  text-underline-offset: 0.06rem;\n}\n.guide-link.android[data-v-6c4282a2] {\n  justify-content: space-between;\n  gap: 0.18rem;\n  max-width: 6.6rem;\n  margin: 0.32rem auto 0;\n  padding: 0 0 0 0;\n}\n.guide-link.android > a[data-v-6c4282a2] {\n  flex-shrink: 0;\n  text-decoration: underline dotted;\n  text-underline-offset: 0.08rem;\n}\n.guide-link .backup-btn[data-v-6c4282a2] {\n  flex: 0 1 4.8rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 1rem;\n  gap: 0.12rem;\n  border-radius: 0.5rem;\n  background: #161926;\n  color: #fff;\n}\n.guide-link .backup-btn .backup-icon[data-v-6c4282a2] {\n  width: 0.52rem;\n  height: 0.52rem;\n}\n.guide-link .backup-btn .backup-arrow[data-v-6c4282a2] {\n  margin-left: 0.12rem;\n  font-size: 0.24rem;\n  color: #b6bac8;\n}\n.problem-tip[data-v-6c4282a2] {\n  margin: 0.8rem 0.4rem 0;\n  font-size: 0.28rem;\n  line-height: 0.4rem;\n  text-align: center;\n  color: #fff;\n}\n.guide[data-v-6c4282a2] {\n  margin-top: 0.94rem;\n}\n.guide.ios[data-v-6c4282a2] {\n  margin-top: 1.06rem;\n}\n.back-top[data-v-6c4282a2] {\n  border: 0.02rem solid rgba(255, 255, 255, 0.12);\n  position: fixed;\n  right: 0.32rem;\n  bottom: calc(0.48rem + env(safe-area-inset-bottom));\n  z-index: 3;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 0.88rem;\n  height: 0.88rem;\n  border-radius: 50%;\n  background: #1d2130;\n  font-size: 0.4rem;\n  color: #fff;\n  cursor: pointer;\n}\n.header[data-v-6c4282a2] {\n  background: #2c3254;\n  height: 1rem;\n  padding: 0.4rem 0.2rem;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  position: fixed;\n  width: 100%;\n  z-index: 2;\n}\n.header img[data-v-6c4282a2] {\n  width: 2.16rem;\n}\n.header .open[data-v-6c4282a2] {\n  padding: 0.08rem 0.4rem;\n}", ""]);
// Exports
module.exports = exports;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/androidGuide.vue?vue&type=style&index=0&id=1d09984a&lang=scss&scoped=true":
/*!********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/download/androidGuide.vue?vue&type=style&index=0&id=1d09984a&lang=scss&scoped=true ***!
  \********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
exports = ___CSS_LOADER_API_IMPORT___(false);
// Module
exports.push([module.i, ".android-guide[data-v-1d09984a] {\n  padding: 0 0.48rem;\n  text-align: left;\n}\n.section + .section[data-v-1d09984a] {\n  margin-top: 0.96rem;\n}\n.section-title[data-v-1d09984a] {\n  margin: 0 0 0.32rem;\n  font-size: 0.4rem;\n  line-height: 0.56rem;\n  font-weight: 600;\n  color: #fff;\n}\n.tips[data-v-1d09984a] {\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n.tips li[data-v-1d09984a] {\n  position: relative;\n  padding-left: 0.26rem;\n  font-size: 0.28rem;\n  line-height: 0.44rem;\n  color: #b6bac8;\n}\n.tips li[data-v-1d09984a]::before {\n  content: \"\";\n  position: absolute;\n  left: 0;\n  top: 0.18rem;\n  width: 0.08rem;\n  height: 0.08rem;\n  border-radius: 50%;\n  background: #b6bac8;\n}\n.tips li + li[data-v-1d09984a] {\n  margin-top: 0.32rem;\n}\n.tips li.warn[data-v-1d09984a] {\n  color: #ffb000;\n}\n.tips li.warn[data-v-1d09984a]::before {\n  background: #ffb000;\n}\n.brand-bar[data-v-1d09984a] {\n  display: flex;\n  align-items: center;\n  gap: 0.16rem;\n  margin-top: 0.32rem;\n  border-bottom: 0.02rem solid rgba(255, 255, 255, 0.1);\n}\n.brand-bar .brand-tabs[data-v-1d09984a] {\n  flex: 1;\n  display: flex;\n  gap: 0.32rem;\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.brand-bar .brand-tabs[data-v-1d09984a]::-webkit-scrollbar {\n  display: none;\n}\n.brand-bar .brand-tab[data-v-1d09984a] {\n  position: relative;\n  flex-shrink: 0;\n  padding: 0.12rem 0 0.2rem;\n  font-size: 0.3rem;\n  line-height: 0.4rem;\n  color: #8b8fa3;\n  white-space: nowrap;\n  cursor: pointer;\n}\n.brand-bar .brand-tab.active[data-v-1d09984a] {\n  font-weight: 600;\n  color: #fff;\n}\n.brand-bar .brand-tab.active[data-v-1d09984a]::after {\n  content: \"\";\n  position: absolute;\n  left: 50%;\n  bottom: 0;\n  width: 0.28rem;\n  height: 0.06rem;\n  border-radius: 0.04rem;\n  background: #fff;\n  transform: translateX(-50%);\n}\n.brand-bar .toggle[data-v-1d09984a] {\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.08rem;\n  padding: 0.12rem 0 0.2rem;\n  font-size: 0.28rem;\n  line-height: 0.4rem;\n  color: #b6bac8;\n  cursor: pointer;\n}\n.brand-content[data-v-1d09984a] {\n  margin-top: 0.32rem;\n}\n.sub-tabs[data-v-1d09984a] {\n  display: flex;\n  gap: 0.16rem;\n  margin-bottom: 0.4rem;\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.sub-tabs[data-v-1d09984a]::-webkit-scrollbar {\n  display: none;\n}\n.sub-tabs .sub-tab[data-v-1d09984a] {\n  flex-shrink: 0;\n  padding: 0.16rem 0.32rem;\n  border-radius: 0.4rem;\n  font-size: 0.28rem;\n  line-height: 0.4rem;\n  color: #b6bac8;\n  cursor: pointer;\n}\n.sub-tabs .sub-tab.active[data-v-1d09984a] {\n  background: #2a2e3a;\n  font-weight: 500;\n  color: #fff;\n}\n.qa[data-v-1d09984a] {\n  padding-bottom: 0.48rem;\n  border-bottom: 0.02rem solid rgba(255, 255, 255, 0.1);\n}\n.qa + .qa[data-v-1d09984a] {\n  margin-top: 0.48rem;\n}\n.qa .qa-header[data-v-1d09984a] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.16rem;\n  cursor: pointer;\n}\n.qa .qa-mark[data-v-1d09984a] {\n  flex-shrink: 0;\n  font-size: 0.32rem;\n  line-height: 0.44rem;\n  font-weight: 700;\n  color: #fff;\n}\n.qa .qa-q[data-v-1d09984a] {\n  flex: 1;\n  font-size: 0.3rem;\n  line-height: 0.44rem;\n  font-weight: 500;\n  color: #fff;\n}\n.qa .qa-arrow[data-v-1d09984a] {\n  flex-shrink: 0;\n  margin: 0.08rem 0 0 0.24rem;\n  color: #b6bac8;\n}\n.qa .qa-body[data-v-1d09984a] {\n  margin-top: 0.32rem;\n}\n.qa .qa-answer[data-v-1d09984a] {\n  display: flex;\n  gap: 0.16rem;\n  font-size: 0.28rem;\n  line-height: 0.4rem;\n  color: #b6bac8;\n}\n.qa .qa-answer .qa-mark[data-v-1d09984a] {\n  color: #b6bac8;\n}\n.qa .qa-shot[data-v-1d09984a] {\n  display: block;\n  width: 3.24rem;\n  max-width: 50%;\n  margin: 0.24rem 0 0 0.38rem;\n  border-radius: 0.16rem;\n}\n.help-btn[data-v-1d09984a] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.16rem;\n  height: 0.96rem;\n  margin-top: 0.48rem;\n  border-radius: 0.48rem;\n  background: linear-gradient(90deg, #1f5bff 0%, #3f80f7 100%);\n  font-size: 0.32rem;\n  font-weight: 500;\n  color: #fff;\n  cursor: pointer;\n}\n.help-btn .help-icon[data-v-1d09984a] {\n  width: 0.44rem;\n  height: 0.44rem;\n}\n.help-btn[data-v-1d09984a]:active {\n  opacity: 0.8;\n}", ""]);
// Exports
module.exports = exports;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/brandPicker.vue?vue&type=style&index=0&id=b01187f0&lang=scss":
/*!*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/download/brandPicker.vue?vue&type=style&index=0&id=b01187f0&lang=scss ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
exports = ___CSS_LOADER_API_IMPORT___(false);
// Module
exports.push([module.i, ".brand-picker {\n  padding: 0.4rem 0.4rem 0.32rem;\n  background: #fff;\n  text-align: left;\n}\n.brand-picker .picker-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.brand-picker .picker-title {\n  font-size: 0.36rem;\n  font-weight: 600;\n  color: #080a0e;\n}\n.brand-picker .picker-close {\n  font-size: 0.36rem;\n  color: #8b8fa3;\n  cursor: pointer;\n}\n.brand-picker .picker-sub {\n  margin: 0.12rem 0 0.32rem;\n  font-size: 0.26rem;\n  color: #8b8fa3;\n}\n.brand-picker .picker-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.2rem;\n}\n.brand-picker .picker-item {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 0.16rem;\n  height: 1.84rem;\n  border: 0.02rem solid transparent;\n  border-radius: 0.24rem;\n  background: #f2f3f5;\n  font-size: 0.28rem;\n  color: #080a0e;\n  cursor: pointer;\n}\n.brand-picker .picker-item img {\n  height: 0.8rem;\n  max-width: 60%;\n  object-fit: contain;\n}\n.brand-picker .picker-item.active {\n  border-color: #3f80f7;\n  background: #f4f8ff;\n}\n.brand-picker .picker-foot {\n  margin: 0.32rem 0 0;\n  font-size: 0.26rem;\n  color: #8b8fa3;\n}", ""]);
// Exports
module.exports = exports;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/guideContent.vue?vue&type=style&index=0&id=828a674c&lang=scss&scoped=true":
/*!********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/download/guideContent.vue?vue&type=style&index=0&id=828a674c&lang=scss&scoped=true ***!
  \********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
exports = ___CSS_LOADER_API_IMPORT___(false);
// Module
exports.push([module.i, ".guide-content[data-v-828a674c] {\n  --title: #080a0e;\n  --desc: #8b8fa3;\n  --line: rgba(8, 10, 14, 0.06);\n  --shot-bg: #f2f3f5;\n  --placeholder-border: #c4c8d4;\n  --placeholder-bg: #e4e7ee;\n  text-align: left;\n}\n.guide-content.dark[data-v-828a674c] {\n  --title: #fff;\n  --desc: #b6bac8;\n  --line: rgba(255, 255, 255, 0.1);\n  --shot-bg: #121318;\n  --placeholder-border: rgba(255, 255, 255, 0.2);\n  --placeholder-bg: #121318;\n}\n.video[data-v-828a674c] {\n  margin-bottom: 0.4rem;\n  border-radius: 0.32rem;\n  overflow: hidden;\n  background: #07080c;\n}\n.video video[data-v-828a674c] {\n  display: block;\n  width: 100%;\n  max-height: 4.4rem;\n  background: #000;\n}\n.video .video-title[data-v-828a674c] {\n  padding: 0.2rem 0.28rem;\n  font-size: 0.26rem;\n  color: #b6bac8;\n}\n.prepare[data-v-828a674c] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.16rem;\n  margin-bottom: 0.4rem;\n}\n.prepare .prepare-label[data-v-828a674c] {\n  font-size: 0.28rem;\n  color: var(--desc);\n}\n.prepare .tag[data-v-828a674c] {\n  margin: 0;\n}\n.tag[data-v-828a674c] {\n  display: block;\n  width: fit-content;\n  margin-top: 0.16rem;\n  padding: 0.04rem 0.2rem;\n  border-radius: 0.24rem;\n  font-size: 0.24rem;\n  line-height: 0.36rem;\n}\n.tag.green[data-v-828a674c] {\n  color: #12b886;\n  background: rgba(18, 184, 134, 0.1);\n}\n.tag.red[data-v-828a674c] {\n  color: #f0414c;\n  background: rgba(240, 65, 76, 0.1);\n}\n.tag.orange[data-v-828a674c] {\n  color: #ff8a00;\n  background: rgba(255, 138, 0, 0.1);\n}\n.step + .step[data-v-828a674c] {\n  margin-top: 0.56rem;\n}\n.step-header[data-v-828a674c] {\n  display: flex;\n  gap: 0.16rem;\n  cursor: pointer;\n}\n.step-index[data-v-828a674c] {\n  flex-shrink: 0;\n  width: 0.4rem;\n  height: 0.4rem;\n  border-radius: 50%;\n  background: #3f80f7;\n  font-size: 0.24rem;\n  line-height: 0.4rem;\n  text-align: center;\n  color: #fff;\n}\n.step-title[data-v-828a674c] {\n  flex: 1;\n  min-width: 0;\n  font-size: 0.3rem;\n  line-height: 0.44rem;\n  font-weight: 600;\n  color: var(--title);\n}\n.step-arrow[data-v-828a674c] {\n  flex-shrink: 0;\n  font-size: 0.28rem;\n  color: var(--title);\n}\n.step-desc[data-v-828a674c] {\n  margin: 0.16rem 0 0;\n  font-size: 0.26rem;\n  line-height: 0.4rem;\n  color: var(--desc);\n}\n.shots + .step-desc[data-v-828a674c] {\n  margin-top: 0.24rem;\n}\n.action-btn[data-v-828a674c] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.16rem;\n  height: 0.76rem;\n  margin-top: 0.24rem;\n  padding: 0 0.36rem 0 0.16rem;\n  border-radius: 0.38rem;\n  background: #3f80f7;\n  font-size: 0.3rem;\n  font-weight: 500;\n  color: #fff;\n  cursor: pointer;\n}\n.action-btn[data-v-828a674c]:active {\n  opacity: 0.8;\n}\n.action-btn .action-icon[data-v-828a674c] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 0.44rem;\n  height: 0.44rem;\n  border-radius: 50%;\n  background: #fff;\n  font-size: 0.24rem;\n  color: #3f80f7;\n}\n.shots[data-v-828a674c] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.16rem;\n  margin-top: 0.24rem;\n}\n.shots img[data-v-828a674c] {\n  display: block;\n  width: 100%;\n  border-radius: 0.16rem;\n  background: var(--shot-bg);\n}\n.shots img.wide[data-v-828a674c] {\n  grid-column: 1/-1;\n}\n.shot-placeholder[data-v-828a674c] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  aspect-ratio: 9/17;\n  padding: 0 0.16rem;\n  border: 0.02rem dashed var(--placeholder-border);\n  border-radius: 0.16rem;\n  background: var(--placeholder-bg);\n  font-size: 0.24rem;\n  text-align: center;\n  color: var(--desc);\n}\n.faq[data-v-828a674c] {\n  margin-top: 0.64rem;\n}\n.faq .faq-title[data-v-828a674c] {\n  margin: 0 0 0.32rem;\n  font-size: 0.32rem;\n  font-weight: 600;\n  color: var(--title);\n}\n.faq .faq-q[data-v-828a674c] {\n  font-size: 0.3rem;\n  line-height: 0.44rem;\n  font-weight: 500;\n  color: var(--title);\n}\n.faq .faq-item + .faq-item[data-v-828a674c] {\n  margin-top: 0.4rem;\n}\n.footer-tip[data-v-828a674c] {\n  margin-top: 0.56rem;\n  font-size: 0.28rem;\n  text-align: center;\n  color: var(--desc);\n}\n.footer-tip a[data-v-828a674c] {\n  color: #3f80f7;\n  cursor: pointer;\n}", ""]);
// Exports
module.exports = exports;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/iosGuide.vue?vue&type=style&index=0&id=f6a7ba28&lang=scss&scoped=true":
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/download/iosGuide.vue?vue&type=style&index=0&id=f6a7ba28&lang=scss&scoped=true ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
exports = ___CSS_LOADER_API_IMPORT___(false);
// Module
exports.push([module.i, ".ios-guide[data-v-f6a7ba28] {\n  padding: 0 0.48rem;\n  color: #fff;\n}\n.title[data-v-f6a7ba28] {\n  margin: 0;\n  font-size: 0.44rem;\n  line-height: 0.6rem;\n  font-weight: 600;\n  text-align: center;\n}\n.step[data-v-f6a7ba28] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  margin-top: 0.64rem;\n}\n.label[data-v-f6a7ba28] {\n  display: inline-flex;\n  align-items: center;\n  height: 0.58rem;\n  padding: 0 0.32rem;\n  border-radius: 0.3rem;\n  background: #1d2130;\n  font-size: 0.28rem;\n  font-weight: 500;\n}\n.desc[data-v-f6a7ba28] {\n  margin: 0.24rem 0 0;\n  font-size: 0.28rem;\n  line-height: 0.4rem;\n  text-align: center;\n  color: #e4e6ee;\n}\n.item[data-v-f6a7ba28] {\n  align-self: stretch;\n  margin-top: 0.24rem;\n  padding: 0 0.16rem;\n}\n.item-text[data-v-f6a7ba28] {\n  margin: 0;\n  font-size: 0.28rem;\n  line-height: 0.44rem;\n  color: #e4e6ee;\n}\n.item-text.numbered[data-v-f6a7ba28] {\n  padding-left: 1.2em;\n  text-indent: -1.2em;\n}\n.shot[data-v-f6a7ba28] {\n  display: block;\n  width: 6rem;\n  max-width: 100%;\n  margin: 0.32rem auto 0;\n  border-radius: 0.16rem;\n}", ""]);
// Exports
module.exports = exports;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/packageSheet.vue?vue&type=style&index=0&id=d1071594&lang=scss":
/*!********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/download/packageSheet.vue?vue&type=style&index=0&id=d1071594&lang=scss ***!
  \********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
exports = ___CSS_LOADER_API_IMPORT___(false);
// Module
exports.push([module.i, ".package-sheet {\n  --sheet-bg: #fff;\n  --title: #080a0e;\n  --desc: #8b8fa3;\n  --item-bg: #f4f8fd;\n  --done-bg: #fff;\n  --done-color: #080a0e;\n  --notice-title-bg: #fff4e6;\n  --notice-text: #141939;\n  max-height: 85vh;\n  display: flex;\n  flex-direction: column;\n  background: var(--sheet-bg);\n  text-align: left;\n}\n.package-sheet.dark {\n  --sheet-bg: #12141b;\n  --title: #fff;\n  --desc: #8b8fa3;\n  --item-bg: transparent;\n  --done-bg: #262a36;\n  --done-color: #fff;\n  --notice-title-bg: transparent;\n  --notice-text: #d4d7e1;\n}\n.package-sheet.dark .notice {\n  padding: 0.24rem 0.28rem;\n  border-radius: 0.24rem;\n  background: #1f222c;\n}\n.package-sheet.dark .item {\n  padding: 0.2rem 0;\n}\n.package-sheet.dark .item .logo {\n  display: none;\n}\n.package-sheet .sheet-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0.4rem 0.4rem 0.16rem;\n}\n.package-sheet .sheet-title {\n  font-size: 0.34rem;\n  font-weight: 600;\n  color: var(--title);\n}\n.package-sheet .sheet-close {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.04rem;\n  font-size: 0.28rem;\n  color: #3f80f7;\n  cursor: pointer;\n}\n.package-sheet.dark .sheet-close {\n  color: var(--desc);\n}\n.package-sheet .sheet-body {\n  flex: 1;\n  overflow-y: auto;\n  padding: 0 0.4rem 0.4rem;\n}\n.package-sheet .group-title {\n  margin: 0.32rem 0 0.2rem;\n  font-size: 0.26rem;\n  color: var(--desc);\n}\n.package-sheet .notice {\n  margin-bottom: 0.24rem;\n}\n.package-sheet .notice .notice-title {\n  padding: 0.16rem 0.24rem;\n  border-radius: 0.16rem;\n  background: var(--notice-title-bg);\n  font-size: 0.28rem;\n  font-weight: 500;\n  color: #ff9f0a;\n}\n.package-sheet .notice ul {\n  margin: 0.16rem 0 0;\n  padding-left: 0.36rem;\n}\n.package-sheet .notice li {\n  list-style: disc;\n  font-size: 0.26rem;\n  line-height: 0.4rem;\n  color: var(--notice-text);\n}\n.package-sheet .notice li + li {\n  margin-top: 0.12rem;\n}\n.package-sheet .loading {\n  display: flex;\n  justify-content: center;\n  padding: 0.24rem 0;\n}\n.package-sheet .item {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 0.24rem;\n  padding: 0.28rem 0.32rem;\n  border-radius: 0.24rem;\n  background: var(--item-bg);\n}\n.package-sheet .item + .item {\n  margin-top: 0.2rem;\n}\n.package-sheet .badge {\n  position: absolute;\n  top: -0.12rem;\n  right: 0;\n  padding: 0 0.16rem;\n  border-radius: 0.12rem 0.12rem 0 0.12rem;\n  background: #12b886;\n  font-size: 0.22rem;\n  line-height: 0.32rem;\n  color: #fff;\n}\n.package-sheet .badge.warn {\n  background: #ff9f0a;\n}\n.package-sheet .logo {\n  flex-shrink: 0;\n  width: 0.72rem;\n  height: 0.72rem;\n}\n.package-sheet .info {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.08rem;\n}\n.package-sheet .info .name {\n  flex: none;\n}\n.package-sheet .remark {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: 0.24rem;\n  line-height: 0.32rem;\n  color: var(--desc);\n}\n.package-sheet .name {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: 0.3rem;\n  font-weight: 500;\n  color: var(--title);\n}\n.package-sheet .btn {\n  flex-shrink: 0;\n  min-width: 1.44rem;\n  height: 0.64rem;\n  padding: 0 0.28rem;\n  border-radius: 0.32rem;\n  background: #3f80f7;\n  font-size: 0.28rem;\n  line-height: 0.64rem;\n  text-align: center;\n  color: #fff;\n  cursor: pointer;\n}\n.package-sheet .btn.done {\n  background: var(--done-bg);\n  color: var(--done-color);\n}\n.package-sheet .btn:active {\n  opacity: 0.8;\n}", ""]);
// Exports
module.exports = exports;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/downloadPackages.vue?vue&type=style&index=0&id=10ed432f&lang=scss&scoped=true":
/*!***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/downloadPackages.vue?vue&type=style&index=0&id=10ed432f&lang=scss&scoped=true ***!
  \***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
exports = ___CSS_LOADER_API_IMPORT___(false);
// Module
exports.push([module.i, ".download-packages[data-v-10ed432f] {\n  position: fixed;\n  inset: 0;\n  overflow-y: auto;\n  -webkit-overflow-scrolling: touch;\n  background: #fff;\n  padding-bottom: calc(0.36rem + env(safe-area-inset-bottom));\n}\n.main[data-v-10ed432f] {\n  position: relative;\n}\n.banner[data-v-10ed432f] {\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  height: 3.84rem;\n  overflow: hidden;\n  background: linear-gradient(to top, #fff 16.45%, #288ff8 100%);\n}\n.banner .banner-new[data-v-10ed432f] {\n  position: absolute;\n  left: 3.38rem;\n  top: 0.192rem;\n  width: 4.6522rem;\n  height: 1.9118rem;\n  max-width: none;\n}\n.banner .banner-arrow[data-v-10ed432f] {\n  position: absolute;\n  left: 3.4532rem;\n  top: -0.1866rem;\n  width: 4.208rem;\n  height: 4.208rem;\n  max-width: none;\n  -webkit-mask-image: linear-gradient(227deg, #000 2.82rem, transparent 4.42rem);\n  mask-image: linear-gradient(227deg, #000 2.82rem, transparent 4.42rem);\n}\n.banner-inner[data-v-10ed432f] {\n  position: relative;\n  padding: 0 0.48rem 0 0.44rem;\n}\n.banner-inner .tag[data-v-10ed432f] {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  height: 0.46rem;\n  margin-left: 0.18rem;\n  padding: 0 0.24rem 0 0.54rem;\n  border-radius: 0.5rem;\n  background: linear-gradient(to right, #eaf5c2, #40fff7);\n  font-size: 0.24rem;\n  font-weight: 500;\n  color: #141939;\n}\n.banner-inner .tag .mascot[data-v-10ed432f] {\n  position: absolute;\n  left: -0.24rem;\n  top: -0.24rem;\n  width: 0.706rem;\n  height: 0.7494rem;\n  object-fit: contain;\n  object-position: bottom;\n}\n.banner-inner .title[data-v-10ed432f] {\n  margin-top: 0.26rem;\n  font-size: 0.48rem;\n  line-height: 0.48rem;\n  font-weight: 700;\n  color: #fff;\n}\n.banner-inner .slogan-row[data-v-10ed432f] {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 0.08rem 0.16rem;\n  margin-top: 0.212rem;\n  padding-left: 0.02rem;\n}\n.banner-inner .slogan[data-v-10ed432f] {\n  font-size: 0.26rem;\n  line-height: 1.2;\n  color: #141939;\n}\n.banner-inner .slogan .highlight[data-v-10ed432f] {\n  font-weight: 700;\n  color: #1a6afb;\n}\n.banner-inner .safe-tip[data-v-10ed432f] {\n  flex-shrink: 0;\n  font-size: 0.2rem;\n  line-height: 1.2;\n  color: #fff;\n}\n.tips[data-v-10ed432f] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.08rem;\n  min-height: 1.36rem;\n  margin: 0.24rem 0.32rem 0;\n  padding: 0.28rem 0.24rem 0.28rem 0.2rem;\n  border-radius: 0.24rem;\n  background: rgba(255, 255, 255, 0.1);\n  font-size: 0.24rem;\n  line-height: 1.2;\n  color: #141939;\n}\n.tips p[data-v-10ed432f] {\n  margin: 0;\n}\n.tips .tips-text[data-v-10ed432f] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.16rem;\n  min-width: 0;\n}\n.tips .tips-link[data-v-10ed432f] {\n  flex-shrink: 0;\n  min-width: 1.64rem;\n  height: 0.72rem;\n  line-height: 0.72rem;\n  padding: 0 0.24rem;\n  border-radius: 0.58rem;\n  background: #3f80f7;\n  font-size: 0.28rem;\n  font-weight: 500;\n  color: #fff;\n  cursor: pointer;\n  text-align: center;\n}\n.loading[data-v-10ed432f] {\n  display: flex;\n  justify-content: center;\n  padding: 0.24rem 0;\n}\n.list[data-v-10ed432f] {\n  position: relative;\n  margin-top: 0.24rem;\n  padding: 0 0.32rem;\n}\n.list .group-title[data-v-10ed432f] {\n  margin: 0.08rem 0 0.24rem;\n  font-size: 0.28rem;\n  line-height: 0.4rem;\n  color: #8b8fa3;\n}\n.list .item[data-v-10ed432f] {\n  display: flex;\n  align-items: center;\n  gap: 0.16rem;\n  padding: 0.24rem 0.28rem;\n  margin-bottom: 0.24rem;\n  border-radius: 0.24rem;\n  background: rgba(216, 236, 255, 0.25);\n}\n.list .logo[data-v-10ed432f] {\n  flex-shrink: 0;\n  width: 0.8rem;\n  height: 0.8rem;\n}\n.list .info[data-v-10ed432f] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.08rem;\n}\n.list .name[data-v-10ed432f],\n.list .remark[data-v-10ed432f] {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.list .name[data-v-10ed432f] {\n  font-size: 0.28rem;\n  font-weight: 500;\n  color: #080a0e;\n}\n.list .remark[data-v-10ed432f] {\n  font-size: 0.24rem;\n  line-height: 0.32rem;\n  color: #8b8fa3;\n}\n.list .btn[data-v-10ed432f] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 1.64rem;\n  height: 0.72rem;\n  padding: 0 0.24rem;\n  border-radius: 0.58rem;\n  background: #3f80f7;\n  font-size: 0.28rem;\n  font-weight: 500;\n  color: #fff;\n  cursor: pointer;\n}\n.list .btn[data-v-10ed432f]:active {\n  opacity: 0.8;\n}\n.list .btn.downloaded[data-v-10ed432f] {\n  background: #fff;\n  color: #080a0e;\n}", ""]);
// Exports
module.exports = exports;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/installHelp.vue?vue&type=style&index=0&id=a1dd355c&lang=scss&scoped=true":
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/installHelp.vue?vue&type=style&index=0&id=a1dd355c&lang=scss&scoped=true ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
exports = ___CSS_LOADER_API_IMPORT___(false);
// Module
exports.push([module.i, ".install-help[data-v-a1dd355c] {\n  position: fixed;\n  inset: 0;\n  overflow-y: auto;\n  -webkit-overflow-scrolling: touch;\n  background: #fff;\n  text-align: left;\n}\n.hero[data-v-a1dd355c] {\n  position: relative;\n  overflow: hidden;\n  padding: 0.32rem 0.4rem 0.4rem;\n  background: linear-gradient(to bottom, #c6e0fb 0%, #fff 100%);\n}\n.hero .hero-arrow[data-v-a1dd355c] {\n  position: absolute;\n  right: -0.2rem;\n  top: -0.2rem;\n  width: 3rem;\n  height: 3rem;\n  max-width: none;\n  -webkit-mask-image: linear-gradient(227deg, #000 50%, transparent 85%);\n  mask-image: linear-gradient(227deg, #000 50%, transparent 85%);\n}\n.hero .brand-logo[data-v-a1dd355c] {\n  position: relative;\n  display: block;\n  height: 0.8rem;\n  max-width: 1.2rem;\n  object-fit: contain;\n}\n.hero .brand-title[data-v-a1dd355c] {\n  position: relative;\n  margin-top: 0.2rem;\n  font-size: 0.4rem;\n  line-height: 0.56rem;\n  font-weight: 700;\n  color: #080a0e;\n}\n.hero .brand-hint[data-v-a1dd355c] {\n  position: relative;\n  margin-top: 0.08rem;\n  font-size: 0.26rem;\n  line-height: 0.4rem;\n  color: #8b8fa3;\n}\n.hero .switch[data-v-a1dd355c] {\n  margin-left: 0.08rem;\n  font-size: 0.3rem;\n  font-weight: 600;\n  color: #3f80f7;\n  cursor: pointer;\n}\n.tabs[data-v-a1dd355c] {\n  display: flex;\n  gap: 0.2rem;\n  padding: 0 0.4rem;\n  border-bottom: 0.02rem solid #eef0f4;\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.tabs[data-v-a1dd355c]::-webkit-scrollbar {\n  display: none;\n}\n.tabs .tab[data-v-a1dd355c] {\n  position: relative;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  gap: 0.08rem;\n  padding: 0.16rem 0 0.24rem;\n  font-size: 0.3rem;\n  color: #8b8fa3;\n  cursor: pointer;\n}\n.tabs .tab .tab-icon[data-v-a1dd355c] {\n  width: 0.36rem;\n  height: 0.36rem;\n  filter: grayscale(1);\n  opacity: 0.6;\n}\n.tabs .tab.active[data-v-a1dd355c] {\n  color: #080a0e;\n  font-weight: 500;\n}\n.tabs .tab.active .tab-icon[data-v-a1dd355c] {\n  filter: none;\n  opacity: 1;\n}\n.tabs .tab.active[data-v-a1dd355c]::after {\n  content: \"\";\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: -0.02rem;\n  height: 0.04rem;\n  background: #080a0e;\n}\n.main[data-v-a1dd355c] {\n  padding: 0.4rem 0.4rem calc(2.4rem + env(safe-area-inset-bottom));\n}\n.bottom-bar[data-v-a1dd355c] {\n  position: fixed;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  z-index: 2;\n  padding: 0.2rem 0.32rem calc(0.2rem + env(safe-area-inset-bottom));\n  border-radius: 0.32rem 0.32rem 0 0;\n  background: #fff;\n  box-shadow: 0 -0.12rem 0.32rem rgba(8, 10, 14, 0.06);\n}\n.bottom-bar .bottom-head[data-v-a1dd355c] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 0.16rem;\n}\n.bottom-bar .bottom-title[data-v-a1dd355c] {\n  font-size: 0.28rem;\n  font-weight: 500;\n  color: #080a0e;\n}\n.bottom-bar .bottom-all[data-v-a1dd355c] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.04rem;\n  font-size: 0.26rem;\n  color: #3f80f7;\n  cursor: pointer;\n}\n.bottom-bar .loading[data-v-a1dd355c] {\n  display: flex;\n  justify-content: center;\n}\n.bottom-item[data-v-a1dd355c] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 0.2rem;\n  padding: 0.16rem 0.24rem;\n  border-radius: 0.24rem;\n  background: #f4f8fd;\n}\n.bottom-item .badge[data-v-a1dd355c] {\n  position: absolute;\n  top: -0.12rem;\n  right: 0;\n  padding: 0 0.16rem;\n  border-radius: 0.12rem 0.12rem 0 0.12rem;\n  background: #12b886;\n  font-size: 0.22rem;\n  line-height: 0.32rem;\n  color: #fff;\n}\n.bottom-item .logo[data-v-a1dd355c] {\n  width: 0.64rem;\n  height: 0.64rem;\n}\n.bottom-item .name[data-v-a1dd355c] {\n  flex: 1;\n  min-width: 0;\n  font-size: 0.28rem;\n  font-weight: 500;\n  color: #080a0e;\n}\n.bottom-item .btn[data-v-a1dd355c] {\n  min-width: 1.28rem;\n  height: 0.6rem;\n  padding: 0 0.24rem;\n  border-radius: 0.3rem;\n  background: #3f80f7;\n  font-size: 0.26rem;\n  line-height: 0.6rem;\n  text-align: center;\n  color: #fff;\n  cursor: pointer;\n}\n.bottom-item .btn.done[data-v-a1dd355c] {\n  background: #fff;\n  color: #080a0e;\n}", ""]);
// Exports
module.exports = exports;


/***/ }),

/***/ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download.vue?vue&type=style&index=0&id=6c4282a2&lang=scss&scoped=true":
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-style-loader??ref--9-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/download.vue?vue&type=style&index=0&id=6c4282a2&lang=scss&scoped=true ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(/*! !../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../node_modules/vue-loader-v16/dist/stylePostLoader.js!../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader-v16/dist??ref--1-1!./download.vue?vue&type=style&index=0&id=6c4282a2&lang=scss&scoped=true */ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download.vue?vue&type=style&index=0&id=6c4282a2&lang=scss&scoped=true");
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = __webpack_require__(/*! ../../node_modules/vue-style-loader/lib/addStylesClient.js */ "./node_modules/vue-style-loader/lib/addStylesClient.js").default
var update = add("8a8ddd72", content, false, {"sourceMap":false,"shadowMode":false});
// Hot Module Replacement
if(false) {}

/***/ }),

/***/ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/androidGuide.vue?vue&type=style&index=0&id=1d09984a&lang=scss&scoped=true":
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-style-loader??ref--9-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/download/androidGuide.vue?vue&type=style&index=0&id=1d09984a&lang=scss&scoped=true ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(/*! !../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader-v16/dist/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader-v16/dist??ref--1-1!./androidGuide.vue?vue&type=style&index=0&id=1d09984a&lang=scss&scoped=true */ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/androidGuide.vue?vue&type=style&index=0&id=1d09984a&lang=scss&scoped=true");
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = __webpack_require__(/*! ../../../node_modules/vue-style-loader/lib/addStylesClient.js */ "./node_modules/vue-style-loader/lib/addStylesClient.js").default
var update = add("3e4735e4", content, false, {"sourceMap":false,"shadowMode":false});
// Hot Module Replacement
if(false) {}

/***/ }),

/***/ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/brandPicker.vue?vue&type=style&index=0&id=b01187f0&lang=scss":
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-style-loader??ref--9-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/download/brandPicker.vue?vue&type=style&index=0&id=b01187f0&lang=scss ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(/*! !../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader-v16/dist/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader-v16/dist??ref--1-1!./brandPicker.vue?vue&type=style&index=0&id=b01187f0&lang=scss */ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/brandPicker.vue?vue&type=style&index=0&id=b01187f0&lang=scss");
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = __webpack_require__(/*! ../../../node_modules/vue-style-loader/lib/addStylesClient.js */ "./node_modules/vue-style-loader/lib/addStylesClient.js").default
var update = add("47a0bc00", content, false, {"sourceMap":false,"shadowMode":false});
// Hot Module Replacement
if(false) {}

/***/ }),

/***/ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/guideContent.vue?vue&type=style&index=0&id=828a674c&lang=scss&scoped=true":
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-style-loader??ref--9-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/download/guideContent.vue?vue&type=style&index=0&id=828a674c&lang=scss&scoped=true ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(/*! !../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader-v16/dist/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader-v16/dist??ref--1-1!./guideContent.vue?vue&type=style&index=0&id=828a674c&lang=scss&scoped=true */ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/guideContent.vue?vue&type=style&index=0&id=828a674c&lang=scss&scoped=true");
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = __webpack_require__(/*! ../../../node_modules/vue-style-loader/lib/addStylesClient.js */ "./node_modules/vue-style-loader/lib/addStylesClient.js").default
var update = add("0a5a6a8e", content, false, {"sourceMap":false,"shadowMode":false});
// Hot Module Replacement
if(false) {}

/***/ }),

/***/ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/iosGuide.vue?vue&type=style&index=0&id=f6a7ba28&lang=scss&scoped=true":
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-style-loader??ref--9-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/download/iosGuide.vue?vue&type=style&index=0&id=f6a7ba28&lang=scss&scoped=true ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(/*! !../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader-v16/dist/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader-v16/dist??ref--1-1!./iosGuide.vue?vue&type=style&index=0&id=f6a7ba28&lang=scss&scoped=true */ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/iosGuide.vue?vue&type=style&index=0&id=f6a7ba28&lang=scss&scoped=true");
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = __webpack_require__(/*! ../../../node_modules/vue-style-loader/lib/addStylesClient.js */ "./node_modules/vue-style-loader/lib/addStylesClient.js").default
var update = add("28789af1", content, false, {"sourceMap":false,"shadowMode":false});
// Hot Module Replacement
if(false) {}

/***/ }),

/***/ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/packageSheet.vue?vue&type=style&index=0&id=d1071594&lang=scss":
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-style-loader??ref--9-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/download/packageSheet.vue?vue&type=style&index=0&id=d1071594&lang=scss ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(/*! !../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader-v16/dist/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader-v16/dist??ref--1-1!./packageSheet.vue?vue&type=style&index=0&id=d1071594&lang=scss */ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/packageSheet.vue?vue&type=style&index=0&id=d1071594&lang=scss");
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = __webpack_require__(/*! ../../../node_modules/vue-style-loader/lib/addStylesClient.js */ "./node_modules/vue-style-loader/lib/addStylesClient.js").default
var update = add("7052b8b8", content, false, {"sourceMap":false,"shadowMode":false});
// Hot Module Replacement
if(false) {}

/***/ }),

/***/ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/downloadPackages.vue?vue&type=style&index=0&id=10ed432f&lang=scss&scoped=true":
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-style-loader??ref--9-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/downloadPackages.vue?vue&type=style&index=0&id=10ed432f&lang=scss&scoped=true ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(/*! !../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../node_modules/vue-loader-v16/dist/stylePostLoader.js!../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader-v16/dist??ref--1-1!./downloadPackages.vue?vue&type=style&index=0&id=10ed432f&lang=scss&scoped=true */ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/downloadPackages.vue?vue&type=style&index=0&id=10ed432f&lang=scss&scoped=true");
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = __webpack_require__(/*! ../../node_modules/vue-style-loader/lib/addStylesClient.js */ "./node_modules/vue-style-loader/lib/addStylesClient.js").default
var update = add("6ee874a6", content, false, {"sourceMap":false,"shadowMode":false});
// Hot Module Replacement
if(false) {}

/***/ }),

/***/ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/installHelp.vue?vue&type=style&index=0&id=a1dd355c&lang=scss&scoped=true":
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-style-loader??ref--9-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader-v16/dist??ref--1-1!./src/views/installHelp.vue?vue&type=style&index=0&id=a1dd355c&lang=scss&scoped=true ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(/*! !../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../node_modules/vue-loader-v16/dist/stylePostLoader.js!../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader-v16/dist??ref--1-1!./installHelp.vue?vue&type=style&index=0&id=a1dd355c&lang=scss&scoped=true */ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/installHelp.vue?vue&type=style&index=0&id=a1dd355c&lang=scss&scoped=true");
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = __webpack_require__(/*! ../../node_modules/vue-style-loader/lib/addStylesClient.js */ "./node_modules/vue-style-loader/lib/addStylesClient.js").default
var update = add("48b7cee6", content, false, {"sourceMap":false,"shadowMode":false});
// Hot Module Replacement
if(false) {}

/***/ }),

/***/ "./src/assets/images/ave-white.png":
/*!*****************************************!*\
  !*** ./src/assets/images/ave-white.png ***!
  \*****************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/ave-white.46ab30c8.png";

/***/ }),

/***/ "./src/assets/images/download/ave-logo.svg":
/*!*************************************************!*\
  !*** ./src/assets/images/download/ave-logo.svg ***!
  \*************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/ave-logo.9d6d5afa.svg";

/***/ }),

/***/ "./src/assets/images/download/banner-arrow.png":
/*!*****************************************************!*\
  !*** ./src/assets/images/download/banner-arrow.png ***!
  \*****************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/banner-arrow.52bf6055.png";

/***/ }),

/***/ "./src/assets/images/download/banner-mascot.png":
/*!******************************************************!*\
  !*** ./src/assets/images/download/banner-mascot.png ***!
  \******************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/banner-mascot.559c401a.png";

/***/ }),

/***/ "./src/assets/images/download/banner-new.svg":
/*!***************************************************!*\
  !*** ./src/assets/images/download/banner-new.svg ***!
  \***************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/banner-new.6dfd5250.svg";

/***/ }),

/***/ "./src/assets/images/download/brand/huawei.png":
/*!*****************************************************!*\
  !*** ./src/assets/images/download/brand/huawei.png ***!
  \*****************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/huawei.fa947ef0.png";

/***/ }),

/***/ "./src/assets/images/download/brand/oppo.png":
/*!***************************************************!*\
  !*** ./src/assets/images/download/brand/oppo.png ***!
  \***************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "data:image/png;base64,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"

/***/ }),

/***/ "./src/assets/images/download/brand/other.png":
/*!****************************************************!*\
  !*** ./src/assets/images/download/brand/other.png ***!
  \****************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "data:image/png;base64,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"

/***/ }),

/***/ "./src/assets/images/download/brand/tab-chujingyi.png":
/*!************************************************************!*\
  !*** ./src/assets/images/download/brand/tab-chujingyi.png ***!
  \************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAAmCAYAAACsyDmTAAAEU0lEQVR4nM1YTW8aRxh+ZhgWFjC4XmxcSGujqN+qfYksVbn1lJt/QPu7+gfaW089tSdXPeSQNIoUR4lqRwl2G4hJoebTu8CyU72ztoWB3WUBNX2khdmdnXeefed9n/lg8EFzcCHhSLfcv5j6TkZLIBQ4QyaaYF7VExUPWyey0mui0mvceC6lBGOedjwhHQeM84nnRjSFnVQBnyU3bxi9vmkNTPlT7RDtoYX/EiuROPazO0hHdcWFv0syBOqT+iYOdC/o56BxPBeZFRFXXziKnmOjPuiEskN9HzSOVFmUrXPlnTDYSRVwZ2ULMS48OzjqVvF7+3RmmxS3xEX8cVENRSYfW8XdzG23Y9tCyaqjNuiqe41HsJssKM/dSW/h70EXJ1ZtZtuH3TLElbGZCWmZ6zIN9Xg2Pu2U8U1uD2kRRzaaDEWo1u+Cd+z5A7m9QNup9oYWeE/a+D9BhG0QGwnkom6g5ww93/EKej+w717/Jn0JMKGyKh/LqICeByQDJbMOSqAgeQn8hP31HSXzi4Da0/VJMocfq4/hFyaTk8wIirqxMJlRkIhu64bvO76EUlNU+OjibCLVw5Kae8hibLL6SaeM+qCrDJP4fZrIYZnw9dA4KGv2s7soxg0VnL+eH+GHs4cqWMdBXjzslHFwfoxSCHH09VBvJPhouIgQXfeML/CodarmqitidE/Z2BpaOO5Wb7Rt2yaK8ezihEZBX0rpS2uXq7mKSNL8QyBi95svp0rGl6kCZsXMMbSX/tDVErOqYqhlW5g27ZBWFbTM3Lo1s4eMy/T/uf78hrgRaeq4qK9hO56dS53nInRF6tvNPRWwRCp7KXjLhC+h9rA39fm8U8jCaX8SIl1nBS3o/MD9lLPn2Pjln2dLWfeQLcrCoPV2YAyVzLq6aJhotVgYyR4yXhvrQOPiWnOovkx7vH4TFavhO6nOTOgKFMh0Pe0K3Fv7XBm/33g1dTlxd/W2Sv3xjJwF7Ps3D+S72I95YS7RiDkS2lBCc9zyONrC3RC3o3x5hFYGDrJ9BylbYr0/VGUiQM/DoMcZ6jGu/msaR13j6t+L7DUh+tLt7hAFy0beckJ37AWymzfddXdxZMfVFhy1GEcpIVCJuwQp49mTs+cy+9ef1408IaJ0lgFkDMAyASEgk2lVxYY2UH0NGDmg03Lfp1HLF4FmHagHb0YregSv3t+A2IlvAGYpsAFiOlDYdolR2AwHGEQERN9yj1AsA1g1gNwtoFxyiWdzQGrFJdkzfc2TQ/JiHZytZhkya8GEhIBsvIU0W5BtV20Zj4BvuEsLmdCBZBpO+YVLKq4D9gBIZtxyEOI62OYHTEUW2/2KKQ/4EtLA3tsA03QwGhrLRBQOUDlx68lrDOC3PgJOX7jDGrkcZioHkdn7Wjn6xumVfHAgg1y7dIyQIUyc0cmXzyRq1cAxx6IQAigUwbY+nn6kNw2dt2+kPUX45ubAGZKJBFgq49nvv36U+nq/tXbNAAAAAElFTkSuQmCC"

/***/ }),

/***/ "./src/assets/images/download/brand/tab-hmos.png":
/*!*******************************************************!*\
  !*** ./src/assets/images/download/brand/tab-hmos.png ***!
  \*******************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAADu0lEQVR4nM1YSUgjWxS9JqYjglhiwBGMrWAvBDvyRbIIRpxAxAlBwYFy5SIbxYU7o25sBEFRQVAwRoIiiIqrdsrGhQgKEjftxrlxgI69ELUd7ue+TupbP0mlbMqOBy6pnHdevcOrm3dvBeB/WF9fx+rqaoyJiUEAeJOIi4vD8vJyXFpaou/+cXZ2hmaz+c1MQICoqanBg4MDsbHDw0PU6/V/3Qx4gtamDREMlZSUhMwMeKKgoOC3obm5uZCbAU9Q/kJ9fX3IjcCLfIK0tLSQG4EXuRSmVqvx6ekJ3gM0Gg2ogplJTk4Gp9MJlZWVAqfVahnH87xIazAYGN/a2upzH6vVysY4jgu41sPDA/uU3MbMzEwk8DwvcFFRUYzr6uoSaekcI7jdbkxISBD4nJwc9ILjOMn1VPAGiI6OhrGxMeH77Oys7LnhcoUVFRWg1+uFRyaFqakpaGpqArPZDNnZ2WzexMQENDc3K2eouLgYTCaTLK3dbof09HQYHx9n5m02GxwfH8uaK/uRWSwW0Ol0LFJTU4PqOzo66EiBiIgI6O7ulruM/B16LTY2NqCtrQ3cbjfVytAbIgwMDMCfQPJnyHEcNjY2YkpKisBptVrGZWVlBdV6g7Q0RnOl1gvzXLwbqOCdIVyuMDc3F/Ly8iAyMhJcLhe1LZJ60lJQaXI4HK9K7KBV2Gq1smP/8fER7+/v2fX+/n7AvrulpUUoIbe3t+y6tLRUbtWXFvA8z27Y19fHahhxdXV1eHV1hcvLy37nbG1t4fb2NqpUKoyPj8fh4WE0GAzKGNrZ2cHNzU0fvrOzkxlNTEz0GaMu9O7uDi0Wi6jIKmLo5uYGe3t7fXij0cgMeXphUZBJh8MhVPjJycnXvERIC05PT9Fut/vwlBMEqVcnMtHT04PPz8/odDqVMTQ4OIjX19eYkZEhOgBdLpf3fUoUNDY0NITt7e0Ct7CwgJeXl8oY4jiOLUyPbmZmBkdGRvDk5ITtTmFhod85q6urbHx6ehpHR0epRcb5+XllDIFn6202G+7u7jJzKysraDKZAupjY2OZfm9vj+n7+/v9Jr+/CNNoNOjtZQMh8VMhfIiI9uG/f1uFX7c/QSmo1WoIT0pKCnqK/lPxBaJiP/rwC72fFTVEfVY4lYRghr4OFQGEUR0W4/7mBygJo9EI9GoiN9nwrWNxcZElNRQVFYXcTFlZ2W8zhPPz85D/HXN0dPSfIQIRDQ0Nf91Mfn4+XlxciM28xNraGlZVVfltQ5UKnU6HtbW13nIiwr+mwV3tC/3kvQAAAABJRU5ErkJggg=="

/***/ }),

/***/ "./src/assets/images/download/brand/vivo.png":
/*!***************************************************!*\
  !*** ./src/assets/images/download/brand/vivo.png ***!
  \***************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "data:image/png;base64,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"

/***/ }),

/***/ "./src/assets/images/download/brand/xiaomi.png":
/*!*****************************************************!*\
  !*** ./src/assets/images/download/brand/xiaomi.png ***!
  \*****************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "data:image/png;base64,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"

/***/ }),

/***/ "./src/assets/images/download/hero-bg.jpg":
/*!************************************************!*\
  !*** ./src/assets/images/download/hero-bg.jpg ***!
  \************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/hero-bg.c07a29f1.jpg";

/***/ }),

/***/ "./src/assets/images/download/hero-light.png":
/*!***************************************************!*\
  !*** ./src/assets/images/download/hero-light.png ***!
  \***************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/hero-light.aceb807f.png";

/***/ }),

/***/ "./src/assets/images/download/hero-phone.jpg":
/*!***************************************************!*\
  !*** ./src/assets/images/download/hero-phone.jpg ***!
  \***************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/hero-phone.52c75d6e.jpg";

/***/ }),

/***/ "./src/assets/images/download/icon-android.svg":
/*!*****************************************************!*\
  !*** ./src/assets/images/download/icon-android.svg ***!
  \*****************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/icon-android.231e25ce.svg";

/***/ }),

/***/ "./src/assets/images/download/icon-apple.svg":
/*!***************************************************!*\
  !*** ./src/assets/images/download/icon-apple.svg ***!
  \***************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/icon-apple.3d904509.svg";

/***/ }),

/***/ "./src/assets/images/download/icon-google-play.svg":
/*!*********************************************************!*\
  !*** ./src/assets/images/download/icon-google-play.svg ***!
  \*********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/icon-google-play.3134f039.svg";

/***/ }),

/***/ "./src/assets/images/download/icon-telegram.svg":
/*!******************************************************!*\
  !*** ./src/assets/images/download/icon-telegram.svg ***!
  \******************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/icon-telegram.8439966b.svg";

/***/ }),

/***/ "./src/assets/images/download/steps sync recursive ^\\.\\/.*\\.jpg$":
/*!*************************************************************!*\
  !*** ./src/assets/images/download/steps sync ^\.\/.*\.jpg$ ***!
  \*************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var map = {
	"./chujingyi-1.jpg": "./src/assets/images/download/steps/chujingyi-1.jpg",
	"./chujingyi-3a.jpg": "./src/assets/images/download/steps/chujingyi-3a.jpg",
	"./chujingyi-3b.jpg": "./src/assets/images/download/steps/chujingyi-3b.jpg",
	"./harmony4-1.jpg": "./src/assets/images/download/steps/harmony4-1.jpg",
	"./harmony4-2.jpg": "./src/assets/images/download/steps/harmony4-2.jpg",
	"./harmony4-3.jpg": "./src/assets/images/download/steps/harmony4-3.jpg",
	"./harmony6-1a.jpg": "./src/assets/images/download/steps/harmony6-1a.jpg",
	"./harmony6-1b.jpg": "./src/assets/images/download/steps/harmony6-1b.jpg",
	"./harmony6-2.jpg": "./src/assets/images/download/steps/harmony6-2.jpg",
	"./harmony6-3.jpg": "./src/assets/images/download/steps/harmony6-3.jpg",
	"./harmony6-perm-1.jpg": "./src/assets/images/download/steps/harmony6-perm-1.jpg",
	"./harmony6-perm-2.jpg": "./src/assets/images/download/steps/harmony6-perm-2.jpg",
	"./harmony6-perm-3.jpg": "./src/assets/images/download/steps/harmony6-perm-3.jpg",
	"./oppo-1.jpg": "./src/assets/images/download/steps/oppo-1.jpg",
	"./oppo-2.jpg": "./src/assets/images/download/steps/oppo-2.jpg",
	"./oppo-3.jpg": "./src/assets/images/download/steps/oppo-3.jpg",
	"./other-1.jpg": "./src/assets/images/download/steps/other-1.jpg",
	"./other-2.jpg": "./src/assets/images/download/steps/other-2.jpg",
	"./vivo-1.jpg": "./src/assets/images/download/steps/vivo-1.jpg",
	"./xiaomi-1.jpg": "./src/assets/images/download/steps/xiaomi-1.jpg",
	"./xiaomi-2.jpg": "./src/assets/images/download/steps/xiaomi-2.jpg"
};


function webpackContext(req) {
	var id = webpackContextResolve(req);
	return __webpack_require__(id);
}
function webpackContextResolve(req) {
	if(!__webpack_require__.o(map, req)) {
		var e = new Error("Cannot find module '" + req + "'");
		e.code = 'MODULE_NOT_FOUND';
		throw e;
	}
	return map[req];
}
webpackContext.keys = function webpackContextKeys() {
	return Object.keys(map);
};
webpackContext.resolve = webpackContextResolve;
module.exports = webpackContext;
webpackContext.id = "./src/assets/images/download/steps sync recursive ^\\.\\/.*\\.jpg$";

/***/ }),

/***/ "./src/assets/images/download/steps/chujingyi-1.jpg":
/*!**********************************************************!*\
  !*** ./src/assets/images/download/steps/chujingyi-1.jpg ***!
  \**********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/chujingyi-1.d2b77a26.jpg";

/***/ }),

/***/ "./src/assets/images/download/steps/chujingyi-3a.jpg":
/*!***********************************************************!*\
  !*** ./src/assets/images/download/steps/chujingyi-3a.jpg ***!
  \***********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/chujingyi-3a.a35e93f8.jpg";

/***/ }),

/***/ "./src/assets/images/download/steps/chujingyi-3b.jpg":
/*!***********************************************************!*\
  !*** ./src/assets/images/download/steps/chujingyi-3b.jpg ***!
  \***********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/chujingyi-3b.ce1f8556.jpg";

/***/ }),

/***/ "./src/assets/images/download/steps/harmony4-1.jpg":
/*!*********************************************************!*\
  !*** ./src/assets/images/download/steps/harmony4-1.jpg ***!
  \*********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/harmony4-1.f37bbfe0.jpg";

/***/ }),

/***/ "./src/assets/images/download/steps/harmony4-2.jpg":
/*!*********************************************************!*\
  !*** ./src/assets/images/download/steps/harmony4-2.jpg ***!
  \*********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/harmony4-2.980de83e.jpg";

/***/ }),

/***/ "./src/assets/images/download/steps/harmony4-3.jpg":
/*!*********************************************************!*\
  !*** ./src/assets/images/download/steps/harmony4-3.jpg ***!
  \*********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/harmony4-3.9cf01a08.jpg";

/***/ }),

/***/ "./src/assets/images/download/steps/harmony6-1a.jpg":
/*!**********************************************************!*\
  !*** ./src/assets/images/download/steps/harmony6-1a.jpg ***!
  \**********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/harmony6-1a.f0e9bf45.jpg";

/***/ }),

/***/ "./src/assets/images/download/steps/harmony6-1b.jpg":
/*!**********************************************************!*\
  !*** ./src/assets/images/download/steps/harmony6-1b.jpg ***!
  \**********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/harmony6-1b.78e2e438.jpg";

/***/ }),

/***/ "./src/assets/images/download/steps/harmony6-2.jpg":
/*!*********************************************************!*\
  !*** ./src/assets/images/download/steps/harmony6-2.jpg ***!
  \*********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/harmony6-2.ec90b04c.jpg";

/***/ }),

/***/ "./src/assets/images/download/steps/harmony6-3.jpg":
/*!*********************************************************!*\
  !*** ./src/assets/images/download/steps/harmony6-3.jpg ***!
  \*********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/harmony6-3.5e0d7f70.jpg";

/***/ }),

/***/ "./src/assets/images/download/steps/harmony6-perm-1.jpg":
/*!**************************************************************!*\
  !*** ./src/assets/images/download/steps/harmony6-perm-1.jpg ***!
  \**************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/harmony6-perm-1.d6ba7cc5.jpg";

/***/ }),

/***/ "./src/assets/images/download/steps/harmony6-perm-2.jpg":
/*!**************************************************************!*\
  !*** ./src/assets/images/download/steps/harmony6-perm-2.jpg ***!
  \**************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/harmony6-perm-2.73806a2a.jpg";

/***/ }),

/***/ "./src/assets/images/download/steps/harmony6-perm-3.jpg":
/*!**************************************************************!*\
  !*** ./src/assets/images/download/steps/harmony6-perm-3.jpg ***!
  \**************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/harmony6-perm-3.8071ccaf.jpg";

/***/ }),

/***/ "./src/assets/images/download/steps/oppo-1.jpg":
/*!*****************************************************!*\
  !*** ./src/assets/images/download/steps/oppo-1.jpg ***!
  \*****************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/oppo-1.70e0cb7c.jpg";

/***/ }),

/***/ "./src/assets/images/download/steps/oppo-2.jpg":
/*!*****************************************************!*\
  !*** ./src/assets/images/download/steps/oppo-2.jpg ***!
  \*****************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/oppo-2.e07abfc0.jpg";

/***/ }),

/***/ "./src/assets/images/download/steps/oppo-3.jpg":
/*!*****************************************************!*\
  !*** ./src/assets/images/download/steps/oppo-3.jpg ***!
  \*****************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/oppo-3.7f09b220.jpg";

/***/ }),

/***/ "./src/assets/images/download/steps/other-1.jpg":
/*!******************************************************!*\
  !*** ./src/assets/images/download/steps/other-1.jpg ***!
  \******************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/other-1.014ce3ff.jpg";

/***/ }),

/***/ "./src/assets/images/download/steps/other-2.jpg":
/*!******************************************************!*\
  !*** ./src/assets/images/download/steps/other-2.jpg ***!
  \******************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/other-2.295d2179.jpg";

/***/ }),

/***/ "./src/assets/images/download/steps/vivo-1.jpg":
/*!*****************************************************!*\
  !*** ./src/assets/images/download/steps/vivo-1.jpg ***!
  \*****************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/vivo-1.f00d6d99.jpg";

/***/ }),

/***/ "./src/assets/images/download/steps/xiaomi-1.jpg":
/*!*******************************************************!*\
  !*** ./src/assets/images/download/steps/xiaomi-1.jpg ***!
  \*******************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/xiaomi-1.aa0047c4.jpg";

/***/ }),

/***/ "./src/assets/images/download/steps/xiaomi-2.jpg":
/*!*******************************************************!*\
  !*** ./src/assets/images/download/steps/xiaomi-2.jpg ***!
  \*******************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/xiaomi-2.75526b4e.jpg";

/***/ }),

/***/ "./src/assets/images/download/tutorial/chujingyi.jpg":
/*!***********************************************************!*\
  !*** ./src/assets/images/download/tutorial/chujingyi.jpg ***!
  \***********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/chujingyi.cc34ac4b.jpg";

/***/ }),

/***/ "./src/assets/images/download/tutorial/ios-open.jpg":
/*!**********************************************************!*\
  !*** ./src/assets/images/download/tutorial/ios-open.jpg ***!
  \**********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/ios-open.45447b3d.jpg";

/***/ }),

/***/ "./src/assets/images/download/tutorial/ios-search.jpg":
/*!************************************************************!*\
  !*** ./src/assets/images/download/tutorial/ios-search.jpg ***!
  \************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/ios-search.1363bc5f.jpg";

/***/ }),

/***/ "./src/assets/images/download/tutorial/ios-sign-in.jpg":
/*!*************************************************************!*\
  !*** ./src/assets/images/download/tutorial/ios-sign-in.jpg ***!
  \*************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/ios-sign-in.5ab567e6.jpg";

/***/ }),

/***/ "./src/assets/images/download/tutorial/ios-sign-out-1.jpg":
/*!****************************************************************!*\
  !*** ./src/assets/images/download/tutorial/ios-sign-out-1.jpg ***!
  \****************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/ios-sign-out-1.786648ac.jpg";

/***/ }),

/***/ "./src/assets/images/download/tutorial/ios-sign-out-2.jpg":
/*!****************************************************************!*\
  !*** ./src/assets/images/download/tutorial/ios-sign-out-2.jpg ***!
  \****************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/ios-sign-out-2.d7c8ed94.jpg";

/***/ }),

/***/ "./src/mixin/androidPackages.js":
/*!**************************************!*\
  !*** ./src/mixin/androidPackages.js ***!
  \**************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.array.includes.js */ "./node_modules/core-js/modules/es.array.includes.js");
/* harmony import */ var core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var core_js_modules_es_json_stringify_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! core-js/modules/es.json.stringify.js */ "./node_modules/core-js/modules/es.json.stringify.js");
/* harmony import */ var core_js_modules_es_json_stringify_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_json_stringify_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! core-js/modules/esnext.iterator.constructor.js */ "./node_modules/core-js/modules/esnext.iterator.constructor.js");
/* harmony import */ var core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var core_js_modules_esnext_iterator_filter_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! core-js/modules/esnext.iterator.filter.js */ "./node_modules/core-js/modules/esnext.iterator.filter.js");
/* harmony import */ var core_js_modules_esnext_iterator_filter_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_esnext_iterator_filter_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var core_js_modules_esnext_iterator_map_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! core-js/modules/esnext.iterator.map.js */ "./node_modules/core-js/modules/esnext.iterator.map.js");
/* harmony import */ var core_js_modules_esnext_iterator_map_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_esnext_iterator_map_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _api_tracking__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/api/tracking */ "./src/api/tracking.js");
/* harmony import */ var _utils_upgradeTrack__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/utils/upgradeTrack */ "./src/utils/upgradeTrack.js");
/* harmony import */ var _api_download__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/api/download */ "./src/api/download.js");





// 安卓安装包列表（原安装包 + 备用安装包）的公共逻辑：拉取列表、已下载 / 已安装状态、下载跳转
// 用于备用安装包页、安装帮助页、下载页安装指南



const STORAGE_KEY = 'ave_downloaded_packages';
function readDownloaded() {
  try {
    const list = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(list) ? list : [];
  } catch (e) {
    return [];
  }
}
/* harmony default export */ __webpack_exports__["default"] = ({
  data() {
    return {
      backupList: [],
      packagesLoading: false,
      downloadedIds: readDownloaded(),
      // 本机已安装的包名（仅 App 内通过备用安装包入口打开时可查询）
      installedNames: []
    };
  },
  computed: {
    // 接口返回的安装包，按 app_type 排序；备注按当前语言取 cn / en
    packages() {
      return this.backupList.filter(i => i === null || i === void 0 ? void 0 : i.download_link).sort((a, b) => Number(a.app_type) - Number(b.app_type)).map(i => ({
        id: `app_${i.app_type}`,
        appType: Number(i.app_type),
        name: i.app_name || 'Ave Wallet',
        url: i.download_link,
        packageName: i.application_id,
        version: i.version,
        remark: this.parseRemark(i.remark)
      }));
    },
    // app_type 为 0 的是原安装包，其余为备用安装包
    mainPackages() {
      return this.packages.filter(i => i.appType === 0);
    },
    backupPackages() {
      return this.packages.filter(i => i.appType !== 0);
    },
    // 推荐包：排序后的第一个备用包
    recommendPackage() {
      return this.backupPackages[0] || null;
    }
  },
  mounted() {
    this.fetchPackages();
  },
  activated() {
    // 用户去安装后切回页面时刷新安装状态
    document.addEventListener('visibilitychange', this.onPackagesVisible);
    this.checkInstalled();
  },
  deactivated() {
    document.removeEventListener('visibilitychange', this.onPackagesVisible);
  },
  beforeUnmount() {
    document.removeEventListener('visibilitychange', this.onPackagesVisible);
  },
  methods: {
    fetchPackages() {
      this.packagesLoading = true;
      return Object(_api_download__WEBPACK_IMPORTED_MODULE_7__["getAndroidBackupList"])().then(list => {
        this.backupList = list;
        this.checkInstalled();
      }).catch(err => {
        console.error('Failed to fetch android backup list', err);
      }).finally(() => {
        this.packagesLoading = false;
      });
    },
    onPackagesVisible() {
      if (document.visibilityState === 'visible') this.checkInstalled();
    },
    // App 注入的同步接口：入参为包名数组的 JSON 字符串（最多 15 个），返回 {"packages":[{package_name, installed}]}，只含已安装的包
    checkInstalled() {
      var _window;
      const fn = (_window = window) === null || _window === void 0 || (_window = _window.main) === null || _window === void 0 ? void 0 : _window.getInstalledPackages;
      if (typeof fn !== 'function') return;
      const names = this.packages.map(i => i.packageName).filter(Boolean).slice(0, 15);
      if (!names.length) return;
      try {
        const raw = window.main.getInstalledPackages(JSON.stringify(names));
        const data = typeof raw === 'string' ? JSON.parse(raw || '{}') : raw;
        const list = Array.isArray(data === null || data === void 0 ? void 0 : data.packages) ? data.packages : [];
        this.installedNames = list.filter(i => (i === null || i === void 0 ? void 0 : i.package_name) && i.installed !== false).map(i => i.package_name);
      } catch (e) {
        console.error('getInstalledPackages failed', e);
      }
    },
    isInstalled(item) {
      return !!(item !== null && item !== void 0 && item.packageName) && this.installedNames.includes(item.packageName);
    },
    isDownloaded(item) {
      return !!item && this.downloadedIds.includes(item.id);
    },
    btnText(item) {
      if (this.isInstalled(item)) return this.$t('dlInstalled');
      return this.isDownloaded(item) ? this.$t('dlDownloaded') : this.$t('dlDownload');
    },
    // remark 为 JSON 字符串 {"cn": "...", "en": "..."}：中文显示 cn，其余显示 en
    parseRemark(remark) {
      if (!remark) return '';
      let obj = remark;
      if (typeof remark === 'string') {
        try {
          obj = JSON.parse(remark);
        } catch (e) {
          return remark;
        }
      }
      if (!obj || typeof obj !== 'object') return '';
      const isZh = String(this.$i18n.locale).toLowerCase().startsWith('zh');
      return (isZh ? obj.cn : obj.en) || '';
    },
    markDownloaded(id) {
      if (this.downloadedIds.includes(id)) return;
      this.downloadedIds = [...this.downloadedIds, id];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.downloadedIds));
      } catch (e) {
        // 存储不可用时仅保留本次会话状态
      }
    },
    // isPopup：是否在安装包弹层（packageSheet）里点的，只用于埋点
    handleDownload(item, isPopup = false) {
      const url = item === null || item === void 0 ? void 0 : item.url;
      if (!url || this.isInstalled(item)) return;
      this.markDownloaded(item.id);
      // 埋点不等待：异步回调里再跳转会丢失用户点击手势，浏览器只放行第一次下载，之后的会被拦截
      Object(_api_tracking__WEBPACK_IMPORTED_MODULE_5__["trackRef"])({
        category: 'download',
        extra: `Android apk ${item.id}`
      }).catch(() => {});
      // 列表里的原安装包报 apk，和下载页的 Android APK 按钮同一个值，靠页面地址、is_popup 和包名区分
      Object(_utils_upgradeTrack__WEBPACK_IMPORTED_MODULE_6__["trackUpgradeClick"])(item.appType === 0 ? 'apk' : 'backup_package', {
        packageId: item.packageName || item.id,
        version: item.version,
        isPopup
      });
      //直接跳转
      location.href = url;
      // if (this.$f.androidGlobal()?.openBrowser) {
      //   location.href = url
      // } else {
      //   location.href = url
      // }
    }
  }
});

/***/ }),

/***/ "./src/utils/deviceBrand.js":
/*!**********************************!*\
  !*** ./src/utils/deviceBrand.js ***!
  \**********************************/
/*! exports provided: getDeviceBrandSync, getDeviceBrand */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getDeviceBrandSync", function() { return getDeviceBrandSync; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getDeviceBrand", function() { return getDeviceBrand; });
/* harmony import */ var core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.array.includes.js */ "./node_modules/core-js/modules/es.array.includes.js");
/* harmony import */ var core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0__);

// 安卓机型识别：用于下载页按品牌展示安装教程
//
// 优先用 App 注入的 window.main.getDeviceInfo()（同步返回 JSON 字符串），
// 只有从备用安装包页打开且停留在同一域名时才有完整信息，否则只返回 {"brand_type":"other"}。
// 拿不到有效结果时用 UA 兜底。
//
// App 返回的鸿蒙相关字段：
//   is_harmony_os         是否鸿蒙（纯血 / 鸿蒙2~4 都为 true）
//   is_harmony_next       是否纯血鸿蒙（5+），新增字段，旧版 App 没有
//   harmony_version       真实鸿蒙版本号；纯血鸿蒙返回 ""（旧版 App 会返回容器伪装的 4.0.0）
//   harmony_compat_version 纯血鸿蒙兼容容器伪装的版本号（如 4.0.0），仅供参考，不参与判断
//
// 返回：{ brand, isHarmony, harmonyNext, harmonyVersion, harmonyMajor, legacyHarmony, source }
//   brand：huawei | xiaomi | oppo | vivo | other（honor 及未识别统一归为 other；三星暂未上线教程，先归为 other）
//   harmonyMajor：鸿蒙主版本号，取不到为 0（卓易通 / 出境易等兼容环境里可能取不到）
//   harmonyNext：纯血鸿蒙（5+）
//   legacyHarmony：鸿蒙4 及以下（安卓内核）；App 未给出 is_harmony_next 时，华为且 UA 不带 OpenHarmony / ArkWeb 视为是

// 三星教程待补充，暂时注释，识别为三星时按 other 处理；补充后放开
const KNOWN_BRANDS = ['huawei', 'xiaomi', 'oppo', 'vivo' /* , 'samsung' */];
function normalizeBrand(type) {
  const key = String(type || '').toLowerCase();
  return KNOWN_BRANDS.includes(key) ? key : 'other';
}
function parseMajor(version) {
  const major = parseInt(String(version || '').split('.')[0], 10);
  return Number.isFinite(major) ? major : 0;
}
function fromApp() {
  var _window;
  const fn = (_window = window) === null || _window === void 0 || (_window = _window.main) === null || _window === void 0 ? void 0 : _window.getDeviceInfo;
  if (typeof fn !== 'function') return null;
  try {
    const raw = window.main.getDeviceInfo();
    const data = typeof raw === 'string' ? JSON.parse(raw || '{}') : raw;
    if (!data || typeof data !== 'object') return null;
    const brand = normalizeBrand(data.brand_type);
    // 受限页面只返回 brand_type=other，没有其他字段，此时交给 UA 兜底
    const limited = brand === 'other' && !data.manufacturer && !data.brand && !data.model;
    if (limited) return null;
    // 新版 App 带 is_harmony_next，可直接区分纯血鸿蒙与鸿蒙2~4；旧版 App 只能靠 UA 推断
    const hasNextFlag = typeof data.is_harmony_next === 'boolean';
    const harmonyNext = hasNextFlag ? data.is_harmony_next : !isLegacyHuawei(brand) && brand === 'huawei';
    // 纯血鸿蒙不使用 harmony_version（旧版 App 返回的是容器伪装的 4.0.0）
    const harmonyVersion = harmonyNext ? '' : data.harmony_version || '';
    const isHarmony = !!data.is_harmony_os || harmonyNext || !!harmonyVersion;
    return {
      brand,
      isHarmony,
      harmonyNext,
      harmonyVersion,
      harmonyMajor: parseMajor(harmonyVersion),
      legacyHarmony: hasNextFlag ? brand === 'huawei' && !harmonyNext : isLegacyHuawei(brand),
      source: 'app'
    };
  } catch (e) {
    console.error('getDeviceInfo failed', e);
    return null;
  }
}

// 纯血鸿蒙（5+）的 WebView UA 一定带 OpenHarmony 或 ArkWeb
function isLegacyHuawei(brand) {
  return brand === 'huawei' && !/OpenHarmony|ArkWeb/i.test(navigator.userAgent || '');
}

// 按 UA 中的品牌名 / 型号前缀识别；新版 Chrome 会把型号精简成 "K"，识别不出时归为 other
const UA_RULES = [
// 荣耀需在华为之前判断，单独归为 other
{
  brand: 'other',
  re: /\bHONOR\b|\bHNR?[A-Z]{2,4}-/i
}, {
  brand: 'huawei',
  re: /HUAWEI|HarmonyOS|OpenHarmony|ArkWeb|\b(ALN|BRA|NOH|NOP|ANA|ELS|LIO|OCE|JAD|MNA|CET|ADY|GOA|BAL|TET|PAL)-[A-Z]{2}\d{2}/i
}, {
  brand: 'xiaomi',
  re: /Xiaomi|\bMI\s?\d|\bMIX\b|Redmi|POCO|BlackShark|\b2\d{3}[A-Z0-9]{4,6}[A-Z]{1,2}\b/i
}, {
  brand: 'oppo',
  re: /OPPO|\b(PH|PG|PF|PE|PD|PC|PB|CPH)[A-Z0-9]{2}\d{2}\b|realme|\bRMX\d{4}|OnePlus|\b(PJ|PK|PL)[A-Z]\d{3}\b/i
}, {
  brand: 'vivo',
  re: /vivo|iQOO|\bV[12]\d{3}[A-Z]{0,2}\b|\bI2\d{3}\b/i
}
// 三星教程待补充，暂时注释，识别为三星时按 other 处理；补充后放开
// 排除三星浏览器的 SamsungBrowser 标识，避免其他品牌手机装了三星浏览器被误判
// { brand: 'samsung', re: /SAMSUNG(?!Browser)|\bSM-[A-Z0-9]+/i }
];
function matchBrand(text) {
  if (!text) return 'other';
  const rule = UA_RULES.find(r => r.re.test(text));
  return rule ? rule.brand : 'other';
}
function harmonyFromUA(ua) {
  // 纯血鸿蒙（HarmonyOS NEXT / 5+）的系统 WebView UA 带 OpenHarmony x.y 或 ArkWeb
  // OpenHarmony 版本号与 HarmonyOS 版本号不一定对应，不作为 HarmonyOS 版本展示（展示为「5.0 及以上」）
  if (/OpenHarmony|ArkWeb/i.test(ua)) return {
    isHarmony: true,
    harmonyVersion: ''
  };
  const legacy = ua.match(/HarmonyOS[\s/]*([\d.]+)?/i);
  if (legacy) return {
    isHarmony: true,
    harmonyVersion: legacy[1] || ''
  };
  return {
    isHarmony: false,
    harmonyVersion: ''
  };
}
function fromUA(model = '') {
  const ua = navigator.userAgent || '';
  const {
    isHarmony,
    harmonyVersion
  } = harmonyFromUA(ua);
  const brand = isHarmony ? 'huawei' : matchBrand(`${ua} ${model}`);
  return {
    brand,
    isHarmony,
    harmonyNext: /OpenHarmony|ArkWeb/i.test(ua),
    harmonyVersion,
    harmonyMajor: parseMajor(harmonyVersion),
    legacyHarmony: isLegacyHuawei(brand),
    source: 'ua'
  };
}

// 同步识别：App 接口优先，否则按 UA
function getDeviceBrandSync() {
  return fromApp() || fromUA();
}

// 异步识别：UA 识别不出时，再用 Client Hints 取真实型号（Chromium 内核支持）
// 已有同步识别结果时传入，避免重复调用 App 的 getDeviceInfo
async function getDeviceBrand(result = getDeviceBrandSync()) {
  if (result.source === 'app' || result.brand !== 'other') return result;
  try {
    const uaData = navigator.userAgentData;
    if (uaData !== null && uaData !== void 0 && uaData.getHighEntropyValues) {
      const {
        model
      } = await uaData.getHighEntropyValues(['model']);
      if (model) return fromUA(model);
    }
  } catch (e) {
    // 不支持 Client Hints 时保持 other
  }
  return result;
}

/***/ }),

/***/ "./src/utils/upgradeTrack.js":
/*!***********************************!*\
  !*** ./src/utils/upgradeTrack.js ***!
  \***********************************/
/*! exports provided: trackUpgradeClick */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "trackUpgradeClick", function() { return trackUpgradeClick; });
/* harmony import */ var _sensors__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sensors */ "./src/utils/sensors.js");


/**
 * 老版本 App 引导升级：引导页、备用包页、安装帮助页的按钮点击（方案见 Lark「老版本 App 引导升级 H5 · 埋点方案」）。
 * 三个页面都从这里报，保证 is_popup 每次都带，取不到的包名、版本号不报空字符串。
 *
 * @param {string} button open_app / google_play / app_store / apk / backup_entry / backup_package
 * @param {object} [options]
 * @param {string} [options.packageId] 安卓应用包名。不要传 apk 文件名，里面带版本号，每次发版都会变
 * @param {string} [options.version] 下载的安装包版本号
 * @param {boolean} [options.isPopup] 是否在安装包弹层里点的：弹层打开时 URL 不变，只能靠它区分
 * @returns {Promise} 事件发出后完成，最多 1 秒，不会 reject。点完要离开页面的等它再跳，否则 SDK 没加载完时这次点击会丢
 */
function trackUpgradeClick(button, {
  packageId,
  version,
  isPopup = false
} = {}) {
  const sent = Object(_sensors__WEBPACK_IMPORTED_MODULE_0__["trackSensors"])('upgrade_h5_click', {
    button,
    is_popup: isPopup,
    ...(packageId ? {
      package_id: packageId
    } : {}),
    ...(version ? {
      target_version: version
    } : {})
  });
  return Promise.race([sent, new Promise(resolve => setTimeout(resolve, 1000))]);
}

/***/ }),

/***/ "./src/views/download.vue":
/*!********************************!*\
  !*** ./src/views/download.vue ***!
  \********************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _download_vue_vue_type_template_id_6c4282a2_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./download.vue?vue&type=template&id=6c4282a2&scoped=true */ "./src/views/download.vue?vue&type=template&id=6c4282a2&scoped=true");
/* harmony import */ var _download_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./download.vue?vue&type=script&lang=js */ "./src/views/download.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _download_vue_vue_type_style_index_0_id_6c4282a2_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./download.vue?vue&type=style&index=0&id=6c4282a2&lang=scss&scoped=true */ "./src/views/download.vue?vue&type=style&index=0&id=6c4282a2&lang=scss&scoped=true");
/* harmony import */ var _Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/vue-loader-v16/dist/exportHelper.js */ "./node_modules/vue-loader-v16/dist/exportHelper.js");
/* harmony import */ var _Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__);







const __exports__ = /*#__PURE__*/_Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3___default()(_download_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"], [['render',_download_vue_vue_type_template_id_6c4282a2_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"]],['__scopeId',"data-v-6c4282a2"],['__file',"src/views/download.vue"]])
/* hot reload */
if (false) {}


/* harmony default export */ __webpack_exports__["default"] = (__exports__);

/***/ }),

/***/ "./src/views/download.vue?vue&type=script&lang=js":
/*!********************************************************!*\
  !*** ./src/views/download.vue?vue&type=script&lang=js ***!
  \********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_download_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../node_modules/babel-loader/lib!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader-v16/dist??ref--1-1!./download.vue?vue&type=script&lang=js */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download.vue?vue&type=script&lang=js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "default", function() { return _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_download_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]; });

/* empty/unused harmony star reexport */ 

/***/ }),

/***/ "./src/views/download.vue?vue&type=style&index=0&id=6c4282a2&lang=scss&scoped=true":
/*!*****************************************************************************************!*\
  !*** ./src/views/download.vue?vue&type=style&index=0&id=6c4282a2&lang=scss&scoped=true ***!
  \*****************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_download_vue_vue_type_style_index_0_id_6c4282a2_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/vue-style-loader??ref--9-oneOf-1-0!../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../node_modules/vue-loader-v16/dist/stylePostLoader.js!../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader-v16/dist??ref--1-1!./download.vue?vue&type=style&index=0&id=6c4282a2&lang=scss&scoped=true */ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download.vue?vue&type=style&index=0&id=6c4282a2&lang=scss&scoped=true");
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_download_vue_vue_type_style_index_0_id_6c4282a2_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_download_vue_vue_type_style_index_0_id_6c4282a2_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_download_vue_vue_type_style_index_0_id_6c4282a2_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_download_vue_vue_type_style_index_0_id_6c4282a2_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ "./src/views/download.vue?vue&type=template&id=6c4282a2&scoped=true":
/*!**************************************************************************!*\
  !*** ./src/views/download.vue?vue&type=template&id=6c4282a2&scoped=true ***!
  \**************************************************************************/
/*! exports provided: render */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_v16_dist_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_download_vue_vue_type_template_id_6c4282a2_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../node_modules/babel-loader/lib!../../node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader-v16/dist??ref--1-1!./download.vue?vue&type=template&id=6c4282a2&scoped=true */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader-v16/dist/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download.vue?vue&type=template&id=6c4282a2&scoped=true");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_v16_dist_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_download_vue_vue_type_template_id_6c4282a2_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"]; });



/***/ }),

/***/ "./src/views/download/androidGuide.vue":
/*!*********************************************!*\
  !*** ./src/views/download/androidGuide.vue ***!
  \*********************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _androidGuide_vue_vue_type_template_id_1d09984a_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./androidGuide.vue?vue&type=template&id=1d09984a&scoped=true */ "./src/views/download/androidGuide.vue?vue&type=template&id=1d09984a&scoped=true");
/* harmony import */ var _androidGuide_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./androidGuide.vue?vue&type=script&lang=js */ "./src/views/download/androidGuide.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _androidGuide_vue_vue_type_style_index_0_id_1d09984a_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./androidGuide.vue?vue&type=style&index=0&id=1d09984a&lang=scss&scoped=true */ "./src/views/download/androidGuide.vue?vue&type=style&index=0&id=1d09984a&lang=scss&scoped=true");
/* harmony import */ var _Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/vue-loader-v16/dist/exportHelper.js */ "./node_modules/vue-loader-v16/dist/exportHelper.js");
/* harmony import */ var _Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__);







const __exports__ = /*#__PURE__*/_Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3___default()(_androidGuide_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"], [['render',_androidGuide_vue_vue_type_template_id_1d09984a_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"]],['__scopeId',"data-v-1d09984a"],['__file',"src/views/download/androidGuide.vue"]])
/* hot reload */
if (false) {}


/* harmony default export */ __webpack_exports__["default"] = (__exports__);

/***/ }),

/***/ "./src/views/download/androidGuide.vue?vue&type=script&lang=js":
/*!*********************************************************************!*\
  !*** ./src/views/download/androidGuide.vue?vue&type=script&lang=js ***!
  \*********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_androidGuide_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../../node_modules/babel-loader/lib!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader-v16/dist??ref--1-1!./androidGuide.vue?vue&type=script&lang=js */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/androidGuide.vue?vue&type=script&lang=js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "default", function() { return _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_androidGuide_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]; });

/* empty/unused harmony star reexport */ 

/***/ }),

/***/ "./src/views/download/androidGuide.vue?vue&type=style&index=0&id=1d09984a&lang=scss&scoped=true":
/*!******************************************************************************************************!*\
  !*** ./src/views/download/androidGuide.vue?vue&type=style&index=0&id=1d09984a&lang=scss&scoped=true ***!
  \******************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_androidGuide_vue_vue_type_style_index_0_id_1d09984a_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-style-loader??ref--9-oneOf-1-0!../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader-v16/dist/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader-v16/dist??ref--1-1!./androidGuide.vue?vue&type=style&index=0&id=1d09984a&lang=scss&scoped=true */ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/androidGuide.vue?vue&type=style&index=0&id=1d09984a&lang=scss&scoped=true");
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_androidGuide_vue_vue_type_style_index_0_id_1d09984a_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_androidGuide_vue_vue_type_style_index_0_id_1d09984a_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_androidGuide_vue_vue_type_style_index_0_id_1d09984a_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_androidGuide_vue_vue_type_style_index_0_id_1d09984a_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ "./src/views/download/androidGuide.vue?vue&type=template&id=1d09984a&scoped=true":
/*!***************************************************************************************!*\
  !*** ./src/views/download/androidGuide.vue?vue&type=template&id=1d09984a&scoped=true ***!
  \***************************************************************************************/
/*! exports provided: render */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_v16_dist_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_androidGuide_vue_vue_type_template_id_1d09984a_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../../node_modules/babel-loader/lib!../../../node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader-v16/dist??ref--1-1!./androidGuide.vue?vue&type=template&id=1d09984a&scoped=true */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader-v16/dist/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/androidGuide.vue?vue&type=template&id=1d09984a&scoped=true");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_v16_dist_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_androidGuide_vue_vue_type_template_id_1d09984a_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"]; });



/***/ }),

/***/ "./src/views/download/brandGuide.js":
/*!******************************************!*\
  !*** ./src/views/download/brandGuide.js ***!
  \******************************************/
/*! exports provided: BRAND_LOGOS, TAB_ICONS, BRAND_KEYS, defaultSelection, deviceLabel, getBrandGuide, resolveGuide */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BRAND_LOGOS", function() { return BRAND_LOGOS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "TAB_ICONS", function() { return TAB_ICONS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BRAND_KEYS", function() { return BRAND_KEYS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "defaultSelection", function() { return defaultSelection; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "deviceLabel", function() { return deviceLabel; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getBrandGuide", function() { return getBrandGuide; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "resolveGuide", function() { return resolveGuide; });
/* harmony import */ var core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.array.includes.js */ "./node_modules/core-js/modules/es.array.includes.js");
/* harmony import */ var core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! core-js/modules/esnext.iterator.constructor.js */ "./node_modules/core-js/modules/esnext.iterator.constructor.js");
/* harmony import */ var core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var core_js_modules_esnext_iterator_find_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! core-js/modules/esnext.iterator.find.js */ "./node_modules/core-js/modules/esnext.iterator.find.js");
/* harmony import */ var core_js_modules_esnext_iterator_find_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_esnext_iterator_find_js__WEBPACK_IMPORTED_MODULE_2__);



// 安卓各品牌安装教程（安装帮助页 + 下载页「安装时遇到问题?」共用），按语言区分：中文用 zh，其余回退 en
//
// 结构：brand → guide；华为按系统再分 tabs（鸿蒙6 及以上 / 出境易安装 / 鸿蒙4 及以下）
// guide 字段：
//   video     视频地址，为空时不展示视频位（设计稿中视频位为占位，待替换真机录屏）
//   videoTitle 视频标题
//   prepare   需要准备的条件（标签）
//   steps     [{ title, tag: { text, type: green|red|orange }, desc, images, sections, action: 'packages' }]
//             action 为 packages 时在描述下方显示「下载其他安装包」按钮
//             sections [{ desc, images }]：一个步骤内多段「说明 + 截图」，有 sections 时替代 desc / images
//   pending   为 true 时展示「教程图文待补充」占位
//   faq       { title, items: [{ title, tag, desc }] }
//   footer    { text, link, tab }：底部提示，点击切换到同品牌下的 tab
//
// 截图从 Figma「首页」设计稿裁切，替换时保持文件名即可

const img = name => __webpack_require__("./src/assets/images/download/steps sync recursive ^\\.\\/.*\\.jpg$")(`./${name}.jpg`);
const BRAND_LOGOS = {
  huawei: __webpack_require__(/*! @/assets/images/download/brand/huawei.png */ "./src/assets/images/download/brand/huawei.png"),
  xiaomi: __webpack_require__(/*! @/assets/images/download/brand/xiaomi.png */ "./src/assets/images/download/brand/xiaomi.png"),
  oppo: __webpack_require__(/*! @/assets/images/download/brand/oppo.png */ "./src/assets/images/download/brand/oppo.png"),
  vivo: __webpack_require__(/*! @/assets/images/download/brand/vivo.png */ "./src/assets/images/download/brand/vivo.png"),
  // samsung: require('@/assets/images/download/brand/samsung.png'), // 三星教程待补充，暂时注释
  other: __webpack_require__(/*! @/assets/images/download/brand/other.png */ "./src/assets/images/download/brand/other.png")
};
const TAB_ICONS = {
  harmony6: __webpack_require__(/*! @/assets/images/download/brand/tab-hmos.png */ "./src/assets/images/download/brand/tab-hmos.png"),
  harmony4: __webpack_require__(/*! @/assets/images/download/brand/tab-hmos.png */ "./src/assets/images/download/brand/tab-hmos.png"),
  chujingyi: __webpack_require__(/*! @/assets/images/download/brand/tab-chujingyi.png */ "./src/assets/images/download/brand/tab-chujingyi.png")
};

// 三星教程待补充，暂时注释；补充后放开（BRAND_LOGOS、brands、deviceBrand.js、brandPicker.vue 同步放开）
const BRAND_KEYS = ['xiaomi', 'huawei', 'oppo', 'vivo', /* 'samsung', */'other'];

// 识别结果 → 默认品牌与华为子 tab
// 鸿蒙 5 起为纯血鸿蒙，与鸿蒙 6 同一套教程
// 纯血鸿蒙直接鸿蒙6 及以上；否则有版本号按版本判断，没有时看 legacyHarmony
function defaultSelection(device) {
  const brand = BRAND_KEYS.includes(device === null || device === void 0 ? void 0 : device.brand) ? device.brand : 'other';
  if (brand !== 'huawei') return {
    brand,
    tab: ''
  };
  const major = device.harmonyMajor || 0;
  const legacy = device.harmonyNext ? false : major > 0 ? major <= 4 : !!device.legacyHarmony;
  return {
    brand,
    tab: legacy ? 'harmony4' : 'harmony6'
  };
}

// 识别结果的展示文案，例如「华为 · HarmonyOS 6」；纯血鸿蒙拿不到真实版本时显示「华为 · HarmonyOS 5.0 及以上」
function deviceLabel(t, device) {
  const brand = BRAND_KEYS.includes(device === null || device === void 0 ? void 0 : device.brand) ? device.brand : 'other';
  const name = t.brands[brand].name;
  if (brand !== 'huawei') return name;
  if (device.harmonyMajor) return `${name} · HarmonyOS ${device.harmonyMajor}`;
  if (device.harmonyNext) return `${name} · ${t.harmonyNextLabel}`;
  return name;
}
const zh = {
  pageTitle: '安装以及常见问题',
  detectedHint: name => `已按你的手机显示${name}教程`,
  // 未识别出机型或用户手动切换 / 指定品牌时
  showingHint: name => `当前显示${name}教程`,
  switchModel: '切换机型',
  prepare: '需要准备：',
  otherPackagesBtn: '下载其他安装包',
  stillFail: '以上方法都试过仍装不上？',
  allPackages: '全部安装包',
  recommend: '推荐',
  sheetTitle: '选择安装包（任选一个）',
  collapse: '收起',
  expand: '展开',
  backupPkg: '备用安装包',
  harmony6Unavailable: '鸿蒙6及以上不可用',
  harmonyNextLabel: 'HarmonyOS 5.0 及以上',
  noticeTitle: '安装前请注意',
  noticeTips: ['原安装包装不上，并已按上方教程排查仍不行时，再用备用安装包', '先「联网安装」(鸿蒙6及以上必须联网)，若仍无法安装再尝试「飞行模式」', '任选一个，装不上就换下一个，只需装一个', '安装后为新 App，原 App 可继续使用；账号登录即恢复数据，链上钱包需导入助记词 / 私钥'],
  pickerTitle: '选择你的手机品牌',
  pickerAuto: label => `已自动识别为：${label}，可手动切换`,
  pickerUnknown: '未识别到你的手机品牌，可手动选择',
  pickerFoot: '选择后立即切换为对应品牌的安装教程',
  recognized: label => `已识别你的手机：${label}，已显示对应教程；其他品牌可在下方直接切换。`,
  unrecognized: '未识别到你的手机品牌，已显示其他品牌教程；可在下方切换。',
  pendingTitle: '教程图文待补充',
  pendingDesc: name => `${name}安装步骤与截图待补充`,
  pendingShot: name => `配图：${name} 截图待补充`,
  brands: {
    xiaomi: {
      name: '小米',
      title: '小米手机',
      guide: {
        videoTitle: '视频教程：小米手机安装 Ave',
        steps: [{
          title: '进入手机设置',
          desc: '打开手机设置，进入【隐私与安全】页面，顶部选择【安全】，关闭电诈防护、支付安全检测。',
          images: [img('xiaomi-1')]
        }, {
          title: '关闭安装监控',
          desc: '打开「手机管家」，选择【病毒扫描】，点击右上角设置，关闭「安装监控」。',
          images: [img('xiaomi-2')]
        }]
      }
    },
    huawei: {
      name: '华为',
      pickerName: '华为 / 鸿蒙',
      title: '华为鸿蒙系统手机',
      tabs: [{
        key: 'harmony6',
        name: '鸿蒙6 及以上',
        videoTitle: '视频教程：鸿蒙6 常见安装问题',
        steps: [{
          title: '解除权限管控：安装后，(图片&视频&悬浮窗)权限受限',
          tag: {
            text: '安装包使用权限受控',
            type: 'red'
          },
          sections: [{
            desc: '在「设置」的「隐私与安全」-「高级」中找到或者直接搜索「应用管控」，进入「应用管控中心」找到 Ave',
            images: [img('harmony6-perm-1')]
          }, {
            desc: '点击「解除管控」即可将 Ave 从受管控权限中移除',
            images: [img('harmony6-perm-2')]
          }, {
            desc: '在「设置」的「应用与服务」找到或者直接搜索 Ave，点开后进入权限管理，可修改放开功能的使用权限',
            images: [img('harmony6-perm-3')]
          }]
        }, {
          title: '风险提示：了解风险，仍要安装',
          tag: {
            text: '正常的安全提醒',
            type: 'green'
          },
          desc: '点「仍要安装」，保持联网等待检测完成',
          images: [img('harmony6-1a'), img('harmony6-1b')]
        }, {
          title: '发现恶意应用：禁止安装',
          tag: {
            text: '安装包被系统拦截',
            type: 'red'
          },
          desc: '先确认已联网、已关闭纯净模式；仍提示，请换一个安装包',
          images: [img('harmony6-2')],
          action: 'packages'
        }, {
          title: '无法安装：联网检测失败',
          tag: {
            text: '开了飞行模式 / 断网',
            type: 'orange'
          },
          desc: '打开 Wi-Fi 或移动数据，再点「重试」；若联网后检测提示「发现恶意应用」，请换一个安装包',
          images: [img('harmony6-3')]
        }]
      }, {
        key: 'chujingyi',
        name: '出境易安装',
        videoTitle: '视频教程：用出境易安装 Ave',
        prepare: ['VPN', '谷歌账号'],
        steps: [{
          title: '安装出境易',
          desc: '华为应用市场搜索「出境易」并安装',
          images: [img('chujingyi-1')]
        }, {
          title: '打开VPN',
          desc: '出境易渠道搜索应用，需先确保开启境外网络(VPN)'
        }, {
          title: '搜索并安装 Ave',
          desc: '在出境易中搜索「Ave.ai」，若无结果，点击底部「获取 Google Play搜索结果」继续查找',
          images: [img('chujingyi-3a'), img('chujingyi-3b')]
        }],
        faq: {
          title: '出境易常见问题',
          items: [{
            title: '无法安装：出境易暂不支持此应用',
            tag: {
              text: '出境易版本过旧',
              type: 'orange'
            },
            desc: '更新出境易到最新版后重试'
          }]
        },
        footer: {
          text: '没有 VPN 或谷歌账号？',
          link: '看鸿蒙6 以上的办法',
          tab: 'harmony6'
        }
      }, {
        key: 'harmony4',
        name: '鸿蒙4 及以下',
        videoTitle: '视频教程：鸿蒙4 及以下安装 Ave',
        steps: [{
          title: '下载后断网安装',
          desc: '在浏览器下载「Android APK」。下载完成后，先断网再点击安装。',
          images: [img('harmony4-1')]
        }, {
          title: '联网继续安装',
          desc: '当页面出现「继续安装」提示时，重新打开手机网络，再点击「继续安装」。',
          images: [img('harmony4-2')]
        }, {
          title: '处理风险安装提示',
          desc: '安装成功后，弹出风险提示，勾选「不再提醒」，点击「继续使用」，下一步选择「取消」移入管控。',
          images: [img('harmony4-3')]
        }]
      }]
    },
    oppo: {
      name: 'OPPO',
      title: 'OPPO 手机',
      guide: {
        videoTitle: '视频教程：OPPO 手机安装 Ave',
        steps: [{
          title: '进入手机设置',
          desc: '打开手机设置，点击应用，选择「应用管理」。',
          images: [img('oppo-1')]
        }, {
          title: '进入手机管家',
          desc: '找到「手机管家」，点击「打开」。',
          images: [img('oppo-2')]
        }, {
          title: '病毒风险清除',
          desc: '找到「病毒扫描」后打开，点击「一键清除」。',
          images: [img('oppo-3')]
        }]
      }
    },
    vivo: {
      name: 'vivo',
      title: 'vivo 手机',
      guide: {
        videoTitle: '视频教程：vivo 手机安装 Ave',
        steps: [{
          title: '风险提示',
          desc: '在官方渠道下载的安装包是没有病毒的，请放心使用，点击无视风险安装，勾选已了解检测结果，点击继续安装',
          images: [img('vivo-1')]
        }]
      }
    },
    // 三星教程待补充，暂时注释
    // samsung: {
    //   name: '三星',
    //   title: '三星手机',
    //   guide: { videoTitle: '视频教程：三星手机安装 Ave', pending: true }
    // },
    other: {
      name: '其他',
      title: '其他品牌手机',
      guide: {
        videoTitle: '视频教程：其他品牌手机安装 Ave',
        steps: [{
          title: '从 Ave 官方渠道下载安装包',
          desc: '请务必通过官方渠道下载安装包。若网页无法正常打开，建议尝试切换网络环境或更换浏览器。',
          images: [img('other-1')]
        }, {
          title: '关闭安全拦截',
          desc: '下载或安装过程中如出现安全提示，无需担心，可选择【继续安装】。',
          images: [img('other-2')]
        }]
      }
    }
  }
};
const en = {
  pageTitle: 'Install & FAQ',
  detectedHint: name => `Showing the ${name} guide for your phone`,
  showingHint: name => `Showing the ${name} guide`,
  switchModel: 'Switch model',
  prepare: 'You need:',
  otherPackagesBtn: 'Download another package',
  stillFail: 'Tried everything and still can’t install?',
  allPackages: 'All',
  recommend: 'Recommended',
  sheetTitle: 'Choose a package (any one)',
  collapse: 'Collapse',
  expand: 'Expand',
  backupPkg: 'Backup packages',
  harmony6Unavailable: 'Not for HarmonyOS 6+',
  harmonyNextLabel: 'HarmonyOS 5.0+',
  noticeTitle: 'Before installing',
  noticeTips: ['Use a backup package only if the original one fails after following the guide above', 'Install while online first (required on HarmonyOS 6+); if it still fails, try airplane mode', 'Pick any one; if it fails, try the next. You only need one', 'It installs as a new app and the original keeps working. Log in to restore your data; on-chain wallets need your seed phrase / private key'],
  pickerTitle: 'Choose your phone brand',
  pickerAuto: label => `Detected: ${label}. You can switch manually`,
  pickerUnknown: 'We couldn’t detect your phone brand. Please choose one',
  pickerFoot: 'The guide switches to the selected brand right away',
  recognized: label => `Detected your phone: ${label}. Showing its guide; switch brands below if needed.`,
  unrecognized: 'We couldn’t detect your phone brand, so the guide for other brands is shown. Switch below if needed.',
  pendingTitle: 'Tutorial coming soon',
  pendingDesc: name => `${name} steps and screenshots coming soon`,
  pendingShot: name => `${name} screenshot coming soon`,
  brands: {
    xiaomi: {
      name: 'Xiaomi',
      title: 'Xiaomi phones',
      guide: {
        videoTitle: 'Video: install Ave on Xiaomi',
        steps: [{
          title: 'Open Settings',
          desc: 'Open Settings, go to [Privacy & Security], choose [Security] at the top, and turn off fraud protection and payment security checks.',
          images: [img('xiaomi-1')]
        }, {
          title: 'Turn off install monitoring',
          desc: 'Open the "Security" app, choose [Virus scan], tap Settings in the top-right corner and turn off "Install monitoring".',
          images: [img('xiaomi-2')]
        }]
      }
    },
    huawei: {
      name: 'Huawei',
      pickerName: 'Huawei / HarmonyOS',
      title: 'Huawei HarmonyOS phones',
      tabs: [{
        key: 'harmony6',
        name: 'HarmonyOS 6+',
        videoTitle: 'Video: common install issues on HarmonyOS 6',
        steps: [{
          title: 'Remove app control: photos, videos & floating window restricted after install',
          tag: {
            text: 'App permissions are controlled',
            type: 'red'
          },
          sections: [{
            desc: 'In Settings, go to "Privacy & security" > "Advanced", or search "App control" directly. Open "App control center" and find Ave',
            images: [img('harmony6-perm-1')]
          }, {
            desc: 'Tap "Remove control" to take Ave off the controlled list',
            images: [img('harmony6-perm-2')]
          }, {
            desc: 'In Settings, find Ave under "Apps & services" or search for it, then open Permissions to allow the features you need',
            images: [img('harmony6-perm-3')]
          }]
        }, {
          title: 'Risk warning: understand the risk and install anyway',
          tag: {
            text: 'Normal security reminder',
            type: 'green'
          },
          desc: 'Tap "Install anyway" and stay online until the check finishes',
          images: [img('harmony6-1a'), img('harmony6-1b')]
        }, {
          title: 'Malicious app found: installation blocked',
          tag: {
            text: 'Blocked by the system',
            type: 'red'
          },
          desc: 'Make sure you are online and Pure Mode is off; if it still appears, try another package',
          images: [img('harmony6-2')],
          action: 'packages'
        }, {
          title: 'Can’t install: online check failed',
          tag: {
            text: 'Airplane mode / offline',
            type: 'orange'
          },
          desc: 'Turn on Wi-Fi or mobile data and tap "Retry". If it then says "Malicious app found", try another package',
          images: [img('harmony6-3')]
        }]
      }, {
        key: 'chujingyi',
        name: 'Via Chujingyi',
        videoTitle: 'Video: install Ave via Chujingyi',
        prepare: ['VPN', 'Google account'],
        steps: [{
          title: 'Install Chujingyi',
          desc: 'Search "出境易" (Chujingyi) in Huawei AppGallery and install it',
          images: [img('chujingyi-1')]
        }, {
          title: 'Turn on a VPN',
          desc: 'Searching apps in Chujingyi requires an overseas network (VPN)'
        }, {
          title: 'Search and install Ave',
          desc: 'Search "Ave.ai" in Chujingyi. If nothing shows up, tap "Get Google Play results" at the bottom',
          images: [img('chujingyi-3a'), img('chujingyi-3b')]
        }],
        faq: {
          title: 'Chujingyi FAQ',
          items: [{
            title: 'Can’t install: Chujingyi does not support this app',
            tag: {
              text: 'Chujingyi is outdated',
              type: 'orange'
            },
            desc: 'Update Chujingyi to the latest version and try again'
          }]
        },
        footer: {
          text: 'No VPN or Google account?',
          link: 'See the HarmonyOS 6+ guide',
          tab: 'harmony6'
        }
      }, {
        key: 'harmony4',
        name: 'HarmonyOS 4 or below',
        videoTitle: 'Video: install Ave on HarmonyOS 4 or below',
        steps: [{
          title: 'Go offline before installing',
          desc: 'Download "Android APK" in your browser. When it finishes, disconnect from the network, then tap Install.',
          images: [img('harmony4-1')]
        }, {
          title: 'Reconnect and continue',
          desc: 'When "Continue installation" appears, turn the network back on and tap "Continue installation".',
          images: [img('harmony4-2')]
        }, {
          title: 'Handle the risk warning',
          desc: 'After installation, when a risk warning appears, check "Don\'t remind again", tap "Continue", then choose "Cancel" on the next step.',
          images: [img('harmony4-3')]
        }]
      }]
    },
    oppo: {
      name: 'OPPO',
      title: 'OPPO phones',
      guide: {
        videoTitle: 'Video: install Ave on OPPO',
        steps: [{
          title: 'Open Settings',
          desc: 'Open Settings, tap Apps and choose "App management".',
          images: [img('oppo-1')]
        }, {
          title: 'Open Phone Manager',
          desc: 'Find "Phone Manager" and tap "Open".',
          images: [img('oppo-2')]
        }, {
          title: 'Clear virus risks',
          desc: 'Open "Virus scan" and tap "Clear all".',
          images: [img('oppo-3')]
        }]
      }
    },
    vivo: {
      name: 'vivo',
      title: 'vivo phones',
      guide: {
        videoTitle: 'Video: install Ave on vivo',
        steps: [{
          title: 'Risk warning',
          desc: 'Packages from official channels are virus-free. Tap "Ignore risk and install", check that you understand the result, then tap "Continue installation"',
          images: [img('vivo-1')]
        }]
      }
    },
    // 三星教程待补充，暂时注释
    // samsung: {
    //   name: 'Samsung',
    //   title: 'Samsung phones',
    //   guide: { videoTitle: 'Video: install Ave on Samsung', pending: true }
    // },
    other: {
      name: 'Others',
      title: 'Other Android phones',
      guide: {
        videoTitle: 'Video: install Ave on other phones',
        steps: [{
          title: 'Download from official Ave channels',
          desc: 'Always download from official channels. If the page won’t open, try another network or browser.',
          images: [img('other-1')]
        }, {
          title: 'Allow the install',
          desc: 'If a security prompt appears while downloading or installing, don’t worry. Choose [Continue installation].',
          images: [img('other-2')]
        }]
      }
    }
  }
};
function getBrandGuide(lang = '') {
  return String(lang).toLowerCase().startsWith('zh') ? zh : en;
}

// 取当前品牌（及华为子 tab）对应的教程
function resolveGuide(t, brand, tab) {
  const b = t.brands[brand] || t.brands.other;
  if (!b.tabs) return b.guide;
  return b.tabs.find(i => i.key === tab) || b.tabs[0];
}

/***/ }),

/***/ "./src/views/download/brandPicker.vue":
/*!********************************************!*\
  !*** ./src/views/download/brandPicker.vue ***!
  \********************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _brandPicker_vue_vue_type_template_id_b01187f0__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./brandPicker.vue?vue&type=template&id=b01187f0 */ "./src/views/download/brandPicker.vue?vue&type=template&id=b01187f0");
/* harmony import */ var _brandPicker_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./brandPicker.vue?vue&type=script&lang=js */ "./src/views/download/brandPicker.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _brandPicker_vue_vue_type_style_index_0_id_b01187f0_lang_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./brandPicker.vue?vue&type=style&index=0&id=b01187f0&lang=scss */ "./src/views/download/brandPicker.vue?vue&type=style&index=0&id=b01187f0&lang=scss");
/* harmony import */ var _Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/vue-loader-v16/dist/exportHelper.js */ "./node_modules/vue-loader-v16/dist/exportHelper.js");
/* harmony import */ var _Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__);







const __exports__ = /*#__PURE__*/_Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3___default()(_brandPicker_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"], [['render',_brandPicker_vue_vue_type_template_id_b01187f0__WEBPACK_IMPORTED_MODULE_0__["render"]],['__file',"src/views/download/brandPicker.vue"]])
/* hot reload */
if (false) {}


/* harmony default export */ __webpack_exports__["default"] = (__exports__);

/***/ }),

/***/ "./src/views/download/brandPicker.vue?vue&type=script&lang=js":
/*!********************************************************************!*\
  !*** ./src/views/download/brandPicker.vue?vue&type=script&lang=js ***!
  \********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_brandPicker_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../../node_modules/babel-loader/lib!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader-v16/dist??ref--1-1!./brandPicker.vue?vue&type=script&lang=js */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/brandPicker.vue?vue&type=script&lang=js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "default", function() { return _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_brandPicker_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]; });

/* empty/unused harmony star reexport */ 

/***/ }),

/***/ "./src/views/download/brandPicker.vue?vue&type=style&index=0&id=b01187f0&lang=scss":
/*!*****************************************************************************************!*\
  !*** ./src/views/download/brandPicker.vue?vue&type=style&index=0&id=b01187f0&lang=scss ***!
  \*****************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_brandPicker_vue_vue_type_style_index_0_id_b01187f0_lang_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-style-loader??ref--9-oneOf-1-0!../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader-v16/dist/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader-v16/dist??ref--1-1!./brandPicker.vue?vue&type=style&index=0&id=b01187f0&lang=scss */ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/brandPicker.vue?vue&type=style&index=0&id=b01187f0&lang=scss");
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_brandPicker_vue_vue_type_style_index_0_id_b01187f0_lang_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_brandPicker_vue_vue_type_style_index_0_id_b01187f0_lang_scss__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_brandPicker_vue_vue_type_style_index_0_id_b01187f0_lang_scss__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_brandPicker_vue_vue_type_style_index_0_id_b01187f0_lang_scss__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ "./src/views/download/brandPicker.vue?vue&type=template&id=b01187f0":
/*!**************************************************************************!*\
  !*** ./src/views/download/brandPicker.vue?vue&type=template&id=b01187f0 ***!
  \**************************************************************************/
/*! exports provided: render */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_v16_dist_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_brandPicker_vue_vue_type_template_id_b01187f0__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../../node_modules/babel-loader/lib!../../../node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader-v16/dist??ref--1-1!./brandPicker.vue?vue&type=template&id=b01187f0 */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader-v16/dist/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/brandPicker.vue?vue&type=template&id=b01187f0");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_v16_dist_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_brandPicker_vue_vue_type_template_id_b01187f0__WEBPACK_IMPORTED_MODULE_0__["render"]; });



/***/ }),

/***/ "./src/views/download/guideContent.vue":
/*!*********************************************!*\
  !*** ./src/views/download/guideContent.vue ***!
  \*********************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _guideContent_vue_vue_type_template_id_828a674c_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./guideContent.vue?vue&type=template&id=828a674c&scoped=true */ "./src/views/download/guideContent.vue?vue&type=template&id=828a674c&scoped=true");
/* harmony import */ var _guideContent_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./guideContent.vue?vue&type=script&lang=js */ "./src/views/download/guideContent.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _guideContent_vue_vue_type_style_index_0_id_828a674c_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./guideContent.vue?vue&type=style&index=0&id=828a674c&lang=scss&scoped=true */ "./src/views/download/guideContent.vue?vue&type=style&index=0&id=828a674c&lang=scss&scoped=true");
/* harmony import */ var _Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/vue-loader-v16/dist/exportHelper.js */ "./node_modules/vue-loader-v16/dist/exportHelper.js");
/* harmony import */ var _Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__);







const __exports__ = /*#__PURE__*/_Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3___default()(_guideContent_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"], [['render',_guideContent_vue_vue_type_template_id_828a674c_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"]],['__scopeId',"data-v-828a674c"],['__file',"src/views/download/guideContent.vue"]])
/* hot reload */
if (false) {}


/* harmony default export */ __webpack_exports__["default"] = (__exports__);

/***/ }),

/***/ "./src/views/download/guideContent.vue?vue&type=script&lang=js":
/*!*********************************************************************!*\
  !*** ./src/views/download/guideContent.vue?vue&type=script&lang=js ***!
  \*********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_guideContent_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../../node_modules/babel-loader/lib!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader-v16/dist??ref--1-1!./guideContent.vue?vue&type=script&lang=js */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/guideContent.vue?vue&type=script&lang=js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "default", function() { return _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_guideContent_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]; });

/* empty/unused harmony star reexport */ 

/***/ }),

/***/ "./src/views/download/guideContent.vue?vue&type=style&index=0&id=828a674c&lang=scss&scoped=true":
/*!******************************************************************************************************!*\
  !*** ./src/views/download/guideContent.vue?vue&type=style&index=0&id=828a674c&lang=scss&scoped=true ***!
  \******************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_guideContent_vue_vue_type_style_index_0_id_828a674c_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-style-loader??ref--9-oneOf-1-0!../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader-v16/dist/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader-v16/dist??ref--1-1!./guideContent.vue?vue&type=style&index=0&id=828a674c&lang=scss&scoped=true */ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/guideContent.vue?vue&type=style&index=0&id=828a674c&lang=scss&scoped=true");
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_guideContent_vue_vue_type_style_index_0_id_828a674c_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_guideContent_vue_vue_type_style_index_0_id_828a674c_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_guideContent_vue_vue_type_style_index_0_id_828a674c_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_guideContent_vue_vue_type_style_index_0_id_828a674c_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ "./src/views/download/guideContent.vue?vue&type=template&id=828a674c&scoped=true":
/*!***************************************************************************************!*\
  !*** ./src/views/download/guideContent.vue?vue&type=template&id=828a674c&scoped=true ***!
  \***************************************************************************************/
/*! exports provided: render */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_v16_dist_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_guideContent_vue_vue_type_template_id_828a674c_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../../node_modules/babel-loader/lib!../../../node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader-v16/dist??ref--1-1!./guideContent.vue?vue&type=template&id=828a674c&scoped=true */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader-v16/dist/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/guideContent.vue?vue&type=template&id=828a674c&scoped=true");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_v16_dist_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_guideContent_vue_vue_type_template_id_828a674c_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"]; });



/***/ }),

/***/ "./src/views/download/iosGuide.vue":
/*!*****************************************!*\
  !*** ./src/views/download/iosGuide.vue ***!
  \*****************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _iosGuide_vue_vue_type_template_id_f6a7ba28_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./iosGuide.vue?vue&type=template&id=f6a7ba28&scoped=true */ "./src/views/download/iosGuide.vue?vue&type=template&id=f6a7ba28&scoped=true");
/* harmony import */ var _iosGuide_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./iosGuide.vue?vue&type=script&lang=js */ "./src/views/download/iosGuide.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _iosGuide_vue_vue_type_style_index_0_id_f6a7ba28_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./iosGuide.vue?vue&type=style&index=0&id=f6a7ba28&lang=scss&scoped=true */ "./src/views/download/iosGuide.vue?vue&type=style&index=0&id=f6a7ba28&lang=scss&scoped=true");
/* harmony import */ var _Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/vue-loader-v16/dist/exportHelper.js */ "./node_modules/vue-loader-v16/dist/exportHelper.js");
/* harmony import */ var _Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__);







const __exports__ = /*#__PURE__*/_Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3___default()(_iosGuide_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"], [['render',_iosGuide_vue_vue_type_template_id_f6a7ba28_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"]],['__scopeId',"data-v-f6a7ba28"],['__file',"src/views/download/iosGuide.vue"]])
/* hot reload */
if (false) {}


/* harmony default export */ __webpack_exports__["default"] = (__exports__);

/***/ }),

/***/ "./src/views/download/iosGuide.vue?vue&type=script&lang=js":
/*!*****************************************************************!*\
  !*** ./src/views/download/iosGuide.vue?vue&type=script&lang=js ***!
  \*****************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_iosGuide_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../../node_modules/babel-loader/lib!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader-v16/dist??ref--1-1!./iosGuide.vue?vue&type=script&lang=js */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/iosGuide.vue?vue&type=script&lang=js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "default", function() { return _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_iosGuide_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]; });

/* empty/unused harmony star reexport */ 

/***/ }),

/***/ "./src/views/download/iosGuide.vue?vue&type=style&index=0&id=f6a7ba28&lang=scss&scoped=true":
/*!**************************************************************************************************!*\
  !*** ./src/views/download/iosGuide.vue?vue&type=style&index=0&id=f6a7ba28&lang=scss&scoped=true ***!
  \**************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_iosGuide_vue_vue_type_style_index_0_id_f6a7ba28_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-style-loader??ref--9-oneOf-1-0!../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader-v16/dist/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader-v16/dist??ref--1-1!./iosGuide.vue?vue&type=style&index=0&id=f6a7ba28&lang=scss&scoped=true */ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/iosGuide.vue?vue&type=style&index=0&id=f6a7ba28&lang=scss&scoped=true");
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_iosGuide_vue_vue_type_style_index_0_id_f6a7ba28_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_iosGuide_vue_vue_type_style_index_0_id_f6a7ba28_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_iosGuide_vue_vue_type_style_index_0_id_f6a7ba28_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_iosGuide_vue_vue_type_style_index_0_id_f6a7ba28_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ "./src/views/download/iosGuide.vue?vue&type=template&id=f6a7ba28&scoped=true":
/*!***********************************************************************************!*\
  !*** ./src/views/download/iosGuide.vue?vue&type=template&id=f6a7ba28&scoped=true ***!
  \***********************************************************************************/
/*! exports provided: render */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_v16_dist_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_iosGuide_vue_vue_type_template_id_f6a7ba28_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../../node_modules/babel-loader/lib!../../../node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader-v16/dist??ref--1-1!./iosGuide.vue?vue&type=template&id=f6a7ba28&scoped=true */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader-v16/dist/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/iosGuide.vue?vue&type=template&id=f6a7ba28&scoped=true");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_v16_dist_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_iosGuide_vue_vue_type_template_id_f6a7ba28_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"]; });



/***/ }),

/***/ "./src/views/download/packageSheet.vue":
/*!*********************************************!*\
  !*** ./src/views/download/packageSheet.vue ***!
  \*********************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _packageSheet_vue_vue_type_template_id_d1071594__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./packageSheet.vue?vue&type=template&id=d1071594 */ "./src/views/download/packageSheet.vue?vue&type=template&id=d1071594");
/* harmony import */ var _packageSheet_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./packageSheet.vue?vue&type=script&lang=js */ "./src/views/download/packageSheet.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _packageSheet_vue_vue_type_style_index_0_id_d1071594_lang_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./packageSheet.vue?vue&type=style&index=0&id=d1071594&lang=scss */ "./src/views/download/packageSheet.vue?vue&type=style&index=0&id=d1071594&lang=scss");
/* harmony import */ var _Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/vue-loader-v16/dist/exportHelper.js */ "./node_modules/vue-loader-v16/dist/exportHelper.js");
/* harmony import */ var _Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__);







const __exports__ = /*#__PURE__*/_Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3___default()(_packageSheet_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"], [['render',_packageSheet_vue_vue_type_template_id_d1071594__WEBPACK_IMPORTED_MODULE_0__["render"]],['__file',"src/views/download/packageSheet.vue"]])
/* hot reload */
if (false) {}


/* harmony default export */ __webpack_exports__["default"] = (__exports__);

/***/ }),

/***/ "./src/views/download/packageSheet.vue?vue&type=script&lang=js":
/*!*********************************************************************!*\
  !*** ./src/views/download/packageSheet.vue?vue&type=script&lang=js ***!
  \*********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_packageSheet_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../../node_modules/babel-loader/lib!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader-v16/dist??ref--1-1!./packageSheet.vue?vue&type=script&lang=js */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/packageSheet.vue?vue&type=script&lang=js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "default", function() { return _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_packageSheet_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]; });

/* empty/unused harmony star reexport */ 

/***/ }),

/***/ "./src/views/download/packageSheet.vue?vue&type=style&index=0&id=d1071594&lang=scss":
/*!******************************************************************************************!*\
  !*** ./src/views/download/packageSheet.vue?vue&type=style&index=0&id=d1071594&lang=scss ***!
  \******************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_packageSheet_vue_vue_type_style_index_0_id_d1071594_lang_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-style-loader??ref--9-oneOf-1-0!../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader-v16/dist/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader-v16/dist??ref--1-1!./packageSheet.vue?vue&type=style&index=0&id=d1071594&lang=scss */ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/packageSheet.vue?vue&type=style&index=0&id=d1071594&lang=scss");
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_packageSheet_vue_vue_type_style_index_0_id_d1071594_lang_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_packageSheet_vue_vue_type_style_index_0_id_d1071594_lang_scss__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_packageSheet_vue_vue_type_style_index_0_id_d1071594_lang_scss__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_packageSheet_vue_vue_type_style_index_0_id_d1071594_lang_scss__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ "./src/views/download/packageSheet.vue?vue&type=template&id=d1071594":
/*!***************************************************************************!*\
  !*** ./src/views/download/packageSheet.vue?vue&type=template&id=d1071594 ***!
  \***************************************************************************/
/*! exports provided: render */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_v16_dist_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_packageSheet_vue_vue_type_template_id_d1071594__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../../node_modules/babel-loader/lib!../../../node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader-v16/dist??ref--1-1!./packageSheet.vue?vue&type=template&id=d1071594 */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader-v16/dist/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/download/packageSheet.vue?vue&type=template&id=d1071594");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_v16_dist_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_packageSheet_vue_vue_type_template_id_d1071594__WEBPACK_IMPORTED_MODULE_0__["render"]; });



/***/ }),

/***/ "./src/views/download/tutorial.js":
/*!****************************************!*\
  !*** ./src/views/download/tutorial.js ***!
  \****************************************/
/*! exports provided: getTutorial */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getTutorial", function() { return getTutorial; });
// 下载页「安装指南」教程内容（安卓 / iOS），按语言区分：中文用 zh，其余回退 en
//
// 截图配置说明：
//   images 填 require('@/assets/images/download/tutorial/xxx.png') 这类引用，
//   为空数组时只展示文字，不渲染图片区域。
//   截图来源：Figma「H5下载页面」section 中的「移动端教程 · iOS」各步骤配图、Q&A「出境易」配图。
//   安卓各品牌教程见 brandGuide.js

// iOS 各步骤配图
const IOS_IMAGES = {
  // 第二步 1：App Store 头像 / Sign Out
  signOut: [__webpack_require__(/*! @/assets/images/download/tutorial/ios-sign-out-1.jpg */ "./src/assets/images/download/tutorial/ios-sign-out-1.jpg"), __webpack_require__(/*! @/assets/images/download/tutorial/ios-sign-out-2.jpg */ "./src/assets/images/download/tutorial/ios-sign-out-2.jpg")],
  signIn: [__webpack_require__(/*! @/assets/images/download/tutorial/ios-sign-in.jpg */ "./src/assets/images/download/tutorial/ios-sign-in.jpg")],
  // 第二步 2：Apple ID 登录
  search: [__webpack_require__(/*! @/assets/images/download/tutorial/ios-search.jpg */ "./src/assets/images/download/tutorial/ios-search.jpg")],
  // 第三步 1：搜索 Ave 并 GET
  open: [__webpack_require__(/*! @/assets/images/download/tutorial/ios-open.jpg */ "./src/assets/images/download/tutorial/ios-open.jpg")] // 第三步 2：回到主页打开 App
};

// Q&A「出境易」配图
const QA_IMAGES = {
  chujingyi: [__webpack_require__(/*! @/assets/images/download/tutorial/chujingyi.jpg */ "./src/assets/images/download/tutorial/chujingyi.jpg")]
};
const TELEGRAM = {
  zh: 'https://t.me/ave_community_cn',
  en: 'https://t.me/aveai_english'
};
const zh = {
  title: '下载 Ave APP',
  problemTip: '若无法正常更新，下载安装遇到问题',
  tagline: ['链上新金融钱包', 'Meme 合约 股票 贵金属'],
  guide: '安装指南',
  backupPackages: '备用安装包',
  android: {
    problemTitle: '安装时遇到问题?',
    expand: '展开',
    collapse: '收起',
    qaTitle: '常见问题 Q&A',
    qa: [{
      key: 'chujingyi',
      q: '通过链接或 APK 更新下载时，提示「出境易暂不支持此应用」怎么办？',
      a: '通过链接或 APK 更新下载时，若从出境易下载的 Ave 提示下图内容，可尝试卸载出境易，重新安装。'
    }],
    updateTitle: '如何更新 Ave App?',
    updateTips: ['Google Play 用户：在 Google Play 中搜索「Ave」，点击「更新」，或开启自动更新。', 'APK 用户：下载最新版 APK 直接覆盖安装，无需卸载旧版本，资产与设置不会丢失。', {
      text: '下载「备用安装包」安装后将是一个新的独立 App，请记得迁移钱包（导入原有助记词 / 私钥）。',
      warn: true
    }, {
      text: '如需卸载重装，请务必先备份钱包助记词 / 私钥，避免资产丢失。',
      warn: true
    }],
    helpTitle: '遇到任何问题该怎么办?',
    helpTips: ['通过 App 内「帮助」联系在线客服，或加入 Ave.ai 官方 Telegram 群组。', '请提供手机型号、系统版本及问题截图，我们会尽快为您处理。'],
    helpButton: '加入Ave.ai Telegram群组'
  },
  ios: {
    title: 'iOS 安装教程',
    steps: [{
      label: '第一步',
      desc: 'Ave目前上架美国、澳大利亚以及香港地区AppStore，下载Ave app需要对应地区的Apple ID',
      items: []
    }, {
      label: '第二步',
      desc: '在 App Store 切换 Apple ID。',
      items: [{
        text: '1. 打开 App Store 应用，点击右上角的头像，退出登录。',
        image: 'signOut'
      }, {
        text: '2. 使用已上架地区的 Apple ID 登录。',
        image: 'signIn'
      }, {
        text: '如果提示“无法登录”，可能是您近期切换账号过于频繁。您可以更换 ID 或者几小时后重试。如果 ID 被锁定，则需要进行验证或更换 ID 后再试。'
      }]
    }, {
      label: '第三步',
      desc: '安装 App',
      items: [{
        text: '1. 登录成功后，会自动跳转至 ID 对应地区的 App Store。在 App Store 中搜索“Ave”，点击“GET”即可开始安装。',
        image: 'search'
      }, {
        text: '2. 回到主页，打开 Ave App。',
        image: 'open'
      }]
    }]
  }
};
const en = {
  title: 'Download Ave APP',
  problemTip: 'Can’t update, or having trouble installing?',
  tagline: ['On-chain wallet for new finance', 'Meme · Perps · Stocks · Metals'],
  guide: 'Install guide',
  backupPackages: 'Backup packages',
  android: {
    problemTitle: 'Trouble installing?',
    expand: 'Expand',
    collapse: 'Collapse',
    qaTitle: 'FAQ',
    qa: [{
      key: 'chujingyi',
      q: 'When updating via link or APK, I see "Chujingyi does not support this app". What should I do?',
      a: 'If Ave downloaded through Chujingyi shows the message below, uninstall Chujingyi and install again.'
    }],
    updateTitle: 'How to update Ave App?',
    updateTips: ['Google Play users: search "Ave" in Google Play and tap "Update", or turn on auto-update.', 'APK users: download the latest APK and install it over the old one. No need to uninstall; your assets and settings are kept.', {
      text: 'A "backup package" installs as a new standalone app. Remember to migrate your wallet (import your seed phrase / private key).',
      warn: true
    }, {
      text: 'If you need to uninstall and reinstall, back up your seed phrase / private key first to avoid losing assets.',
      warn: true
    }],
    helpTitle: 'Need help?',
    helpTips: ['Contact online support via "Help" in the app, or join the official Ave.ai Telegram group.', 'Please share your phone model, OS version and screenshots of the issue so we can help you quickly.'],
    helpButton: 'Join the Ave.ai Telegram group'
  },
  ios: {
    title: 'iOS install guide',
    steps: [{
      label: 'Step 1',
      desc: 'Ave is available on the App Store in the US, Australia and Hong Kong. You need an Apple ID from one of these regions to download it.',
      items: []
    }, {
      label: 'Step 2',
      desc: 'Switch Apple ID in the App Store.',
      items: [{
        text: '1. Open the App Store, tap your avatar in the top-right corner and sign out.',
        image: 'signOut'
      }, {
        text: '2. Sign in with an Apple ID from a supported region.',
        image: 'signIn'
      }, {
        text: 'If you see "Cannot sign in", you may have switched accounts too often. Try another ID or wait a few hours. If the ID is locked, verify it or use another ID.'
      }]
    }, {
      label: 'Step 3',
      desc: 'Install the app',
      items: [{
        text: '1. After signing in, the App Store switches to that region. Search "Ave" and tap "GET" to install.',
        image: 'search'
      }, {
        text: '2. Go back to the home screen and open Ave App.',
        image: 'open'
      }]
    }]
  }
};
function getTutorial(lang = '') {
  const isZh = String(lang).toLowerCase().startsWith('zh');
  return {
    ...(isZh ? zh : en),
    telegram: isZh ? TELEGRAM.zh : TELEGRAM.en,
    iosImages: IOS_IMAGES,
    qaImages: QA_IMAGES
  };
}

/***/ }),

/***/ "./src/views/downloadPackages.vue":
/*!****************************************!*\
  !*** ./src/views/downloadPackages.vue ***!
  \****************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _downloadPackages_vue_vue_type_template_id_10ed432f_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./downloadPackages.vue?vue&type=template&id=10ed432f&scoped=true */ "./src/views/downloadPackages.vue?vue&type=template&id=10ed432f&scoped=true");
/* harmony import */ var _downloadPackages_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./downloadPackages.vue?vue&type=script&lang=js */ "./src/views/downloadPackages.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _downloadPackages_vue_vue_type_style_index_0_id_10ed432f_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./downloadPackages.vue?vue&type=style&index=0&id=10ed432f&lang=scss&scoped=true */ "./src/views/downloadPackages.vue?vue&type=style&index=0&id=10ed432f&lang=scss&scoped=true");
/* harmony import */ var _Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/vue-loader-v16/dist/exportHelper.js */ "./node_modules/vue-loader-v16/dist/exportHelper.js");
/* harmony import */ var _Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__);







const __exports__ = /*#__PURE__*/_Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3___default()(_downloadPackages_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"], [['render',_downloadPackages_vue_vue_type_template_id_10ed432f_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"]],['__scopeId',"data-v-10ed432f"],['__file',"src/views/downloadPackages.vue"]])
/* hot reload */
if (false) {}


/* harmony default export */ __webpack_exports__["default"] = (__exports__);

/***/ }),

/***/ "./src/views/downloadPackages.vue?vue&type=script&lang=js":
/*!****************************************************************!*\
  !*** ./src/views/downloadPackages.vue?vue&type=script&lang=js ***!
  \****************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_downloadPackages_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../node_modules/babel-loader/lib!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader-v16/dist??ref--1-1!./downloadPackages.vue?vue&type=script&lang=js */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/downloadPackages.vue?vue&type=script&lang=js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "default", function() { return _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_downloadPackages_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]; });

/* empty/unused harmony star reexport */ 

/***/ }),

/***/ "./src/views/downloadPackages.vue?vue&type=style&index=0&id=10ed432f&lang=scss&scoped=true":
/*!*************************************************************************************************!*\
  !*** ./src/views/downloadPackages.vue?vue&type=style&index=0&id=10ed432f&lang=scss&scoped=true ***!
  \*************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_downloadPackages_vue_vue_type_style_index_0_id_10ed432f_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/vue-style-loader??ref--9-oneOf-1-0!../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../node_modules/vue-loader-v16/dist/stylePostLoader.js!../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader-v16/dist??ref--1-1!./downloadPackages.vue?vue&type=style&index=0&id=10ed432f&lang=scss&scoped=true */ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/downloadPackages.vue?vue&type=style&index=0&id=10ed432f&lang=scss&scoped=true");
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_downloadPackages_vue_vue_type_style_index_0_id_10ed432f_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_downloadPackages_vue_vue_type_style_index_0_id_10ed432f_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_downloadPackages_vue_vue_type_style_index_0_id_10ed432f_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_downloadPackages_vue_vue_type_style_index_0_id_10ed432f_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ "./src/views/downloadPackages.vue?vue&type=template&id=10ed432f&scoped=true":
/*!**********************************************************************************!*\
  !*** ./src/views/downloadPackages.vue?vue&type=template&id=10ed432f&scoped=true ***!
  \**********************************************************************************/
/*! exports provided: render */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_v16_dist_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_downloadPackages_vue_vue_type_template_id_10ed432f_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../node_modules/babel-loader/lib!../../node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader-v16/dist??ref--1-1!./downloadPackages.vue?vue&type=template&id=10ed432f&scoped=true */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader-v16/dist/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/downloadPackages.vue?vue&type=template&id=10ed432f&scoped=true");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_v16_dist_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_downloadPackages_vue_vue_type_template_id_10ed432f_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"]; });



/***/ }),

/***/ "./src/views/installHelp.vue":
/*!***********************************!*\
  !*** ./src/views/installHelp.vue ***!
  \***********************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _installHelp_vue_vue_type_template_id_a1dd355c_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./installHelp.vue?vue&type=template&id=a1dd355c&scoped=true */ "./src/views/installHelp.vue?vue&type=template&id=a1dd355c&scoped=true");
/* harmony import */ var _installHelp_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./installHelp.vue?vue&type=script&lang=js */ "./src/views/installHelp.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _installHelp_vue_vue_type_style_index_0_id_a1dd355c_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./installHelp.vue?vue&type=style&index=0&id=a1dd355c&lang=scss&scoped=true */ "./src/views/installHelp.vue?vue&type=style&index=0&id=a1dd355c&lang=scss&scoped=true");
/* harmony import */ var _Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/vue-loader-v16/dist/exportHelper.js */ "./node_modules/vue-loader-v16/dist/exportHelper.js");
/* harmony import */ var _Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__);







const __exports__ = /*#__PURE__*/_Users_luweijun_work_AVE_avedex_m_node_modules_vue_loader_v16_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3___default()(_installHelp_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"], [['render',_installHelp_vue_vue_type_template_id_a1dd355c_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"]],['__scopeId',"data-v-a1dd355c"],['__file',"src/views/installHelp.vue"]])
/* hot reload */
if (false) {}


/* harmony default export */ __webpack_exports__["default"] = (__exports__);

/***/ }),

/***/ "./src/views/installHelp.vue?vue&type=script&lang=js":
/*!***********************************************************!*\
  !*** ./src/views/installHelp.vue?vue&type=script&lang=js ***!
  \***********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_installHelp_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../node_modules/babel-loader/lib!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader-v16/dist??ref--1-1!./installHelp.vue?vue&type=script&lang=js */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/installHelp.vue?vue&type=script&lang=js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "default", function() { return _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_installHelp_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]; });

/* empty/unused harmony star reexport */ 

/***/ }),

/***/ "./src/views/installHelp.vue?vue&type=style&index=0&id=a1dd355c&lang=scss&scoped=true":
/*!********************************************************************************************!*\
  !*** ./src/views/installHelp.vue?vue&type=style&index=0&id=a1dd355c&lang=scss&scoped=true ***!
  \********************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_installHelp_vue_vue_type_style_index_0_id_a1dd355c_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/vue-style-loader??ref--9-oneOf-1-0!../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../node_modules/vue-loader-v16/dist/stylePostLoader.js!../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader-v16/dist??ref--1-1!./installHelp.vue?vue&type=style&index=0&id=a1dd355c&lang=scss&scoped=true */ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/installHelp.vue?vue&type=style&index=0&id=a1dd355c&lang=scss&scoped=true");
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_installHelp_vue_vue_type_style_index_0_id_a1dd355c_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_installHelp_vue_vue_type_style_index_0_id_a1dd355c_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_installHelp_vue_vue_type_style_index_0_id_a1dd355c_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_v16_dist_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_installHelp_vue_vue_type_style_index_0_id_a1dd355c_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ "./src/views/installHelp.vue?vue&type=template&id=a1dd355c&scoped=true":
/*!*****************************************************************************!*\
  !*** ./src/views/installHelp.vue?vue&type=template&id=a1dd355c&scoped=true ***!
  \*****************************************************************************/
/*! exports provided: render */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_v16_dist_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_installHelp_vue_vue_type_template_id_a1dd355c_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../node_modules/babel-loader/lib!../../node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader-v16/dist??ref--1-1!./installHelp.vue?vue&type=template&id=a1dd355c&scoped=true */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader-v16/dist/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader-v16/dist/index.js?!./src/views/installHelp.vue?vue&type=template&id=a1dd355c&scoped=true");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_v16_dist_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_v16_dist_index_js_ref_1_1_installHelp_vue_vue_type_template_id_a1dd355c_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"]; });



/***/ })

}]);