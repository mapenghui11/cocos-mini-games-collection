import { _decorator, assetManager, clamp01, Component, director, game, Label, loader, Node, ProgressBar, resources } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('preloadScene')
export class preloadScene extends Component {

    sceneLoadedNum: number = 0;

    @property(ProgressBar) 
    loadBar: ProgressBar = null;

    @property(Label) 
    desc: Label = null;

    protected onLoad(): void {
        // 获取已加载的分包
        let resourceBundle = assetManager.bundles.get("resources");
        resourceBundle = assetManager.getBundle("resources");
        resourceBundle = assetManager.resources;

        // 获取某个指定文件夹下的所有资源信息
        const resourcePaths = resourceBundle.getDirWithPath("./");
        const maxLen = resourcePaths.length;

        // 设置进度相关
        this.desc.string = "資源加載中..."

        let loadCount = 0;
        for (let i = 0; i < maxLen; ++i) {
            const path = resourcePaths[i].path;
            resources.preload(path,
                (completedCount: number, totalCount: number, item) => {
                },
                (err: Error | null, data: any) => {
                    if (err) {
                        return console.error("preload failed: " + err.message);
                    }

                    // 加载进度改变
                    loadCount++;
                    this.loadBar.progress = clamp01(loadCount / maxLen);

                    if (loadCount >= maxLen) {
                        setTimeout(() => {
                            this.desc.string = "資源加載完成";
                            // 切换场景，进入主页面
                            director.loadScene("mainMenu");
                        }, 1000);
                    }
                }
            );
        }
    }

    update(deltaTime: number) {

    }
}


