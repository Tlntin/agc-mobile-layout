// ==UserScript==
// @name         华为 AGC 移动端布局
// @namespace    agc-mobile-layout
// @version      0.14.3
// @description  仅在浏览器本地调整华为 AGC 页面布局，不收集、不上传用户数据。为手机适配导航、应用管理、版本提交、商店素材、测试、结算和退款等页面。
// @match        https://developer.huawei.com/consumer/cn/hdc-console*
// @match        https://developer.huawei.com/consumer/cn/service/josp/agc/amp/*
// @match        https://developer.huawei.com/consumer/cn/service/josp/contentmp/VersionManagement/*
// @match        https://developer.huawei.com/consumer/cn/verified/*
// @match        https://developer.huawei.com/consumer/cn/console/*
// @run-at       document-end
// @grant        GM_addStyle
// ==/UserScript==

(() => {
  'use strict';

  const mobile = '(max-width: 760px), (max-width: 950px) and (pointer: coarse)';
  const shellPath = /^\/consumer\/cn\/hdc-console(?:\/(?:index\.html)?)?$/;
  const contentPath = /^\/consumer\/cn\/service\/josp\/(?:agc\/amp|contentmp\/VersionManagement)(?:\/|$)/;

  const financePath = /^\/consumer\/cn\/(?:verified|console)(?:\/|$)/;
  const settlementRoute = /(?:^|\/)newEarnings(?:[/?#]|$)/i;
  const chartSelector = '[_echarts_instance_]';
  const developerDashboard = '#app .common-page-wrapper > .main > .right .console-container > .over-view';

  function addMobileStyle(css, targetDocument = document) {
    const sheet = '@media ' + mobile + ' {\n' + css + '\n}';
    if (targetDocument === document && typeof GM_addStyle === 'function') {
      GM_addStyle(sheet);
      return;
    }

    const style = targetDocument.createElement('style');
    style.textContent = sheet;
    targetDocument.head.append(style);
  }

  function installContentLayout(contentDocument) {
    const contentWindow = contentDocument.defaultView;
    const html = contentDocument.documentElement;
    if (!contentWindow || !html || !contentDocument.head || html.hasAttribute('data-agc-mobile-amp-ready')) return;

    html.setAttribute('data-agc-mobile-amp-ready', '');
    const wrappingTabs = ':is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) ' +
      ':is(.appinfo-tab-container, #AppInfoScreenShots .el-tabs, #privacy-label-auto .privacy-label-content)';
    const featureRow = ':is([data-agc-mobile-page="version-detail"], [data-agc-mobile-page="app-info"]) ' +
      '.cs-flex-start-top:has(> .el-textarea > :is(#AppInfoNewFeaturesInputBox, #FormalVersionNewFeaturesInputBox))';
    addMobileStyle(`
      [data-agc-mobile-page] .agc-fixed-layout {
        margin: 0 8px !important;
      }

      [data-agc-mobile-page] .agc-fixed-layout-header {
        position: static !important;
        padding: 8px 0 !important;
      }

      /* The original fixed header reserves space using an inline style. */
      [data-agc-mobile-page] .agc-fixed-layout-header + div {
        padding-top: 0 !important;
      }

      [data-agc-mobile-page] .agc-page-header {
        flex-direction: column !important;
        align-items: stretch !important;
        gap: 12px;
        padding: 14px !important;
      }

      [data-agc-mobile-page] .agc-page-header__core,
      [data-agc-mobile-page] .agc-page-header__content {
        min-width: 0;
      }

      [data-agc-mobile-page] .agc-page-header__right,
      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) .agc-page-header__right > div {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin: 0 !important;
      }

      [data-agc-mobile-page] .agc-page-header__right .el-button {
        min-height: 40px;
        margin: 0 !important;
      }

      [data-agc-mobile-page] .agc-fixed-layout-content {
        padding: 8px 12px !important;
        min-width: 0;
      }

      :is([data-agc-mobile-page="test-list"], [data-agc-mobile-page="pkg-management"], [data-agc-mobile-page="test-users"], [data-agc-mobile-page="agreement"], [data-agc-mobile-page="version-detail"]) .agc-page-header__main {
        flex-direction: column !important;
        align-items: stretch !important;
        gap: 8px;
      }

      [data-agc-mobile-page="app-basic"] .app-detail-container > .el-tabs {
        flex-direction: column;
        min-width: 0;
      }

      [data-agc-mobile-page="app-basic"] .app-detail-container > .el-tabs > .el-tabs__header .el-tabs__nav {
        display: flex;
        flex-wrap: wrap;
        width: 100%;
        transform: none !important;
        transition: none;
      }

      [data-agc-mobile-page="app-basic"] .app-detail-container > .el-tabs > .el-tabs__header .el-tabs__nav-wrap {
        padding: 0;
      }

      [data-agc-mobile-page="app-basic"] .app-detail-container > .el-tabs > .el-tabs__header
        :is(.el-tabs__nav-prev, .el-tabs__nav-next, .el-tabs__active-bar),
      [data-agc-mobile-page="app-basic"] .app-detail-container > .el-tabs > .el-tabs__header .el-tabs__item::before,
      [data-agc-mobile-page="app-basic"] .app-detail-container > .el-tabs > .el-tabs__header .el-tabs__item::after {
        display: none;
      }

      [data-agc-mobile-page="app-basic"] .app-detail-container > .el-tabs > .el-tabs__header .el-tabs__item {
        flex: 1 1 auto;
        justify-content: center;
        min-width: 0;
        min-height: 40px;
        height: auto;
        padding: 6px 8px !important;
        white-space: normal;
        text-align: center;
      }

      [data-agc-mobile-page="app-basic"] .app-detail-container > .el-tabs > .el-tabs__header .el-tabs__item.is-active {
        box-shadow: inset 0 -2px 0 var(--el-color-primary, #007dff);
      }

      [data-agc-mobile-page="app-basic"] .app-detail-content .distribute-form.el-form-item {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 4px;
        margin-bottom: 16px;
      }

      [data-agc-mobile-page="app-basic"] .app-detail-content .distribute-form > .el-form-item__label {
        justify-content: flex-start;
        width: auto !important;
        height: auto;
        padding: 0;
        text-align: start;
        line-height: 1.4;
      }

      [data-agc-mobile-page="app-basic"] .app-detail-content .distribute-form > .el-form-item__content {
        gap: 4px 8px;
        min-width: 0;
        margin-inline-start: 0 !important;
        overflow-wrap: anywhere;
        line-height: 1.5;
      }

      [data-agc-mobile-page="app-basic"] .app-detail-content :is(.input-width, .appInfo-max-width-form, .device-type-edit-content) {
        min-width: 0;
        max-width: 100%;
      }

      [data-agc-mobile-page="app-basic"] .app-detail-content .overview-details,
      [data-agc-mobile-page="app-basic"] .app-detail-content .overview-details > .section {
        padding-inline: 0;
        min-width: 0;
      }

      [data-agc-mobile-page="app-basic"] .app-detail-content .overview-details .row:has(> .align-right) {
        flex-direction: column;
        align-items: stretch;
        gap: 6px;
      }

      [data-agc-mobile-page="app-basic"] .app-detail-content .overview-details .row > .align-right {
        justify-content: flex-start;
        flex: 0 0 auto;
        width: auto;
        min-height: 0;
        margin: 0;
        text-align: start;
      }

      [data-agc-mobile-page="app-basic"] .app-detail-content .overview-details .row > div:not(.align-right) {
        min-width: 0 !important;
        max-width: 100%;
        padding-inline-start: 0 !important;
        overflow-wrap: anywhere;
      }

      [data-agc-mobile-page="app-basic"] .app-detail-content .overview-details :is(.left-row, .flex-center, .row) {
        flex-wrap: wrap;
        height: auto;
      }

      [data-agc-mobile-page="app-basic"] .app-detail-content .overview-details :is(.ellipsis, .item-box) {
        max-width: 100%;
        overflow: visible;
        white-space: normal;
        overflow-wrap: anywhere;
      }

      [data-agc-mobile-page="app-basic"] .app-detail-content .overview-details :is(.el-input, .tag-input, .download-config-file) {
        min-width: 0;
        max-width: 100%;
      }

      [data-agc-mobile-page="app-basic"] .app-detail-content .overview-details .download-config-file > span {
        white-space: normal;
        overflow-wrap: anywhere;
      }

      [data-agc-mobile-page="app-basic"] .app-detail-content .overview-details .download-key-switch {
        margin-inline-start: 8px;
      }

      [data-agc-mobile-page="test-list"] .main-container .collapse-title {
        flex: 1 1 auto !important;
        min-width: 0;
        margin-top: 0 !important;
        font-size: 17px !important;
        overflow-wrap: anywhere;
      }

      [data-agc-mobile-page="test-list"] .main-container .el-collapse-item__header {
        min-height: 48px;
        height: auto;
        padding: 8px 0 !important;
      }

      [data-agc-mobile-page="test-list"] .main-container .el-collapse-item__arrow {
        flex: 0 0 auto;
        margin: 0 4px 0 8px !important;
      }

      [data-agc-mobile-page="test-list"] .main-container .list-container {
        margin: 0 !important;
        max-width: 100%;
        overflow-x: auto;
        overscroll-behavior-x: contain;
        padding-bottom: 6px;
      }

      [data-agc-mobile-page="test-list"] .list-container > .single-border-table:not([data-agc-card-table]) {
        width: max(1200px, 100%) !important;
        max-width: none;
      }

      [data-agc-mobile-page] [data-agc-card-table] {
        width: 100% !important;
        max-width: 100%;
        --el-table-tr-bg-color: transparent;
        --agc-card-inset: 12px;
      }

      /* Element Plus renders the body scrollbar view as an inline block. */
      [data-agc-mobile-page] [data-agc-card-table] .el-table__body-wrapper > .el-scrollbar > .el-scrollbar__wrap > .el-scrollbar__view {
        display: block !important;
        width: 100%;
      }

      [data-agc-mobile-page] [data-agc-card-table] :is(.el-table__header, .el-table__body) {
        display: block;
        width: 100% !important;
      }

      [data-agc-mobile-page] [data-agc-card-table] :is(thead, tbody) {
        display: block;
      }

      [data-agc-mobile-page] [data-agc-card-table] :is(colgroup, .el-table__header th:not([data-agc-card-tool])) {
        display: none;
      }

      [data-agc-mobile-page] [data-agc-card-table] .el-table__header tr {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0 8px;
        padding: 2px 4px;
      }

      [data-agc-mobile-page] [data-agc-card-table] .el-table__header tr:has(> th[data-agc-card-tool="selection"]) {
        padding-inline-start: calc(var(--agc-card-inset) - 1px);
      }

      [data-agc-mobile-page] [data-agc-card-table] .el-table__header th[data-agc-card-tool] {
        display: flex;
        align-items: center;
        min-width: 0;
        min-height: 28px;
        padding: 0;
        background: transparent;
        font-size: 12px;
      }

      [data-agc-mobile-page] [data-agc-card-table] .el-table__header th[data-agc-card-tool="selection"] .el-checkbox::after {
        content: attr(data-agc-select-all);
        padding-inline-start: 6px;
      }

      [data-agc-mobile-page] [data-agc-card-table] .el-table__header .cell {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 0 2px;
      }

      [data-agc-mobile-page] [data-agc-card-table] .el-table__header .cell .el-dropdown {
        margin-inline-start: 4px;
      }

      [data-agc-mobile-page] [data-agc-card-table] .el-table__body .el-table__row {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px 14px;
        padding: var(--agc-card-inset);
        margin-block: 6px 10px;
        border: 1px solid #e1e7ef;
        border-radius: 10px;
        background: #f7f9fc;
      }

      [data-agc-mobile-page] [data-agc-card-table] :is(.el-table__header, .el-table__body) .el-table__cell {
        min-width: 0;
        border: 0 !important;
      }

      [data-agc-mobile-page] [data-agc-card-table] .el-table__body td.el-table__cell {
        display: block;
        padding: 0;
        background: transparent !important;
      }

      [data-agc-mobile-page] [data-agc-card-table] .el-table__body td[data-agc-card-label]::before {
        display: block;
        margin-bottom: 2px;
        color: #5b6472;
        font-size: 12px;
        font-weight: 500;
        line-height: 1.35;
        content: attr(data-agc-card-label);
      }

      [data-agc-mobile-page] [data-agc-card-table] .el-table__body .cell {
        width: auto !important;
        padding: 0;
        overflow: visible;
        overflow-wrap: anywhere;
        white-space: normal !important;
        text-overflow: clip;
      }

      [data-agc-mobile-page] [data-agc-card-table] .el-table__body td[data-agc-card-field="version"] {
        grid-column: 1 / -1;
        grid-row: 1;
        font-size: 16px;
        font-weight: 600;
      }

      [data-agc-mobile-page] [data-agc-card-table] .el-table__row:has(> td[data-agc-card-field="selection"]) > td[data-agc-card-field="version"] {
        padding-inline-start: 36px;
      }

      [data-agc-mobile-page] [data-agc-card-table] .el-table__body td[data-agc-card-field="selection"] {
        grid-column: 1;
        grid-row: 1;
        z-index: 1;
        justify-self: start;
        align-self: center;
      }

      [data-agc-mobile-page] [data-agc-card-table] .el-table__body td[data-agc-card-field="selection"] .el-checkbox {
        min-width: 28px;
        min-height: 28px;
        margin-inline-end: 0;
      }

      [data-agc-mobile-page] [data-agc-card-table] .el-table__body td[data-agc-card-field="status"] {
        order: -2;
        font-weight: 600;
      }

      [data-agc-mobile-page] [data-agc-card-table] .el-table__body td[data-agc-card-field="stage"] {
        order: -1;
      }

      [data-agc-mobile-page] [data-agc-card-table] td[data-agc-card-field="status"] .time-scope {
        grid-column: 1 / -1;
        grid-row: 3;
        font-weight: 400;
        white-space: nowrap;
      }

      /* Let the existing date element span the card without moving Vue-managed nodes. */
      [data-agc-mobile-page] [data-agc-card-table] td[data-agc-card-field="status"]:has(.time-scope),
      [data-agc-mobile-page] [data-agc-card-table] td[data-agc-card-field="status"] div:has(.time-scope) {
        display: contents;
      }

      [data-agc-mobile-page] [data-agc-card-table] td[data-agc-card-field="status"]:has(.time-scope)::before,
      [data-agc-mobile-page] [data-agc-card-table] td[data-agc-card-field="status"]:has(.time-scope) .cs-flex-start-center {
        grid-column: 1;
        grid-row: 2;
        align-self: start;
      }

      [data-agc-mobile-page] [data-agc-card-table] td[data-agc-card-field="status"]:has(.time-scope) .cs-flex-start-center {
        margin-block-start: calc(12px * 1.35 + 2px);
        font-weight: 600;
      }

      [data-agc-mobile-page] [data-agc-card-table] .el-table__row:has(td[data-agc-card-field="status"] .time-scope) td[data-agc-card-field="stage"] {
        grid-column: 2;
        grid-row: 2;
      }

      [data-agc-mobile-page] [data-agc-card-table] .el-table__body td[data-agc-card-field="wide"] {
        grid-column: 1 / -1;
      }

      [data-agc-mobile-page] [data-agc-card-table] .el-table__body td[data-agc-card-field="wide"] .cs-text-ellipsis {
        white-space: normal;
        overflow-wrap: anywhere;
      }

      [data-agc-mobile-page="agreement"] [data-agc-card-table] .el-table__header .popover-reference {
        justify-content: center;
        min-width: 28px;
        min-height: 36px;
        margin-inline-start: 2px;
      }

      [data-agc-mobile-page="agreement"] [data-agc-card-table] td[data-agc-card-summary]::before,
      [data-agc-mobile-page="agreement"] [data-agc-card-table] td[data-agc-card-summary] > .cell {
        display: none;
      }

      [data-agc-mobile-page="agreement"] [data-agc-card-table] .el-table__body .cell:has(> .el-link) {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 16px;
      }

      [data-agc-mobile-page="agreement"] [data-agc-card-table] .el-table__body .cell > .el-link {
        min-height: 32px;
        margin-inline: 0 !important;
      }

      [data-agc-mobile-page="agreement"] [data-agc-card-table] td[data-agc-card-field="agreement-link"] {
        grid-column: 1 / -1;
      }

      [data-agc-mobile-page="agreement"] [data-agc-card-table] td[data-agc-card-field="agreement-link"] a,
      [data-agc-mobile-page="agreement"] [data-agc-card-table] .agc-mobile-row-summary > span {
        white-space: normal;
        overflow-wrap: anywhere;
      }

      [data-agc-mobile-page="pkg-management"] [data-agc-card-table] td[data-agc-card-field="bundle-name"] {
        grid-column: 1 / -1;
      }

      [data-agc-mobile-page] [data-agc-card-table] .el-table__body td[data-agc-card-summary] {
        display: flex;
        flex-direction: column;
        grid-column: 1 / -1;
        grid-row: 1;
      }

      [data-agc-mobile-page] [data-agc-card-table] td[data-agc-card-summary]::before {
        order: 1;
        margin-top: 8px;
      }

      [data-agc-mobile-page] [data-agc-card-table] td[data-agc-card-summary] > .cell {
        order: 2;
      }

      [data-agc-mobile-page] [data-agc-card-table] .el-table__row[data-agc-collapsible-row]:not([data-agc-row-open])
        > td:not([data-agc-card-summary], [data-agc-card-field="selection"]),
      [data-agc-mobile-page] [data-agc-card-table] .el-table__row[data-agc-collapsible-row]:not([data-agc-row-open])
        > td[data-agc-card-summary] > .cell,
      [data-agc-mobile-page] [data-agc-card-table] .el-table__row[data-agc-collapsible-row]:not([data-agc-row-open])
        > td[data-agc-card-summary]::before {
        display: none;
      }

      [data-agc-mobile-page] [data-agc-card-table] .agc-mobile-row-toggle {
        display: flex !important;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        width: 100%;
        min-height: 44px;
        padding: 0;
        border: 0;
        color: inherit;
        background: transparent;
        font: inherit;
        text-align: start;
        cursor: pointer;
      }

      [data-agc-mobile-page] [data-agc-card-table] .agc-mobile-row-toggle::after {
        display: block;
        flex: 0 0 7px;
        height: 7px;
        margin-inline-end: 3px;
        border: solid #5b6472;
        border-width: 0 1px 1px 0;
        transform: rotate(45deg);
        content: "";
      }

      [data-agc-mobile-page] [data-agc-card-table] .agc-mobile-row-toggle[aria-expanded="true"]::after {
        transform: rotate(225deg);
      }

      [data-agc-mobile-page] [data-agc-card-table] .agc-mobile-row-summary {
        display: grid;
        gap: 2px;
        min-width: 0;
        line-height: 1.4;
      }

      [data-agc-mobile-page] [data-agc-card-table] .agc-mobile-row-summary > strong {
        overflow-wrap: anywhere;
      }

      [data-agc-mobile-page] [data-agc-card-table] .agc-mobile-row-summary > span {
        overflow: hidden;
        color: #5b6472;
        font-size: 12px;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      [data-agc-mobile-page] [data-agc-card-table] [data-agc-row-open] .agc-mobile-row-summary > span,
      [data-agc-mobile-page] [data-agc-card-table] .agc-mobile-row-summary > :empty {
        display: none;
      }

      [data-agc-mobile-page="test-users"] [data-agc-card-table] td:is([data-agc-card-field="status-detail"], [data-agc-card-field="group"]) {
        grid-column: 1 / -1;
      }

      :is([data-agc-mobile-page="test-users"], [data-agc-mobile-page="refund"]) [data-agc-card-table] .el-table__body td[data-agc-card-field="selection"] {
        align-self: start;
        margin-block-start: 6px;
      }

      :is([data-agc-mobile-page="test-users"], [data-agc-mobile-page="refund"]) .el-table__row:has(> td[data-agc-card-field="selection"]) .agc-mobile-row-toggle {
        padding-inline-start: 36px;
      }

      [data-agc-mobile-page="test-users"] [data-agc-card-table] .agc-mobile-row-summary > span {
        white-space: normal;
        overflow-wrap: anywhere;
      }

      :is([data-agc-mobile-page="test-users"], [data-agc-mobile-page="refund"]) [data-agc-card-table] .el-table__cell:is(.el-table-fixed-column--left, .el-table-fixed-column--right) {
        position: relative !important;
        inset-inline: auto !important;
        box-shadow: none !important;
      }

      :is([data-agc-mobile-page="test-users"], [data-agc-mobile-page="refund"]) [data-agc-card-table] td.el-table__cell:is(.el-table-fixed-column--left, .el-table-fixed-column--right)::before {
        position: static !important;
        width: auto !important;
        height: auto !important;
        box-shadow: none !important;
      }

      [data-agc-mobile-page="test-users"] .agc-fixed-layout-content .el-tabs__nav {
        display: flex;
        flex-wrap: wrap;
        width: 100%;
        transform: none !important;
      }

      [data-agc-mobile-page="test-users"] .agc-fixed-layout-content .el-tabs__nav-wrap.is-scrollable {
        padding: 0;
      }

      [data-agc-mobile-page="test-users"] .agc-fixed-layout-content :is(.el-tabs__nav-prev, .el-tabs__nav-next, .el-tabs__active-bar) {
        display: none;
      }

      [data-agc-mobile-page="test-users"] .agc-fixed-layout-content .el-tabs__item {
        flex: 0 0 auto;
        max-width: 100%;
        min-width: 0;
        min-height: 40px;
        height: auto;
        justify-content: center;
        padding: 6px 10px !important;
        white-space: normal;
      }

      [data-agc-mobile-page="test-users"] .agc-fixed-layout-content .el-tabs__item.is-active {
        box-shadow: inset 0 -2px 0 var(--el-color-primary, #007dff);
      }

      [data-agc-mobile-page="test-users"] .agc-fixed-layout-content .el-tabs__item::before,
      [data-agc-mobile-page="test-users"] .agc-fixed-layout-content .el-tabs__item::after {
        display: none;
      }

      [data-agc-mobile-page="test-users"] :is([data-agc-tester-toolbar], [data-agc-tester-actions]) {
        display: flex !important;
        flex-wrap: wrap;
        align-items: center;
        justify-content: flex-start !important;
        gap: 8px;
        min-width: 0;
        max-width: 100%;
      }

      [data-agc-mobile-page="test-users"] :is([data-agc-tester-search-slot], [data-agc-tester-search]) {
        flex: 1 0 100%;
        width: 100% !important;
        min-width: 0;
        max-width: 100%;
        margin-inline: 0 !important;
      }

      [data-agc-mobile-page="test-users"] [data-agc-tester-tool-group] {
        display: contents !important;
      }

      [data-agc-mobile-page="test-users"] [data-agc-tester-toolbar][data-agc-tester-has-tools] {
        --agc-tester-tool-size: 36px;
        --agc-tester-toolbar-gap: 8px;
        gap: var(--agc-tester-toolbar-gap) !important;
      }

      [data-agc-mobile-page="test-users"] [data-agc-tester-has-tools] > [data-agc-tester-search-slot] {
        order: -2;
        flex: 1 1 calc(100% - (var(--agc-tester-tool-size) + var(--agc-tester-toolbar-gap)) * var(--agc-tester-tool-count));
        max-width: 100%;
        box-sizing: border-box;
      }

      [data-agc-mobile-page="test-users"] [data-agc-tester-tool] {
        order: -1;
        flex: 0 0 var(--agc-tester-tool-size);
        width: var(--agc-tester-tool-size);
        box-sizing: border-box;
        margin: 0 !important;
      }

      [data-agc-mobile-page="test-users"] [data-agc-tester-tool] :is(button, .el-button),
      [data-agc-mobile-page="test-users"] :is(button, .el-button)[data-agc-tester-tool] {
        width: var(--agc-tester-tool-size) !important;
        min-width: 0 !important;
        min-height: var(--agc-tester-tool-size);
        padding-inline: 0;
        margin: 0 !important;
      }

      [data-agc-mobile-page="test-users"] :is([data-agc-tester-has-tools], [data-agc-tester-tool-group]) > .el-button:not([data-agc-tester-tool]) {
        min-width: 0 !important;
        padding-inline: 12px;
      }

      [data-agc-mobile-page="test-users"] [data-agc-tester-toolbar] .el-button {
        min-height: 36px;
        margin-inline-start: 0;
      }

      [data-agc-mobile-page="developer-home"] #app .console-container {
        padding: 8px 8px 12px;
        min-width: 0;
        box-sizing: border-box;
      }

      [data-agc-mobile-page="developer-home"] #app .console-container .card-info-row {
        position: relative;
        display: block;
      }

      [data-agc-mobile-page="developer-home"] #app .console-container .card-info {
        flex-wrap: wrap;
        gap: 12px;
        padding: 14px;
      }

      [data-agc-mobile-page="developer-home"] #app .console-container .card-info :is(.avatar-box, .avatar-img) {
        width: 44px;
        height: 44px;
        margin: 0;
      }

      [data-agc-mobile-page="developer-home"] #app .console-container .card-info .avatar-box .el-avatar {
        --el-avatar-size: 44px;
      }

      [data-agc-mobile-page="developer-home"] #app .console-container .card-info .name-info {
        flex: 1 1 calc(100% - 56px);
        width: auto;
        max-width: none;
        min-width: 0;
        height: auto;
        min-height: 0;
        margin: 0;
        box-sizing: border-box;
      }

      [data-agc-mobile-page="developer-home"] #app .console-container .card-info-row:has(> .customize-card) .name-info {
        padding-inline-end: 72px;
      }

      [data-agc-mobile-page="developer-home"] #app .console-container .card-info .name-info .text-title-name {
        height: auto;
        white-space: normal;
        overflow-wrap: anywhere;
      }

      [data-agc-mobile-page="developer-home"] #app .console-container .card-info .flag-row {
        flex-wrap: wrap;
      }

      [data-agc-mobile-page="developer-home"] #app .console-container .card-info .hm-board {
        flex: 1 0 100%;
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px 12px;
        padding-block: 10px;
        border-block: 1px solid #edf0f3;
      }

      [data-agc-mobile-page="developer-home"] #app .console-container .card-info .hm-card-board {
        min-width: 0;
        height: auto;
        margin: 0;
        padding: 0;
        border: 0;
      }

      [data-agc-mobile-page="developer-home"] #app .console-container .card-info :is(.balances-info, .balances-info.financial-only, .expire-time) {
        margin: 0;
        padding: 0;
        border: 0;
        text-align: start;
      }

      [data-agc-mobile-page="developer-home"] #app .console-container .card-info :is(.botton-groups, .botton-box-team) {
        flex: 0 1 auto;
        flex-wrap: wrap;
        gap: 6px;
        line-height: normal;
      }

      [data-agc-mobile-page="developer-home"] #app .console-container .card-info :is(.botton-groups, .botton-box-team) .el-button {
        margin-inline-start: 0;
        min-width: 0 !important;
        padding-inline: 10px;
      }

      [data-agc-mobile-page="developer-home"] #app .console-container .over-view .customize-card {
        position: absolute;
        inset-block-start: 10px;
        inset-inline-end: 10px;
        flex-direction: row;
        gap: 6px;
        width: auto;
        min-height: 36px;
        padding-inline: 8px;
        background: #f1f3f5;
      }

      [data-agc-mobile-page="developer-home"] #app .console-container .over-view .customize-card-text {
        margin: 0;
      }

      [data-agc-mobile-page="developer-home"] #app .console-container .over-view .card-row {
        grid-template-columns: minmax(0, 1fr);
        gap: 10px;
      }

      [data-agc-mobile-page="developer-home"] #app .console-container .over-view .card-row .card-box {
        grid-column: 1 / -1;
        min-width: 0;
        min-height: 0;
        height: auto;
        padding: 14px;
      }

      [data-agc-mobile-page="developer-home"] #app .overall-app-publish .title-row {
        gap: 8px;
        flex-wrap: wrap;
      }

      [data-agc-mobile-page="developer-home"] #app [data-agc-app-flow] {
        height: auto;
        border: 0;
        overflow: visible;
      }

      [data-agc-mobile-page="developer-home"] #app [data-agc-app-flow]
        :is(.app-publish-table, .el-table, .el-table__inner-wrapper, .el-table__body-wrapper, .el-scrollbar, .el-scrollbar__wrap) {
        height: auto !important;
        max-height: none !important;
      }

      [data-agc-mobile-page="developer-home"] #app [data-agc-app-flow] .el-scrollbar__wrap {
        position: relative;
        overflow: hidden;
        scroll-behavior: auto;
      }

      [data-agc-mobile-page="developer-home"] #app [data-agc-app-flow] .el-scrollbar__bar {
        display: none;
      }

      /* Supply a scroll range to the native loader without changing the list height. */
      [data-agc-mobile-page="developer-home"] #app [data-agc-app-flow] .el-scrollbar__wrap[data-agc-app-load]::after {
        content: "";
        position: absolute;
        inset: 100% auto auto 0;
        width: 1px;
        height: var(--agc-app-load-offset);
      }

      [data-agc-mobile-page="developer-home"] #app .app-publish-table [data-agc-card-table] .el-table__body td.el-table__cell {
        padding: 0;
      }

      [data-agc-mobile-page="developer-home"] #app .app-publish-table [data-agc-card-table] .el-table__body .cell {
        min-height: 0;
      }

      [data-agc-mobile-page="developer-home"] #app .app-publish-table [data-agc-card-table] .el-table__body td[data-agc-card-summary] {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 44px;
        align-items: center;
      }

      [data-agc-mobile-page="developer-home"] #app .app-publish-table [data-agc-card-table] td[data-agc-card-summary] > .cell {
        display: flex !important;
        flex-wrap: wrap;
        grid-area: 1 / 1;
        font-size: 15px;
        font-weight: 600;
      }

      [data-agc-mobile-page="developer-home"] #app .app-publish-table [data-agc-card-table] td[data-agc-card-summary]::before,
      [data-agc-mobile-page="developer-home"] #app .app-publish-table [data-agc-card-table] .agc-mobile-row-summary {
        display: none;
      }

      [data-agc-mobile-page="developer-home"] #app .app-publish-table [data-agc-card-table] .agc-mobile-row-toggle {
        grid-area: 1 / 2;
        justify-content: center;
      }

      [data-agc-mobile-page="developer-home"] #app .app-publish-table [data-agc-card-table] :is(.app-name-link, .app-name-text, .cell-text, .version-text) {
        white-space: normal;
        overflow-wrap: anywhere;
      }

      [data-agc-mobile-page="developer-home"] #app .app-publish-table [data-agc-card-table] td:is([data-agc-card-field="app-package"], [data-agc-card-field="app-status"]) {
        grid-column: 1 / -1;
      }

      [data-agc-mobile-page="developer-home"] #app .app-publish-table [data-agc-card-table] .el-table__body td[data-agc-card-field="app-status"] {
        display: block !important;
      }

      [data-agc-mobile-page="developer-home"] #app .app-publish-table [data-agc-card-table] .el-table__row:not([data-agc-row-open]) > td[data-agc-card-field="app-status"]::before {
        display: none;
      }

      [data-agc-mobile-page="developer-home"] #app .app-publish-table [data-agc-card-table] .version-wrapper .version-item {
        min-width: 0;
      }

      [data-agc-mobile-page="developer-home"] #app .app-publish-table [data-agc-card-table] .el-table__header tr {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 6px;
        padding: 2px 0 8px;
      }

      [data-agc-mobile-page="developer-home"] #app .app-publish-table [data-agc-card-table] .el-table__header th[data-agc-card-tool] {
        padding: 0;
        overflow: visible;
      }

      [data-agc-mobile-page="developer-home"] #app .app-publish-table [data-agc-card-table] .el-table__header th[data-agc-card-tool] :is(.cell, .cell > div, .el-dropdown) {
        width: 100%;
        min-width: 0;
        padding: 0;
        margin: 0;
        overflow: visible;
      }

      [data-agc-mobile-page="developer-home"] #app .app-publish-table [data-agc-card-table] .el-table__header th[data-agc-card-tool] .cell::before {
        display: none;
      }

      [data-agc-mobile-page="developer-home"] #app .app-publish-table [data-agc-card-table] .el-table__header :is(.agc-table-filter__label, .agc-table-filter_dropdown-slot) {
        display: flex !important;
        align-items: center;
        justify-content: center;
        gap: 6px;
        box-sizing: border-box;
        width: 100%;
        min-width: 0;
        min-height: 44px;
        height: auto !important;
        padding: 5px 4px;
        border: 1px solid #bfccdb;
        border-radius: 7px;
        background-color: #f4f7fb;
        color: #1e344c;
        font-size: 13px;
        font-weight: 600;
        line-height: 1.25;
        text-align: center;
        white-space: normal;
        overflow-wrap: anywhere;
        cursor: pointer;
      }

      [data-agc-mobile-page="developer-home"] #app .app-publish-table [data-agc-card-table] .el-table__header .agc-table-filter__label > span {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
      }

      [data-agc-mobile-page="developer-home"] #app .app-publish-table [data-agc-card-table] .el-table__header :is(.agc-table-filter__icon-down, .agc-table-filter__icon-filter) {
        position: static;
        transform: none;
        flex: 0 0 16px;
        width: 16px;
        height: 16px;
        margin: 0 !important;
      }

      [data-agc-mobile-page="developer-home"] #app .app-publish-table [data-agc-card-table] .el-table__header :is(.filter-active-text, .filter-active-icon)
        :is(.agc-table-filter__label, .agc-table-filter_dropdown-slot),
      [data-agc-mobile-page="developer-home"] #app .app-publish-table [data-agc-card-table] .el-table__header :is(.agc-table-filter__label, .agc-table-filter_dropdown-slot)[aria-expanded="true"] {
        border-color: #3783cf;
        background-color: #eaf4ff;
        color: #075aaf;
      }

      [data-agc-mobile-page="developer-home"] #app .app-publish-table [data-agc-card-table] .el-table__header :is(.agc-table-filter__label, .agc-table-filter_dropdown-slot):focus-visible {
        outline: 2px solid #1267bb !important;
        outline-offset: -2px;
      }

      [data-agc-mobile-page="developer-home"] #app .todo-card .todo-list .todo-empty {
        height: auto;
        min-height: 120px;
      }

      [data-agc-mobile-page="developer-home"] #app .ecological-services .services-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
      }

      [data-agc-mobile-page="developer-home"] #app .ecological-services .services-grid .service-card {
        padding: 12px;
      }

      [data-agc-mobile-page="developer-home"] #app .ecological-services .services-grid .service-card .service-name {
        white-space: normal;
        overflow-wrap: anywhere;
      }

      [data-agc-mobile-page="overview"] [data-agc-overview-path] {
        box-sizing: border-box;
        min-width: 0 !important;
        max-width: 100% !important;
      }

      [data-agc-mobile-page="overview"] [data-agc-overview-group] {
        display: grid !important;
        grid-template-columns: minmax(0, 1fr) !important;
        gap: 12px !important;
      }

      [data-agc-mobile-page="overview"] :is([data-agc-overview-item], [data-agc-overview-plot]) {
        width: 100% !important;
      }

      [data-agc-mobile-page="overview"] [data-agc-overview-item] {
        grid-area: auto / 1 / auto / -1 !important;
        float: none !important;
        margin-inline: 0 !important;
      }

      [data-agc-mobile-page="overview"] [data-agc-overview-inset] {
        padding-inline: 14px !important;
      }

      [data-agc-mobile-page="overview"] [data-agc-overview-intro] {
        height: auto !important;
        max-height: none !important;
        overflow: visible !important;
        white-space: normal !important;
      }

      [data-agc-mobile-page="overview"] [data-agc-overview-intro] :is(p, [class*="desc"], [class*="summary"]) {
        white-space: normal !important;
        overflow-wrap: anywhere;
      }

      [data-agc-mobile-page="overview"] [data-agc-overview-header],
      [data-agc-mobile-page="overview"] [data-agc-overview-header] > * {
        flex-wrap: wrap !important;
        min-width: 0 !important;
        max-width: 100%;
        height: auto;
        white-space: normal;
      }

      [data-agc-mobile-page="overview"] [data-agc-overview-header] {
        row-gap: 6px;
        column-gap: 10px;
      }

      [data-agc-mobile-page="overview"] [data-agc-overview-header] :is(a, button) {
        white-space: nowrap;
      }

      [data-agc-mobile-page="settlement"] app-my-earning,
      [data-agc-mobile-page="settlement"] app-bill-head {
        display: block;
        min-width: 0;
        max-width: 100%;
      }

      [data-agc-mobile-page="settlement"] .my-earning {
        padding-inline: 8px;
        min-width: 0 !important;
        max-width: 100%;
        box-sizing: border-box;
      }

      [data-agc-mobile-page="settlement"] .my-earning .section-area {
        padding: 10px 8px 0;
        min-width: 0;
      }

      [data-agc-mobile-page="settlement"] app-bill-head .section-compact {
        padding: 12px;
        min-width: 0;
      }

      [data-agc-mobile-page="settlement"] app-bill-head .bill-head > .ant-row:not([hidden]) {
        flex-wrap: wrap;
        row-gap: 8px;
        margin-inline: 0 !important;
      }

      [data-agc-mobile-page="settlement"] app-bill-head .bill-head > .ant-row > .ant-col {
        flex: 1 1 100% !important;
        min-width: 0;
        max-width: 100%;
        margin-inline: 0 !important;
        padding-inline: 0 !important;
      }

      [data-agc-mobile-page="settlement"] app-bill-head .ant-form-item {
        flex-wrap: wrap;
        min-width: 0;
        margin-bottom: 6px;
      }

      [data-agc-mobile-page="settlement"] app-bill-head :is(.ant-form-item-label, .ant-form-item-control) {
        flex: 1 1 100% !important;
        max-width: 100%;
        text-align: start;
      }

      [data-agc-mobile-page="settlement"] app-bill-head :is(.ant-input-affix-wrapper, .ant-picker-range, .ant-select, .w284) {
        width: 100% !important;
        min-width: 0;
        max-width: 100%;
      }

      [data-agc-mobile-page="settlement"] app-bill-head .date-picker .ant-col-offset-1 {
        margin-inline-start: 0 !important;
      }

      [data-agc-mobile-page="settlement"] app-bill-head .ant-radio-group {
        max-width: 100%;
        display: flex;
        flex-wrap: wrap;
      }

      [data-agc-mobile-page="settlement"] app-bill-head .ant-radio-button-wrapper {
        flex: 0 1 auto;
        padding-inline: 8px;
      }

      [data-agc-mobile-page="settlement"] app-bill-head .link-btn {
        margin-inline-start: 0;
      }

      [data-agc-mobile-page="settlement"] app-bill-head .bill-head .top-54 {
        top: auto;
        float: none;
      }

      [data-agc-mobile-page="settlement"] [data-agc-settlement-date-layout] {
        display: flex !important;
        flex-wrap: wrap !important;
        gap: 6px 0;
        min-width: 0 !important;
        max-width: 100%;
      }

      [data-agc-mobile-page="settlement"] [data-agc-settlement-date-part] {
        flex: 1 1 100% !important;
        width: 100% !important;
        min-width: 0 !important;
        max-width: 100% !important;
        margin-inline: 0 !important;
      }

      [data-agc-mobile-page="settlement"] [data-agc-settlement-date-layout] :is(nz-range-picker, .ant-picker-range) {
        width: 100%;
        min-width: 0;
        max-width: 100%;
      }

      [data-agc-mobile-page="settlement"] [data-agc-settlement-presets] {
        display: flex !important;
        flex-wrap: wrap;
        width: 100% !important;
        min-width: 0 !important;
        max-width: 100%;
        margin-inline: 0 !important;
      }

      [data-agc-mobile-page="settlement"] [data-agc-settlement-presets] > :is(label, button) {
        flex: 1 0 auto;
        width: auto !important;
        white-space: nowrap !important;
        padding-inline: 6px;
      }

      [data-agc-mobile-page="settlement"] .ant-picker-dropdown .ant-picker-panel-container {
        max-width: calc(100vw - 16px);
      }

      [data-agc-mobile-page="settlement"] .ant-picker-dropdown .ant-picker-panels {
        flex-wrap: wrap;
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] :is(.ant-table, .ant-table-container, .ant-table-content, .ant-table-header, .ant-table-body) {
        min-width: 0;
        max-width: 100%;
      }

      [data-agc-mobile-page="settlement"] [data-agc-settlement-scroll] {
        display: block;
        max-width: 100%;
        overflow-x: auto;
      }

      [data-agc-mobile-page="settlement"] [data-agc-settlement-scroll] table {
        min-width: 960px;
      }

      [data-agc-mobile-page="settlement"] :is(table[data-agc-card-table], [data-agc-card-table] table) {
        display: block;
        width: 100% !important;
        min-width: 0 !important;
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] [data-agc-settlement-head] {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 4px 8px;
        padding: 4px 13px;
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] [data-agc-settlement-head] > th:not([data-agc-card-tool]) {
        display: none;
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] [data-agc-settlement-head] > th[data-agc-card-tool] {
        display: flex;
        align-items: center;
        width: auto !important;
        padding: 4px 0 !important;
        border: 0;
        background: transparent;
        font-size: 12px;
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] [data-agc-settlement-head] > th::before {
        display: none;
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] th[data-agc-card-tool="selection"] label::after {
        width: auto;
        content: attr(data-agc-select-all);
        padding-inline-start: 6px;
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] tr[data-agc-settlement-row] {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px 14px;
        position: relative;
        margin: 6px 0 10px;
        padding: 12px;
        border: 1px solid #e1e7ef;
        border-radius: 10px;
        background: #f7f9fc;
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] tr[data-agc-settlement-row] > td {
        display: block;
        min-width: 0;
        width: auto !important;
        height: auto;
        padding: 0 !important;
        border: 0;
        background: transparent !important;
        white-space: normal;
        overflow-wrap: anywhere;
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] td[data-agc-card-label]::before {
        display: block;
        margin-bottom: 2px;
        color: #5b6472;
        font-size: 12px;
        line-height: 1.35;
        content: attr(data-agc-card-label);
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] td:is([data-agc-card-field="settlement-number"], [data-agc-card-field="settlement-business"], [data-agc-card-field="wide"]) {
        grid-column: 1 / -1;
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] tr:has(> td[data-agc-card-field="selection"])
        > td[data-agc-card-field="settlement-number"] {
        padding-inline-start: 32px !important;
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] td[data-agc-card-field="selection"] {
        position: absolute;
        z-index: 1;
        inset: 12px auto auto 12px;
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] tr[data-agc-settlement-row] :is(a, span) {
        white-space: normal;
        overflow-wrap: anywhere;
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] td[data-agc-card-field="actions"] {
        grid-column: 1 / -1;
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] td[data-agc-card-field="actions"] > span {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 12px;
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] .ant-table-tbody > tr:not([data-agc-settlement-row], [hidden]),
      [data-agc-mobile-page="settlement"] [data-agc-card-table] .ant-table-tbody > tr:not([data-agc-settlement-row], [hidden]) > td {
        display: block;
        max-width: 100%;
        overflow-x: auto;
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] tr[data-agc-settlement-row][data-agc-collapsible-row] > td[data-agc-card-summary] {
        display: contents;
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] tr[data-agc-collapsible-row] > td[data-agc-card-summary] > *,
      [data-agc-mobile-page="settlement"] [data-agc-card-table] tr[data-agc-collapsible-row] > td[data-agc-card-summary]::before {
        grid-column: 1 / -1;
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] tr[data-agc-collapsible-row] .agc-mobile-row-toggle {
        grid-row: 1;
        min-height: 44px;
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] tr[data-agc-collapsible-row]:has(> td[data-agc-card-field="selection"]) .agc-mobile-row-toggle {
        padding-inline-start: 32px;
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] tr[data-agc-collapsible-row] > td[data-agc-card-field="settlement-number"] {
        padding-inline-start: 0 !important;
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] tr[data-agc-collapsible-row]:not([data-agc-row-open])
        > td:not([data-agc-card-summary], [data-agc-card-field="selection"]),
      [data-agc-mobile-page="settlement"] [data-agc-card-table] tr[data-agc-collapsible-row]:not([data-agc-row-open])
        > td[data-agc-card-summary] > :not(.agc-mobile-row-toggle),
      [data-agc-mobile-page="settlement"] [data-agc-card-table] tr[data-agc-collapsible-row]:not([data-agc-row-open])
        > td[data-agc-card-summary]::before {
        display: none;
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] tr[data-agc-collapsible-row]:not([data-agc-row-open])
        + :is(.tr-expand, .ant-table-expanded-row) {
        display: none !important;
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] .agc-mobile-row-summary {
        flex: 1 1 auto;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        align-items: baseline;
        gap: 2px 8px;
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] .agc-mobile-row-summary > span {
        white-space: normal;
        overflow-wrap: anywhere;
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] .agc-mobile-row-summary > span:nth-child(2) {
        grid-area: 1 / 2;
        color: inherit;
        font-size: 14px;
        font-weight: 600;
        text-align: end;
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] .agc-mobile-row-summary > span:nth-child(3) {
        grid-area: 2 / 1;
      }

      [data-agc-mobile-page="settlement"] [data-agc-card-table] .agc-mobile-row-summary > span:nth-child(4) {
        grid-area: 2 / 2;
        text-align: end;
      }

      [data-agc-mobile-page="settlement"] :is(.categroy-pagination-more, .ant-pagination) {
        flex-wrap: wrap;
        row-gap: 6px;
        max-width: 100%;
        height: auto;
      }

      [data-agc-mobile-page="refund"] [data-agc-refund-query] {
        display: flex !important;
        align-items: center;
        flex-wrap: nowrap;
        gap: 8px;
        min-width: 0;
      }

      [data-agc-mobile-page="refund"] [data-agc-refund-input] {
        flex: 1 1 0% !important;
        width: auto !important;
        min-width: 0;
        max-width: none !important;
      }

      [data-agc-mobile-page="refund"] [data-agc-refund-input] .el-input {
        width: 100% !important;
        min-width: 0;
        max-width: 100%;
      }

      [data-agc-mobile-page="refund"] [data-agc-refund-submit] {
        flex: 0 0 auto !important;
        width: auto !important;
        min-width: 0;
        margin-inline: 0 !important;
      }

      [data-agc-mobile-page="refund"] [data-agc-refund-query] .el-form-item {
        margin-bottom: 0;
      }

      [data-agc-mobile-page="refund"] [data-agc-refund-submit] .el-button,
      [data-agc-mobile-page="refund"] .el-button[data-agc-refund-submit] {
        min-height: 36px;
        min-width: 0 !important;
        margin-inline: 0 !important;
      }

      [data-agc-mobile-page="refund"] [data-agc-card-table] td:is([data-agc-card-field="refund-number"], [data-agc-card-field="transaction"]) {
        grid-column: 1 / -1;
      }

      [data-agc-mobile-page="refund"] [data-agc-card-table] .agc-mobile-row-summary > span {
        white-space: normal;
        overflow-wrap: anywhere;
      }

      [data-agc-mobile-page="refund"] [data-agc-card-table] .el-table__empty-block {
        width: 100% !important;
        min-height: 140px;
        height: auto !important;
      }

      [data-agc-mobile-page="refund"] [data-agc-card-table] .el-table__empty-text {
        width: 100%;
      }

      [data-agc-mobile-page="refund"] [data-agc-card-table] :is(.agc-empty, .el-empty) {
        height: auto !important;
        min-height: 0;
        padding-block: 20px;
      }

      [data-agc-mobile-page="refund"] .el-pagination,
      [data-agc-mobile-page="test-list"] .main-container .el-pagination,
      :is([data-agc-mobile-page="pkg-management"], [data-agc-mobile-page="test-users"], [data-agc-mobile-page="agreement"]) .agc-fixed-layout-content .el-pagination {
        flex-wrap: wrap;
        height: auto;
        white-space: normal;
      }

      [data-agc-mobile-page] .el-dialog,
      [data-agc-mobile-page] .el-message-box {
        max-width: calc(100% - 24px);
        box-sizing: border-box;
      }

      [data-agc-mobile-page] .el-dialog__header,
      [data-agc-mobile-page] .el-dialog__body,
      [data-agc-mobile-page] .el-dialog__footer {
        padding-inline: 14px !important;
      }
      [data-agc-mobile-page="version-detail"] .agc-page-header__title .head-text {
        word-break: normal;
        overflow-wrap: anywhere;
      }

      /* Keep the native controls inline when the viewport is too short for a bottom bar. */
      @media (min-height: 320px) {
        [data-agc-mobile-page="version-detail"] .agc-page-header__right :is(.el-button, .smart-pre-check-btn-wrapper)[hidden] {
          display: none !important;
        }

        [data-agc-mobile-page="version-detail"]:has([data-agc-release-action]) {
          --agc-action-height: 48px;
          --agc-review-bar-height: calc(var(--agc-action-height) + 24px + env(safe-area-inset-bottom, 0px));
          scroll-padding-bottom: var(--agc-review-bar-height);
        }

        [data-agc-mobile-page="version-detail"] .agc-fixed-layout:has([data-agc-release-action]) {
          padding-bottom: var(--agc-review-bar-height);
        }

        [data-agc-mobile-page="version-detail"] .agc-page-header__right:has([data-agc-release-action])::before {
          content: "";
          position: fixed;
          inset: auto 0 0;
          z-index: 98;
          height: var(--agc-review-bar-height);
          background: #fff;
          box-shadow: 0 -2px 10px rgb(0 0 0 / 10%);
        }

        [data-agc-mobile-page="version-detail"] .agc-page-header__right:has([data-agc-release-action]) [data-agc-release-action] {
          position: fixed;
          left: var(--agc-action-left);
          bottom: calc(12px + env(safe-area-inset-bottom, 0px));
          z-index: 99;
          margin: 0 !important;
          width: var(--agc-action-width);
          height: var(--agc-action-height);
        }

        [data-agc-mobile-page="version-detail"] .agc-page-header__right [data-agc-release-action] > .el-button {
          width: 100%;
        }

        [data-agc-mobile-page="version-detail"] .agc-page-header__right :is(.el-button[data-agc-release-action], [data-agc-release-action] > .el-button) {
          min-width: 0 !important;
          height: var(--agc-action-height);
          box-sizing: border-box;
          padding: 0 4px;
          font-size: 14px;
          line-height: 17px;
          white-space: normal;
          overflow-wrap: anywhere;
          transition-property: background-color, border-color, color;
        }

        [data-agc-mobile-page="version-detail"] .agc-page-header__right .el-button[data-agc-release-action="submit"] {
          font-size: 16px;
        }

        /* Give long translations two columns and a full-width submit button. */
        @media (max-width: 420px) {
          [data-agc-mobile-page="version-detail"]:has([data-agc-release-wrap]) {
            --agc-review-bar-height: calc(128px + env(safe-area-inset-bottom, 0px));
          }

          [data-agc-mobile-page="version-detail"] .agc-page-header__right [data-agc-release-wrap] [data-agc-release-action] {
            left: 12px;
            width: calc(100% - 24px);
          }

          [data-agc-mobile-page="version-detail"] .agc-page-header__right [data-agc-release-wrap] [data-agc-release-action]:not([data-agc-release-action="submit"]) {
            width: calc(50% - 16px);
            bottom: calc(68px + env(safe-area-inset-bottom, 0px));
          }

          [data-agc-mobile-page="version-detail"] .agc-page-header__right [data-agc-release-wrap] [data-agc-release-action="check"] {
            left: calc(50% + 4px);
          }
        }
      }

      [data-agc-mobile-page="version-detail"] .version-content-item {
        padding-block: 16px;
      }

      [data-agc-mobile-page="version-detail"] #state-diagram-auto .step-container {
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
        padding-inline-start: 0;
      }

      [data-agc-mobile-page="version-detail"] #state-diagram-auto .with-divide::after {
        display: none;
      }

      [data-agc-mobile-page="version-detail"] #state-diagram-auto .step-container > div {
        max-width: 100%;
        min-width: 0;
      }

      [data-agc-mobile-page="version-detail"] #state-diagram-auto .version-list {
        white-space: normal;
        overflow-wrap: anywhere;
      }

      [data-agc-mobile-page="version-detail"] #state-diagram-auto .el-icon {
        flex-shrink: 0;
      }

      [data-agc-mobile-page="version-detail"] .version-content-item .el-form-item {
        flex-direction: column;
        align-items: stretch;
        gap: 4px;
      }

      [data-agc-mobile-page="version-detail"] .version-content-item .el-form-item__label {
        width: auto !important;
        height: auto;
        justify-content: flex-start;
        padding: 0;
        text-align: start;
        line-height: 1.4;
      }

      [data-agc-mobile-page="version-detail"] .version-content-item .el-form-item__content {
        min-width: 0;
        max-width: 100%;
        margin-inline-start: 0 !important;
        gap: 4px 8px;
        line-height: 1.55;
        overflow-wrap: anywhere;
      }

      [data-agc-mobile-page="version-detail"] .version-content-item :is(.el-input, .el-select, .el-textarea, .table-wrap) {
        min-width: 0;
        max-width: 100%;
      }

      [data-agc-mobile-page="version-detail"] .version-content-item .table-wrap {
        margin-inline-end: 0;
      }

      [data-agc-mobile-page="version-detail"] .version-content-item .text-tip {
        margin-inline-start: 0;
      }

      /* Put the agreement service link below the selector, including the multi-select. */
      [data-agc-mobile-page="version-detail"] #user-agreement-auto .el-form-item__content > div:has(.input-url) {
        width: 100%;
        min-width: 0;
      }

      [data-agc-mobile-page="version-detail"] :is(#privacy-policy-auto, #user-agreement-auto)
        .cs-flex-start-center:has(> .input-url) {
        flex-direction: column;
        align-items: stretch;
        gap: 6px;
      }

      [data-agc-mobile-page="version-detail"] :is(#privacy-policy-auto, #user-agreement-auto)
        .cs-flex-start-center > .input-url {
        width: 100%;
      }

      [data-agc-mobile-page="version-detail"] :is(#privacy-policy-auto, #user-agreement-auto)
        .input-url + .ml-2 {
        margin-left: 0 !important;
        white-space: normal;
      }

      [data-agc-mobile-page="version-detail"] #user-agreement-auto :is(.el-select__selected-item, .el-tag, .el-tag__content) {
        min-width: 0;
        max-width: 100%;
        height: auto;
      }

      [data-agc-mobile-page="version-detail"] #user-agreement-auto :is(.el-select__tags-text, .cs-text-ellipsis) {
        white-space: normal;
        overflow-wrap: anywhere;
        line-height: 1.5;
      }

      [data-agc-mobile-page="version-detail"] #privacy-policy-auto #hiddenPriPolicy {
        margin-left: 0;
      }

      [data-agc-mobile-page="version-detail"] #privacy-policy-auto div:has(> .input-url + .icon-question) {
        display: flex;
        align-items: center;
      }

      [data-agc-mobile-page="version-detail"] #privacy-policy-auto .el-input.input-url {
        width: 100%;
        margin-right: 0 !important;
      }

      /* Keep AGC's area navigation and checkboxes intact. Only the selected area's
         countries are rendered, so let that list grow with the page. */
      [data-agc-mobile-page="version-detail"] #country-list-auto :is(.country-list, .country-list > .content > .d-flex, .d-flex:has(> .read-only-country-area)) {
        flex-direction: column;
      }

      [data-agc-mobile-page="version-detail"] #country-list-auto :is(.country-list > .content, .list-country) {
        box-sizing: border-box;
        width: 100%;
        min-width: 0;
      }

      [data-agc-mobile-page="version-detail"] #country-list-auto .country-list :is(.left, .right) {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(126px, 100%), 1fr));
        width: auto;
        height: auto;
        flex: none;
        overflow: visible;
        padding: 4px;
      }

      [data-agc-mobile-page="version-detail"] #country-list-auto .country-list .left {
        border-right: 0;
        border-bottom: 1px solid #e2e7ec;
      }

      [data-agc-mobile-page="version-detail"] #country-list-auto .country-list .area-wrap {
        padding: 0 6px 0 0;
        min-height: 44px;
        border-radius: 6px;
      }

      @media (max-width: 420px) {
        [data-agc-mobile-page="version-detail"] #country-list-auto .area-wrap:last-child:nth-child(odd) {
          grid-column: 1 / -1;
        }
      }

      [data-agc-mobile-page="version-detail"] #country-list-auto .country-list .area-wrap.selected {
        background: #eaf4ff;
        box-shadow: inset 0 0 0 1px #90c5ff;
      }

      [data-agc-mobile-page="version-detail"] #country-list-auto .country-list .area-checkbox {
        padding: 0 8px;
      }

      [data-agc-mobile-page="version-detail"] #country-list-auto .country-list .el-checkbox {
        min-height: 40px;
      }

      [data-agc-mobile-page="version-detail"] #country-list-auto .country-list .header .el-button {
        min-height: 32px;
      }

      [data-agc-mobile-page="version-detail"] #country-list-auto .country-list .country-checkbox {
        display: flex;
        min-width: 0;
        padding: 4px 8px;
        box-sizing: border-box;
      }

      [data-agc-mobile-page="version-detail"] #country-list-auto .country-checkbox .el-checkbox__label {
        display: flex;
        align-items: center;
        gap: 6px;
      }

      [data-agc-mobile-page="version-detail"] #country-list-auto .country-checkbox .country-label,
      [data-agc-mobile-page="version-detail"] #country-list-auto .country-checkbox [class$="-circle"] {
        margin-right: 0;
      }

      [data-agc-mobile-page="version-detail"] #country-list-auto .country-checkbox [class$="-circle"] {
        flex-shrink: 0;
      }

      [data-agc-mobile-page="version-detail"] #country-list-auto :is(.contracting-entity, .delete-tips-area) {
        margin: 10px 0 0;
        line-height: 1.6;
      }

      [data-agc-mobile-page="version-detail"] #country-list-auto .contracting-entity ul {
        padding: 0;
        margin: 0;
      }

      [data-agc-mobile-page="version-detail"] #country-list-auto .el-checkbox {
        height: auto;
        margin-right: 0;
        white-space: normal;
      }

      [data-agc-mobile-page="version-detail"] :is(#country-list-auto, #privacy-policy-auto) :is(.el-radio__label, .el-checkbox__label) {
        min-width: 0;
        line-height: 1.4;
        overflow-wrap: anywhere;
      }

      /* The release notes editor and its optional template/copy panel share a desktop row. */
      ${featureRow} {
        flex-direction: column;
        align-items: stretch;
        width: 100%;
        min-width: 0;
        gap: 8px;
      }

      ${featureRow} > .el-textarea {
        width: 100%;
      }

      ${featureRow} > .el-textarea > textarea {
        field-sizing: content;
        min-height: 12em !important;
        overflow-wrap: anywhere;
      }

      ${featureRow} > .el-textarea > .el-input__count {
        position: static;
        display: block;
        margin-top: 4px;
        text-align: end;
        line-height: 1.4;
      }

      ${featureRow} > :is(.ai-expansion, .copy-from-last-version) {
        min-width: 0;
        min-height: 0;
        margin-left: 0;
        padding: 10px 12px;
      }

      ${featureRow} > [data-agc-template-hint] > p:first-child {
        display: none;
      }

      ${featureRow} > [data-agc-template-hint]::before {
        display: block;
        content: attr(data-agc-template-hint);
        margin-bottom: 6px;
      }

      ${featureRow} .model-list {
        gap: 8px;
      }

      ${featureRow} .model-item {
        min-width: 0 !important;
        max-width: 100%;
        min-height: 38px;
        height: auto;
        margin: 0 0 4px;
        padding: 6px 12px;
        line-height: 1.4;
        white-space: normal;
        overflow-wrap: anywhere;
      }

      [data-agc-mobile-page="version-detail"] .distribute-form .delegate-language-tip {
        flex-wrap: wrap;
        max-width: 100%;
      }

      [data-agc-mobile-page="version-detail"] #contact-info-auto .contact-form .el-form-item__content > div,
      [data-agc-mobile-page="version-detail"] #contact-info-auto .input-contact {
        width: 100%;
        min-width: 0;
        box-sizing: border-box;
      }

      [data-agc-mobile-page="version-detail"] #contact-info-auto .el-input__wrapper {
        min-width: 0;
      }

      [data-agc-mobile-page="version-detail"] #contact-info-auto .el-input-group__prepend {
        padding-inline: 10px;
      }

      [data-agc-mobile-page="version-detail"] #contact-info-auto .d-flex:has(> .send-code-button) {
        flex-wrap: wrap;
        gap: 8px;
        margin-right: 0 !important;
      }

      [data-agc-mobile-page="version-detail"] #contact-info-auto .d-flex:has(> .send-code-button) > :is(.el-input, .el-button) {
        margin-inline: 0 !important;
        max-width: 100%;
      }

      /* Keep the local time and help icon together, with the UTC equivalent below. */
      [data-agc-mobile-page="version-detail"] #release-schedule-auto .el-form-item__content > .d-flex {
        width: 100%;
        min-width: 0;
        flex-wrap: wrap;
        gap: 8px;
      }

      [data-agc-mobile-page="version-detail"] #release-schedule-auto .d-flex > :is(.el-radio-group, .el-date-editor, .icon-question, .ml-4) {
        margin-inline: 0 !important;
      }

      [data-agc-mobile-page="version-detail"] #release-schedule-auto .d-flex > :is(.el-radio-group, span.ml-4) {
        flex-basis: 100%;
      }

      [data-agc-mobile-page="version-detail"] #release-schedule-auto .d-flex > span.ml-4:empty {
        display: none;
      }

      [data-agc-mobile-page="version-detail"] #release-schedule-auto .d-flex > .el-date-editor {
        flex: 1 1 0;
      }

      [data-agc-mobile-page="version-detail"] :is(#release-schedule-auto, #recordal-info-auto, #privacy-policy-auto, #country-list-auto) .el-radio-group {
        max-width: 100%;
        gap: 4px 16px;
      }

      [data-agc-mobile-page="version-detail"] :is(#release-schedule-auto, #recordal-info-auto, #privacy-policy-auto, #country-list-auto) .el-radio {
        max-width: 100%;
        height: auto;
        min-height: 36px;
        margin-right: 0;
        white-space: normal;
        line-height: 1.4;
      }

      /* The filing form wraps 480px inputs in unbounded flex items. */
      [data-agc-mobile-page="version-detail"] #recordal-info-auto .el-form-item__content > div:not(.el-radio-group),
      [data-agc-mobile-page="version-detail"] #recordal-info-auto .el-input {
        width: 100%;
        min-width: 0;
      }

      [data-agc-mobile-page="version-detail"] #recordal-info-auto .number-label .flex-start {
        flex-direction: column;
        align-items: stretch;
        gap: 8px;
      }

      [data-agc-mobile-page="version-detail"] #recordal-info-auto .flex-center:has(> .hide-icon) .el-input__wrapper {
        padding-right: 36px;
      }

      [data-agc-mobile-page="version-detail"] #recordal-info-auto .verify-box {
        height: auto;
        margin-left: 0 !important;
      }

      [data-agc-mobile-page="version-detail"] #recordal-info-auto .verify-box > .cs-flex-start-center {
        flex-wrap: wrap;
        row-gap: 4px;
      }

      [data-agc-mobile-page="version-detail"] #recordal-info-auto :is(.el-form-item__tips, .verify-box .text-tip) {
        display: block;
        line-height: 1.5;
        white-space: normal;
      }

      /* Privacy tables normally scroll inside a 480px panel. Let the page scroll instead. */
      [data-agc-mobile-page="version-detail"] #privacy-label-auto [data-agc-card-table="privacy"],
      [data-agc-mobile-page="version-detail"] [data-agc-card-table="privacy"]
        :is(.el-table__inner-wrapper, .el-table__body-wrapper, .el-scrollbar, .el-scrollbar__wrap) {
        height: auto !important;
        max-height: none !important;
        overflow: visible;
      }

      [data-agc-mobile-page="version-detail"] [data-agc-card-table="privacy"]
        :is(.el-table__header-wrapper, .el-scrollbar__bar) {
        display: none;
      }

      [data-agc-mobile-page="version-detail"] [data-agc-card-table="privacy"] .el-table__empty-block {
        width: 100% !important;
      }

      [data-agc-mobile-page="version-detail"] [data-agc-card-table="privacy"] .el-table__body .el-table__row {
        grid-template-columns: auto minmax(0, 1fr) minmax(0, 1.25fr);
        gap: 8px 12px;
      }

      [data-agc-mobile-page="version-detail"] [data-agc-card-table="privacy"] td:first-child .cell {
        min-width: 24px;
        border-radius: 6px;
        background: #e3edff;
        color: #215ba8;
        font-weight: 600;
        text-align: center;
      }

      [data-agc-mobile-page="version-detail"] [data-agc-card-table="privacy"] td:nth-child(n+4) {
        grid-column: 1 / -1;
      }

      [data-agc-mobile-page="version-detail"] [data-agc-card-table="privacy"] td:nth-child(5) {
        justify-self: end;
      }

      [data-agc-mobile-page="version-detail"] [data-agc-card-table="privacy"] td:nth-child(5) .el-button {
        min-height: 40px;
        padding-inline: 12px;
      }

      [data-agc-mobile-page="version-detail"] [data-agc-card-table="privacy"] .el-table__body td[data-agc-privacy-value=""],
      [data-agc-mobile-page="version-detail"] [data-agc-card-table="privacy"] td[data-agc-privacy-value] .el-input {
        display: none;
      }

      [data-agc-mobile-page="version-detail"] [data-agc-card-table="privacy"] td[data-agc-privacy-value]::after {
        content: attr(data-agc-privacy-value);
        display: block;
        color: #222;
        font-size: 14px;
        line-height: 1.5;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
      }

      [data-agc-mobile-page="version-detail"] #app-package-auto [data-agc-card-table] td[data-agc-card-field="file"] {
        grid-column: 1 / -1;
        grid-row: 1;
      }

      [data-agc-mobile-page="version-detail"] #app-package-auto [data-agc-card-table]
        .el-table__row:has(> td[data-agc-card-field="selection"]) > td[data-agc-card-field="file"] {
        padding-inline-start: 36px;
      }

      [data-agc-mobile-page="version-detail"] #app-package-auto [data-agc-card-table]
        :is(.manager-name-overflow, .file-name-overflow) {
        width: auto;
        max-width: 100%;
        overflow: visible;
        white-space: normal;
        word-break: normal;
        overflow-wrap: anywhere;
      }

      [data-agc-mobile-page="app-info"] .agc-fixed-layout-content {
        padding: 12px 14px !important;
      }

      [data-agc-mobile-page="app-info"] .agc-fixed-layout-header .alert-card {
        margin-top: 8px;
        padding: 10px 12px;
      }

      [data-agc-mobile-page="app-info"] .agc-alert__content {
        min-width: 0;
        font-size: 14px;
        line-height: 1.5;
        overflow-wrap: anywhere;
      }

      [data-agc-mobile-page="app-info"] .app-content .app-content-item {
        padding-block: 16px;
      }

      [data-agc-mobile-page="app-info"] .app-content :is(.el-form-item, .distribute-form .form-item) {
        flex-direction: column;
        align-items: stretch;
        min-width: 0;
      }

      [data-agc-mobile-page="app-info"] .app-content :is(.el-form-item__label, .distribute-form .form-label) {
        width: auto !important;
        height: auto;
        flex: 0 0 auto;
        justify-content: flex-start;
        margin: 0 0 6px !important;
        padding: 0;
        line-height: 1.5;
        text-align: start;
        white-space: normal;
      }

      [data-agc-mobile-page="app-info"] .app-content .el-form-item__content {
        flex: 0 1 auto;
        min-width: 0;
        margin-inline-start: 0 !important;
      }

      [data-agc-mobile-page="app-info"] .app-content :is(.el-input, .el-select, .el-textarea, .delegate-language-tip) {
        min-width: 0;
        max-width: 100%;
        box-sizing: border-box;
      }

      [data-agc-mobile-page="app-info"] .app-content .delegate-language-tip {
        flex-wrap: wrap;
      }

      [data-agc-mobile-page="app-info"] .app-content :is(.form-item-upload-icon .text-tip, .app-content-item .text-tip) {
        margin-inline-start: 0;
      }

      [data-agc-mobile-page="app-info"] .app-content :is(.step-container, .compatible-error) {
        padding-inline-start: 0;
      }

      [data-agc-mobile-page="app-info"] #AppInfoCompatibleDevice .el-checkbox-group {
        display: flex;
        flex-wrap: wrap;
        gap: 0 12px;
      }

      [data-agc-mobile-page="app-info"] #AppInfoCompatibleDevice .el-checkbox {
        margin-inline-end: 0;
      }

      [data-agc-mobile-page="app-info"] #AppInfoLocalBaseInfoSection > div > .distribute-form:first-of-type {
        margin-block-end: 14px;
      }

      [data-agc-mobile-page="app-info"] #AppInfoLocalBaseInfoSection > div > .distribute-form:first-of-type .el-form-item__content {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }

      [data-agc-mobile-page="app-info"] #AppInfoLocalBaseInfoSection .select-lang {
        width: 100%;
        margin: 0;
      }

      [data-agc-mobile-page="app-info"] #AppInfoLocalBaseInfoSection .select-lang ~ .el-button {
        margin: 0;
      }

      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) .multimedia-container > .label {
        display: block;
        float: none;
        width: auto;
        margin-block-end: 8px;
        padding: 0;
        font-weight: 600;
        line-height: 1.5;
        text-align: start;
      }

      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) .multimedia-container > .appinfo-tab-container {
        width: 100%;
        min-width: 0;
        margin-inline-start: 0 !important;
      }

      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) .appinfo-upload-container #AppInfoScreenShots {
        flex-direction: column;
        align-items: stretch;
        gap: 6px;
      }

      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) #AppInfoScreenShots > .el-form-item__label {
        flex: none;
        width: auto !important;
        height: auto;
        padding: 0;
        justify-content: flex-start;
        text-align: start;
        line-height: 1.4;
      }

      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) #AppInfoScreenShots > .el-form-item__content {
        display: block;
        min-width: 0;
        margin-inline-start: 0 !important;
      }

      ${wrappingTabs} .el-tabs__nav {
        display: flex;
        flex-wrap: wrap;
        width: 100%;
        transform: none !important;
        transition: none;
      }

      ${wrappingTabs} .el-tabs__nav-wrap.is-scrollable {
        padding-inline: 0;
      }

      ${wrappingTabs} :is(.el-tabs__nav-prev, .el-tabs__nav-next, .el-tabs__active-bar),
      ${wrappingTabs} .el-tabs__item::before,
      ${wrappingTabs} .el-tabs__item::after {
        display: none;
      }

      ${wrappingTabs} .el-tabs__item {
        flex: 1 1 auto;
        min-width: 0;
        min-height: 44px;
        height: auto;
        justify-content: center;
        padding: 6px 8px !important;
        text-align: center;
        white-space: normal;
      }

      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) #AppInfoScreenShots .el-tabs .el-tabs__nav {         display: grid;         grid-template-columns: repeat(2, minmax(0, 1fr));       }

      ${wrappingTabs} .el-tabs__item.is-active {
        box-shadow: inset 0 -2px 0 var(--el-color-primary, #007dff);
      }

      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) #AppInfoScreenShots .el-radio-group {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 14px;
      }

      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) #AppInfoScreenShots .el-radio {
        margin: 0;
        min-height: 36px;
      }

      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) .appinfo-upload-container #pane-screenShots div:has(> .appinfo-screenshots-container) {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 8px;
      }

      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) .appinfo-upload-container #pane-screenShots div:has(> .appinfo-screenshots-container > :is(.vertical, .square, .cockpitVertical)) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) .appinfo-upload-container #pane-screenShots div:has(> .appinfo-screenshots-container) > :not(.appinfo-screenshots-container) {
        grid-column: 1 / -1;
        min-width: 0;
        margin-block-start: 0;
      }

      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) .appinfo-upload-container #pane-screenShots .appinfo-screenshots-container {
        display: block;
        min-width: 0;
        margin: 0;
      }

      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) .appinfo-upload-container #pane-screenShots .appinfo-screenshots-container .appinfo-screenshots-uploader {
        --agc-preview-ratio: 16 / 9;
        width: 100%;
        height: auto;
      }

      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) .appinfo-upload-container #pane-screenShots .appinfo-screenshots-container.ratio-pad .appinfo-screenshots-uploader, :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) .appinfo-upload-container #pane-screenShots .appinfo-screenshots-container .appinfo-screenshots-uploader.cockpitHorizontal {
        --agc-preview-ratio: 3 / 2;
      }

      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) .appinfo-upload-container #pane-screenShots .appinfo-screenshots-container .appinfo-screenshots-uploader.vertical {
        --agc-preview-ratio: 9 / 16;
      }

      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) .appinfo-upload-container #pane-screenShots .appinfo-screenshots-container.ratio-pad .appinfo-screenshots-uploader.vertical, :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) .appinfo-upload-container #pane-screenShots .appinfo-screenshots-container .appinfo-screenshots-uploader.square {
        --agc-preview-ratio: 1;
      }

      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) .appinfo-upload-container #pane-screenShots .appinfo-screenshots-container .appinfo-screenshots-uploader.cockpitVertical {
        --agc-preview-ratio: 2 / 3;
      }

      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) .appinfo-upload-container #pane-screenShots .appinfo-screenshots-container .appinfo-screenshots-uploader .el-upload {
        width: 100%;
        height: auto;
        aspect-ratio: var(--agc-preview-ratio);
      }

      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) .appinfo-upload-container #pane-screenShots .appinfo-screenshots-container .appinfo-screenshots-uploader img.avatar {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }

      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) .appinfo-upload-container #pane-screenShots .app-multiple-upload {
        min-height: 0;
        padding: 8px;
      }

      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) .appinfo-upload-container #pane-screenShots .app-multiple-upload div:has(> .upload-item) {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }

      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) .appinfo-upload-container #pane-screenShots .app-multiple-upload .upload-item {
        float: none;
        flex: 0 0 calc((100% - 8px) / 2);
        min-width: 0;
        height: auto;
        margin: 0;
      }

      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) .appinfo-upload-container #pane-screenShots .appinfo-multiple-upload-box {
        height: auto;
      }

      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) .appinfo-upload-container #pane-screenShots .appinfo-multiple-upload-box .upload-img {
        display: block;
        width: 100%;
        height: auto;
      }

      [data-agc-mobile-page="app-info"] .form-item-upload-icon .el-form-item__content > .d-inline-block {
        width: 100%;
        max-width: 100%;
        margin-top: 10px;
      }

      [data-agc-mobile-page="app-info"] .appinfo-upload-container .img-sample-wrap {
        margin-inline-start: 0;
      }

      [data-agc-mobile-page="app-info"] .appinfo-upload-container .img-sample-wrapper {
        width: min(388px, 100%);
        height: auto;
        padding: 12px;
      }

      [data-agc-mobile-page="app-info"] .img-sample-wrapper .sample-box {
        width: auto !important;
        min-width: 0;
        flex: 1 1 0;
        text-align: center;
      }

      [data-agc-mobile-page="app-info"] .img-sample-wrapper .sample-symbol {
        flex: 0 0 12px;
        margin-inline-end: 0;
      }

      [data-agc-mobile-page="app-info"] .img-sample-wrapper :is(.sample-pic, .sample-mask) {
        max-width: 100%;
        height: auto;
      }

      [data-agc-mobile-page="app-info"] .img-sample-wrapper .sample-mask {
        aspect-ratio: 1;
      }

      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) .appinfo-upload-container :is(.appinfo-screenshots-container, .appinfo-recdimg-container) {
        max-width: 100%;
        margin-inline-end: 0;
      }

      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) .appinfo-upload-container :is(.el-upload, .avatar, .video-frame-error) {
        box-sizing: border-box;
        max-width: 100%;
      }

      :is([data-agc-mobile-page="app-info"], [data-agc-mobile-page="version-detail"]) .appinfo-upload-container img.avatar {
        object-fit: contain;
      }
    `, contentDocument);

    const contentMobile = contentWindow.matchMedia(mobile);
    const versionFields = new Map([
      ['versioncode', 'version'], ['version code', 'version'], ['код версии', 'version'],
      ['状态', 'status'], ['status', 'status'], ['статус', 'status'],
      ['测试阶段', 'stage'], ['test stage', 'stage'], ['этап тестирования', 'stage'],
      ['群组', 'wide'], ['group', 'wide'], ['группа', 'wide'],
      ['审核意见', 'wide'], ['review comments', 'wide'], ['комментарии проверки', 'wide'],
      ['操作', 'wide'], ['operation', 'wide'], ['действие', 'wide'],
    ]);

    const packageFields = new Map([
      ['文件名', 'file'], ['file name', 'file'], ['имя файла', 'file'],
      ['包名', 'bundle-name'], ['package name', 'bundle-name'], ['имя пакета', 'bundle-name'],
      ['构建版本', 'build'], ['build version', 'build'], ['версия сборки', 'build'],
      ['上传时间', 'uploaded'], ['uploaded', 'uploaded'], ['выгружено', 'uploaded'],
      ['操作', 'wide'], ['operation', 'wide'], ['action', 'wide'], ['actions', 'wide'], ['действие', 'wide'],
    ]);
    const testerFields = new Map([
      ['华为账号', 'account'], ['华为帐号', 'account'], ['huawei id', 'account'], ['аккаунт huawei', 'account'],
      ['用户名称', 'tester-name'], ['用户姓名', 'tester-name'], ['user name', 'tester-name'], ['имя пользователя', 'tester-name'],
      ['群组', 'group'], ['群组名称', 'group'], ['测试群组名称', 'group'],
      ['group', 'group'], ['group name', 'group'], ['test group name', 'group'], ['имя группы', 'group'],
      ['参与状态', 'status-detail'], ['participation status', 'status-detail'], ['статус участия', 'status-detail'],
      ['添加时间', 'joined'], ['added on', 'joined'], ['time added', 'joined'], ['время добавления', 'joined'],
      ['用户数', 'count'], ['测试用户数', 'count'], ['已添加测试用户', 'count'], ['users', 'count'], ['test users', 'count'],
      ['操作', 'wide'], ['operation', 'wide'], ['action', 'wide'], ['actions', 'wide'], ['действие', 'wide'],
    ]);
    const agreementFields = new Map([
      ['协议id', 'agreement-id'], ['協定 id', 'agreement-id'], ['agreement id', 'agreement-id'], ['id соглашения', 'agreement-id'],
      ['གྲོས་མཐུན་ id', 'agreement-id'], ['كېلىشىم id', 'agreement-id'],
      ['协议名称', 'agreement-name'], ['協定名稱', 'agreement-name'], ['agreement name', 'agreement-name'], ['имя соглашения', 'agreement-name'],
      ['གྲོས་མཐུན་གྱི་མིང་།', 'agreement-name'], ['كېلىشىم نامى', 'agreement-name'],
      ['协议类型', 'agreement-type'], ['協定類型', 'agreement-type'], ['agreement type', 'agreement-type'], ['тип соглашения', 'agreement-type'],
      ['གྲོས་མཐུན་གྱི་རིགས།', 'agreement-type'], ['كېلىشىم تۈرى', 'agreement-type'],
      ['协议状态', 'agreement-status'], ['協定狀態', 'agreement-status'], ['agreement status', 'agreement-status'], ['статус соглашения', 'agreement-status'],
      ['གྲོས་མཐུན་གྱི་རྣམ་པ།', 'agreement-status'], ['كېلىشىم ھالىتى', 'agreement-status'],
      ['协议链接', 'agreement-link'], ['agreement link', 'agreement-link'], ['ссылка на соглашение', 'agreement-link'],
      ['审核意见', 'wide'], ['review comments', 'wide'], ['комментарии проверки', 'wide'],
      ['操作', 'wide'], ['operation', 'wide'], ['действие', 'wide'],
    ]);
    const refundFields = new Map([
      ['商品名称', 'product'], ['商品名', 'product'], ['product name', 'product'],
      ['交易号', 'transaction'], ['交易单号', 'transaction'], ['transaction id', 'transaction'], ['transaction no.', 'transaction'],
      ['退款单号', 'refund-number'], ['refund order id', 'refund-number'], ['refund order no.', 'refund-number'], ['refund id', 'refund-number'],
      ['当前状态', 'refund-status'], ['current status', 'refund-status'], ['status', 'refund-status'],
      ['申请金额', 'requested-amount'], ['requested amount', 'requested-amount'], ['applied amount', 'requested-amount'],
      ['退款金额', 'refunded-amount'], ['refund amount', 'refunded-amount'], ['refunded amount', 'refunded-amount'],
      ['退款原因', 'wide'], ['refund reason', 'wide'], ['操作', 'wide'], ['operation', 'wide'], ['actions', 'wide'],
    ]);
    const developerAppFields = ['app-name', 'app-package', 'wide', '', '', 'app-status', 'wide'];
    const rowSummaries = new WeakMap();

    function readColumnLabel(header) {
      const labelNode = header.querySelector('.cell')?.cloneNode(true);
      labelNode?.querySelectorAll('.el-dropdown, .el-checkbox, .icon-style, .label-question-icon, .el-icon, button, input, svg, img, [role="tooltip"]')
        .forEach(control => control.remove());
      return labelNode?.textContent.trim().replace(/\s+/g, ' ') ?? '';
    }

    function readCellValue(row, index) {
      const cell = row.cells[index]?.querySelector('.cell');
      return cell?.textContent.trim().replace(/\s+/g, ' ') ?? '';
    }

    function prepareRowDisclosure(row, summaryIndex, identity, lines) {
      const cell = row.cells[summaryIndex];
      const previousCell = row.querySelector(':scope > td[data-agc-card-summary]');
      if (previousCell && previousCell !== cell) {
        previousCell.querySelector(':scope > .agc-mobile-row-toggle')?.remove();
        previousCell.removeAttribute('data-agc-card-summary');
      }

      row.setAttribute('data-agc-collapsible-row', '');
      cell.setAttribute('data-agc-card-summary', '');
      let button = cell.querySelector(':scope > .agc-mobile-row-toggle');
      if (!button) {
        button = contentDocument.createElement('button');
        button.type = 'button';
        button.style.display = 'none';
        button.className = 'agc-mobile-row-toggle';
        button.setAttribute('aria-expanded', 'false');

        const copy = contentDocument.createElement('span');
        copy.className = 'agc-mobile-row-summary';
        copy.append(...lines.map((_, index) => contentDocument.createElement(index === 0 ? 'strong' : 'span')));
        button.append(copy);
        button.addEventListener('click', event => {
          event.stopPropagation();
          const open = button.getAttribute('aria-expanded') === 'false';
          button.setAttribute('aria-expanded', String(open));
          row.toggleAttribute('data-agc-row-open', open);
        });
        cell.prepend(button);
      }

      if (rowSummaries.get(button) !== identity) {
        rowSummaries.set(button, identity);
        button.setAttribute('aria-expanded', 'false');
        row.removeAttribute('data-agc-row-open');
      }
      for (const [index, line] of Array.from(button.firstElementChild.children).entries()) {
        if (line.textContent !== lines[index]) line.textContent = lines[index];
      }
    }

    function preparePackageRow(row, columns) {
      const fileIndex = columns.findIndex(column => column.field === 'file');
      const buildIndex = columns.findIndex(column => column.field === 'build');
      const filename = readCellValue(row, fileIndex);
      const version = readCellValue(row, 2);
      const build = readCellValue(row, buildIndex);
      const uploaded = readCellValue(row, columns.findIndex(column => column.field === 'uploaded'));
      const summary = version && build && build !== '--'
        ? version + ' · ' + columns[buildIndex].label + ' ' + build
        : version || filename;
      const key = JSON.stringify([filename, version, build, uploaded]);
      prepareRowDisclosure(row, fileIndex, key, [summary, filename === summary ? '' : filename, uploaded]);
    }

    function prepareDeveloperAppRow(row) {
      const name = row.cells[0].querySelector('.app-name-link, .app-name-text')?.textContent.trim() || readCellValue(row, 0);
      const packageName = readCellValue(row, 1);
      prepareRowDisclosure(row, 0, JSON.stringify([name, packageName]), [name, '', '']);
      row.cells[0].querySelector('.agc-mobile-row-toggle').setAttribute('aria-label', name + ' 应用详情');
    }

    function prepareTesterRow(row, columns, primaryIndex) {
      const primary = readCellValue(row, primaryIndex);
      const nameIndex = columns.findIndex(column => column.field === 'tester-name');
      const name = readCellValue(row, nameIndex);
      const statusIndex = columns.findIndex(column => column.field === 'status-detail');
      const statusCell = row.cells[statusIndex]?.querySelector('.cell');
      const statusParts = statusCell ? Array.from(statusCell.children)
        .map(part => part.textContent.trim()).filter(Boolean) : [];
      const status = statusParts.length > 1 ? statusParts.join(' · ') : readCellValue(row, statusIndex);
      const secondary = status || readCellValue(row, columns.findIndex(column => column.field === 'count'));
      const joined = readCellValue(row, columns.findIndex(column => column.field === 'joined'));
      const title = primary && primary !== '--' ? primary : name || primary;
      prepareRowDisclosure(row, primaryIndex, JSON.stringify([primary, name, joined]), [title, secondary, name === title ? '' : name]);
    }

    function prepareAgreementRow(row, columns, firstColumn) {
      const name = readCellValue(row, 1 - firstColumn);
      const previousIdCell = row.previousElementSibling?.cells[0];
      const id = firstColumn
        ? (previousIdCell?.rowSpan > 1 ? readCellValue(row.previousElementSibling, 0) : '')
        : readCellValue(row, 0);
      const type = readCellValue(row, columns.findIndex(column => column.field === 'agreement-type') - firstColumn);
      const status = readCellValue(row, columns.findIndex(column => column.field === 'agreement-status') - firstColumn);
      const subtitle = [type, status].filter(Boolean).join(' · ');
      prepareRowDisclosure(row, 1 - firstColumn, JSON.stringify([id, name, firstColumn]), [name || id, subtitle, '']);
    }

    function prepareRefundRow(row, columns) {
      const numberIndex = columns.findIndex(column => column.field === 'refund-number');
      const productIndex = columns.findIndex(column => column.field === 'product');
      const value = field => readCellValue(row, columns.findIndex(column => column.field === field));
      const number = readCellValue(row, numberIndex);
      const product = readCellValue(row, productIndex);
      const amount = [value('refunded-amount'), value('requested-amount')].find(text => text && text !== '--');
      const subtitle = [value('refund-status'), amount].filter(Boolean).join(' · ');
      const summaryIndex = product && product !== '--' ? productIndex : numberIndex;
      prepareRowDisclosure(row, summaryIndex, JSON.stringify([number, value('transaction')]), [product && product !== '--' ? product : number, subtitle, '']);
    }

    function prepareRefundSearch() {
      const searchButtons = 'button, .el-button';
      for (const input of contentDocument.querySelectorAll('input[placeholder]')) {
        if (!/^(交易号|交易单号|transaction (?:id|no\.?))$/i.test(input.placeholder.trim()) ||
          input.closest('.el-table, .el-dialog')) continue;

        let inputSlot = input.closest('.el-input') ?? input;
        for (let row = inputSlot.parentElement; row && !row.querySelector('.el-table'); row = row.parentElement) {
          const submitSlot = Array.from(row.children).find(child => child !== inputSlot &&
            Array.from(child.matches(searchButtons) ? [child] : child.querySelectorAll(searchButtons))
              .some(button => /^(查询|搜索|search|query)$/i.test(button.textContent.trim())));
          if (submitSlot) {
            row.setAttribute('data-agc-refund-query', '');
            inputSlot.setAttribute('data-agc-refund-input', '');
            submitSlot.setAttribute('data-agc-refund-submit', '');
            break;
          }
          inputSlot = row;
        }
      }
    }

    function placeTesterToolbarIcons(toolbar, actions) {
      const buttonSelector = 'button, .el-button';
      const iconSlots = new Set();
      const groups = new Set();
      for (const action of actions) {
        const buttons = action.matches(buttonSelector) ? [action] : action.querySelectorAll(buttonSelector);
        for (const button of buttons) {
          if (button.textContent.trim() || !button.querySelector('svg, img, .el-icon, [class*="icon"]')) continue;

          // Keep single-button wrappers so their tooltips and click handlers stay attached.
          let slot = button;
          while (slot.parentElement !== toolbar && slot.parentElement.querySelectorAll(buttonSelector).length === 1) {
            slot = slot.parentElement;
          }
          iconSlots.add(slot);
          for (let group = slot.parentElement; group !== toolbar; group = group.parentElement) {
            groups.add(group);
          }
        }
      }

      for (const element of toolbar.querySelectorAll('[data-agc-tester-tool], [data-agc-tester-tool-group]')) {
        element.toggleAttribute('data-agc-tester-tool', iconSlots.has(element));
        element.toggleAttribute('data-agc-tester-tool-group', groups.has(element));
      }
      for (const slot of iconSlots) slot.setAttribute('data-agc-tester-tool', '');
      for (const group of groups) group.setAttribute('data-agc-tester-tool-group', '');
      toolbar.toggleAttribute('data-agc-tester-has-tools', iconSlots.size > 0);
      toolbar.style.setProperty('--agc-tester-tool-count', String(iconSlots.size));
    }

    function prepareTesterToolbar() {
      const section = contentDocument.querySelector('.agc-fixed-layout-content') ?? contentDocument;
      for (const input of section.querySelectorAll('.el-input input[placeholder]')) {
        if (!/搜索|search|поиск/i.test(input.placeholder) || input.closest('.el-table, .el-pagination, .el-dialog')) continue;

        const search = input.closest('.el-input');
        search.setAttribute('data-agc-tester-search', '');
        let searchSlot = search;
        for (let toolbar = searchSlot.parentElement; toolbar && !toolbar.querySelector('.el-table'); toolbar = toolbar.parentElement) {
          if (toolbar.matches('.el-tabs, .agc-fixed-layout-content, body')) break;
          const actions = Array.from(toolbar.children).filter(child => child !== searchSlot &&
            (child.matches('button, .el-button') || child.querySelector('button, .el-button')));
          if (actions.length) {
            toolbar.setAttribute('data-agc-tester-toolbar', '');
            searchSlot.setAttribute('data-agc-tester-search-slot', '');
            for (const action of actions) {
              if (!action.matches('button, .el-button')) action.setAttribute('data-agc-tester-actions', '');
            }
            placeTesterToolbarIcons(toolbar, actions);
            break;
          }
          searchSlot = toolbar;
        }
      }
    }

    let appListEnd;
    let appListVisible = false;
    let lastAppPage;
    const appLoadOffsets = new WeakMap();
    const appListObserver = new contentWindow.IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target !== appListEnd) continue;
        appListVisible = entry.isIntersecting;
        if (!appListVisible) lastAppPage = undefined;
      }
      loadVisibleAppPage();
    });

    function loadVisibleAppPage() {
      if (!appListVisible || !contentMobile.matches || !appListEnd.isConnected ||
        appListEnd.querySelector('.scroll-loading-indicator')) return;
      const table = appListEnd.closest('.el-table');
      if (table.querySelector('.el-loading-mask')?.getClientRects().length) return;
      const rows = table.querySelector('.el-table__body tbody')?.rows;
      const last = rows?.[rows.length - 1];
      if (!last) return;

      const app = last.querySelector('.app-name-link');
      const page = JSON.stringify([rows.length, app?.getAttribute('href'), last.cells[0]?.textContent.trim()]);
      if (page === lastAppPage) return;
      lastAppPage = page;

      const scroller = appListEnd.closest('.el-scrollbar__wrap');
      // AGC only loads the next page when its own scrollbar reports a larger offset.
      const offset = Math.max(scroller.scrollHeight, (appLoadOffsets.get(scroller) ?? 0) + 2);
      appLoadOffsets.set(scroller, offset);
      scroller.style.setProperty('--agc-app-load-offset', offset + 'px');
      scroller.setAttribute('data-agc-app-load', '');
      try {
        scroller.scrollTop = offset;
        scroller.dispatchEvent(new contentWindow.Event('scroll'));
      } finally {
        scroller.scrollTop = 0;
        scroller.removeAttribute('data-agc-app-load');
        scroller.style.removeProperty('--agc-app-load-offset');
      }
    }

    function syncDeveloperAppFlow(nextEnd) {
      if (nextEnd !== appListEnd) {
        appListObserver.disconnect();
        appListEnd?.closest('.table-wrapper')?.removeAttribute('data-agc-app-flow');
        appListEnd = nextEnd;
        appListVisible = false;
        lastAppPage = undefined;
        if (appListEnd) {
          appListEnd.closest('.table-wrapper').setAttribute('data-agc-app-flow', '');
          appListObserver.observe(appListEnd);
        }
      }
      loadVisibleAppPage();
    }

    let privacySection = null;
    let privacyFrame = null;
    const privacyObserver = new MutationObserver(() => {
      // Vue may populate input.value after inserting a row, without changing the HTML attribute.
      if (privacyFrame !== null) return;
      privacyFrame = contentWindow.requestAnimationFrame(() => {
        privacyFrame = null;
        if (privacySection) preparePrivacyCards();
      });
    });

    function preparePrivacyCards() {
      // Summary and business tabs share the first four columns. Only editable tabs
      // have a fifth column with a native Delete button. Leave that control intact.
      for (const table of privacySection.querySelectorAll('.privacy-label-content .item > .el-table')) {
        const headers = table.querySelectorAll('.el-table__header thead th:not(.gutter)');
        if (headers.length !== 4 && headers.length !== 5) continue;
        const labels = Array.from(headers, readColumnLabel);
        table.setAttribute('data-agc-card-table', 'privacy');
        for (const row of table.querySelectorAll('.el-table__body .el-table__row')) {
          if (row.cells.length !== labels.length) continue;
          for (let i = 1; i <= 3; i++) {
            const cell = row.cells[i];
            const input = cell.querySelector('.el-input input:disabled');
            cell.setAttribute('data-agc-card-label', labels[i]);
            // Single-line inputs cannot wrap. Mirror only AGC's disabled display fields.
            if (input) {
              const value = input.value || input.title || input.closest('.el-input').title;
              cell.setAttribute('data-agc-privacy-value', value);
            } else if (i === 3 && !cell.textContent.trim() && !cell.querySelector('input, button, a')) {
              cell.setAttribute('data-agc-privacy-value', '');
            } else {
              cell.removeAttribute('data-agc-privacy-value');
            }
          }
        }
      }
    }

    function prepareCards(page) {
      if (!contentMobile.matches) return;

      const isPackagePage = page === 'pkg-management';
      const isReleaseVersion = page === 'version-detail';
      const isTesterPage = page === 'test-users';
      const isAgreementPage = page === 'agreement';
      const isRefundPage = page === 'refund';
      const isDeveloperHome = page === 'developer-home';
      const selector = isDeveloperHome ? '.overall-app-publish .app-publish-table .el-table'
        : isReleaseVersion ? '#app-package-auto .el-table'
        : page === 'test-list' ? '.main-container .list-container > .single-border-table'
        : isTesterPage || isRefundPage ? '.el-table' : '.agc-fixed-layout-content .el-table';
      const fields = {
        'test-list': versionFields,
        'pkg-management': packageFields,
        'version-detail': packageFields,
        'test-users': testerFields,
        agreement: agreementFields,
        refund: refundFields,
      }[page];

      let matchedTable = false;
      for (const table of contentDocument.querySelectorAll(selector)) {
        if ((isTesterPage || isRefundPage || isReleaseVersion) && table.closest('.el-dialog, .el-popper')) continue;
        const headers = Array.from(table.querySelectorAll('.el-table__header thead th:not(.gutter)'));
        const columns = headers.map((header, index) => {
          const label = readColumnLabel(header);
          const selection = header.classList.contains('el-table-column--selection') ||
            (!label && !!header.querySelector('input[type="checkbox"]'));
          const field = isDeveloperHome ? developerAppFields[index] : fields.get(label.toLowerCase());
          return { label, field: selection ? 'selection' : field };
        });
        const testerIndex = ['account', 'tester-name', 'group']
          .map(field => columns.findIndex(column => column.field === field)).find(index => index >= 0);
        const hasCardColumns = {
          'developer-home': columns.length === developerAppFields.length && headers[0]?.classList.contains('search-col'),
          'test-list': columns.some(column => column.field === 'version'),
          'pkg-management': columns[0]?.field === 'file' && columns[1]?.field === 'bundle-name' && columns[2]?.label,
          'version-detail': columns.some(column => column.field === 'file') && columns.some(column => column.field === 'build'),
          'test-users': testerIndex !== undefined,
          agreement: columns[0]?.field === 'agreement-id' && columns[1]?.field === 'agreement-name',
          refund: columns.some(column => column.field === 'refund-number') &&
            columns.some(column => column.field === 'transaction') &&
            columns.some(column => column.field === 'refunded-amount'),
        }[page];
        if (!hasCardColumns) continue;
        matchedTable = true;

        const selectAllLabel = columns.some(({ label }) => /[\u3400-\u9fff]/.test(label)) ? '全选' : 'Select all';
        for (const [index, header] of headers.entries()) {
          const selection = columns[index].field === 'selection';
          const controls = header.querySelector('.el-dropdown, .icon-style, .label-question-icon, .popover-reference, button, input, a, [role="button"]');
          const refundFilter = isRefundPage && header.querySelector('.caret-wrapper, .el-table__column-filter-trigger, .el-icon');
          const developerFilter = isDeveloperHome && header.matches('.search-col, .filter-col');
          if (selection || controls || refundFilter || developerFilter) {
            header.setAttribute('data-agc-card-tool', selection ? 'selection' : '');
          } else {
            header.removeAttribute('data-agc-card-tool');
          }
          if (selection) header.querySelector('.el-checkbox')?.setAttribute('data-agc-select-all', selectAllLabel);
        }

        for (const row of table.querySelectorAll('.el-table__body tbody > .el-table__row')) {
          // AGC renders a related agreement without a separate ID cell.
          const firstColumn = isAgreementPage && row.cells.length === columns.length - 1 ? 1 : 0;
          if (row.cells.length + firstColumn !== columns.length) continue;

          for (const [index, cell] of Array.from(row.cells).entries()) {
            const { label, field } = columns[index + firstColumn];
            if (label) cell.setAttribute('data-agc-card-label', label);
            else cell.removeAttribute('data-agc-card-label');
            if (field) cell.setAttribute('data-agc-card-field', field);
            else cell.removeAttribute('data-agc-card-field');
          }
          if (isPackagePage) preparePackageRow(row, columns);
          if (isTesterPage) prepareTesterRow(row, columns, testerIndex);
          if (isAgreementPage) prepareAgreementRow(row, columns, firstColumn);
          if (isRefundPage) prepareRefundRow(row, columns);
          if (isDeveloperHome) prepareDeveloperAppRow(row);
        }

        table.setAttribute('data-agc-card-table', '');
      }
      return matchedTable;
    }

    function prepareSettlementDisclosure(row, cells, columns) {
      const indexOf = field => columns.findIndex(column => column.field === field);
      const valueOf = field => {
        const text = cells[indexOf(field)]?.textContent.trim().replace(/\s+/g, ' ') ?? '';
        return /^(?:-+|—|–|n\/a)$/i.test(text) ? '' : text;
      };
      const monthOf = text => {
        const match = /^(\d{4})[-/.年]\s*(\d{1,2})(?=[-/ .月]|$)/.exec(text);
        return match ? match[1] + '-' + match[2].padStart(2, '0') : text;
      };

      const actions = cells[indexOf('actions')];
      if (!actions || indexOf('settlement-amount') === -1 || indexOf('settlement-status') === -1 ||
        columns.some(({ label }) => /^(争议单号|dispute (?:no\.?|number|id))/i.test(label))) return;

      const start = monthOf(valueOf('settlement-start'));
      const end = monthOf(valueOf('settlement-end'));
      const period = valueOf('settlement-period') || [...new Set([start, end].filter(Boolean))].join(' – ');
      const amount = valueOf('settlement-amount');
      const currency = valueOf('settlement-currency');
      const money = amount && currency && !amount.includes(currency) ? amount + ' ' + currency : amount;

      prepareRowDisclosure(row, actions.cellIndex, JSON.stringify([valueOf('settlement-number'), period]),
        [period || '—', money, valueOf('settlement-business'), valueOf('settlement-status')]);
    }

    function prepareSettlementTables(isKnownPage) {
      if (!contentMobile.matches) return;

      const primaryLabel = /^(?:结算单号|争议单号|settlement (?:sheet )?(?:no\.?|number|id)|dispute (?:no\.?|number|id))/i;
      const wideLabel = /^(?:申付单号|签约主体|开发者名称|payment (?:request )?(?:no\.?|id)|contract(?:ing)? (?:party|entity)|developer name)$/i;
      const summaryFields = [
        [/^(?:结算开始(?:时间|日期)|(?:settlement )?start date)/i, 'settlement-start'],
        [/^(?:结算结束(?:时间|日期)|(?:settlement )?end date)/i, 'settlement-end'],
        [/^(?:结算期间|结算周期|结算月份|settlement period|settlement month)/i, 'settlement-period'],
        [/^(?:(?:本月|本期|当期)?结算金额|(?:current )?settlement amount)/i, 'settlement-amount'],
        [/^(?:币种|currency)/i, 'settlement-currency'],
        [/^(?:业务类型|business type)$/i, 'settlement-business'],
        [/^(?:结算单?状态|settlement (?:sheet )?status)/i, 'settlement-status'],
      ];
      const controls = 'button, input, svg, aui-icon, nz-icon, nz-filter-trigger, .anticon, .ant-table-filter-trigger, .ant-table-column-sorter, [nz-dropdown], [nz-popover]';
      const visibleCells = row => Array.from(row.cells).filter(cell =>
        !cell.hidden && cell.style.display !== 'none' && !cell.matches('.ant-table-cell-scrollbar') &&
        !cell.classList.contains('ant-table-expanded-row-fixed'));
      const tableFor = node => node.closest('nz-table, .ant-table-wrapper') ?? node.closest('.ant-table') ?? node.closest('table');
      const markedTables = new Set();
      let foundSettlement = false;

      for (const headerRow of contentDocument.querySelectorAll('thead > tr:last-child')) {
        if (headerRow.closest('.ant-modal, .ant-popover')) continue;
        const table = tableFor(headerRow);
        if (markedTables.has(table)) continue;

        const columns = visibleCells(headerRow).map(header => {
          const copy = header.cloneNode(true);
          copy.querySelectorAll(controls).forEach(control => control.remove());
          const label = (copy.textContent.trim() || header.textContent.trim()).replace(/\s+/g, ' ');
          const selection = header.matches('.ant-table-selection-column') || !!header.querySelector('input[type="checkbox"]');
          const field = selection ? 'selection'
            : primaryLabel.test(label) ? 'settlement-number'
            : /^(操作|operation|actions?)$/i.test(label) ? 'actions'
            : wideLabel.test(label) ? 'wide' : summaryFields.find(([pattern]) => pattern.test(label))?.[1] ?? '';
          return { header, label, field };
        });
        if (!columns.some(column => column.field === 'settlement-number')) continue;
        if (!isKnownPage && !columns.some(({ label }) =>
          /结算开始时间|本月结算金额|结算状态|争议状态|settlement (?:status|amount|start)|dispute status/i.test(label))) continue;

        foundSettlement = true;
        const rows = Array.from(table.querySelectorAll('tbody > tr')).filter(row =>
          tableFor(row) === table &&
          !row.matches('.ant-table-expanded-row, .ant-table-placeholder, .ant-table-measure-row, .tr-expand, [hidden]'));
        const dataRows = rows.map(row => ({ row, cells: visibleCells(row) }));
        const matchedRows = dataRows.filter(({ cells }) => cells.length === columns.length);
        // Leave desktop column sizing intact if the body and header could not be paired.
        if (dataRows.some(({ cells }) => cells.length > 1 && cells.length !== columns.length)) {
          table.removeAttribute('data-agc-card-table');
          table.setAttribute('data-agc-settlement-scroll', '');
          continue;
        }

        table.removeAttribute('data-agc-settlement-scroll');

        const selectAll = columns.some(({ label }) => /[\u3400-\u9fff]/.test(label)) ? '全选' : 'Select all';
        for (const { header, field } of columns) {
          const selection = field === 'selection';
          if (selection || header.querySelector(controls)) {
            header.setAttribute('data-agc-card-tool', selection ? 'selection' : '');
            if (selection) header.querySelector('label')?.setAttribute('data-agc-select-all', selectAll);
          } else {
            header.removeAttribute('data-agc-card-tool');
          }
        }

        for (const { row, cells } of matchedRows) {
          row.setAttribute('data-agc-settlement-row', '');
          for (const [index, { label, field }] of columns.entries()) {
            const cell = cells[index];
            if (label) cell.setAttribute('data-agc-card-label', label);
            else cell.removeAttribute('data-agc-card-label');
            if (field) cell.setAttribute('data-agc-card-field', field);
            else cell.removeAttribute('data-agc-card-field');
          }
          prepareSettlementDisclosure(row, cells, columns);
        }
        headerRow.setAttribute('data-agc-settlement-head', '');
        table.setAttribute('data-agc-card-table', '');
        markedTables.add(table);
      }
      return foundSettlement;
    }

    function prepareSettlementDates() {
      if (!contentMobile.matches) return;
      const rangeSelector = 'nz-range-picker, .ant-picker-range';
      for (const presets of contentDocument.querySelectorAll('.ant-radio-group, nz-radio-group, .ant-btn-group')) {
        if (!/过去[36]个月|近两个月|(?:last|past) [236] months/i.test(presets.textContent)) continue;
        let presetPart = presets;
        for (let layout = presets.parentElement; layout && !layout.querySelector('table'); layout = layout.parentElement) {
          const rangePart = Array.from(layout.children).find(child =>
            child !== presetPart && (child.matches(rangeSelector) || child.querySelector(rangeSelector)));
          if (rangePart) {
            layout.setAttribute('data-agc-settlement-date-layout', '');
            rangePart.setAttribute('data-agc-settlement-date-part', '');
            presetPart.setAttribute('data-agc-settlement-date-part', '');
            presets.setAttribute('data-agc-settlement-presets', '');
            break;
          }
          presetPart = layout;
        }
      }
    }

    const observedPlots = new Set();
    const plotWidths = new WeakMap();
    const plotObserver = new contentWindow.ResizeObserver(entries => {
      if (html.getAttribute('data-agc-mobile-page') !== 'overview') return;
      let notifyWindow = false;
      for (const { target: plot } of entries) {
        const width = plot.clientWidth;
        if (!width || plotWidths.get(plot) === width) continue;
        plotWidths.set(plot, width);

        const chart = contentWindow.echarts?.getInstanceByDom?.(plot);
        if (chart) {
          if (chart.getWidth() !== width) chart.resize();
        } else {
          notifyWindow = true;
        }
      }

      // AGC bundles may keep ECharts private and resize their charts on the window event.
      if (notifyWindow) contentWindow.dispatchEvent(new contentWindow.Event('resize'));
    });

    function limitOverviewPadding(node) {
      if (node.hasAttribute('data-agc-overview-inset')) return;
      const style = contentWindow.getComputedStyle(node);
      if (parseFloat(style.paddingInlineStart) >= 24 && parseFloat(style.paddingInlineEnd) >= 24) {
        node.setAttribute('data-agc-overview-inset', '');
      }
    }

    function prepareOverview() {
      if (!contentMobile.matches && !observedPlots.size) return false;

      const scope = shellPath.test(contentWindow.location.pathname)
        ? contentDocument.querySelector('#app .analysis-detail > .main > .right')
        : contentDocument.querySelector('#app') ?? contentDocument.body;
      const plots = Array.from(scope?.querySelectorAll(chartSelector) ?? []);
      const isTitle = node => /^(数据总览|data overview)$/i.test(node.textContent.trim());
      const title = plots.length && (
        Array.from(scope.querySelectorAll('h1, h2, h3, [class*="title" i], [role="heading"]')).find(isTitle) ??
        Array.from(scope.querySelectorAll('strong, span, div')).find(isTitle)
      );
      if (!title) {
        plotObserver.disconnect();
        observedPlots.clear();
        return false;
      }

      if (contentMobile.matches) {
        for (let intro = title; intro !== scope && !intro.querySelector(chartSelector); intro = intro.parentElement) {
          intro.setAttribute('data-agc-overview-intro', '');
          limitOverviewPadding(intro);
        }

        const branches = new Map();
        for (const plot of plots) {
          plot.setAttribute('data-agc-overview-plot', '');
          let hasHeader = false;
          for (let child = plot; child !== scope; child = child.parentElement) {
            child.setAttribute('data-agc-overview-path', '');
            const parent = child.parentElement;
            if (!branches.has(parent)) branches.set(parent, new Set());
            branches.get(parent).add(child);

            limitOverviewPadding(child);

            const header = child.previousElementSibling;
            if (!hasHeader && header && !header.querySelector(chartSelector) &&
              /周环比|故障指标|week.over.week|fault metrics/i.test(header.textContent)) {
              header.setAttribute('data-agc-overview-header', '');
              hasHeader = true;
            }
          }
        }

        for (const [group, items] of branches) {
          group.toggleAttribute('data-agc-overview-group', items.size > 1);
          for (const item of items) item.toggleAttribute('data-agc-overview-item', items.size > 1);
        }
      }

      for (const plot of observedPlots) {
        if (plots.includes(plot)) continue;
        plotObserver.unobserve(plot);
        observedPlots.delete(plot);
      }
      for (const plot of plots) {
        if (observedPlots.has(plot)) continue;
        plotObserver.observe(plot);
        observedPlots.add(plot);
      }
      return true;
    }

    let releaseGroup = null;
    const actionObserver = new MutationObserver(prepareReleaseActions);

    function prepareReleaseActions() {
      // Keep Vue's buttons and the pre-check tooltip wrapper in place. The same group
      // can contain unrelated actions (including Delete) that must stay in the header.
      actionObserver.disconnect();
      const actions = [];
      for (const item of releaseGroup.children) {
        const button = item.matches('.smart-pre-check-btn-wrapper') ? item.querySelector(':scope > button.el-button') : item;
        const label = button?.textContent.trim().replace(/\s+/g, ' ') ?? '';
        let role;
        if (button?.matches('button.el-button') && !item.hidden && !button.hidden &&
          item.style.display !== 'none' && button.style.display !== 'none') {
          if (/^(保存草稿|Save Draft|Сохранить черновик)$/i.test(label)) role = 'save';
          else if (/^(智能预检|Smart Pre-Check|Умная предпроверка)$/i.test(label)) role = 'check';
          else if (button.matches('.el-button--primary') && /^(提交审核|Submit|Отправить)$/i.test(label)) role = 'submit';
        }
        if (!role) {
          if (!item.hasAttribute('data-agc-release-action')) continue;
          item.removeAttribute('data-agc-release-action');
          item.style.removeProperty('--agc-action-left');
          item.style.removeProperty('--agc-action-width');
          continue;
        }
        item.setAttribute('data-agc-release-action', role);
        const gap = actions.length === 0 ? 0 : (role === 'submit' ? 12 : 8);
        actions.push({ item, label, weight: role === 'submit' ? 4 : 3, gap });
      }

      releaseGroup.toggleAttribute('data-agc-release-wrap', actions.length === 3 &&
        actions.some(({ label }) => label.length > 15));

      // Split the space left after the two 12px margins and gaps in a 3:3:4 ratio.
      const reserved = actions.reduce((sum, action) => sum + action.gap, 24);
      const total = actions.reduce((sum, action) => sum + action.weight, 0);
      const share = weight => '(100% - ' + reserved + 'px) * ' + weight + ' / ' + total;
      let offset = 12;
      let used = 0;
      for (const { item, weight, gap } of actions) {
        offset += gap;
        item.style.setProperty('--agc-action-left', 'calc(' + offset + 'px + ' + share(used) + ')');
        item.style.setProperty('--agc-action-width', 'calc(' + share(weight) + ')');
        used += weight;
      }

      // Observe only the action group, after setting our own inline CSS variables.
      actionObserver.observe(releaseGroup, {
        childList: true, characterData: true, subtree: true, attributeFilter: ['hidden', 'style', 'class'],
      });
    }

    function prepareTemplateHints() {
      // Leave the original desktop hint in Vue's DOM. Only the stacked layout changes direction.
      for (const panel of contentDocument.querySelectorAll('.cs-flex-start-top > .ai-expansion')) {
        const hint = panel.querySelector(':scope > p:first-child')?.textContent ?? '';
        const stacked = hint.replace('左侧输入框', '上方输入框')
          .replace('text box on the left', 'text box above')
          .replace('текстового поля слева', 'текстового поля выше');
        if (stacked !== hint) panel.setAttribute('data-agc-template-hint', stacked);
        else panel.removeAttribute('data-agc-template-hint');
      }
    }

    function syncContentRoute() {
      const route = contentWindow.location.hash.slice(1).split(/[?#]/, 1)[0].replace(/\/$/, '').toLowerCase();
      const dashboard = /^\/home(?:\/|$)/i.test(route) && contentDocument.querySelector(developerDashboard);
      if (!dashboard || !contentMobile.matches) syncDeveloperAppFlow(null);

      const mobileVersion = route === '/distribute/appversion/harmony' && contentMobile.matches;
      if (mobileVersion || (route === '/distribute/appinfo/harmony' && contentMobile.matches)) prepareTemplateHints();
      const section = mobileVersion ? contentDocument.getElementById('privacy-label-auto') : null;
      if (privacySection !== section) {
        privacyObserver.disconnect();
        privacySection = section;
        if (section) {
          preparePrivacyCards();
          privacyObserver.observe(section, {
            childList: true, characterData: true, subtree: true, attributeFilter: ['value', 'title', 'disabled'],
          });
        }
      }

      const group = mobileVersion
        ? contentDocument.querySelector('.agc-fixed-layout-header .agc-page-header__right > div') : null;
      if (group !== releaseGroup) {
        actionObserver.disconnect();
        releaseGroup = group;
        if (group) prepareReleaseActions();
      }

      if (route === '/distribute/apptest/versionlist') {
        html.setAttribute('data-agc-mobile-page', 'test-list');
        prepareCards('test-list');
        return;
      }

      if (route === '/distribute/appversion/harmony') {
        html.setAttribute('data-agc-mobile-page', 'version-detail');
        prepareCards('version-detail');
        return;
      }

      if (route === '/distribute/pkgmanagement') {
        html.setAttribute('data-agc-mobile-page', 'pkg-management');
        prepareCards('pkg-management');
        return;
      }

      if (route === '/distribute/agreement') {
        html.setAttribute('data-agc-mobile-page', 'agreement');
        prepareCards('agreement');
        return;
      }

      if (route === '/appbasicdetail' || contentDocument.querySelector('.app-detail-container')) {
        html.setAttribute('data-agc-mobile-page', 'app-basic');
        return;
      }

      if (route === '/distribute/appinfo/harmony') {
        html.setAttribute('data-agc-mobile-page', 'app-info');
        return;
      }

      const title = contentDocument.querySelector('.agc-page-header__title, .agc-page-header h1')?.textContent.trim();
      if (route === '/distribute/apptest/testuser' || /^(测试用户|test users|тестовые пользователи)$/i.test(title ?? '')) {
        html.setAttribute('data-agc-mobile-page', 'test-users');
        if (contentMobile.matches) prepareTesterToolbar();
        prepareCards('test-users');
        return;
      }
      if (title === '测试版本列表' || title === 'Test versions') {
        html.setAttribute('data-agc-mobile-page', 'test-list');
        prepareCards('test-list');
        return;
      }

      if (dashboard) {
        html.setAttribute('data-agc-mobile-page', 'developer-home');
        const end = prepareCards('developer-home') ? dashboard.querySelector(
          '.overall-app-publish .table-wrapper .el-table[data-agc-card-table] .el-scrollbar__wrap .scroll-loading-area') : null;
        syncDeveloperAppFlow(end);
        return;
      }

      if (prepareOverview()) {
        html.setAttribute('data-agc-mobile-page', 'overview');
        return;
      }

      const isSettlement = settlementRoute.test(route) || !!contentDocument.querySelector('app-my-earning');
      if (prepareSettlementTables(isSettlement) || isSettlement) {
        html.setAttribute('data-agc-mobile-page', 'settlement');
        prepareSettlementDates();
        return;
      }

      if (prepareCards('refund')) {
        html.setAttribute('data-agc-mobile-page', 'refund');
        prepareRefundSearch();
        return;
      }

      html.removeAttribute('data-agc-mobile-page');
    }

    let routeCheckQueued = false;
    new MutationObserver(() => {
      if (routeCheckQueued) return;

      routeCheckQueued = true;
      contentWindow.requestAnimationFrame(() => {
        routeCheckQueued = false;
        syncContentRoute();
      });
    }).observe(contentDocument.querySelector('#app') ?? html, {
      childList: true,
      characterData: true,
      subtree: true,
    });
    contentWindow.addEventListener('hashchange', syncContentRoute);
    contentMobile.addEventListener('change', syncContentRoute);
    syncContentRoute();
  }

  if (contentPath.test(location.pathname) || financePath.test(location.pathname)) {
    installContentLayout(document);
    return;
  }

  if (!shellPath.test(location.pathname)) return;

  addMobileStyle(`
    #app .base-header-is-auth > .base-header-wrapper-new {
      height: auto;
      min-height: 60px;
      flex-wrap: wrap;
      gap: 4px 8px;
      padding: 4px 8px 6px;
    }

    #app .base-header-wrapper-new > .image-wrap {
      display: flex;
      align-items: center;
      flex: 1 1 110px;
      width: auto;
      min-width: 0;
      margin: 0;
    }

    #app .base-header-wrapper-new > .image-wrap > a,
    #app .base-header-wrapper-new > .image-wrap .show-logo {
      max-width: 100%;
      height: auto;
    }

    #app .base-header-wrapper-new > .right {
      order: 1;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: 4px 6px;
      height: auto;
      min-height: 36px;
      max-width: 100%;
      margin: 0;
    }

    #app .base-header-wrapper-new > .right > * {
      margin-inline: 0 !important;
    }

    #app .base-header-wrapper-new > .header-container {
      order: 3;
      flex: 1 0 100%;
      min-width: 0;
    }

    #app .base-header-wrapper-new > .header-container:not(:has(.announcement-bar, .unrealname-notice)) {
      display: none;
    }

    #app .base-header-wrapper-new > .left {
      order: 2;
      flex: 1 0 100%;
      min-width: 0;
      margin: 0;
      padding: 3px;
      gap: 2px;
      box-sizing: border-box;
      align-items: stretch;
    }

    #app .base-header-wrapper-new > .left > a {
      flex: 1 1 0;
      align-items: center;
      justify-content: center;
      width: auto;
      min-width: 0;
      min-height: 38px;
      height: auto;
      padding: 4px;
      margin: 0;
      box-sizing: border-box;
    }

    #app .base-header-wrapper-new > .left > a.agent-icon {
      flex-grow: 1.55;
    }

    #app .base-header-wrapper-new > .left > a > span {
      width: auto;
      max-width: 100%;
      margin: 0;
      padding: 0;
      overflow: visible;
      overflow-wrap: anywhere;
      white-space: normal;
      font-size: 13px;
      line-height: 1.25;
    }

    #app .base-header-wrapper-new .search_icon:not(.open) {
      position: static;
      width: 32px;
      height: 32px;
      padding: 0;
    }

    #app .base-header-wrapper-new > .right:has(.search-wrap:is(.open, .closing)),
    #app .base-header-wrapper-new .menu-search:has(.search-wrap:is(.open, .closing)) {
      flex: 1 0 100%;
      min-width: 0;
    }

    #app .base-header-wrapper-new .menu-search :is(.search-wrap, .search-center):is(.open, .closing) {
      width: 100%;
      max-width: 100%;
    }

    @media (max-width: 480px) {
      #app .base-header-wrapper-new .user-box .user-info {
        display: none;
      }

      #app .base-header-wrapper-new .user-box .user-image {
        margin-inline: 0;
      }
    }

    #app .container > header.header:has(.base-header-wrapper-new) + .main {
      margin-block-start: var(--agc-mobile-header-extra, 0px);
      min-height: 0;
    }

    #app .base-header-wrapper-new:has(> .agc-mobile-shell-toolbar) {
      position: relative;
    }

    .agc-mobile-shell-toolbar {
      display: flex;
      flex: 1 0 100%;
      order: 2;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-width: 0;
    }

    #app .base-header-wrapper-new > .left[data-agc-mobile-mode-list] {
      position: absolute;
      z-index: 5;
      inset: 100% 8px auto auto;
      flex-direction: column;
      width: max-content;
      max-width: calc(100% - 16px);
      height: auto;
      padding: 4px;
      border: 1px solid #d8e4f1;
      border-radius: 8px;
      box-shadow: 0 4px 16px rgb(0 0 0 / 16%);
    }

    #app .base-header-wrapper-new > .left[data-agc-mobile-mode-list]:not([data-agc-mobile-mode-open]) {
      display: none;
    }

    #app .base-header-wrapper-new > .left[data-agc-mobile-mode-list] > a {
      flex: 0 0 auto;
      justify-content: flex-start;
      padding-inline: 12px;
    }

    .agc-mobile-mode-toggle {
      min-width: 0;
      max-width: 65%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .agc-mobile-mode-toggle::after {
      content: "";
      display: inline-block;
      width: 6px;
      height: 6px;
      margin-inline-start: 9px;
      margin-block-end: 3px;
      border: solid currentColor;
      border-width: 0 1px 1px 0;
      transform: rotate(45deg);
    }

    .agc-mobile-mode-toggle[aria-expanded="true"]::after {
      margin-block-end: 0;
      transform: rotate(225deg);
    }

    #app .base-header-wrapper-new:has(.search-wrap:is(.open, .closing)) .agc-mobile-mode-toggle {
      visibility: hidden;
    }

    .agc-mobile-nav-toggle {
      position: absolute;
      inset: 4px auto auto 8px;
      z-index: 3;
    }

    .agc-mobile-shell-toolbar .agc-mobile-nav-toggle {
      position: static;
      flex-shrink: 0;
    }

    .agc-mobile-nav-toggle, .agc-mobile-mode-toggle {
      min-height: 40px;
      padding: 0 14px;
      color: #0957aa;
      background: #fff;
      border: 1px solid #d8e4f1;
      border-radius: 8px;
      font: inherit;
      font-weight: 600;
      cursor: pointer;
    }

    [data-agc-mobile-shell] {
      position: relative;
      min-width: 0;
    }

    [data-agc-mobile-shell] > .right {
      box-sizing: border-box;
      min-width: 0;
      padding-top: 48px;
      max-height: calc(100vh - var(--agc-mobile-content-top, 0px));
      max-height: calc(100dvh - var(--agc-mobile-content-top, 0px));
    }

    [data-agc-mobile-shell][data-agc-mobile-nav-docked] > .right {
      padding-top: 0;
    }

    [data-agc-mobile-shell][data-agc-mobile-nav-docked][data-agc-mobile-nav-open] > .left-menu-wrap {
      inset-block-start: 0;
    }

    [data-agc-mobile-shell] .base-footer {
      display: flex !important;
      justify-content: flex-start;
      gap: 16px;
      flex: 0 0 auto;
      min-width: 0;
      padding: 8px 12px !important;
      overflow-x: auto;
      white-space: nowrap;
    }

    [data-agc-mobile-shell] .base-footer__left,
    [data-agc-mobile-shell] .base-footer__right {
      flex-shrink: 0;
      margin: 0 !important;
    }

    [data-agc-mobile-shell] .base-footer .link-group {
      min-width: 0;
    }

    [data-agc-mobile-shell] > .fold-menu-icon,
    [data-agc-mobile-shell]:not([data-agc-mobile-nav-open]) > .left-menu-wrap {
      display: none !important;
    }

    [data-agc-mobile-shell][data-agc-mobile-nav-open] > .left-menu-wrap {
      position: absolute;
      z-index: 2;
      inset: 48px auto 0 0;
      width: min(288px, 90vw) !important;
      height: auto !important;
      display: flex !important;
      background: #fff;
      box-shadow: 4px 0 16px rgb(0 0 0 / 16%);
    }
  `);

  const phone = window.matchMedia(mobile);
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'agc-mobile-nav-toggle';
  toggle.setAttribute('aria-controls', 'agc-mobile-app-navigation');

  const toolbar = document.createElement('div');
  toolbar.className = 'agc-mobile-shell-toolbar';
  const modeToggle = document.createElement('button');
  modeToggle.type = 'button';
  modeToggle.className = 'agc-mobile-mode-toggle';
  modeToggle.setAttribute('aria-expanded', 'false');
  toolbar.append(modeToggle);

  let topBar;
  const topBarObserver = new ResizeObserver(() => updateHeaderSpace(layout));

  let layout;
  let contentFrame;
  let settlementFrame;
  let menu;
  let modeList;
  let lastRoute;
  let queued = false;

  function setModeOpen(open) {
    if (!modeList) return;

    modeList.toggleAttribute('data-agc-mobile-mode-open', open);
    modeToggle.setAttribute('aria-expanded', String(open));
  }

  function updateModeLabel() {
    const active = modeList?.querySelector(':scope > a.active-style > span');
    const label = active?.textContent.trim() || '????';
    if (modeToggle.textContent !== label) modeToggle.textContent = label;
  }

  const modeObserver = new MutationObserver(updateModeLabel);
  function syncModeList(nextList) {
    if (modeList === nextList) return;

    setModeOpen(false);
    modeObserver.disconnect();
    modeList?.removeAttribute('data-agc-mobile-mode-list');
    if (modeList?.id === 'agc-mobile-mode-list') modeList.removeAttribute('id');
    modeList = nextList;
    if (!modeList) return;

    if (!modeList.id) modeList.id = 'agc-mobile-mode-list';
    modeList.setAttribute('data-agc-mobile-mode-list', '');
    modeToggle.setAttribute('aria-controls', modeList.id);
    modeObserver.observe(modeList, { subtree: true, attributes: true, attributeFilter: ['class'] });
    updateModeLabel();
  }

  function setMenuOpen(open) {
    if (!layout) return;

    if (open) setModeOpen(false);
    layout.toggleAttribute('data-agc-mobile-nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    const label = layout.parentElement?.matches('.common-page-wrapper') ? '开发者导航' : '应用导航';
    toggle.textContent = open ? '收起导航' : '☰ ' + label;
  }

  toggle.addEventListener('click', () => {
    setMenuOpen(!layout.hasAttribute('data-agc-mobile-nav-open'));
  });

  modeToggle.addEventListener('click', () => {
    const open = !modeList?.hasAttribute('data-agc-mobile-mode-open');
    if (open) setMenuOpen(false);
    setModeOpen(open);
  });

  document.addEventListener('click', (event) => {
    if (modeList && !modeToggle.contains(event.target) &&
      (!modeList.contains(event.target) || event.target.closest?.('a'))) setModeOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (modeList?.hasAttribute('data-agc-mobile-mode-open')) {
      setModeOpen(false);
      modeToggle.focus();
    } else if (layout?.hasAttribute('data-agc-mobile-nav-open')) {
      setMenuOpen(false);
      toggle.focus();
    }
  });

  function installCurrentContentFrame() {
    const frameDocument = contentFrame?.contentDocument;
    if (frameDocument?.location && (contentFrame === settlementFrame ||
      frameDocument.location.pathname.startsWith('/consumer/cn/service/') ||
      financePath.test(frameDocument.location.pathname))) {
      installContentLayout(frameDocument);
    }
  }

  function syncContentFrame(nextFrame) {
    if (nextFrame === contentFrame) return;

    contentFrame?.removeEventListener('load', installCurrentContentFrame);
    contentFrame = nextFrame;
    contentFrame?.addEventListener('load', installCurrentContentFrame);
    installCurrentContentFrame();
  }

  function updateHeaderSpace(appLayout) {
    const extra = topBar ? Math.max(0, topBar.offsetHeight - 60) : 0;
    document.documentElement.style.setProperty('--agc-mobile-header-extra', extra + 'px');
    if (!topBar) appLayout?.style.removeProperty('--agc-mobile-content-top');
    if (appLayout && topBar) {
      const top = Math.max(0, appLayout.getBoundingClientRect().top);
      appLayout.style.setProperty('--agc-mobile-content-top', top + 'px');
    }
  }

  function syncNavigation() {
    queued = false;
    const route = location.hash;
    if (route !== lastRoute) {
      lastRoute = route;
      setMenuOpen(false);
      setModeOpen(false);
    }

    const appLayout = phone.matches
      ? document.querySelector('#app .analysis-detail > .main:has(> .left-menu-wrap):has(> .right)')
      : null;
    const developerLayout = phone.matches && /^#\/home(?:[/?]|$)/i.test(route)
      ? document.querySelector('#app .common-page-wrapper > .main')
      : null;
    const dashboard = developerLayout?.querySelector('.console-container > .over-view');
    const developerFrame = developerLayout?.querySelector(':scope > .right iframe#mainIframeView');
    const isSettlement = settlementRoute.test(developerFrame?.src ?? '') ||
      !!developerLayout?.querySelector(':scope > .right app-my-earning') ||
      Array.from(developerLayout?.querySelectorAll('.left-menu-wrap .el-menu-item.is-active') ?? [])
        .some(item => /^(收益结算|revenue settlement|earnings settlement)$/i.test(item.textContent.trim()));
    const nextLayout = appLayout ?? (dashboard || isSettlement ? developerLayout : null);
    const nextMenu = nextLayout?.querySelector(':scope > .left-menu-wrap');
    const nextTopBar = phone.matches ? document.querySelector('#app .base-header-is-auth > .base-header-wrapper-new') : null;
    if (nextTopBar !== topBar) {
      topBarObserver.disconnect();
      topBar = nextTopBar;
      if (topBar) topBarObserver.observe(topBar);
    }
    // Some userscript managers only run in the top-level console document.
    const previousSettlementFrame = settlementFrame;
    settlementFrame = isSettlement ? developerFrame : null;
    syncContentFrame(nextLayout?.querySelector('iframe#mainIframeView'));
    if (settlementFrame && settlementFrame !== previousSettlementFrame) installCurrentContentFrame();
    if (dashboard || (isSettlement && !contentFrame) ||
      (!contentFrame && appLayout?.querySelector('.app-detail-container, ' + chartSelector))) {
      installContentLayout(document);
    }

    if (nextLayout !== layout || nextMenu !== menu) {
      layout?.removeAttribute('data-agc-mobile-shell');
      layout?.removeAttribute('data-agc-mobile-nav-open');
      layout?.removeAttribute('data-agc-mobile-nav-docked');
      if (menu?.id === 'agc-mobile-app-navigation') menu.removeAttribute('id');

      layout = nextMenu ? nextLayout : null;
      menu = nextMenu;
      if (layout) {
        if (!menu.id) menu.id = 'agc-mobile-app-navigation';
        toggle.setAttribute('aria-controls', menu.id);
        setMenuOpen(false);
        layout.setAttribute('data-agc-mobile-shell', '');
      }
    }

    syncModeList(layout ? topBar?.querySelector(':scope > .left:has(> a[href])') : null);
    if (layout) {
      layout.toggleAttribute('data-agc-mobile-nav-docked', !!modeList);
      const target = modeList ? toolbar : layout;
      if (toggle.parentElement !== target) target.prepend(toggle);
    } else {
      toggle.remove();
    }
    if (modeList) {
      if (toolbar.parentElement !== topBar) topBar.append(toolbar);
    } else {
      toolbar.remove();
    }
    updateHeaderSpace(layout);
  }

  function scheduleNavigation() {
    if (queued) return;

    queued = true;
    window.requestAnimationFrame(syncNavigation);
  }


  new MutationObserver(scheduleNavigation).observe(document.querySelector('#app') ?? document.body, {
    childList: true,
    subtree: true,
  });
  window.addEventListener('hashchange', scheduleNavigation);
  phone.addEventListener('change', scheduleNavigation);
  syncNavigation();
})();
