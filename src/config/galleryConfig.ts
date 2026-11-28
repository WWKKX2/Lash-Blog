import type { GalleryConfig } from "@/types/galleryConfig";

// 相册配置
export const galleryConfig: GalleryConfig = {
	// 相册列表
	// 模板自带的示例相册（可爱流萤 / 加密相册示例）已移除，加自己的相册照下面格式追加：
	// {
	// 	id: "2026-spring",                          // 唯一标识，对应 public/gallery/2026-spring/ 目录
	// 	name: "2026 春",
	// 	description: "相册描述",
	// 	location: "拍摄地点",
	// 	date: "2026-04-01",                          // YYYY-MM-DD
	// 	tags: ["旅行"],
	// 	// password: "123456",                       // 可选，加密相册
	// 	// passwordHint: "提示文字",                   // 可选
	// }
	albums: [
		{
			id: "sunset-city",
			name: "晚霞城市",
			description: "整站背景用的那张日落曼哈顿，横版与竖版各留一张。",
			location: "曼哈顿",
			date: "2026-11-15",
			tags: ["壁纸", "城市"],
		},
		{
			id: "me",
			name: "My life",
			description: "我的生活",
		},
		{
			id: "sono-bisque-doll-wa-koi-wo-suru",
			name: "更衣人偶坠入爱河",
			description: "更衣人偶坠入爱河",
		},
	],

	// 瀑布流最小列宽(px)，浏览器根据容器宽度自动计算列数，默认 240
	// 值越小列数越多，值越大列数越少
	columnWidth: 240,
};
