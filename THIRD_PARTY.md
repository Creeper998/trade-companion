# 开源组件

这套扩展独立编写，不是 CMap 代码。

- libphonenumber-js 1.13.13，MIT：https://github.com/catamphetamine/libphonenumber-js
  - 使用打包的 min 版本解析国际号码、识别号码所属国家。
  - 使用 isPossible 检查长度，不等于验证号码真实存在、当前用户位置或能否联系。
- countries-and-timezones 3.10.0，MIT：https://github.com/manuelmhtr/countries-and-timezones
  - 从国家列出 IANA 时区。存在多个时区时不自动选首都。
- 国家中文名及时间格式使用浏览器 Intl API。当地时间依赖浏览器所带的时区规则。

vendor 中保留两个项目的许可证，所有运行依赖随扩展打包；不会向这些项目上传客户号码或加载远程脚本。
