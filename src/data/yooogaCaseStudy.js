/**
 * 项目封面图片导入与使用示例模块
 */

// 导入指定路径下的图片资源
// 注意：路径中的空格在某些构建工具中可能需要特殊处理，建议重命名文件夹去除空格
import cover from '../../assets/projects/yoooga mobile/hero.png';
import yooogaDisplay from '../../assets/projects/yoooga mobile/display.png';
import yooogaDesignProcess from '../../assets/projects/yoooga mobile/design_process.png';
import exerciseCard from '../../assets/projects/yoooga mobile/exercise_cards.png';
import mockupPlans from '../../assets/projects/yoooga mobile/personal_plans.png';
import yogaCards from '../../assets/projects/yoooga mobile/yoga_cards.png';
import trackCards from '../../assets/projects/yoooga mobile/track_cards.png';
import mockupLesson from '../../assets/projects/yoooga mobile/lesson_cards.png';
import shuffleCards from '../../assets/projects/yoooga mobile/shuffle_cards.png';
import sleepCards from '../../assets/projects/yoooga mobile/sleep_cards.png';
import colorFonts from '../../assets/projects/yoooga mobile/color_fonts.png';

/**
 * 初始化项目封面展示
 * @param {string} selector - 图片将要挂载的 DOM 元素的选择器
 */
function initProjectCover(selector) {
  // 查找 DOM 元素
  const imageElement = document.querySelector(selector);
  
  if (imageElement) {
    // 将导入的图片资源路径赋值给 img 标签的 src 属性
    // 导入的 cover 变量在打包后通常会变成一个包含最终图片路径的字符串
    imageElement.src = cover;
    // 添加加载成功的日志
    imageElement.onload = () => {
      console.log('项目封面图片加载成功！');
    };
    // 添加错误处理日志
    imageElement.onerror = () => {
      console.error('项目封面图片加载失败，请检查路径是否正确。');
    };
  } else {
    console.warn(`未找到选择器为 "${selector}" 的元素。`);
  }
}

// 导出模块以供其他文件使用
export { cover, initProjectCover };

// 如果是在浏览器环境中直接执行，可以取消下面一行的注释
// initProjectCover('#project-cover-image');
