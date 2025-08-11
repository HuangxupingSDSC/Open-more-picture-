/**
 * popup.js for the Chrome Extension
 * This script handles opening and closing tabs for iloveimg.com.
 */

// 定义初始目标URL
const TARGET_URL = 'https://www.iloveimg.com/zh-cn/upscale-image';

/**
 * 为 "创建标签页" 按钮添加点击事件监听器
 */
document.getElementById('createTabs').addEventListener('click', async () => {
  // 从输入框获取要创建的标签页数量
  const count = parseInt(document.getElementById('tabCount').value);
  if (count > 0) {
    const promises = [];
    for (let i = 0; i < count; i++) {
      // 创建一个新的标签页，但设置为非活动状态，以避免界面频繁切换
      const promise = chrome.tabs.create({
        url: TARGET_URL,
        active: false
      });
      promises.push(promise);
    }
    // 等待所有标签页都创建完成
    await Promise.all(promises);
  }
});

/**
 * 为 "关闭标签页" 按钮添加点击事件监听器
 */
document.getElementById('deleteTabs').addEventListener('click', async () => {
  // 查询当前打开的所有标签页
  const tabs = await chrome.tabs.query({});

  // **【关键修改】**
  // 过滤出所有域名包含 'iloveimg.com' 的标签页。
  // 我们不再检查URL是否包含 'upscale-image'，因为处理完图片后这部分会变。
  // 这样，无论是初始页面还是下载页面，只要是 iloveimg 的页面，都会被选中。
  const targetTabs = tabs.filter(tab => tab.url && tab.url.includes('iloveimg.com'));

  // 获取这些标签页的ID
  const tabIds = targetTabs.map(tab => tab.id);

  // 如果找到了匹配的标签页，就将它们全部关闭
  if (tabIds.length > 0) {
    await chrome.tabs.remove(tabIds);
  }
});
