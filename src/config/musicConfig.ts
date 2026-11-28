import type { MusicPlayerConfig } from "../types/musicConfig";

// 音乐播放器配置
export const musicPlayerConfig: MusicPlayerConfig = {
	// 是否在导航栏显示音乐播放器入口
	showInNavbar: true,

	// 是否在侧边栏显示音乐播放器组件
	showInSidebar: true,

	// 使用方式："meting" 使用 Meting API，"local" 使用本地音乐列表
	mode: "local",

	// 默认音量 (0-1)
	volume: 0.7,

	// 播放模式：'list'=列表循环, 'one'=单曲循环, 'random'=随机播放
	playMode: "list",

	// 是否显启用歌词
	showLyrics: false,

	// Meting API 配置
	meting: {
		// Meting API 地址
		// 默认使用官方 API，也可以使用自定义 API
		api: "https://api.i-meto.com/meting/api?server=:server&type=:type&id=:id&r=:r",
		// 音乐平台：netease=网易云音乐, tencent=QQ音乐, kugou=酷狗音乐, xiami=虾米音乐, baidu=百度音乐
		server: "netease",
		// 类型：song=单曲, playlist=歌单, album=专辑, search=搜索, artist=艺术家
		type: "playlist",
		// 歌单/专辑/单曲 ID 或搜索关键词
		id: "10046455237",
		// 认证 token（可选）
		auth: "",
		// 备用 API 配置（当主 API 失败时使用）
		fallbackApis: [
			"https://api.injahow.cn/meting/?server=:server&type=:type&id=:id",
			"https://api.moeyao.cn/meting/?server=:server&type=:type&id=:id",
		],
	},

	// 本地音乐配置（当 mode 为 'local' 时使用）
	// 1. 支持传入歌词文件的路径
	// lrc: "/assets/music/lrc/歌名.lrc",
	// 2. 或者直接填入歌词字符串内容
	// lrc: "[00:00.00]歌词内容...",
	// 音频放在 public/assets/music/，封面放在 public/assets/music/cover/
	local: {
		playlist: [
			{
				name: "Stay With Me B Boost",
				artist: "Lorena Ballin china",
				url: "/assets/music/stay-with-me-b-boost.mp3",
				// 该曲是无官方上架的 bass boost 混音（原 mp3 无内嵌封面，各音乐平台均查无此版本），
				// 此封面为按曲风自制，非官方原图
				cover: "/assets/music/cover/stay-with-me-b-boost.webp",
				lrc: "",
			},
			{
				name: "fuilu",
				artist: "blackbear",
				url: "/assets/music/fuilu.mp3",
				cover: "/assets/music/cover/fuilu.webp",
				lrc: "",
			},
			{
				name: "After Hours",
				artist: "charlieonnafriday",
				url: "/assets/music/after-hours.mp3",
				cover: "/assets/music/cover/after-hours.webp",
				lrc: "",
			},
			{
				name: "gamble (feat. demxntia)",
				artist: "fcj / Alys / demxntia",
				url: "/assets/music/gamble.mp3",
				cover: "/assets/music/cover/gamble.webp",
				lrc: "",
			},
			{
				name: "I Was Feeling Down, I Found a Nice Witch and We're Friends",
				artist: "In Love With a Ghost",
				url: "/assets/music/i-was-feeling-down.mp3",
				cover: "/assets/music/cover/i-was-feeling-down.webp",
				lrc: "",
			},
			{
				name: "Enamel (Inst.)",
				artist: "Luca Rain",
				url: "/assets/music/enamel-inst.mp3",
				cover: "/assets/music/cover/enamel-inst.webp",
				lrc: "",
			},
			{
				name: "Here",
				artist: "Little End",
				url: "/assets/music/here.mp3",
				cover: "/assets/music/cover/here.webp",
				lrc: "",
			},
			{
				name: "i'm in love with a ghost",
				artist: "Rizzugoi",
				url: "/assets/music/im-in-love-with-a-ghost.mp3",
				cover: "/assets/music/cover/im-in-love-with-a-ghost.webp",
				lrc: "",
			},
		],
	},
};
